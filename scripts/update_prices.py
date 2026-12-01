"""毎週の自動更新スクリプト（GitHub Actions から毎週月曜 8:00 JST に実行）

1. 3社の直近終値を取得（Yahoo! Finance → 失敗時 Stooq）し data/stocks.js を更新
   → ページ側で PER・PBR・配当利回り・PER×ROE 検算が自動で再計算される
2. Google ニュースRSSから各社の最新ニュース見出しを取得し data/news.js を更新
3. 変わったことを3行で data/changelog.js の先頭に追記
取得に失敗した項目は前回値のまま（ページが壊れないように）
"""
import csv, io, json, re, sys, urllib.parse, urllib.request
import xml.etree.ElementTree as ET
from datetime import datetime, timezone, timedelta
from email.utils import parsedate_to_datetime
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
STOCKS = ROOT / "data" / "stocks.js"
LOG = ROOT / "data" / "changelog.js"
NEWS = ROOT / "data" / "news.js"
JST = timezone(timedelta(hours=9))
UA = {"User-Agent": "Mozilla/5.0 (mashup-media weekly updater)"}
NEWS_QUERY = {"7203": "トヨタ自動車", "7267": "ホンダ 本田技研", "7201": "日産自動車"}


def get(url):
    req = urllib.request.Request(url, headers=UA)
    with urllib.request.urlopen(req, timeout=20) as r:
        return r.read()


def load(path, var, default):
    if not path.exists():
        return default, ""
    text = path.read_text(encoding="utf-8")
    body = re.search(r"window\.%s\s*=\s*(.*);\s*$" % var, text, re.S).group(1)
    return json.loads(body), text.split("window.")[0]


def save(path, var, obj, header):
    path.write_text(header + f"window.{var} = " + json.dumps(obj, ensure_ascii=False, indent=2) + ";\n", encoding="utf-8")


def price_yahoo(code):
    j = json.loads(get(f"https://query1.finance.yahoo.com/v8/finance/chart/{code}.T?range=5d&interval=1d"))
    r = j["chart"]["result"][0]
    pairs = [(t, c) for t, c in zip(r["timestamp"], r["indicators"]["quote"][0]["close"]) if c is not None]
    t, c = pairs[-1]
    return round(float(c), 1), datetime.fromtimestamp(t, JST).strftime("%Y-%m-%d")


def price_stooq(code):
    row = next(csv.DictReader(io.StringIO(get(f"https://stooq.com/q/l/?s={code}.jp&f=sd2t2ohlcv&h&e=csv").decode())))
    if not row.get("Close") or row["Close"] == "N/D":
        raise ValueError("no data")
    return float(row["Close"]), row["Date"]


def fetch_price(code):
    for fn in (price_yahoo, price_stooq):
        try:
            return fn(code)
        except Exception as e:  # noqa: BLE001
            print("WARN", fn.__name__, code, e, file=sys.stderr)
    raise RuntimeError("all sources failed")


def fetch_news(code, n=3):
    q = urllib.parse.quote(NEWS_QUERY[code] + " when:7d")
    root = ET.fromstring(get(f"https://news.google.com/rss/search?q={q}&hl=ja&gl=JP&ceid=JP:ja"))
    out = []
    for it in root.iter("item"):
        title = it.findtext("title") or ""
        src = it.findtext("source") or ""
        if src and title.endswith(" - " + src):
            title = title[: -len(src) - 3]
        try:
            d = parsedate_to_datetime(it.findtext("pubDate")).astimezone(JST).strftime("%Y-%m-%d")
        except Exception:  # noqa: BLE001
            d = ""
        out.append({"title": title, "source": src, "date": d, "url": it.findtext("link") or ""})
        if len(out) >= n:
            break
    return out


def main():
    data, h1 = load(STOCKS, "STOCKS", None)
    log, h2 = load(LOG, "CHANGELOG", [])
    news, h3 = load(NEWS, "NEWS", {"updated": "", "items": {}})
    lines, latest = [], data["asOf"]

    for s in data["items"]:
        short = s["name"].split("（")[0]
        try:
            price, date = fetch_price(s["code"])
            old = s["price"]
            s["price"], s["priceDate"] = price, date
            latest = max(latest, date)
            per = f"PER {price / s['epsF']:.1f}倍、" if s["epsF"] > 0 else ""
            lines.append(f"{short} {old:g}→{price:g}円（{(price - old) / old * 100:+.1f}%）{per}PBR {price / s['bps']:.2f}倍")
        except Exception:  # noqa: BLE001
            lines.append(f"{short}：株価取得に失敗（前回値 {s['price']:g}円 を表示）")

    news_count = 0
    for s in data["items"]:
        try:
            items = fetch_news(s["code"])
            if items:
                news["items"][s["code"]] = items
                news_count += len(items)
        except Exception as e:  # noqa: BLE001
            print("WARN news", s["code"], e, file=sys.stderr)

    now = datetime.now(JST)
    data["asOf"] = latest
    data["updatedAt"] = now.strftime("%Y-%m-%d %H:%M JST")
    news["updated"] = now.strftime("%Y-%m-%d %H:%M JST")
    save(STOCKS, "STOCKS", data, h1)
    save(NEWS, "NEWS", news, h3 or "// 各社の直近7日のニュース見出し（自動取得）\n")

    log.insert(0, {"date": now.strftime("%Y-%m-%d"), "lines": [
        "【株価】" + " ／ ".join(lines),
        f"【ニュース】3社の直近7日の見出し {news_count} 件を取り込み",
        "【検算】PER×予想ROE≒PBR を最新株価で再計算（注目銘柄ページ）",
    ]})
    save(LOG, "CHANGELOG", log[:52], h2)  # 1年分だけ残す
    print("\n".join(lines))


if __name__ == "__main__":
    main()

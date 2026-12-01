// 注目3銘柄のデータ（毎週月曜 8:00 JST に GitHub Actions が株価を更新）
// 株価以外（EPS・BPS・配当・ROE）は決算発表のたびに見直す（UPDATE_PROMPT.md 参照）
window.STOCKS = {
  "asOf": "2026-12-01",
  "updatedAt": "2026-12-01 13:26 JST",
  "priceSource": "各社株価は東証終値（松井証券・SMBC日興証券・株探で確認）",
  "market": {
    "label": "東証プライム平均（単純）",
    "per": 18.9,
    "pbr": 1.5,
    "date": "2026-09-30",
    "source": "JPX「平均PER・PBR」2026年9月",
    "url": "https://www.jpx.co.jp/english/markets/statistics-equities/monthly/vk0khi000002qu3s-att/06_perpbr2609.pdf"
  },
  "sectorAvg": {
    "label": "輸送用機器 業種平均",
    "per": null,
    "pbr": null,
    "yield": null,
    "note": "最新月のJPX業種別PER・PBRを確認できなかったため空欄"
  },
  "items": [
    {
      "id": "toyota",
      "code": "7203",
      "name": "トヨタ自動車",
      "color": "var(--s-toyota)",
      "price": 3416.0,
      "priceDate": "2026-12-01",
      "epsF": 304.3,
      "epsNote": "会社予想 2027年3月期（11/5上方修正後・純利益3兆5,700億円）",
      "bps": 3179.34,
      "bpsNote": "実績（2026年3月期）",
      "dps": 100,
      "dpsNote": "会社予想 2027年3月期 年間",
      "roeA": 10.15,
      "roeNote": "実績（2026年3月期）",
      "sources": [
        [
          "株探 7203（業績予想・EPS）",
          "https://kabutan.jp/stock/?code=7203"
        ],
        [
          "Yahoo!ファイナンス 7203（BPS）",
          "https://finance.yahoo.co.jp/quote/7203.T/chart"
        ],
        [
          "株予報Pro 7203（ROE実績）",
          "https://kabuyoho.jp/reportDisclose?bcode=7203"
        ],
        [
          "SMBC日興 7203（終値）",
          "https://fund2.smbcnikko.co.jp/smbc_nikko_hp/market/main/index.aspx?F=stk_detail&KEY1=7203%2FT"
        ]
      ]
    },
    {
      "id": "honda",
      "code": "7267",
      "name": "本田技研工業（ホンダ）",
      "color": "var(--s-honda)",
      "price": 1823.0,
      "priceDate": "2026-12-01",
      "epsF": 128.4,
      "epsNote": "会社予想純利益5,000億円（11/10修正）÷自己株除く株数 約38.9億株で算出。松井証券の予想PER13.83倍と一致",
      "bps": 3175.29,
      "bpsNote": "実績（2026年3月期）",
      "dps": 70,
      "dpsNote": "会社予想 2027年3月期 年間",
      "roeA": -3.51,
      "roeNote": "実績（2026年3月期・EV関連損失で赤字）",
      "sources": [
        [
          "松井証券 7267（終値・予想PER）",
          "https://finance.matsui.co.jp/stock/7267/index"
        ],
        [
          "Yahoo!ファイナンス 7267（BPS・配当）",
          "https://finance.yahoo.co.jp/quote/7267.T"
        ],
        [
          "ニュースイッチ（通期純利益5,000億円に上方修正）",
          "https://newswitch.jp/p/50794"
        ],
        [
          "株予報Pro 7267（ROE実績）",
          "https://kabuyoho.jp/reportNews?bcode=7267&page=17"
        ]
      ]
    },
    {
      "id": "nissan",
      "code": "7201",
      "name": "日産自動車",
      "color": "var(--s-nissan)",
      "price": 267.7,
      "priceDate": "2026-12-01",
      "epsF": 5.72,
      "epsNote": "会社予想 2027年3月期（純利益200億円・据え置き）",
      "bps": 1394.83,
      "bpsNote": "実績（2026年3月期）",
      "dps": 0,
      "dpsNote": "会社予想 2027年3月期 無配",
      "roeA": -10.93,
      "roeNote": "実績（2026年3月期・純損失5,330億円）",
      "sources": [
        [
          "株探 7201（終値）",
          "https://kabutan.jp/stock/?code=7201"
        ],
        [
          "Yahoo!ファイナンス 7201（EPS・BPS）",
          "https://finance.yahoo.co.jp/quote/7201.T"
        ],
        [
          "日産 2026年度上期決算リリース",
          "https://global.nissannews.com/ja-JP/releases/261111-01-j"
        ],
        [
          "株予報Pro 7201（ROE実績）",
          "https://kabuyoho.jp/reportDisclose?bcode=7201"
        ]
      ]
    }
  ]
};

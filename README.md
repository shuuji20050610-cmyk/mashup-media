# 週刊 3社モビリティ・レビュー（マッシュアップメディア）

授業「AIを用いた資産形成」第1回（2026/11/30）の課題。トヨタ・ホンダ・日産の3銘柄を追うマッシュアップメディアです。

| ページ | 内容 |
|---|---|
| `index.html` | 特集：三井住友DSアセット「自動車業界の4-9月期決算」を雑誌風に（手順1） |
| `outlook.html` | 5社の2027年見通し比較（BlackRock / J.P.モルガンAM / GS / 野村AM / Vanguard）（手順2） |
| `stocks.html` | 3銘柄の指標カード・一覧表・PER×ROE検算（手順3） |
| `about.html` | 更新履歴と自動更新のしくみ |
| `screener.html` | 第3回：担当銘柄ファーストリテイリングと同業9社の割安株スクリーナー、投資したい銘柄（ワークマン） |

## GitHub Pages で公開する

```bash
cd mashup-media
git init && git add . && git commit -m "創刊号"
git branch -M main
git remote add origin https://github.com/<ユーザー名>/mashup-media.git
git push -u origin main
```

1. GitHub のリポジトリ → **Settings → Pages** → Source: `Deploy from a branch`、Branch: `main` / `/(root)` → Save
2. 数分後 `https://<ユーザー名>.github.io/mashup-media/` で表示
3. **Settings → Actions → General → Workflow permissions** を `Read and write permissions` にする

> 授業資料の注意「自分の学習用に限り公開・共有しない」に合わせるなら、リポジトリは Private にしてください。
> Private リポジトリの Pages は GitHub Pro（学生は GitHub Student Developer Pack で無料）で使えます。

## 自動更新（手順4）

- **株価・指標・ニュース**：`.github/workflows/weekly-update.yml` が毎週月曜 8:00 JST に `scripts/update_prices.py` を実行。終値（Yahoo! Finance、失敗時は Stooq）と各社の直近7日のニュース見出しを取り込み、指標・検算を再計算して変更点を3行で更新履歴に追記、コミットします。Actions タブの「Run workflow」で手動テストできます。
- **記事・見通し**：`UPDATE_PROMPT.md` の指示文を、定期実行機能のあるAI（Claude の scheduled task など）に「毎週月曜 8:00」で登録します。

## データ（2026/11/27 終値）

| 銘柄 | 株価 | ROE実績 | 予想ROE | PER | PBR | 配当利回り |
|---|---:|---:|---:|---:|---:|---:|
| トヨタ 7203 | 3,384円 | 10.15% | 9.57% | 11.12倍 | 1.06倍 | 2.96% |
| ホンダ 7267 | 1,776円 | -3.51% | 4.04% | 13.83倍 | 0.56倍 | 3.94% |
| 日産 7201 | 260.1円 | -10.93% | 0.41% | 45.47倍 | 0.19倍 | 0.00% |

学習用。投資助言ではありません。

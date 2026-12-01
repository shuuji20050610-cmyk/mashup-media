# 毎週月曜 8:00 の定期更新プロンプト（AIの定期実行タスクに貼り付け）

```
GitHub リポジトリ「mashup-media」のマッシュアップメディアを更新してください。

1. 情報源を確認し、前回更新以降の新しいレポート・ニュースを探す
   - 三井住友DSアセットマネジメント「日々のマーケットレポート」（自動車関連）
   - BlackRock / J.P.モルガンAM / ゴールドマン・サックス / 野村アセットマネジメント / Vanguard の2027年見通し
     （BlackRock・Vanguard の2027年版本編は12月公表予定。出ていれば outlook.html の比較表を差し替える）
   - トヨタ(7203)・ホンダ(7267)・日産(7201) の決算・業績修正・配当変更の発表
2. 新しい情報があれば index.html（特集）と outlook.html（比較表）を更新する。
   各記事の最後に元レポートのページとURL、発表日を書く。
3. data/stocks.js の株価・EPS・BPS・配当・ROE を今日時点の値に更新する。
   出典は決算短信・取引所・IR・証券会社ページ。確認できない数字は null にして空欄表示にする。
   業種平均（JPX 規模別・業種別PER・PBR）が確認できれば sectorAvg に入れる。
4. stocks.html の検算（PER×予想ROE≒PBR）が「✓ 一致」になるか確認する。
5. data/changelog.js の先頭に、変わったことを3行で追記する。
6. 変更をコミットして push する。
```

株価だけは GitHub Actions（.github/workflows/weekly-update.yml）が毎週自動で更新します。

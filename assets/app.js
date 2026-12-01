// 共通：指標計算・ティッカー・ツールチップ
(function(){
  const S = window.STOCKS;
  const f = (n, d=2) => (n===null||n===undefined||isNaN(n)) ? "—" : n.toLocaleString("ja-JP",{minimumFractionDigits:d,maximumFractionDigits:d});
  const calc = (s) => {
    const per = s.epsF > 0 ? s.price / s.epsF : null;
    const pbr = s.price / s.bps;
    const yld = s.dps / s.price * 100;
    const ey  = s.epsF / s.price * 100;          // 益回り = PERの逆数
    const roeF = s.epsF / s.bps * 100;           // 予想ROE = 予想EPS ÷ BPS
    const chkF = per !== null ? per * roeF / 100 : null;   // PER×予想ROE
    const chkA = per !== null ? per * s.roeA / 100 : null; // PER×実績ROE
    return {per,pbr,yld,ey,roeF,chkF,chkA};
  };
  window.M = {S, f, calc};

  // ticker
  const t = document.getElementById("ticker");
  if (t && S){
    t.innerHTML = S.items.map(s => {
      const c = calc(s);
      return `<span><span class="dot" style="background:${s.color}"></span>${s.name.replace(/（.*）/,"")} <b>${f(s.price, s.price<1000?1:0)}円</b> PER ${f(c.per,1)} / PBR ${f(c.pbr,2)}</span>`;
    }).join("") + `<span>株価 ${S.asOf} 終値</span>`;
  }

  // tooltip for [data-tip]
  const tip = document.createElement("div"); tip.className="tip"; document.body.appendChild(tip);
  document.addEventListener("mousemove", e => {
    const el = e.target.closest("[data-tip]");
    if (!el){ tip.style.opacity=0; return; }
    tip.textContent = el.dataset.tip; tip.style.opacity=1;
    tip.style.left = (e.clientX+12)+"px"; tip.style.top = (e.clientY+12)+"px";
  });

  // last update stamp
  const st = document.getElementById("stamp");
  if (st && S) st.textContent = "最終更新：" + (S.updatedAt || S.asOf) + "｜毎週月曜 8:00 自動更新";

  // weekly news (values are text → escape)
  const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const nw = document.getElementById("news");
  if (nw && window.NEWS && S){
    nw.innerHTML = S.items.map(s => {
      const list = (window.NEWS.items[s.code] || []);
      return `<div class="card" style="--c:${s.color}"><h4>${esc(s.name)}</h4>` +
        (list.length ? `<ul class="log">` + list.map(n =>
          `<li><a href="${esc(n.url)}">${esc(n.title)}</a><br><span class="note">${esc(n.source)} ${esc(n.date)}</span></li>`).join("") + `</ul>`
          : `<p class="note">今週の見出しはありません</p>`) + `</div>`;
    }).join("");
    const nu = document.getElementById("newsUpdated");
    if (nu) nu.textContent = "取得：" + window.NEWS.updated;
  }

  // changelog
  const lg = document.getElementById("log");
  if (lg && window.CHANGELOG){
    lg.innerHTML = window.CHANGELOG.map(c => `<li><b>${c.date}</b><br>${c.lines.map(l=>"・"+l).join("<br>")}</li>`).join("");
  }
})();

(function(){
  const L = CFG.labels || {};
  const m = boot();
  const defs = [['kg',1000],['g',1],['mg',.001],['t',1000000],['lb',453.59237],['oz',28.349523125]];
  const U = L.units || {};
  m.innerHTML = `<div class="card">
    <div class="field"><label>${esc(L.value||'')}</label><input type="text" inputmode="decimal" id="v" value="70"></div>
    <div class="row"><div class="field"><label>${esc(L.from||'')}</label><select id="fu">${defs.map(d=>`<option value="${d[0]}">${esc(U[d[0]]||d[0])}</option>`).join('')}</select></div>
    <div class="field"><label>${esc(L.to||'')}</label><select id="tu">${defs.map(d=>`<option value="${d[0]}" ${d[0]==='lb'?'selected':''}>${esc(U[d[0]]||d[0])}</option>`).join('')}</select></div></div>
    <button class="btn ghost" id="swap">⇅ ${esc(L.swap||'')}</button>
  </div>
  <div class="card">
    <div class="result"><div class="lbl">${esc(T('result'))}</div><div class="big" id="big">—</div><div class="sub" id="sub"></div></div>
    <table class="t" id="tbl"></table>
  </div>`;
  const fac = {}; defs.forEach(d => fac[d[0]] = d[1]);
  function calc(){
    const v = parseFloat(String($('#v').value).replace(',','.')), from = $('#fu').value, to = $('#tu').value;
    const big = $('#big'), sub = $('#sub');
    if(!isFinite(v)){ big.textContent='—'; sub.textContent=T('err'); $('#tbl').innerHTML=''; return; }
    const grams = v * fac[from], out = grams / fac[to];
    big.innerHTML = num(out, 6) + ' <small>' + esc(U[to]||to) + '</small>';
    sub.textContent = num(v, 4) + ' ' + (U[from]||from) + ' = ' + num(out, 6) + ' ' + (U[to]||to);
    $('#tbl').innerHTML = '<thead><tr><th>' + esc(L.all||'') + '</th><th>' + esc(T('result')) + '</th></tr></thead><tbody>' + defs.map(d => `<tr><td>${esc(U[d[0]]||d[0])}</td><td><b>${num(grams / d[1], 6)}</b></td></tr>`).join('') + '</tbody>';
  }
  $('#v').addEventListener('input', calc); $('#fu').onchange = calc; $('#tu').onchange = calc;
  $('#swap').onclick = function(){ const a = $('#fu').value; $('#fu').value = $('#tu').value; $('#tu').value = a; calc(); };
  calc();
})();

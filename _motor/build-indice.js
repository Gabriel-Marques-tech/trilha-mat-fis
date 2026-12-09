#!/usr/bin/env node
// Gera estudo/index.html: trilha com todas as lições em ordem + caderno geral de fórmulas.
// Também regenera o HTML de cada lição (build.sh) para todas ficarem com o motor atual.
// Uso: node _motor/build-indice.js [--open]
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm'), cp = require('child_process');
const raiz = path.resolve(__dirname, '..');
const SEMANAS = {
  'sem03-resistores-capacitores': ['Semana 03', 'Resistores e Capacitores', 'accent'],
  'sem04-campos-vetoriais': ['Semana 04', 'Campos Vetoriais', 'grad'],
  'sem05-campo-eletrico': ['Semana 05', 'Campo Elétrico', 'div'],
  'sem06-derivada-direcional': ['Semana 06', 'Derivada Direcional', 'rot'],
  'sem07-ondas-eletromagneticas': ['Semana 07', 'Ondas Eletromagnéticas', 'accent'],
  'sem08-series': ['Semana 08', 'Séries', 'grad'],
};
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
let total = 0, telas = 0, erros = [];
const blocos = Object.keys(SEMANAS).map(dir => {
  const d = path.join(raiz, dir);
  const arqs = fs.existsSync(d) ? fs.readdirSync(d).filter(f => /^\d\d-.*\.js$/.test(f)).sort() : [];
  const licoes = [];
  arqs.forEach(f => {
    let def = null;
    try {
      vm.runInNewContext(fs.readFileSync(path.join(d, f), 'utf8'),
        { Licao: x => { def = x }, fmt: v => String(v), window: {}, document: {}, Math, console });
    } catch (e) { erros.push(dir + '/' + f + ': ' + e.message) }
    if (!def) return;
    cp.execFileSync(path.join(__dirname, 'build.sh'), [path.join(d, f)]);
    const vistos = {}, fx = [];
    def.passos.forEach(p => { if (p.guarda && !vistos[p.guarda.nome]) { vistos[p.guarda.nome] = 1; fx.push(p.guarda) } });
    licoes.push({ src: path.join(d, f), href: dir + '/' + f.replace(/\.js$/, '.html'), titulo: def.titulo, n: def.passos.length, cor: def.cor || 'accent', fx });
    total++; telas += def.passos.length;
  });
  return { dir, nome: SEMANAS[dir], licoes };
});

// ---------- simulados: um por semana e um geral, sorteando questões das lições ----------
const SIM = function (CFG) {
  var real = window.Licao, col = window.__col; window.Licao = real;
  var K = 'trilha:' + location.pathname.split('/').slice(-2).join('/') + ':pick', pick = null;
  function serve(p) { return p && (p.tipo === 'numero' || p.tipo === 'escolha') && p.dado }
  try { pick = JSON.parse(localStorage.getItem(K) || 'null') } catch (e) { }
  var B = window.__bancos || [];
  var temB = B.some(function (b) { return b && b.length });
  function vale(q) { return q[0] === 'B' ? !!(B[q[1]] && B[q[1]][q[2]]) : !temB && !!(col[q[0]] && serve(col[q[0]].passos[q[1]])) }
  if (!pick || !pick.length || !pick.every(vale)) {
    var pools = CFG.grupos.map(function (g) {
      var a = [];
      if (g.bi != null && B[g.bi]) { var gs = []; B[g.bi].forEach(function (q, gi) { if (g.lic == null || q.lic === g.lic) gs.push(gi) });
        if (gs.length) { for (var rodada = 0; rodada < 4; rodada++) gs.slice().sort(function () { return Math.random() - .5 }).forEach(function (gi) { a.push(['B', g.bi, gi, Math.floor(Math.random() * 1e9), 0]) }); return a } } g.li.forEach(function (li) { col[li].passos.forEach(function (p, pi) {
        if (serve(p)) a.push([li, pi, (p.tipo === 'numero' ? 2 : 0) + (/prova|Atividade|Sem olhar/i.test(p.rot || '') ? 1.5 : 0) + (p.conta ? 1 : 0) + Math.random() * 3.5]) }) });
      return a.sort(function (x, y) { return y[2] - x[2] }) });
    pick = []; var gi = 0, guard = 0;
    while (pick.length < CFG.n && guard++ < 500) { var q = pools[gi % pools.length].shift(); if (q) pick.push(q[0] === 'B' ? q.slice(0, 4) : [q[0], q[1]]); gi++ }
    for (var j = pick.length - 1; j > 0; j--) { var r = Math.floor(Math.random() * (j + 1)), t = pick[j]; pick[j] = pick[r]; pick[r] = t }
    try { if (!location.hash) { localStorage.setItem(K, JSON.stringify(pick)); localStorage.removeItem(K.replace(/:pick$/, ':pos')) } } catch (e) { }
  }
  var de = {}; CFG.grupos.forEach(function (g) { g.li.forEach(function (li) { de[li] = g.rot }) });
  real({ titulo: CFG.titulo, cor: CFG.cor, simulado: true, grupos: CFG.grupos.map(function (g) { return [g.rot, g.href] }),
    passos: pick.map(function (q, n) { var o;
      if (q[0] === 'B') { o = B[q[1]][q[2]].gera(window.RBanco(q[3])); var gl = CFG.grupos.filter(function (g) { return g.bi === q[1] && (g.lic == null || g.lic === B[q[1]][q[2]].lic) })[0]; o._de = gl ? gl.rot : CFG.grupos[0].rot }
      else { o = Object.assign({}, col[q[0]].passos[q[1]]); o._de = de[q[0]] }
      delete o.guarda; o.rot = 'Simulado · questão ' + (n + 1) + ' de ' + pick.length; return o }) });
};
const cabeca = cp.execFileSync('sed', ['-n', '1,/^<body>$/p', path.join(raiz, blocos.find(b => b.licoes.length).licoes[0].href)], { maxBuffer: 1 << 26 }).toString();
function geraSim(saida, cfg, licoes, bancos) {
  const motor = fs.readFileSync(path.join(__dirname, 'player.js'), 'utf8');
  const corpo = licoes.map(l => '(function(){\n' + fs.readFileSync(l.src, 'utf8') + '\n})();').join('\n');
  fs.mkdirSync(path.dirname(saida), { recursive: true });
  fs.writeFileSync(saida, cabeca + '<script>\n' + motor + '\n</script>\n<script>\nwindow.__col=[];window.__real=window.Licao;window.Licao=function(d){window.__col.push(d)};\n' +
    corpo + '\n' + fs.readFileSync(path.join(__dirname, 'banco-rt.js'), 'utf8') + '\n' + (bancos || []).map(b => b ? '(function(){var Banco=window.Banco;\n' + fs.readFileSync(b, 'utf8') + '\n})();' : 'window.__bancos.push(null);').join('\n') + '\nwindow.Licao=window.__real;(' + SIM.toString() + ')(' + JSON.stringify(cfg) + ');\n</script>\n</body>\n</html>\n');
}
const sims = [];
const banco = b => { const f = path.join(raiz, b.dir, 'simulado-banco.js'); return fs.existsSync(f) ? f : null };
blocos.filter(b => b.licoes.length).forEach(b => {
  const href = b.dir + '/simulado.html';
  geraSim(path.join(raiz, href), { titulo: 'Simulado · ' + b.nome[1], cor: b.nome[2], n: 10,
    grupos: b.licoes.map((l, i) => ({ rot: l.titulo, href: path.basename(l.href), li: [i], bi: 0, lic: i })) }, b.licoes, [banco(b)]);
  b.sim = href; sims.push(href);
});
{
  const todas = [], grupos = [];
  blocos.filter(b => b.licoes.length).forEach(b => { grupos.push({ rot: b.nome[1], href: '../index.html', li: b.licoes.map(l => todas.push(l) - 1), bi: grupos.length }) });
  geraSim(path.join(raiz, 'geral/simulado.html'), { titulo: 'Simulado geral', cor: 'accent', n: 12, grupos }, todas, blocos.filter(b => b.licoes.length).map(banco));
}

const css = fs.readFileSync(path.join(__dirname, 'player.css'), 'utf8').split('*{box-sizing:border-box}')[0];
let k = 0;
const trilha = blocos.map(b => `
<section class="un" style="--cor:var(--${b.nome[2]})" data-n="${b.licoes.length}">
  <header><div><span>${b.nome[0]}</span><h2>${esc(b.nome[1])}</h2></div><div class="pg"><i></i></div><em>0/${b.licoes.length}</em></header>
  <div class="path">${b.licoes.length ? b.licoes.map(l => `
    <a class="no" href="${l.href}" data-k="${l.href}" style="--cor:var(--${l.cor})"><b>${++k}</b><strong>${esc(l.titulo)}</strong><small>${l.n} telas</small></a>`).join('') : '<p class="vazio">em preparação</p>'}
  </div>
  ${b.sim ? `<a class="sim" href="${b.sim}" data-k="${b.sim}"><b>Simulado da semana</b><span>10 questões sorteadas, sem caderno</span><small></small></a>` : ''}
</section>`).join('') + `
<a class="sim geral" href="geral/simulado.html" data-k="geral/simulado.html"><b>Simulado geral</b><span>12 questões, 2 de cada semana, misturadas. Mostra qual matéria você esqueceu.</span><small></small></a>`;
const caderno = blocos.filter(b => b.licoes.some(l => l.fx.length)).map(b => `
<section class="cadsem" style="--cor:var(--${b.nome[2]})">
  <header><div><span>${b.nome[0]}</span><h2>${esc(b.nome[1])}</h2></div></header>
  ${b.licoes.filter(l => l.fx.length).map(l => `<h3 style="color:var(--${l.cor})">${esc(l.titulo)}</h3>
  <div class="fxs">${l.fx.map(f => `<div class="fx" style="--cor:var(--${l.cor})"><div class="n">${esc(f.nome)}</div>${f.tex}${f.nota ? '<div class="nt">' + f.nota + '</div>' : ''}</div>`).join('')}</div>`).join('')}
</section>`).join('');

const html = `<!doctype html>
<html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Trilha de Matemática e Física</title>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&family=IBM+Plex+Sans:wght@400;500;600&family=Space+Grotesk:wght@500;600;700&display=swap">
<style>${css}
*{box-sizing:border-box}
body{margin:0;background:var(--bg);color:var(--ink);font-family:var(--body);font-size:18px;line-height:1.45}
.wrap{max-width:1760px;margin:0 auto;padding:2rem clamp(16px,3.5vw,64px) 5rem;display:grid;grid-template-columns:minmax(0,1fr) 340px;gap:clamp(1.5rem,3vw,3.5rem);align-items:start}
.topo{grid-column:1/-1;display:flex;align-items:end;gap:1.5rem;flex-wrap:wrap}
h1{font-family:var(--display);font-size:clamp(1.7rem,1.8vw + 1rem,2.6rem);margin:0;line-height:1.1}
.sub{font-family:var(--mono);font-size:.8rem;color:var(--muted);margin:.3rem 0 0}
.abas{display:flex;gap:.6rem;margin-left:auto}
.abas button,.cta{font:inherit;font-family:var(--display);font-weight:700;cursor:pointer;border-radius:14px;padding:.6rem 1.4rem}
.abas button{color:var(--muted);background:var(--surface);border:2px solid var(--line);border-bottom-width:4px}
.abas button[aria-pressed="true"]{color:var(--ink);border-color:var(--accent)}
/* unidade */
.un{margin-bottom:1.6rem}
.un header,.cadsem header{display:flex;align-items:center;gap:1.2rem;border-radius:18px;padding:.9rem 1.3rem;background:color-mix(in srgb,var(--cor) 16%,var(--surface));border:2px solid color-mix(in srgb,var(--cor) 45%,var(--line))}
header span{font-family:var(--mono);font-size:.72rem;letter-spacing:.14em;text-transform:uppercase;color:var(--cor)}
header h2{font-family:var(--display);font-size:1.35rem;margin:0;line-height:1.15}
header .pg{flex:1;height:12px;border-radius:99px;background:color-mix(in srgb,var(--ink) 12%,transparent);overflow:hidden;min-width:60px}
header .pg i{display:block;height:100%;width:0;background:var(--cor);border-radius:99px;transition:width .4s}
header em{font-style:normal;font-family:var(--mono);font-size:.9rem;color:var(--ink)}
.path{display:flex;flex-wrap:wrap;gap:.4rem 0;padding:1.3rem .4rem .2rem}
.no{position:relative;width:176px;display:flex;flex-direction:column;align-items:center;text-align:center;gap:.3rem;text-decoration:none;color:var(--ink);padding:.2rem .5rem 1rem}
.no:nth-child(even){margin-top:34px}
.no::before{content:"";position:absolute;top:38px;left:-50%;width:100%;height:6px;border-radius:9px;background:color-mix(in srgb,var(--ink) 12%,transparent);transform:rotate(-11deg);z-index:0}
.no:nth-child(even)::before{transform:rotate(11deg);top:20px}
.no:first-child::before{display:none}
.no b{position:relative;z-index:1;width:78px;height:78px;border-radius:50%;display:grid;place-items:center;font-family:var(--display);font-size:1.6rem;
  background:var(--surface);color:var(--muted);border:3px solid var(--line);border-bottom-width:8px;transition:transform .1s}
.no:hover b{transform:translateY(-3px);border-color:var(--cor);color:var(--cor)}
.no:active b{transform:translateY(3px);border-bottom-width:3px}
.no strong{font-family:var(--display);font-size:.98rem;line-height:1.2;margin-top:.3rem}
.no small{font-family:var(--mono);font-size:.72rem;color:var(--muted)}
.no.feita b{background:var(--cor);color:var(--bg);border-color:color-mix(in srgb,var(--cor) 60%,#000)}
.no.atual b{border-color:var(--cor);color:var(--cor);box-shadow:0 0 0 7px color-mix(in srgb,var(--cor) 25%,transparent);animation:pulsa 1.8s ease-in-out infinite}
.no.atual::after{content:"COMEÇAR";position:absolute;top:-22px;z-index:2;font-family:var(--display);font-weight:700;font-size:.72rem;letter-spacing:.08em;background:var(--surface);color:var(--cor);border:2px solid var(--line);border-radius:10px;padding:.15rem .6rem}
@keyframes pulsa{50%{box-shadow:0 0 0 13px color-mix(in srgb,var(--cor) 8%,transparent)}}
.vazio{font-family:var(--mono);font-size:.85rem;color:var(--muted);margin:0 .6rem 1rem}
/* lateral */
aside{position:sticky;top:1.5rem;display:grid;gap:1rem}
.card{background:var(--surface);border:2px solid var(--line);border-radius:18px;padding:1.1rem 1.2rem}
.card h3{font-family:var(--mono);font-weight:500;font-size:.72rem;letter-spacing:.14em;text-transform:uppercase;color:var(--muted);margin:0 0 .7rem}
.big{font-family:var(--display);font-weight:700;font-size:2.4rem;line-height:1}
.big small{font-size:1rem;color:var(--muted);font-weight:500}
.card .pg{height:14px;border-radius:99px;background:color-mix(in srgb,var(--ink) 10%,transparent);overflow:hidden;margin:.7rem 0 .2rem}
.card .pg i{display:block;height:100%;width:0;background:var(--ok);border-radius:99px;transition:width .4s}
.st{display:grid;grid-template-columns:1fr 1fr;gap:.6rem}
.st div{font-family:var(--mono);font-size:.72rem;color:var(--muted)}
.st b{display:block;font-family:var(--display);font-size:1.5rem;color:var(--ink)}
.cta{display:block;text-align:center;text-decoration:none;text-transform:uppercase;letter-spacing:.04em;background:var(--ok);color:var(--bg);border:0;border-bottom:5px solid color-mix(in srgb,var(--ok) 60%,#000)}
.cta:active{transform:translateY(2px);border-bottom-width:3px}
.cta small{display:block;font-family:var(--body);font-weight:500;text-transform:none;letter-spacing:0;font-size:.85rem;opacity:.85}
.fr{display:flex;align-items:center;gap:.6rem;padding:.45rem 0;border-top:1px solid var(--line)}
.fr:first-child{border-top:0;padding-top:0}
.fr div{flex:1;min-width:0;font-size:.92rem;line-height:1.25}
.fr small{display:block;font-family:var(--mono);font-size:.7rem;color:var(--bad)}
.fr a{flex:none;font-family:var(--display);font-weight:700;font-size:.75rem;letter-spacing:.05em;text-transform:uppercase;text-decoration:none;color:var(--bg);background:var(--bad);border-bottom:3px solid color-mix(in srgb,var(--bad) 60%,#000);border-radius:10px;padding:.3rem .7rem}
.fr-v{font-size:.88rem;color:var(--muted);margin:0}
.estrela{display:block;text-align:center;padding:.8rem 1rem;border:2px solid var(--line);border-bottom-width:4px;border-radius:14px;color:var(--ink);text-decoration:none;font-weight:700;font-size:.9rem}.estrela:hover{border-color:var(--accent)}
.sim{display:grid;grid-template-columns:auto minmax(0,1fr) auto;align-items:center;gap:.3rem 1rem;margin:1rem .4rem 0;padding:.8rem 1.1rem;border:2px dashed color-mix(in srgb,var(--cor) 55%,var(--line));border-radius:14px;text-decoration:none;color:var(--ink);background:var(--surface)}
.sim:hover{border-style:solid;border-color:var(--cor)}
.sim b{font-family:var(--display);color:var(--cor)}.sim span{color:var(--muted);font-size:.9rem}.sim small{font-family:var(--mono);font-size:.78rem;color:var(--muted);text-align:right}
.sim.geral{--cor:var(--ok);margin:0 0 2.2rem;padding:1.1rem 1.3rem;border-style:solid;border-bottom-width:5px}.sim.geral b{font-size:1.2rem}
.sim.rever small{color:var(--bad)}
#simg p{margin:0 0 .6rem;color:var(--muted);font-size:.92rem}#simg b{color:var(--ink)}#simg a{display:block;text-align:center;padding:.6rem;border:2px solid var(--line);border-bottom-width:4px;border-radius:12px;color:var(--ink);text-decoration:none;font-weight:700}
@media(max-width:700px){.sim{grid-template-columns:minmax(0,1fr)}.sim small{text-align:left}}
.zera{font:inherit;font-family:var(--mono);font-size:.72rem;color:var(--muted);background:none;border:0;cursor:pointer;text-decoration:underline;padding:0;justify-self:start}
/* caderno */
#caderno{grid-column:1/-1}
.cadsem{margin-bottom:2rem}
.cadsem h3{font-family:var(--display);font-size:1.05rem;margin:1.2rem 0 .6rem}
.fxs{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:.7rem}
.fx{border:2px solid var(--line);border-left:5px solid var(--cor);border-radius:12px;padding:.5rem .9rem;background:var(--surface);min-width:0;overflow:hidden}
.fx .n{font-family:var(--mono);font-size:.72rem;letter-spacing:.1em;text-transform:uppercase;color:var(--muted)}
.fx .nt{font-size:.92rem;color:var(--muted);line-height:1.35;padding-bottom:.2rem}
.fx mjx-container{max-width:100%;overflow-x:auto;overflow-y:hidden}
.fx mjx-container[display="true"]{margin:.35em 0 !important;text-align:left !important}
[hidden]{display:none!important}
@media(max-width:1000px){.wrap{grid-template-columns:minmax(0,1fr)}aside{position:static;grid-row:2}.no{width:50%}.abas{margin-left:0}}
@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}
@media print{.abas,aside,#trilha{display:none!important}#caderno{display:block!important}}
</style>
<script>window.MathJax={tex:{inlineMath:[["$","$"]]},svg:{fontCache:"global"},startup:{typeset:false,ready:function(){MathJax.startup.defaultReady();if(!document.getElementById("caderno").hidden)MathJax.typesetPromise()}}};</script>
<script async src="https://cdnjs.cloudflare.com/ajax/libs/mathjax/3.2.2/es5/tex-svg.min.js"></script>
</head><body><div class="wrap">
<div class="topo"><div><h1>Trilha de Matemática e Física</h1><p class="sub">${total} lições · ${telas} telas · uns 8 minutos cada · faça na ordem</p></div>
<div class="abas"><button id="b1" aria-pressed="true">Trilha</button><button id="b2" aria-pressed="false">Caderno geral</button></div></div>
<main id="trilha">${trilha}</main>
<aside id="lado">
  <a class="cta" id="cta" href="#">Começar<small></small></a>
  <div class="card"><h3>Seu progresso</h3><div class="big"><span id="nf">0</span><small> / ${total} lições</small></div><div class="pg"><i id="pgt"></i></div></div>
  <div class="card"><h3>Desempenho</h3><div class="st"><div><b id="ac">0%</b>acertos de primeira</div><div><b id="rs">${total}</b>lições restantes</div></div></div>
  <div class="card"><h3>Pontos fracos</h3><div id="fracos"></div></div>
  <div class="card"><h3>Simulado geral</h3><div id="simg"></div></div>
  <button class="zera" id="zera">zerar progresso</button>
  <a class="estrela" href="https://github.com/Gabriel-Marques-tech/trilha-mat-fis" target="_blank" rel="noopener">★ Curtiu? Deixa uma estrela no GitHub</a>
</aside>
<div id="caderno" hidden>${caderno}</div>
</div>
<script>
(function(){
var $=function(i){return document.getElementById(i)},a=$('b1'),b=$('b2'),t=$('trilha'),c=$('caderno'),l=$('lado');
function v(x){t.hidden=x;l.hidden=x;c.hidden=!x;a.setAttribute('aria-pressed',String(!x));b.setAttribute('aria-pressed',String(x));
  if(x&&window.MathJax&&MathJax.typesetPromise)MathJax.typesetPromise([c]).catch(function(){})}
a.onclick=function(){v(false)};b.onclick=function(){v(true)};if(location.hash==='#caderno')v(true);
function le(k){try{return JSON.parse(localStorage.getItem('trilha:'+k))}catch(e){return null}}
function pinta(){
  var nos=[].slice.call(document.querySelectorAll('.no')),feitas=0,ok=0,q=0,atual=null;
  nos.forEach(function(n){var r=le(n.dataset.k);n.classList.remove('feita','atual');
    var num=n.dataset.num||(n.dataset.num=n.querySelector('b').textContent),tel=n.dataset.tel||(n.dataset.tel=n.querySelector('small').textContent);
    if(r){feitas++;ok+=r.ok;q+=r.q;n.classList.add('feita');n.querySelector('b').textContent='✓';n.querySelector('small').textContent=r.ok+'/'+r.q+' de primeira'}
    else{var pp=le(n.dataset.k+':pos');n.querySelector('b').textContent=num;n.querySelector('small').textContent=pp&&pp.i>0?'parou na tela '+(pp.i+1):tel;if(!atual)atual=n}});
  if(atual)atual.classList.add('atual');
  [].forEach.call(document.querySelectorAll('.un'),function(u){var ns=u.querySelectorAll('.no'),f=u.querySelectorAll('.no.feita').length;
    u.querySelector('em').textContent=f+'/'+ns.length;u.querySelector('.pg i').style.width=(ns.length?100*f/ns.length:0)+'%'});
  $('nf').textContent=feitas;$('pgt').style.width=(nos.length?100*feitas/nos.length:0)+'%';$('rs').textContent=nos.length-feitas;
  $('ac').textContent=q?Math.round(100*ok/q)+'%':'–';
  var fr=nos.map(function(n){var r=le(n.dataset.k);return r&&r.err&&r.err.length?{n:n,e:r.err}:null}).filter(Boolean).sort(function(x,y){return y.e.length-x.e.length});
  $('fracos').innerHTML=fr.length?fr.map(function(f){return '<div class="fr"><div>'+f.n.querySelector('strong').textContent+'<small>'+f.e.length+(f.e.length>1?' telas erradas':' tela errada')+'</small></div><a href="'+f.n.getAttribute('href')+'#erros">Treinar</a></div>'}).join('')
    :'<p class="fr-v">'+(feitas?'Nenhum erro pendente.':'Aparece aqui o que você errar em cada lição.')+'</p>';
  [].forEach.call(document.querySelectorAll('.sim'),function(n){var r=le(n.dataset.k),pp=le(n.dataset.k+':pos'),sm=n.querySelector('small');n.classList.remove('rever');
    if(pp&&pp.i>0)sm.textContent='em andamento · questão '+(pp.i+1);else if(r&&r.q){sm.textContent='último: '+r.ok+'/'+r.q+' ('+Math.round(100*r.ok/r.q)+'%)';if(r.ok/r.q<.7)n.classList.add('rever')}else sm.textContent='ainda não feito'});
  var sg=le('geral/simulado.html'),fs=[];if(sg&&sg.por)Object.keys(sg.por).forEach(function(k){if(sg.por[k][0]/sg.por[k][1]<.7)fs.push(k)});
  $('simg').innerHTML=(sg&&sg.q?'<p>Último: <b>'+sg.ok+'/'+sg.q+'</b> em '+sg.min+' min.<br>'+(fs.length?'Rever: <b>'+fs.join(', ')+'</b>':'Nenhuma matéria abaixo de 70%.')+'</p>':'<p>Depois de terminar as lições, faça para ver qual matéria esqueceu.</p>')+'<a href="geral/simulado.html">'+(sg&&sg.q?'Fazer de novo':'Fazer simulado')+'</a>';
  var cta=$('cta');if(atual){cta.href=atual.getAttribute('href');cta.firstChild.textContent=feitas?'Continuar':'Começar';cta.querySelector('small').textContent=atual.querySelector('strong').textContent}
  else if(nos.length){cta.href='#caderno';cta.firstChild.textContent='Tudo feito';cta.querySelector('small').textContent='revise o caderno geral';cta.onclick=function(){v(true)}}
}
$('zera').onclick=function(){if($('zera').dataset.c){try{Object.keys(localStorage).forEach(function(k){if(k.indexOf('trilha:')===0)localStorage.removeItem(k)})}catch(e){}
  delete $('zera').dataset.c;$('zera').textContent='zerar progresso';pinta()}else{$('zera').dataset.c=1;$('zera').textContent='clique de novo para confirmar'}};
pinta();window.addEventListener('pageshow',pinta);
})();
</script>
</body></html>
`;
fs.writeFileSync(path.join(raiz, 'index.html'), html);
console.log(total + ' lições, ' + telas + ' telas -> ' + path.join(raiz, 'index.html'));
erros.forEach(e => console.log('ERRO ' + e));
if (process.argv.includes('--open')) cp.spawn('xdg-open', [path.join(raiz, 'index.html')], { detached: true, stdio: 'ignore' }).unref();

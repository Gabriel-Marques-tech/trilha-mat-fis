/* Motor de lição passo a passo.
   Uso: Licao({ titulo, cor, proxima, passos:[ ... ] })

   Passo = {
     tipo: 'ver' | 'meta' | 'escolha' | 'numero' | 'deducao',
     rot:  rótulo curto acima da frase (opcional),
     fala: UMA frase (HTML, fórmulas com $...$). <small> para um complemento curto.
     fig:  figura (opcional, ver abaixo),
     dado: função ou dados do problema (HTML). OBRIGATÓRIO em toda tela que usa uma função: nunca dependa da tela anterior.
     porque: uma frase mostrada ao resolver (o motivo, não só "certo"),
     conta: a conta completa, termo a termo ($$...$$), mostrada grande no painel ao resolver. OBRIGATÓRIO em toda questão de cálculo.
     guarda: {nome, tex, nota} fórmula que entra no caderno. tex = SÓ a fórmula, curta ($$...$$, sem frases em \text). Palavras vão em nota (texto normal, quebra linha).

     escolha: opcoes:[html], certa: índice, g2:true para duas colunas
     numero:  resposta: número, tol (padrão 0.01), un: unidade
     meta:    meta: function(st){ return true quando o aluno atingiu o objetivo mexendo na figura }
     deducao: linhas:[{eq:'$$...$$', por:'motivo do passo'}]  (aparecem uma por clique)
   }

   fig = {
     jan:[x0,x1,y0,y1] janela em coordenadas do mundo (padrão [-3,3,-3,3]), asp: largura/altura (padrão 1),
     s:(x,y)=>número   campo escalar (mapa de cor + curvas de nível; levels, sColor),
     f:(x,y)=>[u,v]    campo vetorial em setas (N, fColor),
     eixos:false para esconder eixos, grade:true,
     ponto:[x,y] ponto inicial; arrasta:true deixa o aluno mover (fica em st.p),
     controles:[{k,rot,min,max,passo,v,un}] sliders (valor em st.v[k]),
     anima:true redesenha a cada quadro (tempo em st.t, segundos),
     extra:function(g){...} desenho livre por cima,
     leitura:function(st){ return [[rótulo, valor], ...] } números ao vivo embaixo da figura
   }
   g = { c, W, H, T, st, X(x), Y(y), seta(x0,y0,x1,y1,cor,w), ponto(x,y,cor,rotulo), texto(x,y,s,cor,px),
         linha([[x,y]...],cor,w,traco), curva(fn,cor,w,x0,x1), circ(x,y,rPx,cor,traco,fill), nivel(valor,cor,w) }
   st = { p:[x,y], v:{}, t, fim (passo resolvido), ok (acertou), sel }
   cor: nome de token ('ink','muted','accent','grad','div','rot','ok','bad') ou cor CSS. */
(function(){
'use strict';
var T={},L,fila=[],i=0,P,st,raf=0,seq=0,nq=0,nok=0,caderno=[],D={},cv,t0=0,errs=[],soErros=false,por={},ini=0;
var retoma=false;
function salvaPos(){if(!retoma)return;try{localStorage.setItem(chave()+':pos',JSON.stringify({i:i,nq:nq,nok:nok,seq:seq,err:errs,por:por,ini:ini,cad:caderno.map(function(f){return f.nome}),rev:fila.slice(L.passos.length).map(function(q){return L.passos.findIndex(function(o){return o.fala===q.fala&&o.rot===q.rot})}),t:Date.now()}))}catch(e){}}
function lePos(){try{var o=JSON.parse(localStorage.getItem(chave()+':pos')||'null');if(!o||!(o.i>0))return;(o.rev||[]).forEach(function(x){if(L.passos[x])fila.push(Object.assign({},L.passos[x],{_rev:true}))});if(o.i>=fila.length)return;i=o.i;nq=o.nq||0;nok=o.nok||0;seq=o.seq||0;errs=o.err||[];por=o.por||{};ini=o.ini||ini;L.passos.forEach(function(q){if(q.guarda&&(o.cad||[]).indexOf(q.guarda.nome)>=0&&!caderno.some(function(f){return f.nome===q.guarda.nome}))caderno.push(q.guarda)});D.cadn.textContent=caderno.length}catch(e){}}
function chave(){return 'trilha:'+location.pathname.split('/').slice(-2).join('/')}
var KS=['ink','muted','line','accent','grad','div','rot','surface','ok','bad','bg'];
function tok(){var cs=getComputedStyle(document.documentElement);KS.forEach(function(k){T[k]=cs.getPropertyValue('--'+k).trim()})}
function C(k){return T[k]||k}
function el(tag,cls,html){var e=document.createElement(tag);if(cls)e.className=cls;if(html!=null)e.innerHTML=html;return e}
function fmt(v,d){d=d==null?2:d;var s=(Math.abs(v)<.5*Math.pow(10,-d)?0:v).toFixed(d);return s.replace('-','−').replace('.',',')}
window.fmt=fmt;
function mj(e){if(window.MathJax&&MathJax.typesetPromise)MathJax.typesetPromise([e]).catch(function(){})}

/* ---------- desenho ---------- */
function grade(F,J){
  if(F._g&&F._g.s===F.s)return F._g;
  var nx=60,ny=60,v=[],mn=1e9,mx=-1e9,hx=(J[1]-J[0])/nx,hy=(J[3]-J[2])/ny,a,b,q;
  for(a=0;a<=nx;a++){v[a]=[];for(b=0;b<=ny;b++){q=F.s(J[0]+a*hx,J[2]+b*hy);v[a][b]=q;if(q<mn)mn=q;if(q>mx)mx=q}}
  return F._g={s:F.s,v:v,mn:mn,mx:mx,nx:nx,ny:ny,hx:hx,hy:hy};
}
function contorno(c,G,J,X,Y,lv){
  var v=G.v,p,a,b,e;
  function ed(a0,b0,a1,b1){var A=v[a0][b0],B=v[a1][b1];if((A<lv)!==(B<lv)){var t=(lv-A)/(B-A);
    p.push([X(J[0]+(a0+t*(a1-a0))*G.hx),Y(J[2]+(b0+t*(b1-b0))*G.hy)])}}
  c.beginPath();
  for(a=0;a<G.nx;a++)for(b=0;b<G.ny;b++){p=[];ed(a,b,a+1,b);ed(a+1,b,a+1,b+1);ed(a+1,b+1,a,b+1);ed(a,b+1,a,b);
    for(e=0;e+1<p.length;e+=2){c.moveTo(p[e][0],p[e][1]);c.lineTo(p[e+1][0],p[e+1][1])}}
  c.stroke();
}
function setaPx(c,x0,y0,x1,y1,w,col,head){
  c.strokeStyle=col;c.fillStyle=col;c.lineWidth=w;c.lineCap='round';c.beginPath();c.moveTo(x0,y0);c.lineTo(x1,y1);c.stroke();
  var a=Math.atan2(y1-y0,x1-x0);c.beginPath();c.moveTo(x1,y1);
  c.lineTo(x1-head*Math.cos(a-.45),y1-head*Math.sin(a-.45));c.lineTo(x1-head*Math.cos(a+.45),y1-head*Math.sin(a+.45));c.closePath();c.fill();
}
function desenha(){
  var F=P&&P.fig;if(!F||!cv)return;
  var bb=cv.getBoundingClientRect(),W=Math.round(bb.width),H=Math.round(bb.height);if(W<30)return;
  var dpr=window.devicePixelRatio||1;if(cv.width!==Math.round(W*dpr)||cv.height!==Math.round(H*dpr)){cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr)}
  var c=cv.getContext('2d');c.setTransform(dpr,0,0,dpr,0,0);c.clearRect(0,0,W,H);
  var J=F.jan||[-3,3,-3,3];
  var X=function(x){return (x-J[0])/(J[1]-J[0])*W},Y=function(y){return (J[3]-y)/(J[3]-J[2])*H},a,b,k;
  var G=F.s?grade(F,J):null;
  if(G){
    var col=C(F.sColor||'grad');
    if(!G.img||G.col!==col){var oc=document.createElement('canvas');oc.width=G.nx+1;oc.height=G.ny+1;var ox=oc.getContext('2d');
      ox.fillStyle=col;ox.fillRect(0,0,1,1);var rgb=ox.getImageData(0,0,1,1).data,im=ox.createImageData(G.nx+1,G.ny+1),o;
      for(a=0;a<=G.nx;a++)for(b=0;b<=G.ny;b++){o=((G.ny-b)*(G.nx+1)+a)*4;im.data[o]=rgb[0];im.data[o+1]=rgb[1];im.data[o+2]=rgb[2];
        im.data[o+3]=255*(.03+.5*(G.v[a][b]-G.mn)/((G.mx-G.mn)||1))}
      ox.putImageData(im,0,0);G.img=oc;G.col=col}
    c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';c.drawImage(G.img,.5,.5,G.nx,G.ny,0,0,W,H);
    c.globalAlpha=.8;c.strokeStyle=col;c.lineWidth=1.1;var Lv=F.levels==null?8:F.levels;
    for(k=1;k<=Lv;k++)contorno(c,G,J,X,Y,G.mn+(G.mx-G.mn)*k/(Lv+1));
    c.globalAlpha=1;
  }
  if(F.grade){c.strokeStyle=C('line');c.lineWidth=1;c.beginPath();
    for(a=Math.ceil(J[0]);a<=J[1];a++){c.moveTo(X(a),0);c.lineTo(X(a),H)}
    for(b=Math.ceil(J[2]);b<=J[3];b++){c.moveTo(0,Y(b));c.lineTo(W,Y(b))}c.stroke()}
  if(F.eixos!==false){c.strokeStyle=C('muted');c.globalAlpha=.55;c.lineWidth=1;c.beginPath();
    c.moveTo(X(0),0);c.lineTo(X(0),H);c.moveTo(0,Y(0));c.lineTo(W,Y(0));c.stroke();c.globalAlpha=1;
    c.fillStyle=C('muted');c.font='12px ui-monospace,Menlo,monospace';c.fillText(F.ex||'x',W-14,Y(0)-7);c.fillText(F.ey||'y',X(0)+7,14)}
  if(F.f){
    var N=F.N||11,sx=(J[1]-J[0])/N,sy=(J[3]-J[2])/N,pts=[],max=0,cell=Math.min(W,H)/N,fc=C(F.fColor||'ink');
    for(a=0;a<N;a++)for(b=0;b<N;b++){var x=J[0]+sx*(a+.5),y=J[2]+sy*(b+.5),w=F.f(x,y),mg=Math.hypot(w[0],w[1]);pts.push([x,y,w,mg]);if(mg>max)max=mg}
    pts.forEach(function(q){if(q[3]<1e-9){c.fillStyle=fc;c.beginPath();c.arc(X(q[0]),Y(q[1]),1.5,0,7);c.fill();return}
      var kk=Math.sqrt(q[3]/max),Ln=cell*(.28+.62*kk),ux=q[2][0]/q[3],uy=q[2][1]/q[3],cx=X(q[0]),cy=Y(q[1]);
      c.globalAlpha=.35+.6*kk;setaPx(c,cx-ux*Ln/2,cy+uy*Ln/2,cx+ux*Ln/2,cy-uy*Ln/2,1.5,fc,Math.max(4,cell*.14));c.globalAlpha=1});
  }
  var g={c:c,W:W,H:H,T:T,st:st,X:X,Y:Y,
    seta:function(x0,y0,x1,y1,cor,w){setaPx(c,X(x0),Y(y0),X(x1),Y(y1),w||3,C(cor||'accent'),Math.max(8,(w||3)*3.2))},
    ponto:function(x,y,cor,rot){c.fillStyle=C(cor||'accent');c.beginPath();c.arc(X(x),Y(y),6,0,7);c.fill();c.strokeStyle=C('surface');c.lineWidth=2;c.stroke();
      if(rot)g.texto(x,y,rot,cor,15,12,-10)},
    texto:function(x,y,s,cor,px,dx,dy){c.font='600 '+(px||14)+'px "Space Grotesk",system-ui,sans-serif';var tx=X(x)+(dx||0),ty=Y(y)+(dy||0);
      c.lineWidth=4;c.strokeStyle=C('surface');c.lineJoin='round';c.strokeText(s,tx,ty);c.fillStyle=C(cor||'ink');c.fillText(s,tx,ty)},
    linha:function(ps,cor,w,tr){c.strokeStyle=C(cor||'ink');c.lineWidth=w||2;c.setLineDash(tr||[]);c.beginPath();
      ps.forEach(function(p,n){n?c.lineTo(X(p[0]),Y(p[1])):c.moveTo(X(p[0]),Y(p[1]))});c.stroke();c.setLineDash([])},
    curva:function(fn,cor,w,x0,x1){var ps=[],n=240;x0=x0==null?J[0]:x0;x1=x1==null?J[1]:x1;for(var q=0;q<=n;q++){var xx=x0+(x1-x0)*q/n;ps.push([xx,fn(xx)])}g.linha(ps,cor,w)},
    circ:function(x,y,r,cor,tr,fill){c.setLineDash(tr||[]);c.strokeStyle=C(cor||'ink');c.lineWidth=2;c.beginPath();c.arc(X(x),Y(y),r,0,7);
      if(fill){c.fillStyle=C(fill);c.fill()}c.stroke();c.setLineDash([])},
    nivel:function(lv,cor,w){if(!G)return;c.strokeStyle=C(cor||'ink');c.lineWidth=w||2.5;contorno(c,G,J,X,Y,lv)}
  };
  if(F.extra)F.extra(g);
  if(st.p&&F.arrasta){c.fillStyle=C('surface');c.strokeStyle=C(F.pCor||'accent');c.lineWidth=4;c.beginPath();c.arc(X(st.p[0]),Y(st.p[1]),8,0,7);c.fill();c.stroke()}
  if(F.leitura&&D.read){var rs=F.leitura(st)||[];D.read.innerHTML=rs.map(function(r){return '<span>'+r[0]+' <b>'+r[1]+'</b></span>'}).join('')}
}

/* ---------- fluxo ---------- */
function barra(estado,tit,txt){
  D.bar.className='bar'+(estado?' '+estado:'');
  D.fb.innerHTML=tit?'<h4>'+tit+'</h4>'+(txt?'<p>'+txt+'</p>':''):'';
  if(tit)mj(D.fb);
}
function botao(txt,on,fn){D.go.textContent=txt;D.go.disabled=!on;D.go.onclick=fn}
function resolve(ok){
  if(st.fim)return;st.fim=true;st.ok=ok;
  if(P.tipo!=='ver'&&P.tipo!=='deducao'){nq++;if(ok){nok++;seq++}else{seq=0;var ix=L.passos.indexOf(P);if(ix>=0&&errs.indexOf(ix)<0)errs.push(ix);if(!P._rev&&!L.simulado)fila.push(Object.assign({},P,{_rev:true}))}
    if(P._de){var pq=por[P._de]||(por[P._de]=[0,0]);pq[1]++;if(ok)pq[0]++}}
  if(P.guarda&&!caderno.some(function(f){return f.nome===P.guarda.nome})){caderno.push(P.guarda);D.cadn.textContent=caderno.length}
  D.seq.innerHTML=seq>1?'<b>'+seq+'</b> seguidas':'';
  if(P.tipo==='ver'||P.tipo==='deducao')return;
  barra(ok?'ok':'bad',ok?(P.meta?'Achou.':'Isso.'):'Quase.',P.porque||'');
  if(P.conta){var pn=D.stage.querySelector('.panel'),ct=el('div','conta '+(ok?'ok':'bad'),'<span>a conta</span>'+P.conta);pn.appendChild(ct);mj(ct);pn.scrollTop=pn.scrollHeight}
  botao('Continuar',true,prox);desenha();
}
function checaMeta(){if(P.tipo==='meta'&&!st.fim&&P.meta(st))resolve(true)}
function prox(){i++;mostra()}
function mostra(){
  cancelAnimationFrame(raf);
  D.prog.style.width=(100*i/fila.length)+'%';
  if(i>=fila.length)return fim();
  salvaPos();
  P=fila[i];var F=P.fig;
  st={p:F&&F.ponto?F.ponto.slice():null,v:{},t:0,fim:false,ok:false,sel:null,n:1};
  D.stage.innerHTML='';D.stage.className='stage'+(F?'':' solo');cv=null;D.read=null;barra('');
  if(F){
    var col=el('div','figcol'),box=el('div','figbox');box.style.setProperty('--asp',F.asp||1);
    cv=el('canvas','fig'+(F.arrasta?' drag':''));box.appendChild(cv);col.appendChild(box);
    if(F.leitura){D.read=el('div','read');col.appendChild(D.read)}
    (F.controles||[]).forEach(function(k){
      st.v[k.k]=k.v;var r=el('label','ctl','<span>'+k.rot+'</span>'),inp=el('input'),out=el('output');
      inp.type='range';inp.min=k.min;inp.max=k.max;inp.step=k.passo||1;inp.value=k.v;
      var sh=function(){out.textContent=fmt(+inp.value,k.d==null?0:k.d)+(k.un||'')};sh();
      inp.oninput=function(){st.v[k.k]=+inp.value;sh();desenha();checaMeta()};
      r.appendChild(inp);r.appendChild(out);col.appendChild(r)});
    if(F.arrasta){var mv=function(e){if(e.type==='pointermove'&&!e.buttons&&e.pointerType==='mouse')return;
        var b=cv.getBoundingClientRect(),J=F.jan||[-3,3,-3,3];
        st.p=[Math.max(J[0],Math.min(J[1],J[0]+(e.clientX-b.left)/b.width*(J[1]-J[0]))),Math.max(J[2],Math.min(J[3],J[3]-(e.clientY-b.top)/b.height*(J[3]-J[2])))];
        desenha();checaMeta()};
      cv.addEventListener('pointerdown',function(e){cv.setPointerCapture(e.pointerId);mv(e)});cv.addEventListener('pointermove',mv)}
    D.stage.appendChild(col);
  }
  var pn=el('div','panel');D.stage.appendChild(pn);
  var rot=P.rot||{ver:'Observe',meta:'Mexa na figura',escolha:'Preveja',numero:'Calcule',deducao:'De onde vem'}[P.tipo];
  pn.appendChild(el('div','kick',(P._rev?'Revisão · ':'')+rot));
  if(P.dado)pn.appendChild(el('div','dado','<span>dado</span>'+P.dado));
  pn.appendChild(el('div','fala',P.fala));
  if(P.tipo==='escolha'){
    var ops=el('div','ops'+(P.g2?' g2':''));
    P.opcoes.forEach(function(o,n){var b=el('button','op','<span class="k">'+(n+1)+'</span><span>'+o+'</span>');b.type='button';
      b.onclick=function(){if(st.fim)return;st.sel=n;[].forEach.call(ops.children,function(ch,j){ch.setAttribute('aria-pressed',j===n?'true':'false')});botao('Conferir',true,conf)};
      ops.appendChild(b)});
    var conf=function(){var ok=st.sel===P.certa;[].forEach.call(ops.children,function(ch,j){ch.disabled=true;if(j===P.certa)ch.classList.add('certa');else if(j===st.sel)ch.classList.add('errada')});resolve(ok)};
    pn.appendChild(ops);botao('Conferir',false,conf);
  }else if(P.tipo==='numero'){
    var bx=el('div','num'),inp=el('input');inp.type='text';inp.inputMode='decimal';inp.placeholder='?';inp.autocomplete='off';
    bx.appendChild(inp);if(P.un)bx.appendChild(el('span',null,P.un));pn.appendChild(bx);
    var cf=function(){var v=parseFloat(inp.value.replace(',','.').replace('−','-'));if(isNaN(v))return;inp.disabled=true;
      var ok=Math.abs(v-P.resposta)<=(P.tol==null?.01:P.tol);if(!ok)P._txt=inp.value;resolve(ok);
      if(!ok)D.fb.querySelector('h4').textContent='Quase. Resposta: '+fmt(P.resposta,P.d==null?(Number.isInteger(P.resposta)?0:2):P.d)+(P.un?' '+P.un:'')};
    inp.oninput=function(){botao('Conferir',inp.value.trim()!=='',cf)};botao('Conferir',false,cf);
    setTimeout(function(){inp.focus()},50);
  }else if(P.tipo==='deducao'){
    var dd=el('div','ded');pn.appendChild(dd);
    var poe=function(){var l=P.linhas[st.n-1],ln=el('div','ln nova','<div class="eq">'+l.eq+'</div>'+(l.por?'<div class="por">'+l.por+'</div>':''));
      [].forEach.call(dd.children,function(ch){ch.classList.remove('nova')});dd.appendChild(ln);mj(ln);pn.scrollTop=pn.scrollHeight;desenha();
      if(st.n>=P.linhas.length){resolve(true);botao('Continuar',true,prox)}else botao('Próximo passo',true,function(){st.n++;poe()})};
    poe();
  }else if(P.tipo==='meta'){
    botao('Continuar',false,prox);if(P.dica)barra('','',''),D.fb.innerHTML='<p style="color:var(--muted)">'+P.dica+'</p>';
  }else{botao('Continuar',true,function(){resolve(true);prox()})}
  mj(pn);
  desenha();
  if(F&&F.anima&&!matchMedia('(prefers-reduced-motion: reduce)').matches){t0=performance.now();
    var lp=function(now){st.t=(now-t0)/1000;desenha();raf=requestAnimationFrame(lp)};raf=requestAnimationFrame(lp)}
}
function fxHtml(){return caderno.map(function(f){return '<div class="fx"><div class="n">'+f.nome+'</div>'+f.tex+(f.nota?'<div class="nt">'+f.nota+'</div>':'')+'</div>'}).join('')||'<p style="color:var(--muted)">Vazio por enquanto. As fórmulas entram aqui conforme você as descobre.</p>'}
function fimSim(){
  var min=Math.max(1,Math.round((Date.now()-ini)/60000)),pct=nq?Math.round(100*nok/nq):0;
  try{if(retoma){localStorage.removeItem(chave()+':pick');localStorage.setItem(chave(),JSON.stringify({ok:nok,q:nq,t:Date.now(),sim:1,por:por,min:min}))}}catch(e){}
  var fracos=[],linhas=(L.grupos||[]).filter(function(g){return por[g[0]]}).map(function(g){var r=por[g[0]],f=r[0]/r[1]<.7;if(f)fracos.push(g[0]);
    return '<div class="sr'+(f?' bad':'')+'"><span>'+g[0]+'</span><div class="pg"><i style="width:'+(100*r[0]/r[1])+'%"></i></div><b>'+r[0]+'/'+r[1]+'</b>'+(f?'<a href="'+g[1]+'">rever</a>':'<em>ok</em>')+'</div>'}).join('');
  cv=null;D.stage.className='stage';barra('');
  D.stage.innerHTML='<div class="fim"><div class="kick">Simulado concluído</div><h2>'+L.titulo+'</h2>'+
    '<div class="pl"><div><b>'+nok+'/'+nq+'</b>acertos</div><div><b>'+pct+'%</b>aproveitamento</div><div><b>'+min+' min</b>tempo</div></div>'+
    '<div class="simr">'+linhas+'</div><p class="simv">'+(fracos.length?'Rever antes da prova: <b>'+fracos.join(', ')+'</b>.':'Nada abaixo de 70%. Cada simulado sorteia questões novas, vale repetir.')+'</p>'+
    '<p><a class="volta" href="../index.html">← Trilha com todas as lições</a></p></div>';
  botao('Novo simulado',true,function(){location.href=location.pathname});
}
function fim(){
  if(retoma){try{localStorage.removeItem(chave()+':pos')}catch(e){}}
  try{if(location.hash!=='#fim'){var old=JSON.parse(localStorage.getItem(chave())||'null');
    localStorage.setItem(chave(),JSON.stringify(soErros&&old?Object.assign(old,{err:errs,t:Date.now()}):{ok:nok,q:nq,t:Date.now(),err:errs}))}}catch(e){}
  if(L.simulado)return fimSim();
  cv=null;D.stage.className='stage';barra('');
  D.stage.innerHTML='<div class="fim"><div class="kick">'+(soErros?'Treino de erros concluído'+(errs.length?' · ainda '+errs.length+' para rever':' · tudo certo agora'):'Lição concluída')+'</div><h2>'+L.titulo+'</h2>'+
    '<div class="pl"><div><b>'+nok+'/'+nq+'</b>acertos de primeira</div><div><b>'+caderno.length+'</b>fórmulas no caderno</div></div>'+
    '<div class="fxs">'+fxHtml()+'</div><p><a class="volta" href="../index.html">← Trilha com todas as lições</a></p></div>';
  mj(D.stage);
  if(L.proxima)botao('Próxima lição',true,function(){location.href=L.proxima});
  else botao('Refazer',true,function(){location.reload()});
}
window.Licao=function(def){
  L=def;fila=def.passos.slice();document.title=def.titulo;
  var app=el('div','app');if(def.cor)app.style.setProperty('--cor','var(--'+def.cor+')');
  app.innerHTML='<div class="top"><a class="ic" href="../index.html" title="Trilha" aria-label="Voltar para a trilha">⌂</a><button class="ic" id="bk" title="Voltar um passo" aria-label="Voltar um passo">←</button><div class="prog"><i></i></div>'+
    '<div class="seq"></div><button class="cad" id="cd">Caderno <b>0</b></button></div><div class="stage"></div>'+
    '<div class="bar"><div class="in"><div class="fb"></div><button class="go"></button></div></div><aside class="gav"></aside>';
  document.body.appendChild(app);
  D={stage:app.querySelector('.stage'),bar:app.querySelector('.bar'),fb:app.querySelector('.fb'),go:app.querySelector('.go'),
     prog:app.querySelector('.prog i'),seq:app.querySelector('.seq'),cadn:app.querySelector('#cd b'),gav:app.querySelector('.gav')};
  app.querySelector('#bk').onclick=function(){if(i>0){i--;mostra()}};
  app.querySelector('#cd').onclick=function(){var on=D.gav.classList.toggle('on');if(on){D.gav.innerHTML='<h3>Caderno de fórmulas</h3>'+fxHtml();mj(D.gav)}};
  D.stage.addEventListener('pointerdown',function(){D.gav.classList.remove('on')});
  document.addEventListener('keydown',function(e){
    if(e.key==='Enter'&&!D.go.disabled){e.preventDefault();D.go.click()}
    else if(e.key==='Escape')D.gav.classList.remove('on')
    else if(P&&P.tipo==='escolha'&&!st.fim&&/^[1-9]$/.test(e.key)){var b=D.stage.querySelectorAll('.op')[+e.key-1];if(b)b.click()}
  });
  tok();
  ini=Date.now();if(!location.hash||location.hash==='#'){retoma=true;lePos()}
  if(location.hash==='#erros'){try{var o=JSON.parse(localStorage.getItem(chave())||'null'),fe=((o&&o.err)||[]).map(function(x){return def.passos[x]}).filter(Boolean);if(fe.length){fila=fe;soErros=true}}catch(e){}}
  var h=parseInt(location.hash.slice(1),10);if(h>0&&h<=fila.length)i=h-1;
  if(location.hash==='#fim'){fila.forEach(function(q){if(q.guarda)caderno.push(q.guarda)});D.cadn.textContent=caderno.length;i=fila.length}
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change',function(){tok();desenha()});
  window.addEventListener('resize',desenha);
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(desenha);
  mostra();
  if(/^#\d+r$/.test(location.hash)&&P){if(P.tipo==='deducao'){var g=0;while(st.n<P.linhas.length&&g++<50)D.go.click()}else if(P.tipo!=='ver'){nq--;resolve(true)}}
};
})();

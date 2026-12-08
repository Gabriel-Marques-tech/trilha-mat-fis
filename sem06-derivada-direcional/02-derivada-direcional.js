// Sem06 · Lição 2 · Derivada direcional
(function(){
var R=Math.PI/180;
function lado(g){var c=g.c,x=g.X(3);c.fillStyle=g.T.surface;c.fillRect(x,0,g.W-x,g.H);c.strokeStyle=g.T.line;c.lineWidth=2;c.beginPath();c.moveTo(x,0);c.lineTo(x,g.H);c.stroke()}
function tx(g,x,y,s,cor,px,al){g.c.textAlign=al||'left';g.texto(x,y,s,cor,px||14);g.c.textAlign='left'}

var f=function(x,y){return x*x+2*y*y}, fC=function(x,y){x=Math.min(x,3);return x*x+2*y*y};
var P=[1.5,1], G=[3,4], U=[.8,.6];           // f(P)=4,25  ∇f(P)=(3,4)  ∇f·U=4,8
var f3=function(x,y){return 3*x*x*y};
var placa=function(x,y){return 60/(1+x*x+2*y*y)};
function tom(d){return Math.abs(d)<.1?'muted':(d>0?'ok':'bad')}

// mapa com seta giratória + fatia do terreno ao longo da seta
function giroFatia(g){
  var a=g.st.v.ang*R,u=[Math.cos(a),Math.sin(a)],d=G[0]*u[0]+G[1]*u[1],q=u[0]*u[0]+2*u[1]*u[1],cor=tom(d);
  var X=function(t){return 6+1.9*t},Y=function(h){return -.5+.3*h},ps=[],t;
  g.linha([[-3,0],[3,0]],'muted',1);g.linha([[0,-3],[0,3]],'muted',1);
  g.nivel(4.25,'ink',2);
  g.linha([[P[0]-1.2*u[0],P[1]-1.2*u[1]],[P[0]+1.2*u[0],P[1]+1.2*u[1]]],'ink',2,[6,5]);
  g.seta(P[0],P[1],P[0]+u[0]*1.2,P[1]+u[1]*1.2,cor,3.5);g.ponto(P[0],P[1],'ink','P');
  lado(g);
  for(t=-1.2;t<=1.201;t+=.05)ps.push([X(t),Y(d*t+q*t*t)]);
  g.linha([[X(-1.2),Y(0)],[X(1.2),Y(0)]],'muted',1.5,[5,5]);
  g.linha(ps,'ink',3);
  g.linha([[X(-.7),Y(-.7*d)],[X(.7),Y(.7*d)]],cor,4);
  g.ponto(X(0),Y(0),'ink','');g.texto(X(0),Y(0),'P','ink',15,-20,-10);
  tx(g,3.3,2.6,'fatia do terreno ao longo da seta','muted',14);
  tx(g,3.3,2.15,'inclinação em P: '+fmt(d),cor,16);
  tx(g,3.3,-2.75,'← para trás','muted',13);tx(g,8.75,-2.75,'para a frente →','muted',13,'right');
}
var leGiro=function(st){var a=st.v.ang*R,u=[Math.cos(a),Math.sin(a)];
  return[['û','('+fmt(u[0])+' ; '+fmt(u[1])+')'],['inclinação nessa direção',fmt(G[0]*u[0]+G[1]*u[1])]]};

// definição: passo t encolhendo ao longo de U
var TS=[1,.5,.2,.1,.05,.01];
function hU(t){return 4.8*t+1.36*t*t}
function defFig(g){
  var t=TS[g.st.v.k],Q=[P[0]+t*U[0],P[1]+t*U[1]],qo=hU(t)/t,ps=[],s;
  var X=function(s){return 3+2.5*(.12+.68*s)},Y=function(h){return 2.5*(.16+.09*h)};
  g.nivel(4.25,'ink',1.5);
  g.linha([[P[0]-.5*U[0],P[1]-.5*U[1]],[P[0]+1.5*U[0],P[1]+1.5*U[1]]],'ink',2,[6,5]);
  if(t>.06)g.seta(P[0],P[1],Q[0],Q[1],'accent',4);
  g.ponto(Q[0],Q[1],'accent',t>=.2?'Q':'');g.ponto(P[0],P[1],'ink','P');
  lado(g);
  for(s=-.12;s<=1.201;s+=.03)ps.push([X(s),Y(hU(s))]);
  g.linha([[X(-.12),Y(0)],[X(1.2),Y(0)]],'muted',1.5,[5,5]);
  g.linha(ps,'ink',3);
  if(g.st.fim)g.linha([[X(-.12),Y(-.12*4.8)],[X(1.2),Y(1.2*4.8)]],'ok',2.5,[7,5]);
  g.linha([[X(-.12),Y(-.12*qo)],[X(1.2),Y(1.2*qo)]],'accent',3);
  g.ponto(X(t),Y(hU(t)),'accent',t>=.2?'Q':'');g.ponto(X(0),Y(0),'ink','P');
  tx(g,3.12,2.33,'fatia ao longo de û','muted',14);
  tx(g,3.12,2.13,'inclinação da corda PQ: '+fmt(qo,3),'accent',15);
  if(g.st.fim)tx(g,5.4,.08,'tangente em P: 4,8','ok',15,'right');
}

// mesma direção, tamanhos diferentes
function versFig(kfix){return function(g){
  var k=kfix||g.st.v.k,ps=[],a;
  for(a=0;a<=360;a+=6)ps.push([P[0]+Math.cos(a*R),P[1]+Math.sin(a*R)]);
  g.linha(ps,'muted',1.5,[5,5]);g.texto(P[0],P[1]-1,'círculo de 1 m','muted',13,-44,18);
  g.linha([[P[0]-1.5*U[0],P[1]-1.5*U[1]],[P[0]+3.4*U[0],P[1]+3.4*U[1]]],'ink',1.5,[6,5]);
  g.seta(P[0],P[1],P[0]+k*U[0],P[1]+k*U[1],'accent',5);
  g.texto(P[0]+k*U[0],P[1]+k*U[1],'v','accent',18,-26,-8);
  if(kfix){g.seta(P[0],P[1],P[0]+U[0],P[1]+U[1],'ok',5);g.texto(P[0]+U[0],P[1]+U[1],'û','ok',18,10,16)}
  g.ponto(P[0],P[1],'ink','P')}}

function vetFig(g){
  var ps=[],a;for(a=0;a<=360;a+=6)ps.push([Math.cos(a*R),Math.sin(a*R)]);
  g.linha(ps,'muted',1.5,[5,5]);
  g.seta(0,0,3,-4,g.st.fim?'muted':'accent',4);g.texto(3,-4,'v = (3, −4)',g.st.fim?'muted':'accent',15,10,4);
  if(g.st.fim){g.seta(0,0,.6,-.8,'ok',5);g.texto(.6,-.8,'versor (0,6 ; −0,8)','ok',15,12,2)}
  g.texto(1,0,'círculo de raio 1','muted',13,8,-10);
}

function desce(g){
  var ps=[],x;for(x=3.2;x<=6.5;x+=.05)ps.push([x,4-2*(x-4)+.25*(x-4)*(x-4)]);
  g.linha(ps,'ink',3.5);
  g.linha([[3.3,5.4],[5.6,.8]],'bad',2.5,[7,5]);
  g.linha([[4,4],[5,4]],'accent',3);g.linha([[5,4],[5,2]],'bad',3);
  tx(g,4.5,4.2,'anda 1','accent',15,'center');tx(g,5.15,2.9,'cai 2','bad',15);
  g.ponto(4,4,'ink','P');
  g.seta(6.3,5.3,8.3,5.3,'accent',3);tx(g,7.3,5.55,'direção û','accent',14,'center');
}

Licao({
titulo:'Derivada direcional',cor:'accent',proxima:'03-direcoes-taxas-extremas.html',
passos:[
{tipo:'ver',
 dado:'$f(x,y)=x^2+2y^2,\\quad P=(1{,}5\\,;\\,1)$',
 fala:'Cada direção saindo de $P$ tem a sua ladeira. <small>Gire a seta. À direita está o terreno cortado ao longo dela: sobe, desce ou fica plano.</small>',
 fig:{s:fC,levels:8,jan:[-3,9,-3,3],asp:2,eixos:false,controles:[{k:'ang',rot:'direção',min:0,max:360,passo:5,v:20,un:'°'}],extra:giroFatia,
  leitura:function(st){var a=st.v.ang*R;return[['inclinação nessa direção',fmt(3*Math.cos(a)+4*Math.sin(a))]]}}},

{tipo:'escolha',
 dado:'Em $P$:$\\quad\\dfrac{\\partial f}{\\partial x}=3\\qquad\\dfrac{\\partial f}{\\partial y}=4$',
 fala:'Andando na diagonal $(1,1)$, quanto $f$ sobe <b>por metro</b>?',g2:true,
 fig:{s:f,levels:8,extra:function(g){var e=g.st.fim,q=Math.SQRT1_2;
   g.seta(P[0],P[1],P[0]+1,P[1]+1,e?'muted':'accent',4);g.texto(P[0]+1,P[1]+1,e?'(1, 1): mede 1,41 m':'(1, 1)',e?'muted':'accent',15,e?-150:-40,-12);
   if(e){g.seta(P[0],P[1],P[0]+q,P[1]+q,'ok',5);g.texto(P[0]+q,P[1]+q,'1 m','ok',15,12,8)}
   g.ponto(P[0],P[1],'ink','P')}},
 opcoes:['$7$','$3{,}5$','$\\dfrac{7}{\\sqrt2}\\approx4{,}95$','$5$'],certa:2,
 porque:'O vetor $(1,1)$ mede $\\sqrt2\\approx1{,}41$ m. A soma $3+4=7$ é a subida em 1,41 m, não em 1 m.',
 conta:'$$\\underbrace{3\\cdot1+4\\cdot1}_{7\\ \\text{em}\\ \\sqrt2\\ \\text{metros}}\\ \\div\\ \\underbrace{\\sqrt{1^2+1^2}}_{\\sqrt2}=\\frac{7}{\\sqrt2}\\approx4{,}95$$'},

{tipo:'meta',rot:'De onde vem · 1',
 dado:'$f=x^2+2y^2,\\quad P=(1{,}5\\,;\\,1),\\quad\\hat u=(0{,}8\\,;\\,0{,}6)$',
 fala:'Ande $t$ metros de $P$ até $Q$ e divida a subida por $t$. Encolha o passo até o fim.',
 fig:{s:fC,levels:10,jan:[.5,5.5,0,2.5],asp:2,eixos:false,controles:[{k:'k',rot:'encolher o passo',min:0,max:5,passo:1,v:0}],extra:defFig,
  leitura:function(st){var t=TS[st.v.k];return[['passo t',fmt(t,2)],['subida f(Q) − f(P)',fmt(hU(t),4)],['subida ÷ t',fmt(hU(t)/t,3)]]}},
 meta:function(st){return st.v.k>=5},
 porque:'O quociente para de mudar e encosta em $4{,}8$. Esse limite é a derivada direcional: a inclinação da fatia em $P$.',
 conta:'$$\\frac{f(Q)-f(P)}{t}:\\quad6{,}16\\ \\to\\ 5{,}48\\ \\to\\ 4{,}94\\ \\to\\ 4{,}81\\ \\to\\ 4{,}8$$',
 guarda:{nome:'Definição',tex:'$$D_{\\hat u}f(P)=\\lim_{t\\to0}\\frac{f(P+t\\,\\hat u)-f(P)}{t}$$',nota:'Anda $t$ na reta $P+t\\,\\hat u$, mede a subida, divide por $t$.'}},

{tipo:'deducao',rot:'De onde vem · 2',
 dado:'$P=(1{,}5\\,;\\,1),\\quad\\nabla f(P)=(3,\\,4),\\quad\\hat u=(0{,}8\\,;\\,0{,}6)$',
 fala:'O mesmo limite, sem precisar de limite.',
 fig:{s:f,levels:9,jan:[.2,3,-.4,2.4],eixos:false,extra:function(g){var n=g.st.n;
   g.seta(1.5,1,2.3,1.6,'ink',4);g.texto(2.3,1.6,'û','ink',17,8,-6);
   if(n>=3){g.seta(1.5,1,2.3,1,'accent',3.5);g.seta(2.3,1,2.3,1.6,'div',3.5);
     g.texto(1.9,1,'u₁ = 0,8','accent',15,-30,22);g.texto(2.3,1.3,'u₂ = 0,6','div',15,10,5)}
   if(n>=4){g.seta(1.5,1,1.5+3*.28,1+4*.28,'grad',5);g.texto(1.5+3*.28,1+4*.28,'∇f = (3, 4)','grad',15,-104,0)}
   g.ponto(1.5,1,'ink','P')}},
 linhas:[
  {eq:'$$\\frac{f(Q)-f(P)}{t}\\ \\xrightarrow{\\ t\\to0\\ }\\ 4{,}8$$',por:'O que você fez: andou $t$ na direção $\\hat u=(0{,}8;\\,0{,}6)$, mediu a subida, dividiu e encolheu o passo.'},
  {eq:'$$D_{\\hat u}f(P)=\\lim_{t\\to0}\\frac{f(P+t\\,\\hat u)-f(P)}{t}$$',por:'Esse limite é a definição. É a derivada comum de $g(t)=f(x_0+t\\,u_1,\\ y_0+t\\,u_2)$ em $t=0$.'},
  {eq:'$$g\'(t)=\\frac{\\partial f}{\\partial x}\\cdot\\underbrace{\\frac{dx}{dt}}_{u_1}+\\frac{\\partial f}{\\partial y}\\cdot\\underbrace{\\frac{dy}{dt}}_{u_2}$$',por:'Regra da cadeia: $f$ muda porque $x$ muda e porque $y$ muda. A cada metro andado, $x$ avança $u_1$ e $y$ avança $u_2$.'},
  {eq:'$$D_{\\hat u}f=\\frac{\\partial f}{\\partial x}\\,u_1+\\frac{\\partial f}{\\partial y}\\,u_2=\\nabla f\\cdot\\hat u$$',por:'Par com par e soma: é o produto escalar do gradiente com o versor da direção.'},
  {eq:'$$(3,\\,4)\\cdot(0{,}8;\\,0{,}6)=2{,}4+2{,}4=4{,}8$$',por:'Bate com o limite da tela anterior.'}],
 guarda:{nome:'Derivada direcional',tex:'$$D_{\\hat u}f=\\nabla f\\cdot\\hat u$$',nota:'Taxa de variação de $f$ por metro andado na direção do versor $\\hat u$. Vale igual em 3 variáveis.'}},

{tipo:'meta',rot:'De onde vem · por que versor',
 dado:'$\\nabla f(P)=(3,\\,4),\\quad\\vec v=k\\cdot(0{,}8\\,;\\,0{,}6)$',
 fala:'A direção não muda, só o tamanho do vetor. Dobre o tamanho: deixe $\\|\\vec v\\|=2$.',
 fig:{s:f,levels:9,jan:[-.5,4.5,-1,4],controles:[{k:'k',rot:'tamanho de v',min:.5,max:3,passo:.5,v:1,d:1}],extra:versFig(0),
  leitura:function(st){var k=st.v.k;return[['v','('+fmt(.8*k,1)+' ; '+fmt(.6*k,1)+')'],['‖v‖',fmt(k,1)],['∇f·v',fmt(4.8*k,1)],['∇f·v ÷ ‖v‖','4,8']]}},
 meta:function(st){return st.v.k===2},
 porque:'A conta $\\nabla f\\cdot\\vec v$ dobrou, mas a ladeira é a mesma: inclinação não pode depender do tamanho da seta. Dividindo por $\\|\\vec v\\|$ ela volta para $4{,}8$.',
 conta:'$$\\nabla f\\cdot\\vec v=(3,4)\\cdot(1{,}6;\\,1{,}2)=4{,}8+4{,}8=9{,}6$$$$\\frac{9{,}6}{\\|\\vec v\\|}=\\frac{9{,}6}{2}=4{,}8$$'},

{tipo:'deducao',rot:'De onde vem · normalizar',
 dado:'$\\nabla f(P)=(3,\\,4),\\quad\\vec v=(1{,}6\\,;\\,1{,}2),\\quad\\|\\vec v\\|=2$',
 fala:'Por isso a fórmula exige vetor de módulo 1.',
 fig:{s:f,levels:9,jan:[-.5,4.5,-1,4],extra:versFig(2)},
 linhas:[
  {eq:'$$\\underbrace{(3,4)\\cdot(1{,}6;\\,1{,}2)}_{9{,}6}=2\\cdot\\underbrace{(3,4)\\cdot(0{,}8;\\,0{,}6)}_{4{,}8}$$',por:'O que você viu: vetor com o dobro do tamanho, resultado em dobro.'},
  {eq:'$$\\nabla f\\cdot\\vec v=\\|\\vec v\\|\\,(\\nabla f\\cdot\\hat u)$$',por:'Todo vetor é tamanho vezes versor, $\\vec v=\\|\\vec v\\|\\,\\hat u$. O tamanho sai multiplicando a conta.'},
  {eq:'$$\\hat u=\\frac{\\vec v}{\\|\\vec v\\|}$$',por:'Inclinação é subida por metro. Para a conta sair por metro, o vetor tem que medir 1: divida pelo módulo antes.'},
  {eq:'$$D_{\\vec v}f=\\nabla f\\cdot\\frac{\\vec v}{\\|\\vec v\\|}$$',por:'Receita de prova: gradiente no ponto, normaliza a direção, produto escalar.'}],
 guarda:{nome:'Versor',tex:'$$\\hat u=\\frac{\\vec v}{\\|\\vec v\\|}$$',nota:'Vetor unitário (módulo 1). Normalize SEMPRE antes do produto escalar.'}},

{tipo:'escolha',rot:'Treino · normalizar',
 dado:'$\\vec v=(3,\\,-4)$',
 fala:'Qual é o versor de $\\vec v$?',g2:true,
 fig:{jan:[-2,6,-6,2],grade:true,extra:vetFig},
 opcoes:['$(3,\\,-4)$','$\\left(\\tfrac{3}{7},\\,-\\tfrac{4}{7}\\right)$','$(0{,}6\\,;\\,-0{,}8)$','$(0{,}75\\,;\\,-1)$'],certa:2,
 porque:'Divide cada componente pelo módulo, que é a raiz da soma dos quadrados (não a soma das componentes).',
 conta:'$$\\|\\vec v\\|=\\sqrt{3^2+(-4)^2}=\\sqrt{25}=5$$$$\\hat v=\\left(\\frac{3}{5},\\,\\frac{-4}{5}\\right)=(0{,}6;\\,-0{,}8)$$'},

{tipo:'meta',rot:'Teste a dedução',
 dado:'$f=x^2+2y^2,\\quad P=(1{,}5\\,;\\,1),\\quad\\nabla f(P)=(3,\\,4)$',
 fala:'Aponte a seta na direção do eixo $y$ (90°) e leia a inclinação.',
 fig:{s:fC,levels:8,jan:[-3,9,-3,3],asp:2,eixos:false,controles:[{k:'ang',rot:'direção',min:0,max:360,passo:5,v:20,un:'°'}],extra:giroFatia,leitura:leGiro},
 meta:function(st){return st.v.ang===90},
 porque:'Com $\\hat u=(0,1)$ sobra só a parcial em $y$. Derivada parcial é a derivada direcional na direção do eixo.',
 conta:'$$D_{\\hat u}f=(3,\\,4)\\cdot(0,\\,1)=3\\cdot0+4\\cdot1=4=\\frac{\\partial f}{\\partial y}$$'},

{tipo:'escolha',rot:'Na prova · função da Atividade 2',
 dado:'$f=3x^2y,\\quad\\nabla f(1,2)=(12,\\,3),\\quad\\vec v=(3,\\,4)$',
 fala:'Quanto vale a derivada direcional de $f$ em $(1,2)$ na direção de $\\vec v$?',g2:true,
 fig:{s:f3,levels:9,jan:[-1,3,0,4],extra:function(g){
   g.seta(1,2,1+12*.12,2+3*.12,'grad',5);g.texto(2.44,2.36,'∇f','grad',17,6,16);
   g.seta(1,2,1.6,2.8,'accent',4);g.texto(1.6,2.8,g.st.fim?'v̂ = (0,6 ; 0,8)':'direção de v','accent',15,8,-8);
   g.ponto(1,2,'ink','')}},
 opcoes:['$48$','$9{,}6$','$15$','$(7{,}2\\,;\\,2{,}4)$'],certa:1,
 porque:'$48$ é a conta sem normalizar. Como $\\|\\vec v\\|=5$, falta dividir por 5. E a resposta é um número, não um vetor.',
 conta:'$$\\hat v=\\frac{(3,\\,4)}{\\sqrt{9+16}}=(0{,}6;\\,0{,}8)\\qquad D_{\\vec v}f=\\underbrace{12\\cdot0{,}6}_{7{,}2}+\\underbrace{3\\cdot0{,}8}_{2{,}4}=9{,}6$$'},

{tipo:'escolha',rot:'Na prova · Atividade 5a dos slides · passo 1',
 dado:'$V=5x^2-3xy+xyz,\\quad\\nabla V(3,4,5)=(38,\\,6,\\,12)$<br>$\\vec v=\\vec i+\\vec j-\\vec k=(1,\\,1,\\,-1)$',
 fala:'Antes do produto escalar: qual é o versor de $\\vec v$?',
 opcoes:['$(1,\\,1,\\,-1)$','$\\left(\\tfrac{1}{\\sqrt3},\\,\\tfrac{1}{\\sqrt3},\\,-\\tfrac{1}{\\sqrt3}\\right)$','$\\left(\\tfrac13,\\,\\tfrac13,\\,-\\tfrac13\\right)$','$\\left(\\tfrac{1}{\\sqrt2},\\,\\tfrac{1}{\\sqrt2},\\,-\\tfrac{1}{\\sqrt2}\\right)$'],certa:1,g2:true,
 porque:'São três componentes, cada uma com quadrado 1. O sinal de menos some no quadrado.',
 conta:'$$\\|\\vec v\\|=\\sqrt{1^2+1^2+(-1)^2}=\\sqrt3\\qquad\\hat v=\\frac{(1,\\,1,\\,-1)}{\\sqrt3}$$'},

{tipo:'numero',rot:'Na prova · Atividade 5a dos slides · passo 2',
 dado:'$\\nabla V(P)=(38,\\,6,\\,12),\\quad\\vec v=(1,\\,1,\\,-1),\\quad\\|\\vec v\\|=\\sqrt3$',
 fala:'Quanto vale $\\nabla V\\cdot\\vec v$, ainda sem dividir por $\\sqrt3$?',
 resposta:32,porque:'Par com par e soma. O terceiro par entra negativo.',
 conta:'$$\\nabla V\\cdot\\vec v=\\underbrace{38\\cdot1}_{38}+\\underbrace{6\\cdot1}_{6}+\\underbrace{12\\cdot(-1)}_{-12}=32$$'},

{tipo:'escolha',rot:'Na prova · Atividade 5a dos slides · passo 3',
 dado:'$\\nabla V\\cdot\\vec v=32,\\quad\\|\\vec v\\|=\\sqrt3$',
 fala:'Qual é a taxa de variação do potencial em $P$ na direção de $\\vec v$?',g2:true,
 opcoes:['$32$ V/m','$\\dfrac{32}{3}\\approx10{,}7$ V/m','$\\dfrac{56}{\\sqrt3}\\approx32{,}3$ V/m','$\\dfrac{32}{\\sqrt3}\\approx18{,}5$ V/m'],certa:3,
 porque:'$32$ é a resposta de quem esqueceu de normalizar. Divide pelo módulo $\\sqrt3$, não por 3.',
 conta:'$$D_{\\vec v}V=\\nabla V\\cdot\\hat v=\\frac{32}{\\sqrt3}\\approx\\frac{32}{1{,}73}\\approx18{,}5\\ \\text{V/m}$$'},

{tipo:'escolha',rot:'Na prova · Atividade 6b dos slides',
 dado:'$f=x\\,\\text{sen}(yz),\\quad\\nabla f(1,3,0)=(0,\\,0,\\,3)$<br>$\\vec v=\\vec i+2\\vec j-\\vec k=(1,\\,2,\\,-1)$',
 fala:'Quanto vale a derivada direcional de $f$ em $(1,3,0)$ na direção de $\\vec v$?',g2:true,
 opcoes:['$-3$','$-\\dfrac{\\sqrt6}{2}$','$\\dfrac{\\sqrt6}{2}$','$-\\dfrac12$'],certa:1,
 porque:'Deu negativo: nessa direção $f$ diminui. O $-3$ é a conta sem dividir por $\\|\\vec v\\|=\\sqrt6$.',
 conta:'$$\\|\\vec v\\|=\\sqrt{1+4+1}=\\sqrt6$$$$D_{\\vec v}f=\\frac{0\\cdot1+0\\cdot2+3\\cdot(-1)}{\\sqrt6}=\\frac{-3}{\\sqrt6}=-\\frac{3\\sqrt6}{6}=-\\frac{\\sqrt6}{2}$$'},

{tipo:'numero',rot:'Na prova · Atividade 7e dos slides',
 dado:'$T=\\dfrac{60}{1+x^2+2y^2},\\quad\\vec v=(1,\\,-1)$<br>$\\nabla T(2,1)=\\left(-\\dfrac{240}{49},\\,-\\dfrac{240}{49}\\right)$',
 fala:'Quanto vale $D_{\\vec v}T$ em $P=(2,1)$?',un:'°C/m',
 fig:{s:placa,levels:8,extra:function(g){var q=Math.SQRT1_2;
   g.nivel(60/7,'ink',2);
   g.seta(2,1,2-q*1.2,1-q*1.2,'grad',5);g.texto(2-q*1.2,1-q*1.2,'∇T','grad',17,-36,18);
   g.seta(2,1,2+q*1.1,1-q*1.1,'accent',4);g.texto(2+q*1.1,1-q*1.1,'v','accent',17,-4,22);
   g.ponto(2,1,'ink','P');
   if(g.st.fim)g.texto(2,1,'90°','ink',14,-8,34)}},
 resposta:0,porque:'$\\vec v$ é perpendicular a $\\nabla T$: você anda sobre a isoterma (curva de nível) e a temperatura não muda.',
 conta:'$$\\hat v=\\left(\\frac{1}{\\sqrt2},\\,-\\frac{1}{\\sqrt2}\\right)\\qquad D_{\\vec v}T=-\\frac{240}{49\\sqrt2}+\\frac{240}{49\\sqrt2}=0$$'},

{tipo:'escolha',rot:'Leitura do resultado',
 dado:'$D_{\\hat u}f(P)=-2$',
 fala:'O que esse número diz?',
 fig:{jan:[2,9,0,6],asp:1.17,eixos:false,extra:desce},
 opcoes:['Andando 1 m na direção $\\hat u$, $f$ cai cerca de 2','O valor de $f$ em $P$ é $-2$','Conta errada: taxa não pode ser negativa','$f$ cai 2 por metro em qualquer direção'],certa:0,
 porque:'É uma taxa, por metro, e vale só para aquela direção. Sinal negativo quer dizer que $f$ diminui.'},

{tipo:'numero',rot:'Sem olhar o caderno',
 dado:'$\\nabla f(P)=(2,\\,-1),\\quad\\vec v=(3,\\,4)$',
 fala:'Quanto vale a derivada direcional de $f$ em $P$ na direção de $\\vec v$?',
 resposta:.4,d:1,porque:'Sem normalizar daria 2. O módulo de $\\vec v$ é 5.',
 conta:'$$\\hat v=\\frac{(3,\\,4)}{5}=(0{,}6;\\,0{,}8)\\qquad D_{\\vec v}f=\\underbrace{2\\cdot0{,}6}_{1{,}2}+\\underbrace{(-1)\\cdot0{,}8}_{-0{,}8}=0{,}4$$'},

{tipo:'escolha',rot:'Sem olhar o caderno',
 fala:'Qual conta dá a derivada direcional na direção de um vetor $\\vec v$ qualquer?',g2:true,
 opcoes:['$\\nabla f\\cdot\\vec v$','$\\|\\nabla f\\|\\cdot\\|\\vec v\\|$','$\\dfrac{\\nabla f\\cdot\\vec v}{\\|\\vec v\\|}$','$\\dfrac{\\nabla f}{\\|\\vec v\\|}$'],certa:2,
 porque:'Produto escalar do gradiente com o versor. Dividir por $\\|\\vec v\\|$ é o mesmo que normalizar antes.',
 conta:'$$D_{\\vec v}f=\\nabla f\\cdot\\hat v=\\nabla f\\cdot\\frac{\\vec v}{\\|\\vec v\\|}=\\frac{\\nabla f\\cdot\\vec v}{\\|\\vec v\\|}$$'},

{tipo:'numero',rot:'Sem olhar o caderno',
 dado:'$\\nabla f(P)=(3,\\,0,\\,6),\\quad\\vec v=(2,\\,-1,\\,2)$',
 fala:'Quanto vale a derivada direcional de $f$ em $P$ na direção de $\\vec v$?',
 resposta:6,porque:'Em três variáveis a receita é a mesma: normaliza e faz o produto escalar.',
 conta:'$$\\|\\vec v\\|=\\sqrt{4+1+4}=3\\qquad D_{\\vec v}f=\\frac{3\\cdot2+0\\cdot(-1)+6\\cdot2}{3}=\\frac{18}{3}=6$$'},

{tipo:'escolha',rot:'Sem olhar o caderno',
 fala:'A derivada direcional de $f$ na direção $\\hat u=(1,\\,0)$ é igual a:',g2:true,
 opcoes:['$\\dfrac{\\partial f}{\\partial x}$','$\\dfrac{\\partial f}{\\partial y}$','$\\|\\nabla f\\|$','$0$'],certa:0,
 porque:'Andar na direção do eixo $x$ é exatamente o que a parcial em $x$ mede.',
 conta:'$$\\nabla f\\cdot(1,\\,0)=\\frac{\\partial f}{\\partial x}\\cdot1+\\frac{\\partial f}{\\partial y}\\cdot0=\\frac{\\partial f}{\\partial x}$$'}
]});
})();

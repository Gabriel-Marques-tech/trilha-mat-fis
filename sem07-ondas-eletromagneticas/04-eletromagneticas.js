// Sem07 · Lição 4 · Ondas eletromagnéticas
(function(){
var PI=Math.PI;
var SUP={'0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹','-':'⁻'};
function sup(n){return String(n).split('').map(function(ch){return SUP[ch]}).join('')}
function sci(v){var e=Math.floor(Math.log10(v)+1e-9),m=v/Math.pow(10,e);if(m>=9.95){m=1;e++}return fmt(m,1)+' × 10'+sup(e)}

/* ---------- onda EM em pseudo-3D: x para a direita, y para cima, z saindo da tela (desenhado para baixo e à esquerda) ---------- */
function P3(x,y,z){return[x-.55*z,y-.42*z]}
function s3(g,a,b,cor,w){var p=P3(a[0],a[1],a[2]),q=P3(b[0],b[1],b[2]);g.seta(p[0],p[1],q[0],q[1],cor,w)}
function t3(g,a,s,cor,px,dx,dy){var p=P3(a[0],a[1],a[2]);g.texto(p[0],p[1],s,cor,px,dx,dy)}
function figEM(g,o){
  var t=g.st.t,k=2*PI/5,w=2*PI/3,A=o.A||1.6,x,v,ps=[],qs=[],f=function(x){return A*Math.sin(k*x-w*t)};
  s3(g,[0,0,0],[11.4,0,0],'muted',1.5);t3(g,[11.4,0,0],'x','muted',14,6,5);
  s3(g,[0,0,0],[0,2.7,0],'muted',1.5);t3(g,[0,2.7,0],'y','muted',14,7,4);
  s3(g,[0,0,0],[0,0,3],'muted',1.5);t3(g,[0,0,3],'z','muted',14,-14,10);
  for(x=0;x<=10.51;x+=.125){v=f(x);ps.push(P3(x,v,0));qs.push(P3(x,0,v))}
  if(o.B){g.linha(qs,'div',2);for(x=.5;x<=10.5;x+=.5){v=f(x);if(Math.abs(v)>.3)s3(g,[x,0,0],[x,0,v],'div',1.5)}}
  g.linha(ps,'grad',2);for(x=.5;x<=10.5;x+=.5){v=f(x);if(Math.abs(v)>.3)s3(g,[x,0,0],[x,v,0],'grad',1.5)}
  g.texto(1.2,3,'E: campo elétrico (eixo y)','grad',14);
  if(o.B)g.texto(1.2,-2.95,'B: campo magnético (eixo z)','div',14);
  g.seta(8.2,2.55,10.6,2.55,'accent',3);g.texto(8.2,2.55,'propagação','accent',13,0,-10);
}
var JE=[-2.2,12,-3.3,3.5];

/* ---------- corrida: vácuo real x vácuo alterado ---------- */
function figCorr(g){
  var st=g.st,q=st.v.km*st.v.ke,r=1/Math.sqrt(q),dt=st.t-(st.lt||0);st.lt=st.t;
  st.xa=((st.xa||0)+3*dt)%12;st.xb=((st.xb||0)+3*r*dt)%12;
  g.curva(function(x){return 1.5+.6*Math.sin(2*PI*(x-st.xa)/3)},'muted',2);
  g.curva(function(x){return -1.3+.6*Math.sin(2*PI*(x-st.xb)/(3*r))},'rot',2.5);
  g.ponto(st.xa,1.5,'muted');g.ponto(st.xb,-1.3,'rot');
  g.texto(.2,2.65,'vácuo de verdade:  c = 3,00 × 10⁸ m/s','muted',14);
  g.texto(.2,-.15,'seu vácuo:  μ₀ × '+st.v.km+'   e   ε₀ × '+st.v.ke,'rot',14);
}
function leC(st){var q=st.v.km*st.v.ke;return[['μ₀·ε₀',fmt(1.112*q,2)+' × 10⁻¹⁷ s²/m²'],['c = 1/√(μ₀ε₀)',fmt(2.998/Math.sqrt(q),2)+' × 10⁸ m/s']]}

/* ---------- espectro ---------- */
var FX=[['rádio',4,9],['micro-ondas',9,11.5],['infravermelho',11.5,14.6],['visível',14.6,14.9],['ultravioleta',14.9,16.5],['raios X',16.5,19],['raios gama',19,20.01]];
function faixa(L){for(var i=0;i<FX.length;i++)if(L>=FX[i][1]-1e-9&&L<FX[i][2]-1e-9)return i;return FX.length-1}
function figEsp(g,o){
  var c=g.c,L=o.L,i,b,x0,x1,y0=g.Y(3),h=g.Y(2)-g.Y(3),at=L==null?-1:faixa(L);
  for(i=0;i<FX.length;i++){b=FX[i];x0=g.X(b[1]);x1=g.X(Math.min(20,b[2]));
    if(i===3){var gr=c.createLinearGradient(x0,0,x1,0);gr.addColorStop(0,'#e5484d');gr.addColorStop(.5,'#46a758');gr.addColorStop(1,'#6e56cf');c.fillStyle=gr;c.globalAlpha=1}
    else{c.fillStyle=g.T[i===at?'rot':'muted'];c.globalAlpha=i===at?.55:(i%2?.3:.16)}
    c.fillRect(x0,y0,x1-x0,h);c.globalAlpha=1;
    if(o.nomes!==false){var cima=i%2===0,xm=(b[1]+Math.min(20,b[2]))/2;
      g.linha([[xm,cima?3:2],[xm,cima?3.3:1.7]],'muted',1);
      g.texto(xm,cima?3.3:1.7,b[0],i===at?'rot':'ink',13,-b[0].length*3.4,cima?-6:17)}}
  g.linha([[4,.75],[20,.75]],'muted',1.5);
  [4,8,12,16,20].forEach(function(e){g.linha([[e,.75],[e,.6]],'muted',1.5);g.texto(e,.6,'10'+sup(e)+(e===20?' Hz':''),'muted',12,e===20?-46:(e===4?0:-12),17)});
  g.seta(4.2,4.6,9,4.6,'accent',2.5);g.texto(4.2,4.6,'frequência cresce','accent',13,0,-9);
  g.seta(19.8,4.6,15,4.6,'grad',2.5);g.texto(15,4.6,'comprimento de onda cresce','grad',13,-52,-9);
  if(L!=null){g.linha([[L,1.2],[L,3.9]],'rot',3);g.ponto(L,3.9,'rot')}
}
var JS=[3.6,20.4,-.2,5.4];

/* ---------- direções: eixos 3D e vetores unitários ---------- */
function Q3(v,s){return[(v[0]-.6*v[2])*s,(v[1]-.45*v[2])*s]}
function cruz(a,b){return[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]]}
function nome(v){var n=['x','y','z'],i;for(i=0;i<3;i++)if(Math.abs(v[i])>.5)return(v[i]>0?'+':'−')+n[i];return'0'}
function figDir(g,vs){
  [[1,0,0,'x',8,5],[0,1,0,'y',8,2],[0,0,1,'z',-24,14]].forEach(function(a){var p=Q3(a,2.5),n=Q3(a,-2.5);
    g.linha([n,[0,0]],'muted',1,[4,5]);g.seta(0,0,p[0],p[1],'muted',1.5);g.texto(p[0],p[1],'+'+a[3],'muted',14,a[4],a[5])});
  vs.forEach(function(o){if(!o.v)return;var p=Q3(o.v,1.75);
    if(o.duplo){var q=Q3(o.v,-1.75);g.seta(0,0,q[0],q[1],o.cor,4.5)}
    g.seta(0,0,p[0],p[1],o.cor,4.5);var z=o.v[2];g.texto(p[0],p[1],o.rot,o.cor,17,o.dx==null?(z>0?-26:(z<0?14:10)):o.dx,o.dy==null?(z>0?-6:(z<0?8:-10)):o.dy)});
}
var JD=[-3.3,3.3,-2.7,2.7];
function Bgiro(st){var a=st.v.ang*PI/180;return[Math.round(Math.cos(a)),0,Math.round(Math.sin(a))]}
var A6='Onda EM plana no vácuo, propagando em $+x$:$$E_z=(2{,}0\\ \\text{V/m})\\cos\\!\\left[\\pi\\times10^{15}\\left(t-\\frac{x}{c}\\right)\\right]\\qquad E_x=E_y=0$$';

Licao({
titulo:'Ondas eletromagnéticas',cor:'rot',
passos:[
{tipo:'escolha',
 fala:'Uma onda eletromagnética tem um campo elétrico e um magnético. Num ponto onde $E$ está no máximo, quanto vale $B$?',
 fig:{jan:JE,asp:1.6,eixos:false,anima:true,extra:function(g){figEM(g,{B:g.st.fim})}},
 opcoes:['Zero: quando um está no máximo o outro está no zero','Máximo também: os dois sobem e descem juntos','Mínimo: um é o oposto do outro'],certa:1,
 porque:'$E$ e $B$ oscilam em fase: mesmo $\\operatorname{sen}(kx-\\omega t)$ nos dois. Crescem juntos, zeram juntos, invertem juntos.'},

{tipo:'escolha',
 dado:'Onda indo para $+x$:$$\\vec E=E_m\\operatorname{sen}(kx-\\omega t)\\,\\hat\\jmath\\qquad\\vec B=B_m\\operatorname{sen}(kx-\\omega t)\\,\\hat k$$',
 fala:'Qual o ângulo entre $\\vec E$, $\\vec B$ e a direção de propagação?',
 fig:{jan:JE,asp:1.6,eixos:false,anima:true,extra:function(g){figEM(g,{B:true})}},
 opcoes:['Os três são paralelos','$\\vec E$ e $\\vec B$ são paralelos entre si e perpendiculares à propagação','Os três são perpendiculares entre si'],certa:2,
 porque:'$E$ no eixo $y$, $B$ no eixo $z$, onda andando em $x$. Como os campos vibram perpendiculares à propagação, a onda é transversal.',
 guarda:{nome:'Onda EM plana',tex:'$$\\vec E=E_m\\operatorname{sen}(kx-\\omega t)\\,\\hat\\jmath$$$$\\vec B=B_m\\operatorname{sen}(kx-\\omega t)\\,\\hat k$$',nota:'Propaga em $+x$. $\\vec E$, $\\vec B$ e a propagação são mutuamente perpendiculares. $E$ e $B$ em fase.'}},

{tipo:'escolha',
 fala:'No vácuo, qual destas ondas eletromagnéticas anda mais rápido?',g2:true,
 fig:{jan:JS,asp:1.9,eixos:false,extra:function(g){figEsp(g,{})}},
 opcoes:['Ondas de rádio','Luz visível','Raios X','Todas na mesma velocidade'],certa:3,
 porque:'Toda onda eletromagnética se propaga no vácuo à velocidade da luz. O que muda de uma para outra é a frequência e o comprimento de onda.',
 guarda:{nome:'Velocidade da luz',tex:'$$c=3\\times10^{8}\\ \\text{m/s}\\qquad c=\\lambda f$$',nota:'Vale para toda onda EM no vácuo, que não precisa de meio para se propagar.'}},

{tipo:'meta',rot:'De onde vem · 1',
 dado:'Constantes do vácuo: $\\mu_0=4\\pi\\times10^{-7}$ H/m (permeabilidade) e $\\epsilon_0=8{,}85\\times10^{-12}$ F/m (permissividade).',
 fala:'Invente outro vácuo: aumente as constantes até a luz andar com metade da velocidade.',
 fig:{jan:[0,12,-2.6,3.2],asp:1.6,eixos:false,anima:true,
  controles:[{k:'km',rot:'μ₀ ×',min:1,max:4,passo:1,v:1},{k:'ke',rot:'ε₀ ×',min:1,max:4,passo:1,v:1}],extra:figCorr,leitura:leC},
 meta:function(st){return st.v.km*st.v.ke===4},
 porque:'O produto $\\mu_0\\epsilon_0$ ficou 4 vezes maior e a velocidade caiu à metade: $c$ depende de $1/\\sqrt{\\mu_0\\epsilon_0}$. A velocidade da luz é fixada só pelas duas constantes do vácuo.',
 conta:'$$c\'=\\frac{1}{\\sqrt{4\\,\\mu_0\\epsilon_0}}=\\frac{1}{2}\\cdot\\frac{1}{\\sqrt{\\mu_0\\epsilon_0}}=\\frac{c}{2}=1{,}5\\times10^{8}\\ \\text{m/s}$$'},

{tipo:'deducao',rot:'De onde vem · 2',
 dado:'$\\mu_0=4\\pi\\times10^{-7}$ H/m$\\qquad\\epsilon_0=8{,}85\\times10^{-12}$ F/m',
 fala:'A conta que dá a velocidade da luz a partir das duas constantes.',
 fig:{jan:[0,12,-2.6,3.2],asp:1.6,eixos:false,anima:true,controles:[{k:'km',rot:'μ₀ ×',min:1,max:4,passo:1,v:1},{k:'ke',rot:'ε₀ ×',min:1,max:4,passo:1,v:1}],extra:figCorr,leitura:leC},
 linhas:[
  {eq:'$$\\mu_0\\epsilon_0=\\underbrace{4\\pi}_{12{,}57}\\times10^{-7}\\cdot8{,}85\\times10^{-12}\\approx1{,}11\\times10^{-17}\\ \\tfrac{\\text{s}^2}{\\text{m}^2}$$',por:'É o valor da leitura com os dois controles em 1. $12{,}57\\cdot8{,}85\\approx111$, e $111\\times10^{-19}=1{,}11\\times10^{-17}$.'},
  {eq:'$$\\sqrt{\\mu_0\\epsilon_0}=\\sqrt{11{,}1\\times10^{-18}}\\approx3{,}33\\times10^{-9}\\ \\tfrac{\\text{s}}{\\text{m}}$$',por:'Expoente par para tirar a raiz: $\\sqrt{11{,}1}\\approx3{,}33$ e $\\sqrt{10^{-18}}=10^{-9}$. A unidade é segundo por metro, o inverso de uma velocidade.'},
  {eq:'$$c=\\frac{1}{\\sqrt{\\mu_0\\epsilon_0}}=\\frac{1}{3{,}33\\times10^{-9}}\\approx3{,}0\\times10^{8}\\ \\tfrac{\\text{m}}{\\text{s}}$$',por:'Invertendo sai a velocidade da luz. Um $\\vec E$ que varia cria $\\vec B$ e um $\\vec B$ que varia cria $\\vec E$: a onda se sustenta sozinha, por isso não precisa de meio.'}],
 guarda:{nome:'c pelas constantes do vácuo',tex:'$$c=\\frac{1}{\\sqrt{\\mu_0\\epsilon_0}}$$',nota:'$\\mu_0=4\\pi\\times10^{-7}$ H/m (permeabilidade), $\\epsilon_0=8{,}85\\times10^{-12}$ F/m (permissividade).'}},

{tipo:'numero',rot:'Na prova',
 dado:'Uma rádio FM transmite em $f=100$ MHz $=1\\times10^{8}$ Hz. Use $c=3\\times10^{8}$ m/s e $c=\\lambda f$.',
 fala:'Qual o comprimento de onda?',
 fig:{jan:JS,asp:1.9,eixos:false,extra:function(g){figEsp(g,{L:8})}},
 resposta:3,un:'m',
 porque:'É a mesma $v=\\lambda f$ de qualquer onda, com $v=c$ no vácuo.',
 conta:'$$\\lambda=\\frac{c}{f}=\\frac{3\\times10^{8}}{1\\times10^{8}}=3\\ \\text{m}$$'},

{tipo:'meta',
 dado:'Espectro eletromagnético: todas as frequências possíveis de onda EM. No vácuo, $\\lambda=c/f$.',
 fala:'Suba a frequência até achar a luz visível.',
 fig:{jan:JS,asp:1.9,eixos:false,controles:[{k:'L',rot:'expoente de f',min:4,max:20,passo:.1,v:8,d:1}],
  extra:function(g){figEsp(g,{L:g.st.v.L})},
  leitura:function(st){var f=Math.pow(10,st.v.L);return[['f',sci(f)+' Hz'],['λ = c/f',sci(3e8/f)+' m'],['tipo',FX[faixa(st.v.L)][0]]]}},
 meta:function(st){return faixa(st.v.L)===3},
 porque:'A luz visível é uma faixa estreita perto de $10^{15}$ Hz, com $\\lambda$ entre $380$ nm (violeta) e $780$ nm (vermelho).',
 guarda:{nome:'Espectro (f crescente)',tex:'$$f\\uparrow\\ \\Rightarrow\\ \\lambda\\downarrow$$',nota:'Em frequência (e energia) crescente: rádio, micro-ondas, infravermelho, visível, ultravioleta, raios X, raios gama. Visível: $380$ a $780$ nm.'}},

{tipo:'escolha',
 fala:'Qual lista está em ordem de frequência crescente?',
 fig:{jan:JS,asp:1.9,eixos:false,extra:function(g){figEsp(g,{nomes:g.st.fim})}},
 opcoes:['raios X, ultravioleta, visível, infravermelho','micro-ondas, rádio, visível, raios gama','rádio, micro-ondas, infravermelho, visível, ultravioleta','infravermelho, ultravioleta, visível, raios X'],certa:2,
 porque:'Rádio, micro-ondas, infravermelho, visível, ultravioleta, raios X, raios gama. O visível fica entre o infra (abaixo do vermelho) e o ultra (acima do violeta).'},

{tipo:'escolha',
 dado:'No vácuo todas as cores andam a $c$, e $c=\\lambda f$. Vermelho: $\\lambda\\approx700$ nm. Violeta: $\\lambda\\approx400$ nm.',
 fala:'Qual cor tem a maior frequência?',g2:true,
 fig:{jan:JS,asp:1.9,eixos:false,extra:function(g){figEsp(g,{L:14.75})}},
 opcoes:['Vermelho','Violeta','São iguais'],certa:1,
 porque:'Com $c$ fixo, $\\lambda$ e $f$ são inversamente proporcionais: menor comprimento de onda, maior frequência.',
 conta:'$$f=\\frac{c}{\\lambda}:\\qquad\\lambda_{\\text{violeta}}&lt;\\lambda_{\\text{vermelho}}\\ \\Rightarrow\\ f_{\\text{violeta}}&gt;f_{\\text{vermelho}}$$'},

{tipo:'meta',rot:'De onde vem · E = cB · 1',
 dado:'Numa onda EM no vácuo, as amplitudes $E_m$ e $B_m$ não são independentes. $1$ nT $=10^{-9}$ T.',
 fala:'Aumente o campo elétrico até o magnético chegar a $20$ nT. <small>Acompanhe a razão entre os dois.</small>',
 fig:{jan:JE,asp:1.6,eixos:false,anima:true,controles:[{k:'E',rot:'E_m',min:1,max:9,passo:1,v:3,un:' V/m'}],
  extra:function(g){figEM(g,{B:true,A:.5+g.st.v.E*.14})},
  leitura:function(st){return[['E_m',st.v.E+' V/m'],['B_m',fmt(st.v.E/.3,1)+' nT'],['E_m ÷ B_m','3,0 × 10⁸ m/s']]}},
 meta:function(st){return st.v.E===6},
 porque:'$B_m$ cresce junto com $E_m$, e a razão entre eles é sempre a velocidade da luz.',
 conta:'$$\\frac{E_m}{B_m}=\\frac{6\\ \\text{V/m}}{20\\times10^{-9}\\ \\text{T}}=0{,}3\\times10^{9}=3\\times10^{8}\\ \\text{m/s}$$'},

{tipo:'deducao',rot:'De onde vem · E = cB · 2',
 dado:'$E=E_m\\operatorname{sen}(kx-\\omega t)$ em $y$,$\\quad B=B_m\\operatorname{sen}(kx-\\omega t)$ em $z$',
 fala:'A razão é $c$ porque um campo variando é o que cria o outro.',
 fig:{jan:JE,asp:1.6,eixos:false,anima:true,extra:function(g){figEM(g,{B:true})}},
 linhas:[
  {eq:'$$\\frac{E_m}{B_m}=\\frac{6\\ \\text{V/m}}{20\\ \\text{nT}}=3\\times10^{8}\\ \\text{m/s}=c$$',por:'O que você mediu com o controle.'},
  {eq:'$$\\frac{\\partial E}{\\partial x}=-\\frac{\\partial B}{\\partial t}$$',por:'Lei de Faraday para a onda plana (do livro, não está nos slides): $E$ mudando no espaço acompanha $B$ mudando no tempo.'},
  {eq:'$$k\\,E_m\\cos(kx-\\omega t)=\\omega\\,B_m\\cos(kx-\\omega t)$$',por:'Derivando: em $x$ desce $k$, em $t$ desce $-\\omega$ (que cancela o menos). O mesmo cosseno dos dois lados: por isso estão em fase.'},
  {eq:'$$\\frac{E_m}{B_m}=\\frac{\\omega}{k}=c$$',por:'$\\omega/k$ é a velocidade da onda, que no vácuo é $c$. Vale em todo instante: $E=cB$.'}],
 guarda:{nome:'Relação entre E e B',tex:'$$c=\\frac{E}{B}=\\frac{E_m}{B_m}$$',nota:'$E$ em V/m, $B$ em tesla. $B$ é numericamente minúsculo: divide $E$ por $3\\times10^8$.'}},

{tipo:'numero',rot:'Na prova · Atividade 6a dos slides',
 dado:A6+'$1$ nT $=10^{-9}$ T',
 fala:'Qual a amplitude do campo magnético, em nT?',
 resposta:6.7,tol:.11,d:1,un:'nT',
 porque:'A amplitude de $E$ é o número na frente do cosseno. $B_m$ sai dividindo por $c$.',
 conta:'$$B_m=\\frac{E_m}{c}=\\frac{2{,}0}{3\\times10^{8}}=0{,}67\\times10^{-8}=6{,}7\\times10^{-9}\\ \\text{T}=6{,}7\\ \\text{nT}$$'},

{tipo:'meta',rot:'De onde vem · direção · 1',
 dado:'O sentido de propagação é o de $\\vec E\\times\\vec B$. Aqui $\\vec E$ aponta para $+y$.',
 fala:'Gire $\\vec B$ até a onda se propagar para $+x$.',
 fig:{jan:JD,asp:1.22,eixos:false,controles:[{k:'ang',rot:'giro de B',min:0,max:270,passo:90,v:270,un:'°'}],
  extra:function(g){var B=Bgiro(g.st),S=cruz([0,1,0],B);figDir(g,[{v:[0,1,0],cor:'grad',rot:'E'},{v:B,cor:'div',rot:'B'},{v:S,cor:'accent',rot:'E × B'}])},
  leitura:function(st){var B=Bgiro(st);return[['E','+y'],['B',nome(B)],['E × B (propagação)',nome(cruz([0,1,0],B))]]}},
 meta:function(st){return st.v.ang===90},
 porque:'Com $\\vec E$ em $+y$ e $\\vec B$ em $+z$, o produto vetorial aponta para $+x$. É a configuração dos slides.'},

{tipo:'deducao',rot:'De onde vem · direção · 2',
 dado:'$\\vec E$ em $+y$ ($\\hat\\jmath$), $\\vec B$ em $+z$ ($\\hat k$), propagação $\\vec S\\propto\\vec E\\times\\vec B$',
 fala:'Produto vetorial de vetores unitários: basta lembrar o ciclo $x\\to y\\to z\\to x$.',
 fig:{jan:JD,asp:1.22,eixos:false,extra:function(g){var n=g.st.n;
   figDir(g,n>=3?[{v:[0,0,1],cor:'grad',rot:'E'},{v:[0,1,0],cor:'div',rot:'B'},{v:[-1,0,0],cor:'accent',rot:'E × B'}]
               :[{v:[0,1,0],cor:'grad',rot:'E'},{v:[0,0,1],cor:'div',rot:'B'},{v:[1,0,0],cor:'accent',rot:'E × B'}])}},
 linhas:[
  {eq:'$$\\underbrace{\\hat\\jmath}_{\\vec E}\\times\\underbrace{\\hat k}_{\\vec B}=\\underbrace{\\hat\\imath}_{+x}$$',por:'O que você achou girando $\\vec B$. Regra da mão direita: dedos em $\\vec E$, feche na direção de $\\vec B$, o polegar dá a propagação.'},
  {eq:'$$\\hat\\imath\\times\\hat\\jmath=\\hat k\\qquad\\hat\\jmath\\times\\hat k=\\hat\\imath\\qquad\\hat k\\times\\hat\\imath=\\hat\\jmath$$',por:'Seguindo o ciclo $x\\to y\\to z\\to x$, dois vizinhos em ordem dão o próximo, com sinal de mais.'},
  {eq:'$$\\hat k\\times\\hat\\jmath=-\\,\\hat\\imath$$',por:'Fora da ordem do ciclo o sinal inverte. Na figura: $\\vec E$ em $+z$ e $\\vec B$ em $+y$ mandam a onda para $-x$.'}],
 guarda:{nome:'Direção de propagação',tex:'$$\\vec S\\propto\\vec E\\times\\vec B$$',nota:'Regra da mão direita. Ciclo: $\\hat\\imath\\times\\hat\\jmath=\\hat k$, $\\hat\\jmath\\times\\hat k=\\hat\\imath$, $\\hat k\\times\\hat\\imath=\\hat\\jmath$. Ordem trocada: sinal de menos.'}},

{tipo:'escolha',rot:'Na prova · Atividade 6b dos slides',
 dado:A6,
 fala:'O campo magnético oscila paralelo a qual eixo?',g2:true,
 fig:{jan:JD,asp:1.22,eixos:false,extra:function(g){figDir(g,[{v:[0,0,1],cor:'grad',rot:'E',duplo:true},{v:[1,0,0],cor:'accent',rot:'propagação',dy:22,dx:-70},
   g.st.fim?{v:[0,1,0],cor:'div',rot:'B',duplo:true}:{}])}},
 opcoes:['$x$','$y$','$z$'],certa:1,
 porque:'$\\vec E$ oscila em $z$ e a onda anda em $x$. Os três são mutuamente perpendiculares, então para $\\vec B$ sobra o eixo $y$.'},

{tipo:'escolha',rot:'Na prova · Atividade 6c dos slides',
 dado:A6,
 fala:'Num instante em que $\\vec E$ aponta para $+z$, para onde aponta $\\vec B$?',g2:true,
 fig:{jan:JD,asp:1.22,eixos:false,extra:function(g){figDir(g,[{v:[0,0,1],cor:'grad',rot:'E'},{v:[1,0,0],cor:'accent',rot:'E × B',dy:22,dx:-40},
   g.st.fim?{v:[0,-1,0],cor:'div',rot:'B',dy:18}:{}])}},
 opcoes:['$+y$','$-y$','$+x$','$-z$'],certa:1,
 porque:'Precisa dar $\\vec E\\times\\vec B$ em $+x$. Com $+y$ a onda iria para $-x$, então é $-y$.',
 conta:'$$\\hat k\\times\\hat\\jmath=-\\hat\\imath\\quad(\\text{errado})\\qquad\\hat k\\times(-\\hat\\jmath)=+\\hat\\imath\\quad(\\text{certo})$$'},

{tipo:'escolha',rot:'Na prova · ler a equação da Atividade 6',
 dado:A6+'Distribuindo: $\\pi\\times10^{15}\\,t-\\dfrac{\\pi\\times10^{15}}{c}\\,x$',
 fala:'Qual a frequência dessa onda?',g2:true,
 opcoes:['$\\pi\\times10^{15}$ Hz','$5\\times10^{14}$ Hz','$2\\times10^{15}$ Hz','$3\\times10^{8}$ Hz'],certa:1,
 porque:'O número que multiplica $t$ é $\\omega$, e $\\omega=2\\pi f$. O termo com $t$ e o termo com $x$ têm sinais opostos: onda indo para $+x$.',
 conta:'$$\\omega=\\pi\\times10^{15}\\ \\text{rad/s}\\qquad f=\\frac{\\omega}{2\\pi}=\\frac{\\pi\\times10^{15}}{2\\pi}=0{,}5\\times10^{15}=5\\times10^{14}\\ \\text{Hz}$$'},

{tipo:'numero',rot:'Na prova · ler a equação da Atividade 6',
 dado:'Onda EM no vácuo com $f=5\\times10^{14}$ Hz. Use $c=3\\times10^{8}$ m/s. $1$ nm $=10^{-9}$ m.',
 fala:'Qual o comprimento de onda, em nm?',
 fig:{jan:JS,asp:1.9,eixos:false,extra:function(g){figEsp(g,{L:g.st.fim?14.7:null})}},
 resposta:600,un:'nm',tol:.5,
 porque:'Está entre $380$ e $780$ nm: é luz visível (alaranjada).',
 conta:'$$\\lambda=\\frac{c}{f}=\\frac{3\\times10^{8}}{5\\times10^{14}}=0{,}6\\times10^{-6}\\ \\text{m}=600\\times10^{-9}\\ \\text{m}=600\\ \\text{nm}$$'},

{tipo:'escolha',rot:'Na prova',
 dado:'$\\vec E=E_m\\operatorname{sen}(kx+\\omega t)\\,\\hat\\jmath$',
 fala:'Num instante em que $\\vec E$ aponta para $+y$, para onde aponta $\\vec B$?',g2:true,
 fig:{jan:JD,asp:1.22,eixos:false,extra:function(g){figDir(g,[{v:[0,1,0],cor:'grad',rot:'E'},
   g.st.fim?{v:[-1,0,0],cor:'accent',rot:'E × B',dy:22}:{},g.st.fim?{v:[0,0,-1],cor:'div',rot:'B'}:{}])}},
 opcoes:['$+z$','$-z$','$-x$','$+x$'],certa:1,
 porque:'Sinal de mais em $(kx+\\omega t)$: a onda vai para $-x$. Então $\\vec E\\times\\vec B$ tem que dar $-\\hat\\imath$.',
 conta:'$$\\hat\\jmath\\times\\hat k=+\\hat\\imath\\quad(\\text{errado})\\qquad\\hat\\jmath\\times(-\\hat k)=-\\hat\\imath\\quad(\\text{certo})$$'},

{tipo:'escolha',rot:'Sem olhar o caderno',
 fala:'Qual expressão dá a velocidade da luz no vácuo?',g2:true,
 opcoes:['$\\sqrt{\\mu_0\\epsilon_0}$','$\\dfrac{1}{\\mu_0\\epsilon_0}$','$\\dfrac{1}{\\sqrt{\\mu_0\\epsilon_0}}$','$\\dfrac{\\mu_0}{\\epsilon_0}$'],certa:2,
 porque:'Produto das duas constantes dentro da raiz, no denominador. Resultado: $3\\times10^{8}$ m/s.'},

{tipo:'numero',rot:'Sem olhar o caderno',
 dado:'Onda EM no vácuo com $E_m=300$ V/m. $1\\ \\mu$T $=10^{-6}$ T.',
 fala:'Qual a amplitude do campo magnético, em $\\mu$T?',
 resposta:1,un:'μT',
 porque:'$E$ e $B$ estão ligados por $c$.',
 conta:'$$B_m=\\frac{E_m}{c}=\\frac{300}{3\\times10^{8}}=100\\times10^{-8}=1\\times10^{-6}\\ \\text{T}=1\\ \\mu\\text{T}$$'},

{tipo:'numero',rot:'Sem olhar o caderno',
 dado:'Um forno de micro-ondas opera em $f=3\\times10^{9}$ Hz.',
 fala:'Qual o comprimento de onda, em cm?',
 resposta:10,un:'cm',
 porque:'Toda onda EM no vácuo obedece $c=\\lambda f$ com $c=3\\times10^{8}$ m/s.',
 conta:'$$\\lambda=\\frac{c}{f}=\\frac{3\\times10^{8}}{3\\times10^{9}}=0{,}1\\ \\text{m}=10\\ \\text{cm}$$'},

{tipo:'escolha',rot:'Sem olhar o caderno',
 dado:'Num certo instante, $\\vec E$ aponta para $+x$ e $\\vec B$ aponta para $+y$.',
 fala:'Para onde a onda se propaga?',g2:true,
 opcoes:['$+z$','$-z$','$+x$','$+y$'],certa:0,
 porque:'Propagação no sentido de $\\vec E\\times\\vec B$, seguindo o ciclo $x\\to y\\to z$.',
 conta:'$$\\hat\\imath\\times\\hat\\jmath=\\hat k$$'}
]});
})();

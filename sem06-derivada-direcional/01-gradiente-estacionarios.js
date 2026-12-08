// Sem06 · Lição 1 · Gradiente e pontos estacionários
(function(){
var R=Math.PI/180;
function lado(g){var c=g.c,x=g.X(3);c.fillStyle=g.T.surface;c.fillRect(x,0,g.W-x,g.H);c.strokeStyle=g.T.line;c.lineWidth=2;c.beginPath();c.moveTo(x,0);c.lineTo(x,g.H);c.stroke()}
function tx(g,x,y,s,cor,px,al){g.c.textAlign=al||'left';g.texto(x,y,s,cor,px||14);g.c.textAlign='left'}

var vale=function(x,y){return x*x+y*y}, gVale=function(x,y){return[2*x,2*y]};
var f3=function(x,y){return 3*x*x*y};
var placa=function(x,y){return 60/(1+x*x+2*y*y)};
var selaC=function(x,y){x=Math.min(x,3);return x*x-y*y};
var desl=function(x,y){return x*x+y*y-2*x-4*y};
var acop=function(x,y){return x*x+x*y+y*y-3*x};
var cub=function(x,y){return x*x*x-3*x+y*y};

// três terrenos lado a lado: morro em x=-6, vale em x=0, sela em x=6
function cen(x){return x<-3?-6:(x<3?0:6)}
function trio(x,y){var c=cen(x),u=x-c;return c<0?9-u*u-y*y:(c>0?u*u-y*y:u*u+y*y-9)}
function gTrio(x,y){var c=cen(x),u=x-c;return c<0?[-2*u,-2*y]:(c>0?[2*u,-2*y]:[2*u,2*y])}
function trioFig(g){
  var c=g.c,p=g.st.p,v=gTrio(p[0],p[1]),m=Math.hypot(v[0],v[1]);
  c.fillStyle=g.T.surface;[-3,3].forEach(function(b){c.fillRect(g.X(b-.4),0,g.X(b+.4)-g.X(b-.4),g.H)});
  tx(g,-6,2.35,'morro (máximo)','ink',14,'center');tx(g,0,2.35,'vale (mínimo)','ink',14,'center');tx(g,6,2.35,'sela','ink',14,'center');
  [-6,0,6].forEach(function(q){g.circ(q,0,5,'ink',null,'ink')});
  if(m>.3&&Math.abs(Math.abs(p[0])-3)>.5)g.seta(p[0],p[1],p[0]+v[0]*.22,p[1]+v[1]*.22,'grad',4);
}

// sela cortada pelo centro numa direção
function selaFatia(g){
  var a=g.st.v.ang*R,u=[Math.cos(a),Math.sin(a)],k=Math.cos(2*a),cor=k>.1?'ok':(k<-.1?'bad':'muted');
  var X=function(t){return 6+1.05*t},Y=function(h){return .36*h},ps=[],t;
  g.linha([[-3,0],[3,0]],'muted',1);g.linha([[0,-3],[0,3]],'muted',1);
  g.linha([[-2.5*u[0],-2.5*u[1]],[2.5*u[0],2.5*u[1]]],cor,3.5);
  g.ponto(0,0,'ink','centro');
  lado(g);
  for(t=-2.5;t<=2.501;t+=.1)ps.push([X(t),Y(k*t*t)]);
  g.linha([[X(-2.5),0],[X(2.5),0]],'muted',1.5,[5,5]);
  g.linha(ps,cor,3.5);g.ponto(X(0),0,'ink');
  tx(g,3.3,2.6,'a sela cortada nessa direção','muted',14);
  tx(g,6,-2.72,k>.1?'aqui o centro é o ponto mais baixo':(k<-.1?'aqui o centro é o ponto mais alto':'corte plano'),cor,15,'center');
}

function seno(g){
  var k=g.st.v.k,m=Math.min(1.1,1.5/k);
  g.curva(function(y){return Math.sin(y)},'muted',1.5);
  g.curva(function(y){return Math.sin(k*y)},'ink',3);
  g.linha([[-m,-m*k],[m,m*k]],'grad',3.5);
  g.ponto(0,0,'grad');
  tx(g,-3.1,1.42,'sen('+(k===1?'':k+'·')+'y)','ink',16);
  tx(g,-3.1,-1.45,'cinza: sen(y), para comparar','muted',13);
  tx(g,1.3,1.42,'inclinação na origem: '+k,'grad',15);
}

var leVale=function(st){var v=gVale(st.p[0],st.p[1]);return[['∇f','('+fmt(v[0],1)+' ; '+fmt(v[1],1)+')']]};
function placaFig(seta){return function(g){
  g.nivel(60/7,'ink',2);g.texto(0,0,'quente','grad',14,-22,-12);
  if(seta&&g.st.fim){g.seta(2,1,2-.85,1-.85,'grad',5);g.texto(1.15,.15,'∇T','grad',17,-36,18)}
  g.ponto(2,1,'ink','P')}}

Licao({
titulo:'Gradiente e pontos estacionários',cor:'grad',proxima:'02-derivada-direcional.html',
passos:[
{tipo:'meta',rot:'Revisão · Atividade 3 dos slides',
 dado:'$f(x,y)=x^2+y^2\\quad\\Rightarrow\\quad\\nabla f=(2x,\\,2y)$',
 fala:'A seta é $\\nabla f$, o vetor das parciais. Leve o ponto até onde $\\nabla f=(0,0)$. <small>Lembrete da Semana 4: ela aponta para a subida mais rápida e cruza as curvas de nível em ângulo reto.</small>',
 fig:{s:vale,levels:7,f:gVale,N:9,fColor:'muted',ponto:[1.8,1.2],arrasta:true,pCor:'grad',
  extra:function(g){var p=g.st.p,v=gVale(p[0],p[1]);if(Math.hypot(v[0],v[1])>.08)g.seta(p[0],p[1],p[0]+v[0]*.25,p[1]+v[1]*.25,'grad',5)},
  leitura:leVale},
 meta:function(st){return Math.hypot(st.p[0],st.p[1])<.15},
 porque:'Em $(0,0)$ a seta some: é o fundo do vale. Ponto com gradiente nulo se chama ponto estacionário.',
 conta:'$$\\nabla f(0,0)=(2\\cdot0,\\ 2\\cdot0)=(0,\\,0)$$'},

{tipo:'escolha',rot:'Revisão · Atividade 2 dos slides',
 dado:'$f(x,y)=3x^2y$',
 fala:'Quanto vale $\\nabla f$ no ponto $(1,2)$?',g2:true,
 fig:{s:f3,levels:9,jan:[-1,3,0,4],extra:function(g){
   if(g.st.fim){g.seta(1,2,1+12*.12,2+3*.12,'grad',5);g.texto(2.44,2.36,'∇f = (12, 3)','grad',15,-30,-14)}
   g.ponto(1,2,'ink','(1, 2)')}},
 opcoes:['$(12,\\,3)$','$(6,\\,3)$','$(12,\\,6)$','$(3,\\,12)$'],certa:0,
 porque:'Deriva primeiro com letras, troca os números só no fim.',
 conta:'$$\\frac{\\partial f}{\\partial x}=3\\cdot2x\\cdot y=6xy\\qquad\\frac{\\partial f}{\\partial y}=3x^2\\cdot1=3x^2$$$$\\nabla f(1,2)=(6\\cdot1\\cdot2,\\ 3\\cdot1^2)=(12,\\,3)$$'},

{tipo:'escolha',rot:'Três variáveis · Atividade 5 dos slides',
 dado:'$V(x,y,z)=5x^2-3xy+xyz$',
 fala:'Quanto vale $\\dfrac{\\partial V}{\\partial x}$?',g2:true,
 opcoes:['$10x-3y+yz$','$10x-3+yz$','$10x-3y$','$10x-3x+xz$'],certa:0,
 porque:'Derivando em $x$, tanto $y$ quanto $z$ são números. Em $xyz$, o $yz$ fica multiplicando.',
 conta:'$$\\frac{\\partial V}{\\partial x}=\\underbrace{5x^2}_{10x}\\ \\underbrace{-\\,3xy}_{-3y}\\ \\underbrace{+\\,xyz}_{+yz}=10x-3y+yz$$',
 guarda:{nome:'Parcial em 3 variáveis',tex:'$$\\frac{\\partial}{\\partial x}(xyz)=yz$$',nota:'Deriva em uma letra, as outras duas são números.'}},

{tipo:'escolha',rot:'Na prova · Atividade 5 dos slides',
 dado:'$\\nabla V=(10x-3y+yz,\\ \\ -3x+xz,\\ \\ xy)$<br>$P=(3,\\,4,\\,5)$',
 fala:'Quanto vale $\\nabla V$ em $P$?',g2:true,
 opcoes:['$(38,\\,24,\\,12)$','$(18,\\,6,\\,12)$','$(38,\\,6,\\,12)$','$(38,\\,6,\\,60)$'],certa:2,
 porque:'Troque $x=3$, $y=4$, $z=5$ em cada componente, com calma nos sinais.',
 conta:'$$\\nabla V(P)=(\\underbrace{30-12+20}_{38},\\ \\underbrace{-9+15}_{6},\\ \\underbrace{3\\cdot4}_{12})=(38,\\,6,\\,12)$$'},

{tipo:'meta',rot:'De onde vem · regra da cadeia',
 dado:'$g(y)=\\text{sen}(k\\,y)$',
 fala:'Aumente $k$ até a inclinação na origem valer 3. <small>O $k$ está dentro do seno, multiplicando o $y$.</small>',
 fig:{jan:[-3.3,3.3,-1.7,1.7],asp:1.6,ex:'y',ey:' ',controles:[{k:'k',rot:'k',min:1,max:4,passo:1,v:1}],extra:seno,
  leitura:function(st){return[['k',st.v.k],['inclinação na origem',st.v.k]]}},
 meta:function(st){return st.v.k===3},
 porque:'Com $k=3$ o que está dentro do seno anda 3 vezes mais rápido, e a inclinação triplica. A derivada do "de dentro" sai multiplicando.',
 conta:'$$\\frac{d}{dy}\\,\\text{sen}(3y)=\\underbrace{\\cos(3y)}_{\\text{deriva o de fora}}\\cdot\\underbrace{3}_{\\text{deriva o de dentro}}\\ \\xrightarrow{y=0}\\ 1\\cdot3=3$$',
 guarda:{nome:'Regra da cadeia',tex:"$$\\frac{\\partial}{\\partial y}\\,g(u)=g'(u)\\cdot\\frac{\\partial u}{\\partial y}$$",nota:'Deriva o de fora e multiplica pela derivada do de dentro.'}},

{tipo:'escolha',rot:'Na prova · Atividade 6 dos slides',
 dado:'$f(x,y,z)=x\\,\\text{sen}(yz)$',
 fala:'Quanto vale $\\dfrac{\\partial f}{\\partial y}$?',g2:true,
 opcoes:['$x\\cos(yz)$','$xz\\cos(yz)$','$z\\cos(yz)$','$x\\,\\text{sen}(z)$'],certa:1,
 porque:'$x\\cos(yz)$ esquece o de dentro: quando $y$ muda, $yz$ muda à taxa $z$.',
 conta:'$$\\frac{\\partial f}{\\partial y}=\\underbrace{x}_{\\text{número}}\\cdot\\underbrace{\\cos(yz)}_{\\text{de fora}}\\cdot\\underbrace{z}_{\\partial(yz)/\\partial y}=xz\\cos(yz)$$'},

{tipo:'escolha',rot:'Na prova · Atividade 6 dos slides',
 dado:'$\\nabla f=(\\text{sen}(yz),\\ \\ xz\\cos(yz),\\ \\ xy\\cos(yz))$<br>$P=(1,\\,3,\\,0)$',
 fala:'Quanto vale $\\nabla f$ em $P$?',g2:true,
 opcoes:['$(0,\\,3,\\,0)$','$(1,\\,0,\\,3)$','$(0,\\,0,\\,0)$','$(0,\\,0,\\,3)$'],certa:3,
 porque:'Em $P$, $yz=3\\cdot0=0$. Lembre: $\\text{sen}\\,0=0$ e $\\cos0=1$.',
 conta:'$$\\nabla f(P)=(\\underbrace{\\text{sen}\\,0}_{0},\\ \\underbrace{1\\cdot0\\cdot\\cos0}_{0},\\ \\underbrace{1\\cdot3\\cdot\\cos0}_{3})=(0,\\,0,\\,3)$$'},

{tipo:'escolha',rot:'Exponencial com produto',
 dado:'$f(x,y)=x\\,e^{xy}$',
 fala:'Quanto vale $\\dfrac{\\partial f}{\\partial x}$?',g2:true,
 opcoes:['$e^{xy}$','$xy\\,e^{xy}$','$(1+xy)\\,e^{xy}$','$x^2e^{xy}$'],certa:2,
 porque:'O $x$ aparece em dois fatores: regra do produto. E $e^{xy}$ derivado em $x$ devolve ele mesmo vezes $y$ (cadeia).',
 conta:'$$\\frac{\\partial f}{\\partial x}=\\underbrace{1\\cdot e^{xy}}_{\\text{deriva o }x}+\\underbrace{x\\cdot y\\,e^{xy}}_{\\text{deriva o }e^{xy}}=(1+xy)\\,e^{xy}$$',
 guarda:{nome:'Produto e exponencial',tex:"$$(uv)'=u'v+uv'$$",nota:'E a exponencial se repete: $\\partial_x\\,e^{u}=e^{u}\\cdot\\partial_x u$.'}},

{tipo:'escolha',rot:'Na prova · Atividade 7 dos slides',
 dado:'$T(x,y)=\\dfrac{60}{1+x^2+2y^2}$',
 fala:'Quanto vale $\\dfrac{\\partial T}{\\partial x}$?',
 fig:{s:placa,levels:8,extra:placaFig(false)},
 opcoes:['$\\dfrac{60}{2x}$','$\\dfrac{-120x}{(1+x^2+2y^2)^2}$','$\\dfrac{-60}{(1+x^2+2y^2)^2}$','$\\dfrac{-120x}{1+x^2+2y^2}$'],certa:1,g2:true,
 porque:'Escreva $T=60\\,u^{-1}$ com $u=1+x^2+2y^2$. O de fora vira $-60\\,u^{-2}$, o de dentro dá $2x$.',
 conta:'$$\\frac{\\partial T}{\\partial x}=\\underbrace{-60\\,u^{-2}}_{\\text{de fora}}\\cdot\\underbrace{2x}_{\\partial u/\\partial x}=\\frac{-120x}{(1+x^2+2y^2)^2}$$'},

{tipo:'escolha',rot:'Na prova · Atividade 7 dos slides',
 dado:'$\\dfrac{\\partial T}{\\partial x}=\\dfrac{-120x}{(1+x^2+2y^2)^2}\\qquad\\dfrac{\\partial T}{\\partial y}=\\dfrac{-240y}{(1+x^2+2y^2)^2}$',
 fala:'Quanto vale $\\nabla T$ em $P=(2,1)$?',
 fig:{s:placa,levels:8,extra:placaFig(true)},
 opcoes:['$\\left(-\\dfrac{240}{7},\\,-\\dfrac{240}{7}\\right)$','$\\left(-\\dfrac{120}{49},\\,-\\dfrac{240}{49}\\right)$','$\\left(\\dfrac{240}{49},\\,\\dfrac{240}{49}\\right)$','$\\left(-\\dfrac{240}{49},\\,-\\dfrac{240}{49}\\right)$'],certa:3,g2:true,
 porque:'O denominador é $7$ ao quadrado. As duas componentes saem negativas: a placa esfria quando $x$ ou $y$ crescem.',
 conta:'$$u=1+2^2+2\\cdot1^2=7\\qquad u^2=49$$$$\\nabla T(2,1)=\\left(\\frac{-120\\cdot2}{49},\\ \\frac{-240\\cdot1}{49}\\right)=\\left(-\\frac{240}{49},\\,-\\frac{240}{49}\\right)$$'},

{tipo:'ver',rot:'Pontos estacionários',
 fala:'Três terrenos, e no centro de cada um $\\nabla f=\\vec 0$. <small>Arraste o ponto pelos três. A seta ($\\nabla f$) encolhe e some em cada centro.</small>',
 fig:{s:trio,levels:9,jan:[-9,9,-3,3],asp:3,eixos:false,ponto:[-4.6,1],arrasta:true,pCor:'grad',extra:trioFig,
  leitura:function(st){var v=gTrio(st.p[0],st.p[1]),c=cen(st.p[0]);return[['terreno',c<0?'morro':(c>0?'sela':'vale')],['∇f','('+fmt(v[0],1)+' ; '+fmt(v[1],1)+')']]}},
 guarda:{nome:'Tipos de ponto estacionário',tex:'$$\\nabla f=\\vec 0$$',nota:'Pode ser máximo local, mínimo local ou ponto de sela.'}},

{tipo:'meta',rot:'A sela por dentro',
 dado:'$f(x,y)=x^2-y^2,\\quad\\nabla f(0,0)=(0,\\,0)$',
 fala:'Corte a sela pelo centro em várias direções. Ache um corte em que o centro é o ponto mais <b>alto</b>.',
 fig:{s:selaC,levels:8,jan:[-3,9,-3,3],asp:2,eixos:false,controles:[{k:'ang',rot:'direção do corte',min:0,max:180,passo:5,v:0,un:'°'}],extra:selaFatia,
  leitura:function(st){return[['inclinação no centro','0,00']]}},
 meta:function(st){return Math.cos(2*st.v.ang*R)<-.9},
 porque:'No centro a fatia é plana em todo corte, mas num corte ele é fundo e no outro é topo. Por isso sela não é máximo nem mínimo.',
 conta:'$$\\text{corte em }x\\ (y=0):\\ f=x^2\\ \\text{(fundo)}$$$$\\text{corte em }y\\ (x=0):\\ f=-y^2\\ \\text{(topo)}$$'},

{tipo:'meta',rot:'De onde vem · achar o ponto',
 dado:'$f(x,y)=x^2+y^2-2x-4y$',
 fala:'Arraste o ponto até as duas parciais ficarem zero ao mesmo tempo.',
 fig:{s:desl,levels:8,jan:[-1,3,0,4],ponto:[2.4,.8],arrasta:true,pCor:'grad',
  extra:function(g){var p=g.st.p,v=[2*p[0]-2,2*p[1]-4];if(Math.hypot(v[0],v[1])>.2)g.seta(p[0],p[1],p[0]+v[0]*.2,p[1]+v[1]*.2,'grad',5)},
  leitura:function(st){return[['∂f/∂x = 2x − 2',fmt(2*st.p[0]-2,1)],['∂f/∂y = 2y − 4',fmt(2*st.p[1]-4,1)]]}},
 meta:function(st){return Math.abs(2*st.p[0]-2)<.15&&Math.abs(2*st.p[1]-4)<.15},
 porque:'Zerar $2x-2$ fixa o $x$. Zerar $2y-4$ fixa o $y$. Achar ponto estacionário é resolver esse sistema.',
 conta:'$$2x-2=0\\ \\Rightarrow\\ x=1\\qquad\\qquad2y-4=0\\ \\Rightarrow\\ y=2$$'},

{tipo:'deducao',rot:'De onde vem · o sistema',
 dado:'$f(x,y)=x^2+y^2-2x-4y$',
 fala:'O que você fez arrastando, agora no papel.',
 fig:{s:desl,levels:8,jan:[-1,3,0,4],extra:function(g){var n=g.st.n;
   if(n>=2){g.linha([[1,0],[1,4]],'accent',3);g.texto(1,3.6,'∂f/∂x = 0','accent',15,8,0)}
   if(n>=3){g.linha([[-1,2],[3,2]],'div',3);g.texto(2,2,'∂f/∂y = 0','div',15,0,-10)}
   if(n>=4)g.ponto(1,2,'grad','(1, 2)')}},
 linhas:[
  {eq:'$$\\nabla f=(2x-2,\\ \\ 2y-4)$$',por:'As duas leituras que você zerou arrastando o ponto.'},
  {eq:'$$2x-2=0\\ \\Rightarrow\\ x=1$$',por:'Primeira equação de $\\nabla f=\\vec 0$. Vale em toda a reta $x=1$.'},
  {eq:'$$2y-4=0\\ \\Rightarrow\\ y=2$$',por:'Segunda equação. Vale em toda a reta $y=2$.'},
  {eq:'$$\\nabla f=\\vec 0\\ \\text{ só em }\\ (1,\\,2)$$',por:'O ponto estacionário é onde as duas valem juntas: o cruzamento das retas.'}],
 guarda:{nome:'Como achar ponto estacionário',tex:'$$\\frac{\\partial f}{\\partial x}=0\\quad\\text{e}\\quad\\frac{\\partial f}{\\partial y}=0$$',nota:'Resolva o sistema. Todas as parciais zeram no mesmo ponto.'}},

{tipo:'escolha',rot:'Na prova · sistema com x e y misturados',
 dado:'$f(x,y)=x^2+xy+y^2-3x$',
 fala:'Qual é o ponto estacionário?',g2:true,
 fig:{s:acop,levels:9,jan:[-3,4,-3.5,3.5],extra:function(g){var e=g.st.fim;
   g.ponto(1,1,e?'muted':'accent','(1, 1)');g.ponto(-2,1,e?'muted':'accent','(−2, 1)');g.ponto(0,0,e?'muted':'accent','(0, 0)');g.ponto(2,-1,e?'ok':'accent','(2, −1)')}},
 opcoes:['$(1,\\,1)$','$(2,\\,-1)$','$(-2,\\,1)$','$(0,\\,0)$'],certa:1,
 porque:'$(1,1)$ zera só a primeira equação e $(-2,1)$ só a segunda. Precisa zerar as duas juntas: isole uma letra e substitua.',
 conta:'$$\\frac{\\partial f}{\\partial x}=2x+y-3=0\\qquad\\frac{\\partial f}{\\partial y}=x+2y=0\\ \\Rightarrow\\ x=-2y$$$$2(-2y)+y-3=0\\ \\Rightarrow\\ -3y=3\\ \\Rightarrow\\ y=-1,\\quad x=2$$'},

{tipo:'escolha',rot:'Na prova · mais de um ponto',
 dado:'$f(x,y)=x^3-3x+y^2$',
 fala:'Quais são os pontos estacionários?',
 fig:{s:cub,levels:10,jan:[-2.5,2.5,-2.5,2.5],extra:function(g){
   if(g.st.fim){g.ponto(1,0,'ok','(1, 0)');g.ponto(-1,0,'ok','(−1, 0)')}}},
 opcoes:['Só $(1,\\,0)$','$(1,\\,0)$ e $(-1,\\,0)$','Só $(0,\\,0)$','$(1,\\,1)$ e $(-1,\\,-1)$'],certa:1,g2:true,
 porque:'$x^2=1$ tem duas raízes. Esquecer o $x=-1$ é o erro mais comum aqui.',
 conta:'$$\\frac{\\partial f}{\\partial x}=3x^2-3=0\\ \\Rightarrow\\ x^2=1\\ \\Rightarrow\\ x=\\pm1$$$$\\frac{\\partial f}{\\partial y}=2y=0\\ \\Rightarrow\\ y=0$$'},

{tipo:'escolha',rot:'Autoestudo · teste da segunda derivada',
 dado:'$H=f_{xx}\\,f_{yy}-(f_{xy})^2$<br>$H&lt;0$: sela.$\\quad H&gt;0$: mínimo se $f_{xx}&gt;0$, máximo se $f_{xx}&lt;0$.<br>$f=x^3-3x+y^2$ no ponto $(-1,\\,0)$',
 fala:'O ponto estacionário $(-1,0)$ é o quê?',g2:true,
 fig:{s:cub,levels:10,jan:[-2.5,2.5,-2.5,2.5],extra:function(g){
   g.ponto(-1,0,g.st.fim?'ok':'accent',g.st.fim?'sela':'(−1, 0)');if(g.st.fim)g.ponto(1,0,'muted','mínimo')}},
 opcoes:['Máximo local','Mínimo local','Ponto de sela','Teste inconclusivo'],certa:2,
 porque:'$H$ negativo: curva para baixo em $x$ e para cima em $y$, como uma sela.',
 conta:'$$f_{xx}=6x=-6\\qquad f_{yy}=2\\qquad f_{xy}=0$$$$H=(-6)\\cdot2-0^2=-12&lt;0\\ \\Rightarrow\\ \\text{sela}$$',
 guarda:{nome:'Teste da segunda derivada',tex:'$$H=f_{xx}\\,f_{yy}-(f_{xy})^2$$',nota:'$H&lt;0$: sela. $H&gt;0$: mínimo se $f_{xx}&gt;0$, máximo se $f_{xx}&lt;0$. $H=0$: inconclusivo. Nos slides está como referência, sem precisar memorizar.'}},

{tipo:'numero',rot:'Sem olhar o caderno',
 dado:'$f(x,y)=\\text{sen}(xy)$',
 fala:'Quanto vale $\\dfrac{\\partial f}{\\partial x}$ no ponto $(0,\\,5)$?',
 resposta:5,porque:'Cadeia: cosseno do de dentro vezes a derivada do de dentro em $x$, que é $y$.',
 conta:'$$\\frac{\\partial f}{\\partial x}=\\cos(xy)\\cdot y\\ \\xrightarrow{(0,\\,5)}\\ \\cos0\\cdot5=5$$'},

{tipo:'numero',rot:'Sem olhar o caderno',
 dado:'$f(x,y)=x^2-6x+y^2+2y$',
 fala:'Qual é a coordenada $x$ do ponto estacionário?',
 resposta:3,porque:'Zere cada parcial. Aqui cada equação tem uma letra só.',
 conta:'$$2x-6=0\\ \\Rightarrow\\ x=3\\qquad2y+2=0\\ \\Rightarrow\\ y=-1\\qquad\\text{ponto }(3,\\,-1)$$'},

{tipo:'escolha',rot:'Sem olhar o caderno',
 dado:'$f(x,y,z)=xyz+z^2,\\quad P=(1,\\,2,\\,3)$',
 fala:'Quanto vale $\\nabla f$ em $P$?',g2:true,
 opcoes:['$(6,\\,3,\\,2)$','$(6,\\,3,\\,6)$','$(6,\\,3,\\,8)$','$(6,\\,6,\\,8)$'],certa:2,
 porque:'Na terceira componente o $z$ aparece em dois termos: some os dois.',
 conta:'$$\\nabla f=(yz,\\ \\ xz,\\ \\ xy+2z)$$$$\\nabla f(P)=(2\\cdot3,\\ 1\\cdot3,\\ 1\\cdot2+2\\cdot3)=(6,\\,3,\\,8)$$'}
]});
})();

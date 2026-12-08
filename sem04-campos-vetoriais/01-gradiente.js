// Sem04 · Lição 1 · Gradiente
(function(){
var morro=function(x,y){return 100-x*x-2*y*y}, gM=function(x,y){return[-2*x,-4*y]};
var sela=function(x,y){return x*x-y*y}, gS=function(x,y){return[2*x,-2*y]};
var P0=[1.5,1], G0=gM(1.5,1); // (-3,-4), módulo 5
function un(v){var m=Math.hypot(v[0],v[1]);return[v[0]/m,v[1]/m]}
var cand={A:un([-3,-4]),B:un([-1.5,-1]),C:[-1,0],D:un([4,-3])};
function ganho(st){var a=st.v.ang*Math.PI/180;return G0[0]*Math.cos(a)+G0[1]*Math.sin(a)}
function giro(g){
  var st=g.st,a=st.v.ang*Math.PI/180,q=ganho(st),cor=Math.abs(q)<.1?'muted':(q>0?'ok':'bad');
  g.nivel(morro(P0[0],P0[1]),'ink',2);
  if(st.fim)g.seta(P0[0],P0[1],P0[0]+G0[0]*.3,P0[1]+G0[1]*.3,'grad',5);
  g.seta(P0[0],P0[1],P0[0]+Math.cos(a)*1.1,P0[1]+Math.sin(a)*1.1,cor,3.5);
  g.ponto(P0[0],P0[1],'ink','P');
  if(st.fim&&st.ok)g.texto(P0[0]+G0[0]*.3,P0[1]+G0[1]*.3,'∇f','grad',17,-34,22);
}
var ctlAng=[{k:'ang',rot:'direção',min:0,max:360,passo:1,v:20,un:'°'}];
var leGanho=function(st){return[['ganho de altura por metro',fmt(ganho(st))]]};

Licao({
titulo:'Gradiente',cor:'grad',proxima:'02-divergente.html',
passos:[
{tipo:'ver',
 fala:'Um morro visto de cima. <small>Cor forte = alto. Cada linha liga pontos de mesma altura (curva de nível).</small>',
 fig:{s:morro,levels:7,ponto:[2,1.5],arrasta:true,leitura:function(st){return[['altura f',fmt(morro(st.p[0],st.p[1]),1)]]}}},

{tipo:'meta',fala:'Arraste o ponto até o topo.',
 fig:{s:morro,levels:7,ponto:[2,-1.5],arrasta:true,leitura:function(st){return[['altura f',fmt(morro(st.p[0],st.p[1]),1)]]}},
 meta:function(st){return Math.hypot(st.p[0],st.p[1])<.22},
 porque:'No topo a altura para de crescer em qualquer direção. Guarde isso.'},

{tipo:'escolha',fala:'Você está em P. Qual seta sobe mais rápido?',g2:true,
 fig:{s:morro,levels:7,extra:function(g){
   Object.keys(cand).forEach(function(k){var u=cand[k],certa=k==='A';
     g.seta(P0[0],P0[1],P0[0]+u[0]*1.15,P0[1]+u[1]*1.15,g.st.fim?(certa?'ok':'muted'):'accent',3.5);
     g.texto(P0[0]+u[0]*1.15,P0[1]+u[1]*1.15,k,g.st.fim?(certa?'ok':'muted'):'accent',18,u[0]*16-5,-u[1]*16+6)});
   g.ponto(0,0,'grad','topo');g.ponto(P0[0],P0[1],'ink','P')}},
 opcoes:['A','B (reta pro topo)','C','D'],certa:0,
 porque:'A cruza a curva de nível em ângulo reto: caminho mais curto até a próxima linha. B mira o topo, mas sobe menos por metro.'},

{tipo:'ver',rot:'Nome',
 fala:'Essa seta é o <b>gradiente</b>, $\\nabla f$. <small>Existe uma em cada ponto. Mova o ponto e veja ela mudar.</small>',
 fig:{s:morro,levels:7,f:gM,N:9,fColor:'muted',ponto:[1.5,1],arrasta:true,pCor:'grad',
  extra:function(g){var p=g.st.p,v=gM(p[0],p[1]);g.seta(p[0],p[1],p[0]+v[0]*.22,p[1]+v[1]*.22,'grad',5)},
  leitura:function(st){var v=gM(st.p[0],st.p[1]);return[['∇f','('+fmt(v[0],1)+' ; '+fmt(v[1],1)+')'],['tamanho',fmt(Math.hypot(v[0],v[1]),1)]]}}},

{tipo:'escolha',rot:'De onde vem · 1',
 dado:'$f(x,y) = 100 - x^2 - 2y^2$',
 fala:'Ande só em $x$, com $y$ parado. A que taxa $f$ muda?',g2:true,
 fig:{s:morro,levels:7,extra:function(g){g.linha([[-3,1],[3,1]],'accent',2,[6,5]);g.seta(1.5,1,2.4,1,'accent',4);g.ponto(1.5,1,'ink','P');g.texto(2.4,1,'só x','accent',15,6,-10)}},
 opcoes:['$-2x$','$-4y$','$-2x-4y$','$100$'],certa:0,
 porque:'Com $y$ parado, $2y^2$ é constante e some na derivada. Isso é a derivada parcial $\\partial f/\\partial x$.',
 conta:'$$\\frac{\\partial f}{\\partial x}=\\underbrace{100}_{0}\\ \\underbrace{-\\,x^2}_{-2x}\\ \\underbrace{-\\,2y^2}_{0}=-2x$$',
 guarda:{nome:'Derivada parcial',tex:'$$\\frac{\\partial f}{\\partial x}$$',nota:'Deriva em $x$ e trata $y$ como número.'}},

{tipo:'escolha',rot:'De onde vem · 2',
 dado:'$f(x,y) = 100 - x^2 - 2y^2$',
 fala:'Agora só em $y$, com $x$ parado. A que taxa $f$ muda?',g2:true,
 fig:{s:morro,levels:7,extra:function(g){g.linha([[1.5,-3],[1.5,3]],'accent',2,[6,5]);g.seta(1.5,1,1.5,1.9,'accent',4);g.ponto(1.5,1,'ink','P');g.texto(1.5,1.9,'só y','accent',15,8,0)}},
 opcoes:['$-2x$','$-4y$','$-4$','$-2y^2$'],certa:1,
 porque:'$x$ parado: $100$ e $x^2$ são constantes, derivada zero. Só $-2y^2$ muda.',
 conta:'$$\\frac{\\partial f}{\\partial y}=\\underbrace{100}_{0}\\ \\underbrace{-\\,x^2}_{0}\\ \\underbrace{-\\,2y^2}_{-4y}=-4y$$'},

{tipo:'ver',rot:'De onde vem · 3',
 dado:'Em $P$:$\\quad\\dfrac{\\partial f}{\\partial x}=-3\\qquad\\dfrac{\\partial f}{\\partial y}=-4$',
 fala:'Passo torto = um pedaço em $x$ + um pedaço em $y$. <small>Mexa nos dois. Cada pedaço muda a altura do seu jeito, e o total é a soma.</small>',
 fig:{s:morro,levels:9,jan:[.7,2.3,.2,1.8],eixos:false,
  controles:[{k:'dx',rot:'dx',min:-.3,max:.3,passo:.05,v:.2,d:2},{k:'dy',rot:'dy',min:-.3,max:.3,passo:.05,v:.1,d:2}],
  extra:function(g){var dx=g.st.v.dx,dy=g.st.v.dy;
    if(Math.abs(dx)>.01){g.seta(1.5,1,1.5+dx,1,'accent',4);g.texto(1.5+dx/2,1,'dx','accent',16,-8,24)}
    if(Math.abs(dy)>.01){g.seta(1.5+dx,1,1.5+dx,1+dy,'div',4);g.texto(1.5+dx,1+dy/2,'dy','div',16,10,5)}
    if(Math.hypot(dx,dy)>.01)g.seta(1.5,1,1.5+dx,1+dy,'ink',4);
    g.ponto(1.5,1,'ink','P')},
  leitura:function(st){var dx=st.v.dx,dy=st.v.dy;return[
    ['em x: −3 × '+fmt(dx),fmt(-3*dx)],['em y: −4 × '+fmt(dy),fmt(-4*dy)],['soma',fmt(-3*dx-4*dy)],
    ['altura real mudou',fmt(morro(1.5+dx,1+dy)-morro(1.5,1))]]}}},

{tipo:'deducao',rot:'De onde vem · 4',
 dado:'Em $P$:$\\quad\\dfrac{\\partial f}{\\partial x}=-3\\qquad\\dfrac{\\partial f}{\\partial y}=-4$',
 fala:'A mesma soma, agora em símbolos.',
 fig:{s:morro,levels:7,extra:function(g){var n=g.st.n;
   g.seta(1.5,1,2.3,1,'accent',3);g.seta(2.3,1,2.3,1.6,'div',3);g.seta(1.5,1,2.3,1.6,'ink',4);
   g.texto(1.9,1,'dx','accent',15,-8,20);g.texto(2.3,1.3,'dy','div',15,8,5);g.texto(2.3,1.6,'passo','ink',15,6,-8);
   if(n>=2){g.seta(1.5,1,1.5+G0[0]*.3,1+G0[1]*.3,'grad',5);g.texto(1.5+G0[0]*.3,1+G0[1]*.3,'∇f','grad',17,-34,22)}
   if(n>=3)g.texto(1.5,1,'θ','ink',17,-22,-14);
   g.ponto(1.5,1,'ink','P')}},
 linhas:[
  {eq:'$$\\Delta f \\approx \\underbrace{(-3)}_{\\partial f/\\partial x}\\,dx \\quad+\\quad \\underbrace{(-4)}_{\\partial f/\\partial y}\\,dy$$',por:'É a soma que você acabou de fazer com os dois sliders.'},
  {eq:'$$\\Delta f \\approx \\underbrace{(-3,\\,-4)}_{\\nabla f}\\cdot\\underbrace{(dx,\\,dy)}_{\\text{passo}}$$',por:'Multiplicar par com par e somar é um produto escalar. O vetor das parciais ganha nome: gradiente.'},
  {eq:'$$\\Delta f \\approx \\|\\nabla f\\|\\cdot\\|\\text{passo}\\|\\cdot\\cos\\theta$$',por:'Outro jeito de escrever o mesmo produto escalar: tamanho, tamanho, cosseno do ângulo entre os dois.'},
  {eq:'$$\\cos\\theta = 1 \\ \\Rightarrow\\ \\text{ganho máximo}$$',por:'Tamanhos fixos, só o ângulo muda. Maior ganho com ângulo zero: andar na direção de $\\nabla f$. Por isso ele aponta para a subida mais rápida.'}],
 guarda:{nome:'Gradiente',tex:'$$\\nabla f=\\left(\\frac{\\partial f}{\\partial x},\\frac{\\partial f}{\\partial y}\\right)$$',nota:'Vem de $\\Delta f\\approx\\nabla f\\cdot\\text{passo}$.'}},

{tipo:'meta',rot:'Teste a dedução',
 dado:'$f = 100 - x^2 - 2y^2,\\quad P=(1{,}5\\,;\\,1)$',
 fala:'Gire a seta até o ganho ficar máximo.',
 fig:{s:morro,levels:7,controles:ctlAng,extra:giro,leitura:leGanho},
 meta:function(st){return ganho(st)>=4.975},
 porque:'A seta caiu em cima de $\\nabla f$, e o ganho máximo é o tamanho dele.',
 conta:'$$\\nabla f=(-2x,\\,-4y)\\ \\xrightarrow{P=(1{,}5;\\,1)}\\ (-3,\\,-4)\\qquad \\|\\nabla f\\|=\\sqrt{9+16}=5$$',
 guarda:{nome:'Taxa máxima',tex:'$$\\text{taxa máx}=\\|\\nabla f\\|$$',nota:'Subida mais rápida: direção de $\\nabla f$. Descida: $-\\nabla f$.'}},

{tipo:'meta',dado:'$\\nabla f(P)=(-3,\\,-4)$',fala:'Agora ache uma direção com ganho zero.',
 fig:{s:morro,levels:7,controles:[{k:'ang',rot:'direção',min:0,max:360,passo:1,v:233,un:'°'}],extra:giro,leitura:leGanho},
 meta:function(st){return Math.abs(ganho(st))<.09},
 porque:'A seta deitou sobre a curva de nível. Por isso $\\nabla f$ é sempre perpendicular à curva de nível.',
 conta:'$$\\text{ganho}=\\|\\nabla f\\|\\cos\\theta=5\\cdot\\cos 90^\\circ=0$$',
 guarda:{nome:'Perpendicular',tex:'$$\\nabla f\\perp\\text{curva de nível}$$',nota:'Andar na curva de nível não muda $f$.'}},

{tipo:'escolha',dado:'$f = 100 - x^2 - 2y^2,\\quad A=(0{,}5\\,;\\,0),\\ B=(0\\,;\\,2)$',fala:'Onde o terreno é mais íngreme?',g2:true,
 fig:{s:morro,levels:9,extra:function(g){g.ponto(.5,0,'accent','A');g.ponto(0,2,'div','B');
   if(g.st.fim){g.seta(.5,0,.5-1*.25,0,'accent',4);g.seta(0,2,0,2-8*.25,'div',4)}}},
 opcoes:['A','B'],certa:1,
 porque:'Em B as curvas estão apertadas: a altura muda muito em pouco chão.',
 conta:'$$\\nabla f=(-2x,-4y):\\quad A\\to(-1,0),\\ \\|\\cdot\\|=1\\qquad B\\to(0,-8),\\ \\|\\cdot\\|=8$$'},

{tipo:'meta',rot:'Outro terreno',fala:'Isto é uma sela, $f=x^2-y^2$. Ache o ponto onde $\\nabla f = \\vec 0$.',
 fig:{s:sela,levels:8,f:gS,N:9,fColor:'muted',ponto:[1.8,1.2],arrasta:true,pCor:'grad',
  extra:function(g){var p=g.st.p,v=gS(p[0],p[1]);if(Math.hypot(v[0],v[1])>.05)g.seta(p[0],p[1],p[0]+v[0]*.25,p[1]+v[1]*.25,'grad',5)},
  leitura:function(st){var v=gS(st.p[0],st.p[1]);return[['∇f','('+fmt(v[0],1)+' ; '+fmt(v[1],1)+')']]}},
 meta:function(st){return Math.hypot(st.p[0],st.p[1])<.15},
 porque:'Gradiente nulo = ponto crítico. Pode ser topo, fundo ou sela (sobe num eixo, desce no outro).',
 guarda:{nome:'Ponto crítico',tex:'$$\\nabla f=\\vec 0$$',nota:'Topo, fundo ou sela.'}},

{tipo:'escolha',rot:'Na prova · Atividade 2 dos slides',
 dado:'$f(x,y)=x^2y-y^3$',
 fala:'Quanto vale $\\dfrac{\\partial f}{\\partial x}$?',g2:true,
 opcoes:['$2xy$','$x^2-3y^2$','$2xy-3y^2$','$2x$'],certa:0,
 porque:'Derivando em $x$, o $y$ é tratado como número.',
 conta:'$$\\frac{\\partial f}{\\partial x}=\\underbrace{x^2y}_{2x\\cdot y}\\ \\underbrace{-\\,y^3}_{0}=2xy$$'},

{tipo:'escolha',rot:'Na prova · Atividade 2 dos slides',
 dado:'$f(x,y)=x^2y-y^3$',
 fala:'E $\\dfrac{\\partial f}{\\partial y}$?',g2:true,
 opcoes:['$2xy$','$x^2-3y^2$','$-3y^2$','$x^2-y^2$'],certa:1,
 porque:'Derivando em $y$, o $x^2$ é um número multiplicando $y$.',
 conta:'$$\\frac{\\partial f}{\\partial y}=\\underbrace{x^2y}_{x^2\\cdot 1}\\ \\underbrace{-\\,y^3}_{-3y^2}=x^2-3y^2$$'},

{tipo:'escolha',rot:'Na prova · Atividade 2 dos slides',
 dado:'$f=x^2y-y^3\\quad\\Rightarrow\\quad\\nabla f=(2xy,\\ x^2-3y^2)$',
 fala:'Quanto vale $\\nabla f$ em $(1,1)$?',g2:true,
 opcoes:['$(2,\\,2)$','$(2,\\,-2)$','$(1,\\,-2)$','$(2,\\,-3)$'],certa:1,
 porque:'Deriva primeiro, troca os números só no fim.',
 conta:'$$\\nabla f(1,1)=(2\\cdot1\\cdot1,\\ 1^2-3\\cdot1^2)=(2,\\,-2)$$'},

{tipo:'escolha',rot:'Na prova · 3 variáveis',
 dado:'$f(x,y,z)=x^2y+yz^3,\\quad P=(1,\\,2,\\,-1)$',
 fala:'Qual é $\\nabla f$ em $P$?',g2:true,
 opcoes:['$(4,\\,0,\\,6)$','$(4,\\,2,\\,6)$','$(4,\\,0,\\,-6)$','$(2,\\,0,\\,6)$'],certa:0,
 porque:'Cuidado com o sinal: $z^3=-1$, mas $z^2=+1$.',
 conta:'$$\\nabla f=(2xy,\\ x^2+z^3,\\ 3yz^2)$$$$\\nabla f(P)=(2\\cdot1\\cdot2,\\ 1+(-1),\\ 3\\cdot2\\cdot1)=(4,\\,0,\\,6)$$',
 guarda:{nome:'Gradiente em 3D',tex:'$$\\nabla f=\\left(\\frac{\\partial f}{\\partial x},\\frac{\\partial f}{\\partial y},\\frac{\\partial f}{\\partial z}\\right)$$'}},

{tipo:'numero',rot:'Sem olhar o caderno',
 dado:'$\\nabla f=(6,\\,-8)$',
 fala:'Qual a maior taxa de subida possível nesse ponto?',
 resposta:10,porque:'Taxa máxima é o tamanho do gradiente.',
 conta:'$$\\|\\nabla f\\|=\\sqrt{6^2+(-8)^2}=\\sqrt{36+64}=10$$'},

{tipo:'escolha',rot:'Sem olhar o caderno',
 dado:'$\\nabla f=(6,\\,-8)$',
 fala:'Uma bola solta nesse ponto rola em qual direção?',g2:true,
 opcoes:['$(6,\\,-8)$','$(-6,\\,8)$','$(8,\\,6)$','Fica parada'],certa:1,
 porque:'Descida mais rápida é $-\\nabla f$. Já $(8,6)$ é perpendicular: anda na curva de nível, altura não muda.',
 conta:'$$-\\nabla f=(-6,\\,8)\\qquad (6,-8)\\cdot(8,6)=48-48=0$$'}
]});
})();

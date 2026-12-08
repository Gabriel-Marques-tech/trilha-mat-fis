// Sem05 · Lição 3 · Potencial elétrico e gradiente
// Unidades das figuras: posição em m, carga em nC, potencial em V. Com K = 9·10⁹, V = 9·Q/r e E = 9·Q/r².
(function(){
function carga(g,x,y,q,rot,dx,dy){var c=g.c,cor=q>0?'bad':(q<0?'accent':'muted');
  g.circ(x,y,13,cor,null,cor);
  c.fillStyle=g.T.surface;c.font='700 18px "Space Grotesk",system-ui,sans-serif';c.textAlign='center';c.textBaseline='middle';
  c.fillText(q>0?'+':(q<0?'−':'?'),g.X(x),g.Y(y)+1);c.textAlign='start';c.textBaseline='alphabetic';
  if(rot)g.texto(x,y,rot,cor,14,dx==null?-rot.length*3.8:dx,dy==null?-22:dy)}
function Vpt(Q,cx,cy,x,y,rmin){return 9*Q/Math.max(Math.hypot(x-cx,y-cy),rmin||.05)}
function Ept(Q,cx,cy,x,y,rmin){var dx=x-cx,dy=y-cy,r=Math.hypot(dx,dy);if(r<1e-6)return[0,0];var rc=Math.max(r,rmin||.05),m=9*Q/(rc*rc);return[m*dx/r,m*dy/r]}
// morro: Q = +4 nC na origem, limitado perto da carga para o mapa de cor não saturar
var morro=function(x,y){return Vpt(4,0,0,x,y,.6)};
var Vm=function(p){return 36/Math.max(.3,Math.hypot(p[0],p[1]))};
// dipolo: +4 nC em (−1,5; 0) e −4 nC em (1,5; 0)
var dip=function(x,y){return Vpt(4,-1.5,0,x,y,.6)+Vpt(-4,1.5,0,x,y,.6)};
var Edip=function(x,y,rm){var a=Ept(4,-1.5,0,x,y,rm||.6),b=Ept(-4,1.5,0,x,y,rm||.6);return[a[0]+b[0],a[1]+b[1]]};
// campo uniforme: V = 60 − 200x
var rampa=function(x){return 60-200*x};
// eixos de gráfico: origem em (0,0), até (xm,ym)
function eixosG(g,xm,ym,rx,ry,tx,ty){
  g.seta(0,0,xm,0,'muted',1.5);g.seta(0,0,0,ym,'muted',1.5);
  g.texto(xm,0,rx,'muted',13,-34,36);g.texto(0,ym,ry,'muted',13,10,8);
  tx.forEach(function(x){g.linha([[x,0],[x,-ym*.02]],'muted',1.5);g.texto(x,0,''+x,'muted',12,-4,18)});
  ty.forEach(function(y){g.linha([[0,y],[-xm*.015,y]],'muted',1.5);g.texto(0,y,''+y,'muted',12,-26,4)});
}
// área sob E(r) = 36/r², de r até a borda
function areaE(g,r){var c=g.c,x,n=120,xm=6.9;
  c.globalAlpha=.28;c.fillStyle=g.T.grad;c.beginPath();c.moveTo(g.X(r),g.Y(0));
  for(x=0;x<=n;x++){var xx=r+(xm-r)*x/n;c.lineTo(g.X(xx),g.Y(36/(xx*xx)))}
  c.lineTo(g.X(xm),g.Y(0));c.closePath();c.fill();c.globalAlpha=1;
  eixosG(g,7,40,'r (m)','E (N/C)',[1,2,3,4,5,6],[9,18,36]);
  g.curva(function(x){return 36/(x*x)},'ink',2.5,.95,6.9);
  g.linha([[r,0],[r,36/(r*r)]],'grad',2,[5,4]);g.ponto(r,36/(r*r),'grad');
  g.texto(r,36/(r*r),'P','grad',15,10,-8);
  g.texto(3.3,24,'área pintada = V em P','grad',15,0,0);
  g.texto(6.9,0,'→ ∞','muted',13,-22,20);
}
function numArea(r){var s=0,a=r,b,k;for(k=0;k<4000;k++){b=a*1.003;s+=36/(a*b)*(b-a);a=b}return s+36/a}
// corte V(x) = 36/x com secante
function corte(g,dx){
  eixosG(g,6,42,'x (m)','V (V)',[1,2,3,4,5],[12,18,36]);
  g.curva(function(x){return 36/x},'ink',2.5,.87,5.9);
  var x1=2+dx,m=(36/x1-18)/dx;
  g.linha([[.8,18+m*(.8-2)],[4.6,18+m*(4.6-2)]],'grad',2.5);
  g.linha([[2,18],[x1,18],[x1,36/x1]],'muted',1.5,[4,4]);
  g.texto(2+dx/2,18,'Δx','muted',13,-8,-8);g.texto(x1,(18+36/x1)/2,'ΔV','muted',13,8,4);
  g.ponto(2,18,'ink');g.ponto(x1,36/x1,'grad');
}
var dadoA9='$V(x,y,z)=5x^2y-2yz^3+7z\\qquad\\vec E=-\\nabla V$';

Licao({
titulo:'Potencial elétrico e gradiente',cor:'grad',proxima:'04-energia-trabalho.html',
passos:[
{tipo:'ver',
 fala:'O potencial elétrico $V$ de uma carga positiva é um morro visto de cima. <small>Cor forte é $V$ alto. Cada linha liga pontos de mesmo potencial: é uma equipotencial.</small>',
 fig:{s:morro,levels:8,eixos:false,ponto:[2,0],arrasta:true,
  extra:function(g){carga(g,0,0,1,'Q = +4 nC',-34,36)},
  leitura:function(st){var r=Math.max(.3,Math.hypot(st.p[0],st.p[1]));return[['distância r',fmt(r,2)+' m'],['potencial V',fmt(36/r,1)+' V']]}}},

{tipo:'escolha',
 fala:'Solto uma carga de teste <b>positiva</b> em $P$, parada. Para onde ela vai?',g2:true,
 fig:{s:morro,levels:8,eixos:false,extra:function(g){var f=g.st.fim,P=[1.2,.9],u=[.8,.6];
   [['A',u[0],u[1]],['B',-u[0],-u[1]],['C',-u[1],u[0]]].forEach(function(k){var ok=k[0]==='A',cor=f?(ok?'ok':'muted'):'accent';
     g.seta(P[0],P[1],P[0]+k[1]*1.05,P[1]+k[2]*1.05,cor,3.5);g.texto(P[0]+k[1]*1.05,P[1]+k[2]*1.05,k[0],cor,18,k[1]*16-5,-k[2]*16+6)});
   carga(g,0,0,1,'Q',-5,34);g.ponto(P[0],P[1],'ink');g.texto(P[0],P[1],'P','ink',15,10,20)}},
 opcoes:['A','B','C','Fica parada'],certa:0,
 porque:'Positiva repele positiva: ela foge de $Q$. No mapa, isso é descer o morro de potencial pela ladeira mais íngreme, como a bola da semana 4.'},

{tipo:'ver',rot:'De onde vem · 1',
 dado:'$Q=+4$ nC, ponto $P$ a $2$ m de $Q$',
 fala:'Trazer a carga de teste de muito longe até $P$ custa energia: é a energia potencial $U$. <small>Troque a carga de teste.</small>',
 fig:{s:morro,levels:8,eixos:false,controles:[{k:'q',rot:'carga de teste q',min:1,max:4,passo:1,v:1,un:' nC'}],
  extra:function(g){var q=g.st.v.q;g.linha([[3,0],[2.3,0]],'ink',2,[6,5]);g.seta(2.6,0,2.2,0,'ink',3);
    carga(g,0,0,1,'Q = +4 nC',-34,36);g.ponto(2,0,'ink');g.texto(2,0,'P','ink',15,-5,-16);g.texto(2,0,'q = '+q+' nC','ink',13,-20,30)},
  leitura:function(st){var q=st.v.q;return[['energia U',18*q+' nJ'],['U ÷ q',18*q+' ÷ '+q+' = 18 J/C']]}}},

{tipo:'deducao',rot:'De onde vem · 2',
 dado:'$Q=+4$ nC, ponto $P$ a $2$ m de $Q$',
 fala:'De novo um número que não depende da carga de teste.',
 fig:{s:morro,levels:8,eixos:false,extra:function(g){
    carga(g,0,0,1,'Q = +4 nC',-34,36);g.ponto(2,0,'ink');g.texto(2,0,'P','ink',15,-5,-16);
    if(g.st.n>=2)g.texto(2,0,'V = 18 V','ink',15,-20,30)}},
 linhas:[
  {eq:'$$\\frac{U}{q}=\\frac{18\\ \\text{nJ}}{1\\ \\text{nC}}=\\frac{36\\ \\text{nJ}}{2\\ \\text{nC}}=\\frac{72\\ \\text{nJ}}{4\\ \\text{nC}}=18\\ \\frac{\\text{J}}{\\text{C}}$$',por:'São as leituras do slider: a energia dobra junto com a carga de teste, a razão fica igual.'},
  {eq:'$$V=\\frac{U}{q}$$',por:'Potencial elétrico: energia potencial por unidade de carga. É do ponto, como o campo. Mas é escalar: um número, sem direção.'},
  {eq:'$$1\\ \\text{V}=1\\ \\frac{\\text{J}}{\\text{C}}$$',por:'A unidade ganha nome: volt.'},
  {eq:'$$U=q\\,V$$',por:'De volta: a energia de qualquer carga colocada ali. Aqui, $2\\ \\text{nC}\\cdot18\\ \\text{V}=36$ nJ.'}],
 guarda:{nome:'Potencial elétrico',tex:'$$V=\\frac{U}{q}$$',nota:'Energia potencial por unidade de carga. Escalar. $1$ V $=1$ J/C.'}},

{tipo:'ver',rot:'De onde vem · 3',
 dado:'$Q=+4$ nC$\\quad\\Rightarrow\\quad E(r)=\\dfrac{KQ}{r^2}=\\dfrac{36}{r^2}$ N/C',
 fala:'Solta em $P$, a carga de teste é empurrada pelo campo até o infinito. <small>A área sob a curva de $E$ é o trabalho por unidade de carga nesse trajeto: é o potencial em $P$. Mude $r$.</small>',
 fig:{jan:[-.9,7.3,-6,43],asp:1.3,eixos:false,controles:[{k:'r',rot:'distância r de P',min:1,max:6,passo:.5,v:2,d:1,un:' m'}],
  extra:function(g){areaE(g,g.st.v.r)},
  leitura:function(st){var r=st.v.r;return[['campo em P',fmt(36/(r*r),1)+' N/C'],['área de r até ∞',fmt(numArea(r),1)+' V'],['36 ÷ r',fmt(36/r,1)]]}}},

{tipo:'deducao',rot:'De onde vem · 4',
 dado:'$Q=+4$ nC$\\quad\\Rightarrow\\quad E(r)=\\dfrac{KQ}{r^2}=\\dfrac{36}{r^2}$ N/C',
 fala:'A área que você mediu é uma integral.',
 fig:{jan:[-.9,7.3,-6,43],asp:1.3,eixos:false,extra:function(g){areaE(g,2)}},
 linhas:[
  {eq:'$$V(2\\ \\text{m})=\\text{área de }2\\text{ até }\\infty=18\\ \\text{V}=\\frac{36}{2}$$',por:'Leitura da tela anterior: a área sempre deu $36\\div r$.'},
  {eq:'$$V(r)=-\\int_{\\infty}^{r}\\vec E\\cdot d\\vec l=\\int_{r}^{\\infty}\\frac{KQ}{{r\'}^2}\\,dr\'$$',por:'Área é integral. A definição usa $V_\\infty=0$ e um sinal de menos, que some ao inverter os limites.'},
  {eq:'$$V(r)=KQ\\left[-\\frac{1}{r\'}\\right]_{r}^{\\infty}=KQ\\left(0+\\frac{1}{r}\\right)$$',por:'A primitiva de $1/{r\'}^2$ é $-1/r\'$, e no infinito ela vale zero.'},
  {eq:'$$V(r)=\\frac{KQ}{r}$$',por:'Entra o sinal de $Q$: carga negativa cria potencial negativo, um poço em vez de um morro. Confere: $9\\cdot10^{9}\\cdot4\\cdot10^{-9}\\div2=18$ V.'}],
 guarda:{nome:'Potencial de carga pontual',tex:'$$V=\\frac{KQ}{r}$$',nota:'Com o sinal de $Q$. Zero no infinito. Cai com $1/r$, enquanto o campo cai com $1/r^2$.'}},

{tipo:'escolha',
 dado:'$V=\\dfrac{KQ}{r}\\qquad E=\\dfrac{K|Q|}{r^2}$',
 fala:'A distância até a carga dobra. O que acontece com $V$ e com $E$?',
 fig:{s:morro,levels:8,eixos:false,extra:function(g){var f=g.st.fim;
    carga(g,0,0,1,'Q = +4 nC',-34,36);g.ponto(1,0,'ink');g.ponto(2,0,'ink');
    g.texto(1,0,f?'36 V, 36 N/C':'r = 1 m','ink',13,-30,-14);g.texto(2,0,f?'18 V, 9 N/C':'r = 2 m','ink',13,-6,26)}},
 opcoes:['$V$ cai à metade, $E$ cai a um quarto','Os dois caem à metade','Os dois caem a um quarto','$V$ cai a um quarto, $E$ cai à metade'],certa:0,
 porque:'$V$ tem $r$ embaixo, $E$ tem $r^2$. Trocar um pelo outro é o engano mais comum deste assunto.',
 conta:'$$V:\\ \\frac{36}{1}=36\\ \\to\\ \\frac{36}{2}=18\\ \\text{V}$$$$E:\\ \\frac{36}{1^2}=36\\ \\to\\ \\frac{36}{2^2}=9\\ \\text{N/C}$$'},

{tipo:'meta',rot:'De onde vem · o sinal de menos 1',
 dado:'Corte do morro ao longo de $x$: $V(x)=\\dfrac{36}{x}$ V<br>Campo em $x=2$ m: $E_x=\\dfrac{36}{2^2}=+9$ N/C',
 fala:'Encolha o passo $\\Delta x$ até a inclinação da reta parar de mudar.',
 fig:{jan:[-.8,6.3,-6,45],asp:1.3,eixos:false,controles:[{k:'dx',rot:'passo Δx',min:.05,max:1,passo:.05,v:1,d:2,un:' m'}],
  extra:function(g){corte(g,g.st.v.dx)},
  leitura:function(st){var dx=st.v.dx,v=36/(2+dx);return[['V(2)','18,0 V'],['V(2 + Δx)',fmt(v,1)+' V'],['inclinação ΔV ÷ Δx',fmt((v-18)/dx,1)+' V/m'],['campo E em x = 2','+9,0 N/C']]}},
 meta:function(st){return st.v.dx<=.1},
 porque:'A inclinação do morro tende a $-9$ V/m e o campo vale $+9$ N/C. Mesmo número, sinal trocado.',
 conta:'$$\\frac{dV}{dx}=\\frac{d}{dx}\\left(\\frac{36}{x}\\right)=-\\frac{36}{x^2}\\ \\xrightarrow{x=2}\\ -9\\ \\text{V/m}$$'},

{tipo:'deducao',rot:'De onde vem · o sinal de menos 2',
 dado:'Em $x=2$ m:<br>inclinação $\\dfrac{\\partial V}{\\partial x}=-9$ V/m$\\qquad$ campo $E_x=+9$ N/C',
 fala:'O campo é a inclinação do potencial, com o sinal trocado.',
 fig:{s:morro,levels:8,eixos:false,extra:function(g){var n=g.st.n;
    g.seta(2.12,0,2.85,0,'ink',4.5);g.texto(2.2,0,n>=3?'E = −∇V':'E','ink',15,0,-14);
    if(n>=3){g.seta(1.88,0,1.05,0,'grad',4.5);g.texto(1.05,0,'∇V','grad',15,-4,-14)}
    carga(g,0,0,1,'Q',-5,34);g.ponto(2,0,'ink');g.texto(2,0,'P','ink',15,-5,26)}},
 linhas:[
  {eq:'$$E_x=+9\\qquad\\frac{\\partial V}{\\partial x}=-9\\qquad\\Rightarrow\\qquad E_x=-\\frac{\\partial V}{\\partial x}$$',por:'O que a tela anterior mostrou em $x=2$ m.'},
  {eq:'$$E_x=-\\frac{\\partial V}{\\partial x}\\qquad E_y=-\\frac{\\partial V}{\\partial y}\\qquad E_z=-\\frac{\\partial V}{\\partial z}$$',por:'O mesmo raciocínio vale em cada direção.'},
  {eq:'$$\\vec E=-\\nabla V$$',por:'$\\nabla V$ aponta para onde $V$ sobe mais rápido (semana 4). A carga positiva é empurrada para onde $V$ cai. Sentidos opostos: daí o sinal de menos.'},
  {eq:'$$-\\frac{d}{dr}\\left(\\frac{KQ}{r}\\right)=\\frac{KQ}{r^2}$$',por:'Teste com a carga pontual: derivar o potencial e trocar o sinal devolve o campo da lição anterior.'}],
 guarda:{nome:'Campo a partir do potencial',tex:'$$\\vec E=-\\nabla V$$',nota:'$E_x=-\\partial V/\\partial x$, e igual em $y$ e $z$. O campo aponta para onde o potencial cai mais rápido.'}},

{tipo:'meta',rot:'Teste a dedução',
 dado:'Dipolo: $+4$ nC à esquerda (morro) e $-4$ nC à direita (poço)',
 fala:'Arraste $P$ até um ponto onde $V=0$.',
 fig:{s:dip,levels:8,f:function(x,y){return Edip(x,y)},N:11,fColor:'muted',eixos:false,ponto:[-1.6,1.6],arrasta:true,pCor:'ink',
  extra:function(g){var p=g.st.p;if(Math.abs(p[0])<.08)p[0]=0;
    var E=Edip(p[0],p[1],.3),m=Math.hypot(E[0],E[1]),k=Math.min(m,40)/m*.03;
    g.nivel(dip(p[0],p[1]),'ink',2.5);
    if(m>1e-3){g.seta(p[0],p[1],p[0]+E[0]*k,p[1]+E[1]*k,'ink',4.5);g.texto(p[0]+E[0]*k,p[1]+E[1]*k,'E','ink',16,8,-8)}
    carga(g,-1.5,0,1,'+4 nC');carga(g,1.5,0,-1,'−4 nC')},
  leitura:function(st){var p=st.p,E=Edip(p[0],p[1],.3);return[['V em P',fmt(Vpt(4,-1.5,0,p[0],p[1],.3)+Vpt(-4,1.5,0,p[0],p[1],.3),1)+' V'],['|E| em P',fmt(Math.hypot(E[0],E[1]),1)+' N/C']]}},
 meta:function(st){return Math.abs(st.p[0])<.08},
 porque:'No meio do caminho o $+$ e o $-$ se cancelam, mas o campo ali não é zero. $V=0$ não quer dizer $E=0$: o campo é a inclinação, não a altura. E a seta sempre cruza a equipotencial em ângulo reto.'},

{tipo:'escolha',rot:'Equipotencial',
 dado:'Numa equipotencial, $V$ tem o mesmo valor em todos os pontos.',
 fala:'Num passo ao longo dela, quanto vale a componente de $\\vec E$ na direção do passo?',
 fig:{s:morro,levels:8,eixos:false,extra:function(g){var P=[1.2,1.6];
    g.nivel(18,'ink',2.5);g.seta(P[0],P[1],P[0]+.8*.9,P[1]-.6*.9,'accent',4);g.texto(P[0]+.72,P[1]-.54,'passo','accent',14,8,10);
    if(g.st.fim){g.seta(P[0],P[1],P[0]+.6*.9,P[1]+.8*.9,'ink',4.5);g.texto(P[0]+.54,P[1]+.72,'E','ink',16,8,-6)}
    carga(g,0,0,1,'Q',-5,34);g.ponto(P[0],P[1],'ink');g.texto(P[0],P[1],'P','ink',15,-22,6);g.texto(-1.9,-.6,'V = 18 V','ink',13,-30,0)}},
 opcoes:['Zero','O módulo inteiro de $\\vec E$','Depende do sentido do passo'],certa:0,
 porque:'Se $V$ não muda ao longo do passo, a derivada nessa direção é zero, e $\\vec E$ não tem componente ali. Sobra só a direção perpendicular, igual a $\\nabla f$ e curva de nível.',
 guarda:{nome:'Equipotencial',tex:'$$\\vec E\\perp\\text{equipotencial}$$',nota:'Mesmo $V$ em todos os pontos. Equipotenciais apertadas: campo forte. $V=0$ não implica $E=0$.'}},

{tipo:'numero',rot:'Diferença de potencial no espaço',
 dado:'Campo uniforme na direção $x$.<br>$V=60$ V em $x=0\\qquad V=20$ V em $x=0{,}2$ m',
 fala:'Qual é o módulo do campo? <small>Em V/m.</small>',
 fig:{jan:[-.06,.26,-.16,.16],s:function(x){return rampa(x)},levels:7,eixos:false,extra:function(g){
    g.linha([[0,-.16],[0,.16]],'ink',2.5);g.linha([[.2,-.16],[.2,.16]],'ink',2.5);
    g.texto(0,.13,'60 V','ink',15,-48,0);g.texto(.2,.13,'20 V','ink',15,8,0);
    g.linha([[0,-.12],[.2,-.12]],'muted',1.5,[5,5]);g.texto(.1,-.12,'0,2 m','muted',14,-18,20);
    if(g.st.fim)[-.04,.04].forEach(function(y){g.seta(.03,y,.17,y,'ink',4.5)});
    if(g.st.fim)g.texto(.1,.04,'E = 200 V/m','ink',15,-44,-12)}},
 resposta:200,un:'V/m',tol:.5,
 porque:'O potencial cai 40 V em 0,2 m. O campo aponta para $+x$, o lado onde $V$ diminui.',
 conta:'$$E_x=-\\frac{\\Delta V}{\\Delta x}=-\\frac{20-60}{0{,}2-0}=+\\frac{40}{0{,}2}=200\\ \\text{V/m}$$',
 guarda:{nome:'Campo uniforme',tex:'$$E=\\frac{|\\Delta V|}{d}$$',nota:'Vem de $V_f-V_i=-\\int_i^f\\vec E\\cdot d\\vec l$. $\\vec E$ aponta do potencial maior para o menor.'}},

{tipo:'escolha',rot:'Na prova · Atividade 9 dos slides',
 dado:dadoA9,
 fala:'Quanto vale $E_x$?',g2:true,
 opcoes:['$-10xy$','$10xy$','$-5x^2$','$-10x$'],certa:0,
 porque:'Deriva em $x$ com $y$ e $z$ parados, e troca o sinal. Esquecer o menos dá $10xy$.',
 conta:'$$E_x=-\\frac{\\partial V}{\\partial x}=-\\Big(\\underbrace{5x^2y}_{10xy}\\ \\underbrace{-\\,2yz^3}_{0}\\ \\underbrace{+\\,7z}_{0}\\Big)=-10xy$$'},

{tipo:'escolha',rot:'Na prova · Atividade 9 dos slides',
 dado:dadoA9,
 fala:'E $E_y$?',g2:true,
 opcoes:['$-5x^2+2z^3$','$5x^2-2z^3$','$-5x^2-2z^3$','$-10xy+2z^3$'],certa:0,
 porque:'Derivando em $y$, tanto $5x^2$ quanto $-2z^3$ são números multiplicando $y$. O menos da frente troca os dois sinais.',
 conta:'$$E_y=-\\frac{\\partial V}{\\partial y}=-\\Big(\\underbrace{5x^2y}_{5x^2}\\ \\underbrace{-\\,2yz^3}_{-2z^3}\\ \\underbrace{+\\,7z}_{0}\\Big)=-5x^2+2z^3$$'},

{tipo:'escolha',rot:'Na prova · Atividade 9 dos slides',
 dado:dadoA9,
 fala:'E $E_z$?',g2:true,
 opcoes:['$6yz^2-7$','$-6yz^2+7$','$6yz^2+7$','$-6yz^2$'],certa:0,
 porque:'$-6yz^2+7$ é a derivada $\\partial V/\\partial z$, ainda sem trocar o sinal.',
 conta:'$$E_z=-\\frac{\\partial V}{\\partial z}=-\\Big(\\underbrace{5x^2y}_{0}\\ \\underbrace{-\\,2yz^3}_{-6yz^2}\\ \\underbrace{+\\,7z}_{7}\\Big)=6yz^2-7$$$$\\vec E=-10xy\\,\\vec i+(-5x^2+2z^3)\\,\\vec j+(6yz^2-7)\\,\\vec k$$'},

{tipo:'escolha',rot:'Na prova · Atividade 6 dos slides',
 dado:'Quadrado de lado $a=10$ cm.$\\quad q_1=+10$ nC, $q_2=-20$ nC, $q_3=+30$ nC, $q_4=+5$ nC.$\\quad V=0$ no infinito.',
 fala:'Qual é o potencial elétrico no centro do quadrado?',g2:true,
 fig:{jan:[-5,15,-5,15],eixos:false,extra:function(g){
    g.linha([[0,0],[10,0],[10,10],[0,10],[0,0]],'muted',1.5);
    [[0,10],[10,10],[10,0],[0,0]].forEach(function(p){g.linha([[5,5],p],'muted',1.2,[4,5])});
    g.texto(5,0,'a = 10 cm','muted',14,-34,22);g.texto(2.5,7.5,g.st.fim?'r = 7,07 cm':'r','muted',14,8,4);
    carga(g,0,10,1,'q₁ = +10 nC');carga(g,10,10,-1,'q₂ = −20 nC');carga(g,10,0,1,'q₃ = +30 nC',-40,36);carga(g,0,0,1,'q₄ = +5 nC',-40,36);
    g.ponto(5,5,'ink');g.texto(5,5,g.st.fim?'V ≈ 3,2 kV':'V = ?','ink',15,12,6)}},
 opcoes:['$\\approx3{,}2$ kV','$2{,}25$ kV','$\\approx8{,}3$ kV','Zero'],certa:0,
 porque:'Potencial é escalar: soma algébrica, cada carga com seu sinal, sem componentes. Todas estão a meia diagonal do centro. $2{,}25$ kV usa $r=a$ e $8{,}3$ kV soma os módulos. <small>O slide arredonda para 3 kV.</small>',
 conta:'$$r=\\frac{a\\sqrt2}{2}=\\frac{a}{\\sqrt2}\\approx0{,}0707\\ \\text{m}$$$$V=\\frac{K}{r}\\,(q_1+q_2+q_3+q_4)$$$$V=\\frac{9\\cdot10^{9}\\cdot\\overbrace{25\\cdot10^{-9}}^{10-20+30+5}}{0{,}10/\\sqrt2}=2250\\cdot\\sqrt2$$$$V\\approx2250\\cdot1{,}414\\approx3182\\ \\text{V}$$',
 guarda:{nome:'Potencial de várias cargas',tex:'$$V=K\\sum_i\\frac{Q_i}{r_i}$$',nota:'Soma algébrica (escalar), cada carga com o seu sinal. Sem componentes.'}},

{tipo:'numero',rot:'Sem olhar o caderno',
 dado:'$Q=+2$ nC$\\qquad r=3$ m$\\qquad K=9\\cdot10^{9}$ N·m²/C²',
 fala:'Qual é o potencial elétrico nesse ponto?',
 resposta:6,un:'V',tol:.01,
 porque:'No potencial o $r$ não vai ao quadrado.',
 conta:'$$V=\\frac{KQ}{r}=\\frac{9\\cdot10^{9}\\cdot2\\cdot10^{-9}}{3}=\\frac{18}{3}=6\\ \\text{V}$$'},

{tipo:'escolha',rot:'Sem olhar o caderno',
 dado:'$V(x,y)=4x^2-3y$',
 fala:'Qual é o campo elétrico no ponto $(1\\,;\\,2)$?',g2:true,
 opcoes:['$(-8\\,;\\,3)$','$(8\\,;\\,-3)$','$(-8\\,;\\,-3)$','$(-4\\,;\\,3)$'],certa:0,
 porque:'Gradiente primeiro, sinal trocado depois, números só no fim.',
 conta:'$$\\nabla V=(8x\\,;\\,-3)\\qquad\\vec E=-\\nabla V=(-8x\\,;\\,3)\\ \\xrightarrow{(1;\\,2)}\\ (-8\\,;\\,3)$$'},

{tipo:'escolha',rot:'Sem olhar o caderno',
 dado:'Numa região, o potencial $V$ aumenta da esquerda para a direita.',
 fala:'Para onde aponta $\\vec E$, e para onde vai um elétron solto ali?',
 opcoes:['$\\vec E$ para a esquerda, elétron para a direita','$\\vec E$ para a direita, elétron para a esquerda','Os dois para a esquerda','Os dois para a direita'],certa:0,
 porque:'$\\vec E$ aponta para onde $V$ cai (esquerda). A força no elétron é contra $\\vec E$: carga negativa sobe o morro de potencial.'},

{tipo:'escolha',rot:'Sem olhar o caderno',
 dado:'Num certo ponto do espaço, $V=0$.',
 fala:'O que dá para afirmar sobre o campo elétrico nesse ponto?',
 opcoes:['Nada: $\\vec E$ depende de como $V$ varia em volta','$\\vec E$ é nulo','$\\vec E$ é máximo'],certa:0,
 porque:'$\\vec E=-\\nabla V$ é inclinação, não altura. No meio do dipolo $V=0$ e o campo é forte.'}
]});
})();

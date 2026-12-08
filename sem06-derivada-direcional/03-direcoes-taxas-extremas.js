// Sem06 · Lição 3 · Direções e taxas extremas
(function(){
var R=Math.PI/180;
function lado(g){var c=g.c,x=g.X(3);c.fillStyle=g.T.surface;c.fillRect(x,0,g.W-x,g.H);c.strokeStyle=g.T.line;c.lineWidth=2;c.beginPath();c.moveTo(x,0);c.lineTo(x,g.H);c.stroke()}
function tx(g,x,y,s,cor,px,al){g.c.textAlign=al||'left';g.texto(x,y,s,cor,px||14);g.c.textAlign='left'}
function tom(d){return Math.abs(d)<.1?'muted':(d>0?'ok':'bad')}

var f=function(x,y){return 2*x*y}, fC=function(x,y){x=Math.min(x,3);return 2*x*y};
var P=[1.5,2], G=[4,3], A0=Math.atan2(3,4);   // f(P)=6  ∇f(P)=(4,3)  ‖∇f‖=5
var placa=function(x,y){return 60/(1+x*x+2*y*y)};
var XT=function(q){return 3.9+q/360*4.6};

// eixos do gráfico taxa × ângulo (painel da direita)
function eixosTaxa(g,amp,ky,titulo){
  g.linha([[XT(0),0],[XT(360),0]],'muted',1.5);g.linha([[XT(0),-2.45],[XT(0),2.45]],'muted',1.5);
  [0,90,180,270,360].forEach(function(q){g.linha([[XT(q),-.07],[XT(q),.07]],'muted',1.5);tx(g,XT(q),-2.8,q+'°','muted',12,'center')});
  if(amp){g.linha([[XT(0),ky*amp],[XT(360),ky*amp]],'muted',1,[3,5]);g.linha([[XT(0),-ky*amp],[XT(360),-ky*amp]],'muted',1,[3,5]);
    tx(g,XT(0)-.1,ky*amp-.07,'+'+fmt(amp,0),'muted',13,'right');tx(g,XT(0)-.1,-ky*amp-.07,'−'+fmt(amp,0),'muted',13,'right')}
  tx(g,XT(0)-.1,-.07,'0','muted',13,'right');
  tx(g,3.3,2.66,titulo,'muted',14);
}

// mapa com seta a um ângulo θ de ∇f + gráfico 5·cos θ com o ponto atual
function cosFig(o){return function(g){
  var st=g.st,th=st.v.th==null?o.th:st.v.th,a=A0+th*R,u=[Math.cos(a),Math.sin(a)],d=5*Math.cos(th*R),cor=tom(d),c=g.c,ps=[],q;
  g.linha([[-3,0],[3,0]],'muted',1);g.linha([[0,-3],[0,3]],'muted',1);
  g.nivel(6,'ink',1.5);
  g.seta(P[0],P[1],P[0]+G[0]*.2,P[1]+G[1]*.2,'grad',5);g.texto(P[0]+.8,P[1]+.6,'∇f','grad',16,9,6);
  g.seta(P[0],P[1],P[0]+u[0]*.75,P[1]+u[1]*.75,cor,3.5);
  c.strokeStyle=g.T.ink;c.lineWidth=1.5;c.beginPath();c.arc(g.X(P[0]),g.Y(P[1]),24,-a,-A0,false);c.stroke();
  if(th>=25){var m=A0+th*R/2;g.texto(P[0],P[1],'θ','ink',14,38*Math.cos(m)-4,-38*Math.sin(m)+5)}
  g.ponto(P[0],P[1],'ink','');
  lado(g);
  eixosTaxa(g,5,.42,'taxa de variação em função de θ');
  for(q=0;q<=360;q+=3)ps.push([XT(q),.42*5*Math.cos(q*R)]);
  g.linha(ps,'ink',3);
  if(o.marcas&&o.marcas(st)){
    g.ponto(XT(0),2.1,'ok');tx(g,XT(0)+.15,2.2,'máx em 0°','ok',13);
    g.ponto(XT(90),0,'muted');tx(g,XT(90)+.12,.2,'zero em 90°','muted',13);
    g.ponto(XT(180),-2.1,'bad');tx(g,XT(180),-2.42,'mín em 180°','bad',13,'center')}
  g.linha([[XT(th),0],[XT(th),.42*d]],cor,2,[4,4]);g.ponto(XT(th),.42*d,cor);
}}
var ctlTh=function(v){return[{k:'th',rot:'ângulo θ',min:0,max:360,passo:5,v:v,un:'°'}]};
var leTh=function(st){return[['θ',st.v.th+'°'],['taxa nessa direção',fmt(5*Math.cos(st.v.th*R))]]};

// quatro setas candidatas em volta de P
function quatro(g){var e=g.st.fim;
  g.nivel(6,'ink',1.5);
  ['A','B','C','D'].forEach(function(k,n){var a=A0+n*90*R,u=[Math.cos(a),Math.sin(a)],cor=e?(n===2?'ok':'muted'):'accent';
    g.seta(P[0],P[1],P[0]+u[0]*.95,P[1]+u[1]*.95,cor,3.5);g.texto(P[0]+u[0]*.95,P[1]+u[1]*.95,k,cor,18,u[0]*16-6,-u[1]*16+6)});
  g.ponto(P[0],P[1],'ink','');
  if(e)g.texto(-2.75,-2.7,'A aponta como ∇f, C como −∇f','ink',15);
}

// mapa com ∇f e, ao resolver, uma seta extra
function gradMais(v,rot,cor){return function(g){
  g.nivel(6,'ink',1.5);
  g.seta(P[0],P[1],P[0]+G[0]*.25,P[1]+G[1]*.25,'grad',5);g.texto(P[0]+1,P[1]+.75,'∇f = (4, 3)','grad',15,-96,-6);
  if(g.st.fim&&v){g.seta(P[0],P[1],P[0]+v[0],P[1]+v[1],cor,5);g.texto(P[0]+v[0],P[1]+v[1],rot,cor,15,v[0]<0?-120:10,v[1]<0?20:-8)}
  g.ponto(P[0],P[1],'ink','');
}}

// ponto arrastável + curva de taxas em todas as direções
function nuloFig(g){
  var p=g.st.p;if(p[0]>3)p[0]=3;
  var v=[2*p[1],2*p[0]],m=Math.hypot(v[0],v[1]),ph=Math.atan2(v[1],v[0]),ps=[],q,zero=m<.24;
  g.linha([[-3,0],[3,0]],'muted',1);g.linha([[0,-3],[0,3]],'muted',1);
  if(m>.2)g.seta(p[0],p[1],p[0]+v[0]*.2,p[1]+v[1]*.2,'grad',5);
  lado(g);
  eixosTaxa(g,0,.3,'taxa em cada direção, de 0° a 360°');
  for(q=0;q<=360;q+=3)ps.push([XT(q),.3*m*Math.cos(q*R-ph)]);
  g.linha(ps,zero?'ok':'ink',zero?4.5:3);
  tx(g,8.75,2.2,'máxima: '+fmt(m,1),'ok',14,'right');tx(g,8.75,-2.35,'mínima: '+fmt(-m,1),'bad',14,'right');
}

var cand={A:[-Math.SQRT1_2,-Math.SQRT1_2],B:[-2/Math.sqrt(5),-1/Math.sqrt(5)],C:[Math.SQRT1_2,Math.SQRT1_2],D:[Math.SQRT1_2,-Math.SQRT1_2]};
function placaSetas(g){var e=g.st.fim;
  g.nivel(60/7,'ink',2);g.texto(0,0,'quente','grad',14,-22,-12);
  Object.keys(cand).forEach(function(k){var u=cand[k],cor=e?(k==='A'?'ok':'muted'):'accent',L=k==='B'?1.6:1.2;
    g.seta(2,1,2+u[0]*L,1+u[1]*L,cor,3.5);g.texto(2+u[0]*L,1+u[1]*L,k,cor,18,u[0]*16-6,-u[1]*16+6)});
  g.ponto(2,1,'ink','P');
}
function placaGrad(menos){return function(g){var q=Math.SQRT1_2;
  g.nivel(60/7,'ink',2);g.texto(0,0,'quente','grad',14,-22,-12);
  g.seta(2,1,2-q*1.2,1-q*1.2,'grad',5);g.texto(2-q*1.2,1-q*1.2,'∇T','grad',17,-36,18);
  if(menos&&g.st.fim){g.seta(2,1,2+q*.9,1+q*.9,'bad',5);g.texto(2+q*.9,1+q*.9,'−∇T','bad',17,-50,-8)}
  g.ponto(2,1,'ink','P')}}

Licao({
titulo:'Direções e taxas extremas',cor:'rot',
passos:[
{tipo:'ver',
 dado:'$f(x,y)=2xy,\\quad P=(1{,}5\\,;\\,2),\\quad\\nabla f(P)=(4,\\,3)$',
 fala:'Gire a seta em volta de $P$ e acompanhe a taxa no gráfico. <small>$\\theta$ é o ângulo entre a seta e $\\nabla f$. O gráfico da taxa contra $\\theta$ é uma onda.</small>',
 fig:{s:fC,levels:8,jan:[-3,9,-3,3],asp:2,eixos:false,controles:ctlTh(60),extra:cosFig({}),leitura:leTh}},

{tipo:'escolha',
 dado:'$\\nabla f(P)=(4,\\,3)$. A seta A aponta como $\\nabla f$.',
 fala:'Em qual seta a taxa de variação é a <b>menor</b> possível?',g2:true,
 fig:{s:f,levels:8,extra:quatro},
 opcoes:['A','B','C','D'],certa:2,
 porque:'Em B e D a taxa é zero, e zero não é o menor valor: em C ela é negativa. Menor taxa é a descida mais forte.',
 conta:'$$A:\\ +5\\qquad B:\\ 0\\qquad C:\\ -5\\qquad D:\\ 0$$'},

{tipo:'meta',rot:'De onde vem · 1',
 dado:'$\\nabla f(P)=(4,\\,3),\\quad\\|\\nabla f\\|=\\sqrt{16+9}=5$',
 fala:'Ache o ângulo em que a taxa é exatamente metade da máxima.',
 fig:{s:fC,levels:8,jan:[-3,9,-3,3],asp:2,eixos:false,controles:ctlTh(20),extra:cosFig({}),
  leitura:function(st){var t=st.v.th*R,a=A0+t,u=[Math.cos(a),Math.sin(a)];return[
    ['cos θ',fmt(Math.cos(t))],['5 × cos θ',fmt(5*Math.cos(t))],
    ['∇f·û = 4·('+fmt(u[0])+') + 3·('+fmt(u[1])+')',fmt(4*u[0]+3*u[1])]]}},
 meta:function(st){return Math.abs(5*Math.cos(st.v.th*R)-2.5)<.04},
 porque:'Em $60°$ o cosseno vale $0{,}5$ e a taxa é $5\\times0{,}5$. A conta $\\nabla f\\cdot\\hat u$ dá sempre o mesmo número que $5\\cos\\theta$.',
 conta:'$$\\|\\nabla f\\|\\cos\\theta=5\\cdot\\cos60^\\circ=5\\cdot0{,}5=2{,}5$$'},

{tipo:'deducao',rot:'De onde vem · 2',
 dado:'$\\nabla f(P)=(4,\\,3),\\quad\\|\\nabla f\\|=5$',
 fala:'Por que a taxa segue um cosseno.',
 fig:{s:fC,levels:8,jan:[-3,9,-3,3],asp:2,eixos:false,extra:cosFig({th:60,marcas:function(st){return st.n>=5}})},
 linhas:[
  {eq:'$$D_{\\hat u}f=\\nabla f\\cdot\\hat u=(4,\\,3)\\cdot(u_1,\\,u_2)$$',por:'A fórmula da lição anterior, com o gradiente desta figura.'},
  {eq:'$$\\nabla f\\cdot\\hat u=\\|\\nabla f\\|\\cdot\\|\\hat u\\|\\cdot\\cos\\theta$$',por:'Outro jeito de escrever o mesmo produto escalar: tamanho, tamanho, cosseno do ângulo entre os dois.'},
  {eq:'$$D_{\\hat u}f=\\underbrace{\\|\\nabla f\\|}_{5}\\cdot\\underbrace{\\|\\hat u\\|}_{1}\\cdot\\cos\\theta=5\\cos\\theta$$',por:'Versor mede 1 e some da conta. Sobra o $5\\times\\cos\\theta$ que você leu embaixo da figura.'},
  {eq:'$$-1\\le\\cos\\theta\\le1\\ \\Rightarrow\\ -\\|\\nabla f\\|\\le D_{\\hat u}f\\le\\|\\nabla f\\|$$',por:'No ponto, o gradiente é fixo. Só o cosseno muda, e ele vive entre $-1$ e $1$.'},
  {eq:'$$\\theta=0^\\circ:\\ +5\\qquad\\theta=90^\\circ:\\ 0\\qquad\\theta=180^\\circ:\\ -5$$',por:'Máximo a favor do gradiente, zero de lado (sobre a curva de nível), mínimo contra o gradiente.'}],
 guarda:{nome:'Taxa e ângulo',tex:'$$D_{\\hat u}f=\\|\\nabla f\\|\\cos\\theta$$',nota:'$\\theta$ é o ângulo entre $\\nabla f$ e a direção. Zero em $90°$.'}},

{tipo:'meta',rot:'Teste a dedução',
 dado:'$\\nabla f(P)=(4,\\,3),\\quad\\|\\nabla f\\|=5$',
 fala:'Gire a seta até a taxa ficar a menor possível.',
 fig:{s:fC,levels:8,jan:[-3,9,-3,3],asp:2,eixos:false,controles:ctlTh(60),extra:cosFig({marcas:function(st){return st.fim}}),leitura:leTh},
 meta:function(st){return 5*Math.cos(st.v.th*R)<=-4.99},
 porque:'A seta ficou oposta a $\\nabla f$. A taxa mínima é o módulo do gradiente com sinal de menos.',
 conta:'$$D_{\\min}=\\|\\nabla f\\|\\cos180^\\circ=5\\cdot(-1)=-5$$$$D_{\\max}=\\|\\nabla f\\|\\cos0^\\circ=5\\cdot1=5$$',
 guarda:{nome:'Taxas extremas',tex:'$$D_{\\max}=\\|\\nabla f\\|\\qquad D_{\\min}=-\\|\\nabla f\\|$$',nota:'Máxima na direção de $\\nabla f$, mínima na direção de $-\\nabla f$. Taxa é número, não vetor.'}},

{tipo:'escolha',rot:'Versor ótimo',
 dado:'$\\nabla f(P)=(4,\\,3)$',
 fala:'Qual é o <b>versor</b> da direção em que $f$ cresce mais rápido?',g2:true,
 fig:{s:f,levels:8,extra:gradMais([.8,.6],'versor (0,8 ; 0,6)','ok')},
 opcoes:['$(4,\\,3)$','$(0{,}6\\,;\\,0{,}8)$','$5$','$(0{,}8\\,;\\,0{,}6)$'],certa:3,
 porque:'$(4,3)$ aponta certo, mas mede 5. Versor mede 1: divida o gradiente pelo módulo dele.',
 conta:'$$\\hat u=\\frac{\\nabla f}{\\|\\nabla f\\|}=\\frac{(4,\\,3)}{\\sqrt{16+9}}=\\frac{(4,\\,3)}{5}=(0{,}8;\\,0{,}6)$$$$\\text{confere: }(4,3)\\cdot(0{,}8;\\,0{,}6)=3{,}2+1{,}8=5=\\|\\nabla f\\|$$',
 guarda:{nome:'Versor ótimo',tex:'$$\\hat u=\\frac{\\nabla f}{\\|\\nabla f\\|}$$',nota:'Direção e sentido de crescimento mais rápido. Para o decrescimento mais rápido, troque o sinal.'}},

{tipo:'escolha',rot:'Versor ótimo',
 dado:'$\\nabla f(P)=(4,\\,3)$',
 fala:'E o versor da direção em que $f$ <b>decresce</b> mais rápido?',g2:true,
 fig:{s:f,levels:8,extra:gradMais([-.8,-.6],'(−0,8 ; −0,6)','bad')},
 opcoes:['$(-4,\\,-3)$','$(-0{,}8\\,;\\,-0{,}6)$','$(0{,}6\\,;\\,-0{,}8)$','$-5$'],certa:1,
 porque:'$(-4,-3)$ tem a direção certa mas não é versor. E $-5$ é a taxa, não a direção.',
 conta:'$$-\\frac{\\nabla f}{\\|\\nabla f\\|}=-\\frac{(4,\\,3)}{5}=(-0{,}8;\\,-0{,}6)$$'},

{tipo:'escolha',rot:'Leia o que a pergunta pede',
 dado:'$\\nabla f(P)=(4,\\,3)$',
 fala:'A prova pede "a taxa mínima de variação em $P$". O que você escreve?',g2:true,
 opcoes:['$(-4,\\,-3)$','$(-0{,}8\\,;\\,-0{,}6)$','$0$','$-5$'],certa:3,
 porque:'Pediu taxa, a resposta é um número. Pediu direção, é um vetor. Pediu versor, é um vetor de módulo 1.',
 conta:'$$D_{\\min}=-\\|\\nabla f\\|=-\\sqrt{4^2+3^2}=-5$$'},

{tipo:'escolha',rot:'Taxa zero',
 dado:'$\\nabla f(P)=(4,\\,3)$',
 fala:'Em qual direção a taxa de variação é zero?',g2:true,
 fig:{s:f,levels:8,extra:gradMais([.6,-.8],'(0,6 ; −0,8)','accent')},
 opcoes:['$(0{,}8\\,;\\,0{,}6)$','$(0{,}6\\,;\\,-0{,}8)$','$(-0{,}8\\,;\\,-0{,}6)$','Nenhuma'],certa:1,
 porque:'Taxa zero é andar a $90°$ do gradiente, sobre a curva de nível. Troque as componentes e inverta um sinal.',
 conta:'$$(4,\\,3)\\cdot(0{,}6;\\,-0{,}8)=2{,}4-2{,}4=0$$'},

{tipo:'meta',rot:'Gradiente nulo',
 dado:'$f(x,y)=2xy,\\quad\\nabla f=(2y,\\,2x)$',
 fala:'Arraste o ponto até a curva de taxas ficar inteira no zero.',
 fig:{s:fC,levels:8,jan:[-3,9,-3,3],asp:2,eixos:false,ponto:[1.5,2],arrasta:true,pCor:'grad',extra:nuloFig,
  leitura:function(st){var x=Math.min(st.p[0],3),y=st.p[1];return[['∇f','('+fmt(2*y,1)+' ; '+fmt(2*x,1)+')'],['‖∇f‖',fmt(2*Math.hypot(x,y),1)]]}},
 meta:function(st){return Math.hypot(st.p[0],st.p[1])<.12},
 porque:'Na origem $\\nabla f=(0,0)$ e a taxa é zero em toda direção. Isso é um ponto estacionário, e não existe direção de maior crescimento.',
 conta:'$$\\nabla f(0,0)=(0,\\,0)\\qquad D_{\\hat u}f=\\underbrace{\\|\\nabla f\\|}_{0}\\cos\\theta=0\\ \\text{ para todo }\\theta$$',
 guarda:{nome:'Gradiente nulo',tex:'$$\\nabla f=\\vec 0\\ \\Rightarrow\\ D_{\\hat u}f=0$$',nota:'Em toda direção. Taxa máxima e mínima valem zero e não há direção de maior crescimento. É o ponto estacionário.'}},

{tipo:'escolha',rot:'Gradiente nulo',
 dado:'$\\nabla f(P)=(0,\\,0)$',
 fala:'Qual é a direção de crescimento mais rápido em $P$?',
 opcoes:['Não existe: a taxa é zero em toda direção','A do eixo $x$','A do vetor $(1,\\,1)$','A que aponta para a origem'],certa:0,
 porque:'O versor ótimo seria $\\nabla f/\\|\\nabla f\\|$, e aqui isso é dividir por zero. Todas as direções empatam com taxa 0.',
 conta:'$$D_{\\max}=\\|\\nabla f\\|=0\\qquad D_{\\min}=-\\|\\nabla f\\|=0$$'},

{tipo:'escolha',rot:'Na prova · Atividade 7a dos slides',
 dado:'$T=\\dfrac{60}{1+x^2+2y^2},\\quad\\nabla T(2,1)=\\left(-\\dfrac{240}{49},\\,-\\dfrac{240}{49}\\right)$',
 fala:'Em $P=(2,1)$, em qual seta a temperatura aumenta mais rápido?',g2:true,
 fig:{s:placa,levels:8,extra:placaSetas},
 opcoes:['A','B (reta para o centro quente)','C','D'],certa:0,
 porque:'As duas componentes de $\\nabla T$ são iguais e negativas: ele aponta como $(-1,-1)$. Não mira o centro quente, cruza a isoterma em ângulo reto.',
 conta:'$$\\nabla T(2,1)=\\frac{240}{49}\\,(-1,\\,-1)$$$$\\hat u=\\frac{(-1,\\,-1)}{\\sqrt2}=\\left(-\\frac{1}{\\sqrt2},\\,-\\frac{1}{\\sqrt2}\\right)$$'},

{tipo:'escolha',rot:'Na prova · Atividade 7b dos slides',
 dado:'$\\nabla T(2,1)=\\left(-\\dfrac{240}{49},\\,-\\dfrac{240}{49}\\right)\\ ^\\circ\\text{C/m}$',
 fala:'Qual é a taxa máxima de variação da temperatura em $P$?',g2:true,
 fig:{s:placa,levels:8,extra:placaGrad(false)},
 opcoes:['$\\dfrac{240}{49}\\approx4{,}9$','$\\dfrac{480}{49}\\approx9{,}8$','$\\dfrac{240\\sqrt2}{49}\\approx6{,}9$','$\\left(-\\dfrac{240}{49},\\,-\\dfrac{240}{49}\\right)$'],certa:2,
 porque:'Taxa máxima é o módulo do gradiente: um número positivo. Módulo não é somar as componentes.',
 conta:'$$\\|\\nabla T\\|=\\sqrt{\\left(\\tfrac{240}{49}\\right)^2+\\left(\\tfrac{240}{49}\\right)^2}=\\frac{240}{49}\\sqrt2\\approx4{,}9\\cdot1{,}41\\approx6{,}9\\ ^\\circ\\text{C/m}$$'},

{tipo:'escolha',rot:'Na prova · Atividades 7c e 7d dos slides',
 dado:'$\\nabla T(2,1)=\\left(-\\dfrac{240}{49},\\,-\\dfrac{240}{49}\\right),\\quad\\|\\nabla T\\|\\approx6{,}9\\ ^\\circ\\text{C/m}$',
 fala:'Em que direção a taxa é mínima, e quanto ela vale?',
 fig:{s:placa,levels:8,extra:placaGrad(true)},
 opcoes:['Direção $(-1,-1)$, taxa $-6{,}9$','Direção $(1,\\,1)$, taxa $-6{,}9$','Direção $(1,-1)$, taxa $0$','Direção $(1,\\,1)$, taxa $+6{,}9$'],certa:1,
 porque:'Mínima é contra o gradiente, com o valor da máxima de sinal trocado. Taxa zero não é a mínima.',
 conta:'$$-\\nabla T=\\left(\\frac{240}{49},\\,\\frac{240}{49}\\right)\\ \\text{aponta como }(1,1)$$$$D_{\\min}=-\\|\\nabla T\\|\\approx-6{,}9\\ ^\\circ\\text{C/m}$$'},

{tipo:'escolha',rot:'Na prova · Atividades 5b e 5c dos slides',
 dado:'$V=5x^2-3xy+xyz,\\quad\\nabla V(3,4,5)=(38,\\,6,\\,12)\\ \\text{V/m}$',
 fala:'Qual é a taxa máxima de variação de $V$ em $P$?',g2:true,
 opcoes:['$56$ V/m','$(38,\\,6,\\,12)$','$\\dfrac{32}{\\sqrt3}\\approx18{,}5$ V/m','$\\sqrt{1624}\\approx40{,}3$ V/m'],certa:3,
 porque:'$(38,6,12)$ é a direção em que $V$ mais aumenta (item b). A taxa máxima (item c) é o módulo dele.',
 conta:'$$\\|\\nabla V\\|=\\sqrt{38^2+6^2+12^2}=\\sqrt{1444+36+144}=\\sqrt{1624}\\approx40{,}3\\ \\text{V/m}$$'},

{tipo:'escolha',rot:'Na prova · três variáveis',
 dado:'$\\nabla f(P)=(2,\\,-2,\\,1)$',
 fala:'Qual é o versor da direção em que $f$ <b>decresce</b> mais rápido em $P$?',g2:true,
 opcoes:['$(-2,\\,2,\\,-1)$','$\\left(\\tfrac23,\\,-\\tfrac23,\\,\\tfrac13\\right)$','$\\left(-\\tfrac23,\\,\\tfrac23,\\,-\\tfrac13\\right)$','$-3$'],certa:2,
 porque:'Decrescimento: sentido oposto ao gradiente. Versor: dividido pelo módulo, que aqui é 3.',
 conta:'$$\\|\\nabla f\\|=\\sqrt{4+4+1}=3$$$$-\\frac{\\nabla f}{\\|\\nabla f\\|}=\\frac{(-2,\\,2,\\,-1)}{3}=\\left(-\\frac23,\\,\\frac23,\\,-\\frac13\\right)$$'},

{tipo:'numero',rot:'Sem olhar o caderno',
 dado:'$\\nabla f(P)=(-5,\\,12)$',
 fala:'Qual é a taxa <b>mínima</b> de variação de $f$ em $P$?',
 resposta:-13,porque:'Menos o módulo do gradiente.',
 conta:'$$D_{\\min}=-\\|\\nabla f\\|=-\\sqrt{25+144}=-\\sqrt{169}=-13$$'},

{tipo:'numero',rot:'Sem olhar o caderno',
 dado:'$\\|\\nabla f(P)\\|=8,\\quad\\theta=120^\\circ$ entre $\\nabla f$ e $\\hat u$',
 fala:'Quanto vale $D_{\\hat u}f$ em $P$?',
 resposta:-4,porque:'Módulo do gradiente vezes o cosseno do ângulo. Passou de $90°$, a taxa fica negativa.',
 conta:'$$D_{\\hat u}f=\\|\\nabla f\\|\\cos\\theta=8\\cdot\\cos120^\\circ=8\\cdot(-0{,}5)=-4$$'},

{tipo:'escolha',rot:'Sem olhar o caderno',
 dado:'$\\nabla f(P)=(6,\\,-8)$',
 fala:'Qual é o versor da direção em que $f$ mais cresce?',g2:true,
 opcoes:['$(6,\\,-8)$','$10$','$(-0{,}6\\,;\\,0{,}8)$','$(0{,}6\\,;\\,-0{,}8)$'],certa:3,
 porque:'$(6,-8)$ é o gradiente, com módulo 10. O versor é ele dividido por 10.',
 conta:'$$\\|\\nabla f\\|=\\sqrt{36+64}=10\\qquad\\hat u=\\frac{(6,\\,-8)}{10}=(0{,}6;\\,-0{,}8)$$'},

{tipo:'numero',rot:'Sem olhar o caderno',
 dado:'$\\nabla f(P)=(0,\\,0,\\,0)$',
 fala:'Quanto vale a taxa máxima de variação de $f$ em $P$?',
 resposta:0,porque:'Gradiente nulo: ponto estacionário, taxa zero em toda direção.',
 conta:'$$D_{\\max}=\\|\\nabla f\\|=\\sqrt{0^2+0^2+0^2}=0$$'}
]});
})();

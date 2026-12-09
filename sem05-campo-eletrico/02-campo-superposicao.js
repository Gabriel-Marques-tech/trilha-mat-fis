// Sem05 · Lição 2 · Campo elétrico e superposição
// Unidades das figuras: posição em m, carga em nC, campo em N/C. Com K = 9·10⁹, E = 9·Q/r².
(function(){
function carga(g,x,y,q,rot,dx,dy){var c=g.c,cor=q>0?'bad':(q<0?'accent':'muted');
  g.circ(x,y,13,cor,null,cor);
  c.fillStyle=g.T.surface;c.font='700 18px "Space Grotesk",system-ui,sans-serif';c.textAlign='center';c.textBaseline='middle';
  c.fillText(q>0?'+':(q<0?'−':'?'),g.X(x),g.Y(y)+1);c.textAlign='start';c.textBaseline='alphabetic';
  if(rot)g.texto(x,y,rot,cor,14,dx==null?-rot.length*3.8:dx,dy==null?-22:dy)}
// campo de carga pontual Q (nC) em (cx,cy). rmin limita o valor perto da carga.
function Ept(Q,cx,cy,x,y,rmin){var dx=x-cx,dy=y-cy,r=Math.hypot(dx,dy);if(r<1e-6)return[0,0];var rc=Math.max(r,rmin||.05),m=9*Q/(rc*rc);return[m*dx/r,m*dy/r]}
function soma(a,b){return[a[0]+b[0],a[1]+b[1]]}
function mod(a){return Math.hypot(a[0],a[1])}
function par2(v){return '('+fmt(v[0],1)+' ; '+fmt(v[1],1)+')'}
// seta de campo com comprimento limitado
function vet(g,p,E,esc,cor,w,rot,max){var m=mod(E);if(m<1e-3)return;var k=Math.min(m,max||10)/m*esc,x=p[0]+E[0]*k,y=p[1]+E[1]*k;
  g.seta(p[0],p[1],x,y,cor,w||4);if(rot)g.texto(x,y,rot,cor,15,E[0]>=0?8:-26,E[1]>=0?-8:18);return[x,y]}
// paralelogramo: E1, E2 e a soma em p
function parale(g,p,E1,E2,esc,max,so){
  var a=vet(g,p,E1,esc,'grad',3.5,'E₁',max),b=vet(g,p,E2,esc,'rot',3.5,'E₂',max);
  if(so===false||!a||!b)return;
  var s=[a[0]+b[0]-p[0],a[1]+b[1]-p[1]];
  g.linha([a,s],'muted',1.5,[5,5]);g.linha([b,s],'muted',1.5,[5,5]);
  if(Math.hypot(s[0]-p[0],s[1]-p[1])>.04){g.seta(p[0],p[1],s[0],s[1],'ink',4.5);g.texto(s[0],s[1],'E','ink',16,8,-8)}
}
var Qa=4; // carga geradora das primeiras telas, na origem
var fA=function(x,y){return Ept(Qa,0,0,x,y,.6)};
// cenário da superposição: Q1 = +4 nC em (0,0), Q2 = −3 nC em (3,3)
var S1=[4,0,0],S2=[-3,3,3],JS=[-1.5,5.5,-2.5,4.5];
function campos(p,A,B){return[Ept(A[0],A[1],A[2],p[0],p[1]),Ept(B[0],B[1],B[2],p[0],p[1])]}
function cenaS(g,p,so){var E=campos(p,S1,S2);
  g.linha([[0,0],p],'muted',1,[3,5]);g.linha([[3,3],p],'muted',1,[3,5]);
  parale(g,p,E[0],E[1],.25,8,so);
  carga(g,0,0,1,'Q₁ = +4 nC',-30,34);carga(g,3,3,-1,'Q₂ = −3 nC');}
// cenário do ponto de campo nulo: +4 nC em (0,0), +1 nC em (3,0)
var Z1=[4,0,0],Z2=[1,3,0];
// eixo x em cm da Atividade 4
function eixo4(g){
  g.seta(-48,0,97,0,'muted',1.5);g.texto(97,0,'x (cm)','muted',13,-44,-12);
  [0,20,70].forEach(function(x){g.linha([[x,-2.5],[x,2.5]],'muted',1.5);g.texto(x,0,''+x,'muted',13,-8,36)});
  carga(g,20,0,1,'q₁ = +21 nC',-40,-24);carga(g,70,0,-1,'q₂ = −84 nC',-40,-24);
}
var J4=[-50,100,-30,30];
var dado4='$q_1=+21$ nC em $x=20$ cm<br>$q_2=-4q_1=-84$ nC em $x=70$ cm';

Licao({
titulo:'Campo elétrico e superposição',cor:'div',proxima:'03-potencial-gradiente.html',
passos:[
{tipo:'ver',
 fala:'A carga $Q$ cria um campo elétrico em todo o espaço ao redor. <small>Arraste a carga de teste $q$: ela não toca em $Q$, sente o campo no ponto onde está.</small>',
 fig:{f:fA,N:9,fColor:'muted',eixos:false,ponto:[1.2,1.6],arrasta:true,pCor:'div',
  extra:function(g){var p=g.st.p,E=Ept(Qa,0,0,p[0],p[1],.3);
    vet(g,p,E,.12,'div',4.5,'F',14);carga(g,0,0,1,'Q = +4 nC',-34,36);g.texto(p[0],p[1],'q = +1 nC','div',13,12,22)},
  leitura:function(st){var r=Math.max(.3,mod(st.p));return[['distância r',fmt(r,2)+' m'],['força em q',fmt(36/(r*r),1)+' nN']]}}},

{tipo:'ver',rot:'De onde vem · 1',
 dado:'$Q=+4$ nC, ponto $P$ a $2$ m de $Q$',
 fala:'Troque a carga de teste, sem sair do ponto $P$. <small>A força muda. A força por unidade de carga, não.</small>',
 fig:{jan:[-1,4,-1.5,1.5],asp:5/3,eixos:false,controles:[{k:'q',rot:'carga de teste q',min:1,max:4,passo:1,v:1,un:' nC'}],
  extra:function(g){var q=g.st.v.q;
    g.linha([[0,-.5],[2,-.5]],'muted',1.5,[5,5]);g.texto(1,-.5,'r = 2 m','muted',14,-26,20);
    g.seta(2.12,0,2.12+.045*9*q,0,'div',4.5);g.texto(2.12+.045*9*q,0,'F','div',16,8,6);
    carga(g,0,0,1,'Q = +4 nC');g.ponto(2,0,'div');g.texto(2,0,'P','ink',15,-5,-16);g.texto(2,0,'q = '+q+' nC','div',13,-28,30)},
  leitura:function(st){var q=st.v.q;return[['força F',9*q+' nN'],['F ÷ q',9*q+' ÷ '+q+' = 9 N/C']]}}},

{tipo:'deducao',rot:'De onde vem · 2',
 dado:'$Q=+4$ nC, ponto $P$ a $2$ m de $Q$',
 fala:'Esse número que não muda tem nome.',
 fig:{jan:[-1,4,-1.5,1.5],asp:5/3,eixos:false,extra:function(g){var n=g.st.n;
    g.linha([[0,-.5],[2,-.5]],'muted',1.5,[5,5]);g.texto(1,-.5,'r = 2 m','muted',14,-26,20);
    if(n>=2){g.seta(2.12,0,3.2,0,'div',4.5);g.texto(3.2,0,n>=4?'E = 9 N/C':'E','div',16,-20,-14)}
    carga(g,0,0,1,'Q = +4 nC');g.ponto(2,0,'ink');g.texto(2,0,'P','ink',15,-5,-16)}},
 linhas:[
  {eq:'$$\\frac{F}{q}=\\frac{9\\ \\text{nN}}{1\\ \\text{nC}}=\\frac{18\\ \\text{nN}}{2\\ \\text{nC}}=\\frac{36\\ \\text{nN}}{4\\ \\text{nC}}=9\\ \\frac{\\text{N}}{\\text{C}}$$',por:'São as leituras do slider: a força dobra junto com a carga de teste, a razão fica igual.'},
  {eq:'$$\\vec E=\\frac{\\vec F}{q}$$',por:'Campo elétrico: força por unidade de carga de teste. Pertence ao ponto, não à carga que você põe lá. Unidade N/C, que é o mesmo que V/m.'},
  {eq:'$$E=\\frac{F}{q}=\\frac{1}{q}\\cdot\\frac{K\\,|Q|\\,q}{r^2}=\\frac{K\\,|Q|}{r^2}$$',por:'Lei de Coulomb no lugar de $F$: a carga de teste $q$ cancela. Sobra só a carga que cria o campo e a distância.'},
  {eq:'$$E=\\frac{9\\cdot10^{9}\\cdot4\\cdot10^{-9}}{2^2}=\\frac{36}{4}=9\\ \\text{N/C}$$',por:'Confere com o 9 N/C da tela anterior.'},
  {eq:'$$\\vec E=\\frac{\\vec F}{q}\\quad\\Longrightarrow\\quad\\vec F=q\\,\\vec E$$',por:'A mesma definição lida ao contrário: passe o $q$ multiplicando. Se você já tem o campo no ponto, a força sobre qualquer carga colocada ali sai por multiplicação.'}],
 guarda:{nome:'Campo elétrico',tex:'$$\\vec E=\\frac{\\vec F}{q}$$',nota:'Força por unidade de carga de teste. Vetor. Unidade: N/C = V/m.'}},

{tipo:'numero',
 dado:'$Q=+4$ nC$\\qquad K=9\\cdot10^{9}$ N·m²/C²',
 fala:'Qual é o módulo do campo a 3 m de $Q$?',
 fig:{jan:[-1,4,-1.5,1.5],asp:5/3,eixos:false,extra:function(g){
    g.linha([[0,-.5],[3,-.5]],'muted',1.5,[5,5]);g.texto(1.5,-.5,'r = 3 m','muted',14,-26,20);
    g.seta(3.12,0,3.7,0,'div',4.5);g.texto(3.2,0,g.st.fim?'E = 4 N/C':'E = ?','div',15,-16,-16);
    carga(g,0,0,1,'Q = +4 nC');g.ponto(3,0,'ink');g.texto(3,0,'P','ink',15,-5,26)}},
 resposta:4,un:'N/C',tol:.01,
 porque:'Mesmo $1/r^2$ da Lei de Coulomb: de 2 m para 3 m o campo caiu de 9 para 4 N/C.',
 conta:'$$E=\\frac{K\\,|Q|}{r^2}=\\frac{9\\cdot10^{9}\\cdot4\\cdot10^{-9}}{3^2}=\\frac{36}{9}=4\\ \\text{N/C}$$',
 guarda:{nome:'Campo de carga pontual',tex:'$$E=\\frac{K\\,|Q|}{r^2}$$',nota:'Vetor: $\\vec E=\\dfrac{KQ}{r^2}\\,\\hat r$. Aponta para fora da carga positiva e para dentro da negativa.'}},

{tipo:'escolha',rot:'Linhas de campo',
 fala:'As setas mostram o campo de duas cargas. Qual delas é a <b>negativa</b>?',g2:true,
 fig:{jan:[-3,3,-3,3],eixos:false,N:11,fColor:'muted',
  f:function(x,y){return soma(Ept(1,-1.5,0,x,y,.7),Ept(-1,1.5,0,x,y,.7))},
  extra:function(g){var f=g.st.fim;carga(g,-1.5,0,f?1:0,'A',-5,-22);carga(g,1.5,0,f?-1:0,'B',-5,-22)}},
 opcoes:['A','B'],certa:1,
 porque:'As linhas de campo saem da carga positiva e terminam na negativa. As setas entram em B.',
 guarda:{nome:'Linhas de campo',tex:'$$(+)\\ \\text{saem}\\qquad(-)\\ \\text{entram}$$',nota:'$\\vec E$ é tangente à linha em cada ponto. Linhas mais juntas: campo mais forte.'}},

{tipo:'escolha',rot:'Força sobre carga de teste',
 dado:'No ponto $P$ o campo $\\vec E$ aponta para a direita. Coloco em $P$ uma carga $q=-2$ nC.',
 fala:'Para onde aponta a força sobre ela?',
 fig:{jan:[-1,4,-1.5,1.5],asp:5/3,eixos:false,extra:function(g){
    g.seta(2.14,0,3.3,0,'div',4.5);g.texto(3.3,0,'E','div',16,-4,-14);
    if(g.st.fim){g.seta(1.86,0,.9,0,'ink',4.5);g.texto(.9,0,'F','ink',16,-4,-14)}
    carga(g,0,0,1,'Q');carga(g,2,0,-1,'q = −2 nC',-30,36)}},
 opcoes:['Para a direita, junto com $\\vec E$','Para a esquerda, contra $\\vec E$','Força nula'],certa:1,
 porque:'Da definição $\\vec E=\\vec F/q$ sai $\\vec F=q\\vec E$. Com $q$ negativo o sentido inverte. O campo não muda: ele é do ponto, não da carga de teste.',
 guarda:{nome:'Força sobre carga de teste',tex:'$$\\vec F=q\\,\\vec E$$',nota:'$q&gt;0$: força no sentido de $\\vec E$. $q&lt;0$: sentido contrário.'}},

{tipo:'numero',rot:'Força sobre carga de teste',
 dado:'Num ponto, $E=200$ N/C. Coloco ali uma carga $q=3\\ \\mu$C.',
 fala:'Qual o módulo da força sobre ela? <small>Responda em milinewtons.</small>',
 resposta:.6,un:'mN',tol:.005,d:1,
 porque:'Com o campo em mãos, a força sai por multiplicação. Não precisa saber quem criou o campo.',
 conta:'$$F=|q|\\,E=3\\cdot10^{-6}\\cdot200=600\\cdot10^{-6}\\ \\text{N}=0{,}6\\cdot10^{-3}\\ \\text{N}=0{,}6\\ \\text{mN}$$'},

{tipo:'ver',rot:'De onde vem · superposição 1',
 dado:'$Q_1=+4$ nC em $(0\\,;\\,0)\\qquad Q_2=-3$ nC em $(3\\,;\\,3)$<br>Distâncias em m, campos em N/C',
 fala:'Duas cargas, dois campos no mesmo ponto. <small>Arraste $P$: o campo total (preto) é a diagonal do paralelogramo de $\\vec E_1$ e $\\vec E_2$.</small>',
 fig:{jan:JS,grade:true,ponto:[3,0],arrasta:true,pCor:'ink',
  extra:function(g){cenaS(g,g.st.p)},
  leitura:function(st){var E=campos(st.p,S1,S2),s=soma(E[0],E[1]);return[['E₁',par2(E[0])],['E₂',par2(E[1])],['soma',par2(s)],['|E|',fmt(mod(s),1)+' N/C']]}}},

{tipo:'deducao',rot:'De onde vem · superposição 2',
 dado:'$Q_1=+4$ nC em $(0\\,;\\,0)\\qquad Q_2=-3$ nC em $(3\\,;\\,3)$<br>Ponto $P=(3\\,;\\,0)$, distâncias em m',
 fala:'A soma que a figura fez em $P$, agora no papel.',
 fig:{jan:JS,grade:true,extra:function(g){cenaS(g,[3,0],g.st.n>=2);g.ponto(3,0,'ink');g.texto(3,0,'P','ink',15,-6,26)}},
 linhas:[
  {eq:'$$E_1=\\frac{9\\cdot4}{3^2}=4\\qquad E_2=\\frac{9\\cdot3}{3^2}=3\\quad\\text{N/C}$$',por:'Cada carga sozinha, a 3 m de $P$. São os módulos lidos na tela anterior.'},
  {eq:'$$\\vec E_1=(4\\,;\\,0)\\qquad\\vec E_2=(0\\,;\\,3)$$',por:'$\\vec E_1$ foge da carga positiva (para a direita). $\\vec E_2$ vai para a carga negativa (para cima).'},
  {eq:'$$\\vec E=\\vec E_1+\\vec E_2=(4+0\\,;\\,0+3)=(4\\,;\\,3)$$',por:'Superposição: cada carga cria o seu campo como se a outra não existisse. Somam-se os vetores, componente a componente.'},
  {eq:'$$|\\vec E|=\\sqrt{4^2+3^2}=5\\ \\text{N/C}$$',por:'Não é $4+3=7$. Módulos só se somam direto quando os vetores têm a mesma direção e sentido.'}],
 guarda:{nome:'Superposição',tex:'$$\\vec E=\\vec E_1+\\vec E_2+\\dots$$',nota:'Soma vetorial, componente a componente. Vale igual para forças: $\\vec F=\\vec F_1+\\vec F_2+\\dots$'}},

{tipo:'meta',rot:'Teste a dedução',
 dado:'$Q_1=+4$ nC em $x=0\\qquad Q_2=+1$ nC em $x=3$ m',
 fala:'Duas cargas positivas. Arraste $P$ até o campo total zerar.',
 fig:{jan:[-1.5,4.5,-3,3],grade:true,eixos:false,ponto:[1,1.5],arrasta:true,pCor:'ink',
  extra:function(g){var p=g.st.p;if(Math.hypot(p[0]-2,p[1])<.15){p[0]=2;p[1]=0}
    var E=campos(p,Z1,Z2);parale(g,p,E[0],E[1],.15,10);
    carga(g,0,0,1,'+4 nC');carga(g,3,0,1,'+1 nC');
    if(g.st.fim){g.texto(1,0,'2 m','muted',14,-12,24);g.texto(2.5,0,'1 m','muted',14,-12,24)}},
  leitura:function(st){var E=campos(st.p,Z1,Z2),s=soma(E[0],E[1]);return[['E₁',par2(E[0])],['E₂',par2(E[1])],['|E| total',fmt(mod(s),1)+' N/C']]}},
 meta:function(st){return Math.hypot(st.p[0]-2,st.p[1])<.15},
 porque:'Entre cargas de mesmo sinal os campos são opostos. O empate fica mais perto da carga menor: a 2 m da de 4 nC e a 1 m da de 1 nC.',
 conta:'$$E_1=\\frac{9\\cdot4}{2^2}=9\\ \\text{N/C}\\ (\\to)\\qquad E_2=\\frac{9\\cdot1}{1^2}=9\\ \\text{N/C}\\ (\\leftarrow)$$'},

{tipo:'escolha',rot:'Na prova · Atividade 4a dos slides',
 dado:'O campo de uma carga pontual vale $2{,}0$ N/C a $50$ cm dela.$\\quad K=9\\cdot10^{9}$ N·m²/C²',
 fala:'Qual é o módulo dessa carga?',g2:true,
 fig:{jan:[-1,4,-1.5,1.5],asp:5/3,eixos:false,extra:function(g){
    g.linha([[0,-.5],[2.5,-.5]],'muted',1.5,[5,5]);g.texto(1.25,-.5,'r = 0,5 m','muted',14,-30,20);
    g.seta(2.62,0,3.4,0,'div',4.5);g.texto(2.62,0,'E = 2,0 N/C','div',14,-10,-16);
    carga(g,0,0,0,g.st.fim?'|q| = 56 pC':'|q| = ?');g.ponto(2.5,0,'ink')}},
 opcoes:['$56$ pC','$110$ pC','$0{,}56\\ \\mu$C','$7{,}2\\cdot10^{10}$ C'],certa:0,
 porque:'Isole $|q|$ em $E=K|q|/r^2$. $110$ pC esquece o quadrado do $r$, $0{,}56\\ \\mu$C usa $r$ em cm.',
 conta:'$$|q|=\\frac{E\\,r^2}{K}=\\frac{2{,}0\\cdot\\overbrace{(0{,}5)^2}^{0{,}25}}{9\\cdot10^{9}}=\\frac{0{,}5}{9}\\cdot10^{-9}\\ \\text{C}$$$$|q|\\approx0{,}056\\cdot10^{-9}\\ \\text{C}=56\\cdot10^{-12}\\ \\text{C}=56\\ \\text{pC}$$'},

{tipo:'escolha',rot:'Na prova · Atividade 4b dos slides',
 dado:dado4,
 fala:'Num ponto <b>entre</b> as duas cargas, os campos $\\vec E_1$ e $\\vec E_2$...',
 fig:{jan:J4,asp:2.5,eixos:false,extra:function(g){eixo4(g);
    if(g.st.fim){g.seta(45,7,58,7,'grad',3.5);g.texto(45,7,'E₁','grad',14,-6,-8);g.seta(45,-7,62,-7,'rot',3.5);g.texto(45,-7,'E₂','rot',14,-6,22)}
    g.ponto(45,0,'ink')}},
 opcoes:['apontam para o mesmo lado e se somam','apontam para lados opostos e podem se cancelar'],certa:0,
 porque:'$\\vec E_1$ foge da carga positiva (direita) e $\\vec E_2$ vai para a negativa (direita também). Entre cargas de sinais opostos o campo nunca zera.'},

{tipo:'escolha',rot:'Na prova · Atividade 4b dos slides',
 dado:dado4,
 fala:'Então o campo só pode zerar fora do intervalo. De que lado?',
 fig:{jan:J4,asp:2.5,eixos:false,extra:function(g){eixo4(g);
    if(g.st.fim){g.seta(-30,7,-42,7,'grad',3.5);g.texto(-42,7,'E₁','grad',14,-4,-8);g.seta(-30,-7,-18,-7,'rot',3.5);g.texto(-18,-7,'E₂','rot',14,-10,22);g.ponto(-30,0,'ink')}
    else{g.texto(-30,0,'aqui?','muted',14,-18,-12);g.texto(88,0,'aqui?','muted',14,-18,-28)}}},
 opcoes:['À esquerda de $q_1$, a carga mais fraca','À direita de $q_2$, a carga mais forte'],certa:0,
 porque:'Para os módulos empatarem, o ponto tem de ficar mais perto da carga fraca e mais longe da forte. À direita de $q_2$ a carga forte está sempre mais perto e ganha.'},

{tipo:'numero',rot:'Na prova · Atividade 4b dos slides',
 dado:dado4+'<br>Ponto à esquerda de $q_1$: distância $d$ até $q_1$ e $d+0{,}50$ m até $q_2$.',
 fala:'Em que $x$ o campo total é zero? <small>Responda em centímetros, com sinal.</small>',
 fig:{jan:J4,asp:2.5,eixos:false,extra:function(g){eixo4(g);
    if(g.st.fim){g.ponto(-30,0,'ok');g.texto(-30,0,'x = −30 cm','ok',14,-34,-14);g.linha([[-30,-12],[20,-12]],'muted',1.5,[5,5]);g.texto(-5,-12,'d = 50 cm','muted',13,-30,18)}}},
 resposta:-30,un:'cm',tol:.5,
 porque:'Iguale os módulos e tire a raiz dos dois lados. A outra raiz ($x\\approx36{,}7$ cm) cai entre as cargas, onde os campos se somam, e é descartada.',
 conta:'$$\\frac{K|q_1|}{d^2}=\\frac{K\\cdot4|q_1|}{(d+0{,}50)^2}\\ \\Rightarrow\\ (d+0{,}50)^2=4d^2\\ \\Rightarrow\\ d+0{,}50=2d$$$$d=0{,}50\\ \\text{m}\\qquad x=0{,}20-0{,}50=-0{,}30\\ \\text{m}=-30\\ \\text{cm}$$'},

{tipo:'numero',rot:'Na prova · força resultante (simulação da Atividade 3)',
 dado:'Em $P$: $\\vec E_1=(4\\,;\\,0)$ e $\\vec E_2=(0\\,;\\,3)$ N/C. Coloco em $P$ uma carga de teste $q=2$ nC.',
 fala:'Qual é o módulo da força resultante sobre ela? <small>Responda em nanonewtons.</small>',
 fig:{jan:JS,grade:true,extra:function(g){cenaS(g,[3,0],g.st.fim);g.ponto(3,0,'ink');g.texto(3,0,'q = 2 nC','ink',14,-30,26)}},
 resposta:10,un:'nN',tol:.05,
 porque:'Some os campos como vetores e só depois multiplique por $q$. A resultante é a diagonal preta.',
 conta:'$$\\vec E=(4\\,;\\,3)\\quad\\Rightarrow\\quad|\\vec E|=\\sqrt{16+9}=5\\ \\text{N/C}$$$$F=q\\,|\\vec E|=2\\cdot10^{-9}\\cdot5=10\\cdot10^{-9}\\ \\text{N}=10\\ \\text{nN}$$'},

{tipo:'numero',rot:'Sem olhar o caderno',
 dado:'$Q=2$ nC$\\qquad r=3$ m$\\qquad K=9\\cdot10^{9}$ N·m²/C²',
 fala:'Qual o módulo do campo elétrico nesse ponto?',
 resposta:2,un:'N/C',tol:.01,
 porque:'Campo de carga pontual: $K|Q|$ sobre $r^2$.',
 conta:'$$E=\\frac{K|Q|}{r^2}=\\frac{9\\cdot10^{9}\\cdot2\\cdot10^{-9}}{3^2}=\\frac{18}{9}=2\\ \\text{N/C}$$'},

{tipo:'escolha',rot:'Sem olhar o caderno',
 dado:'Carga $+Q$ à esquerda, carga $-Q$ à direita. No ponto médio, cada uma sozinha cria um campo de módulo $E_0$.',
 fala:'Qual é o campo total no ponto médio?',
 opcoes:['Zero, os dois se cancelam','$2E_0$, apontando para a carga negativa','$2E_0$, apontando para a carga positiva','$E_0$'],certa:1,
 porque:'O campo da positiva foge dela (para a direita) e o da negativa vai até ela (para a direita também). Mesmo sentido: somam. Cancelar aconteceria com duas cargas iguais de mesmo sinal.',
 conta:'$$\\vec E=(E_0\\,;\\,0)+(E_0\\,;\\,0)=(2E_0\\,;\\,0)$$'},

{tipo:'numero',rot:'Sem olhar o caderno',
 dado:'$\\vec E_1=(6\\,;\\,0)$ N/C$\\qquad\\vec E_2=(0\\,;\\,-8)$ N/C',
 fala:'Qual é o módulo do campo total?',
 resposta:10,un:'N/C',tol:.01,
 porque:'Soma componente a componente, depois Pitágoras. Somar os módulos direto (14) está errado.',
 conta:'$$\\vec E=(6\\,;\\,-8)\\qquad|\\vec E|=\\sqrt{6^2+(-8)^2}=\\sqrt{100}=10\\ \\text{N/C}$$'},

{tipo:'escolha',rot:'Sem olhar o caderno',
 fala:'Qual frase sobre o campo elétrico está certa?',
 opcoes:['É a força por unidade de carga de teste, em N/C (ou V/m)','É a força vezes a carga de teste, em N·C','Seu valor num ponto depende da carga de teste usada','É um escalar, como o potencial'],certa:0,
 porque:'$\\vec E=\\vec F/q$: dividir pela carga de teste é justamente o que a tira da conta. E é vetor, soma-se por componentes.'}
]});
})();

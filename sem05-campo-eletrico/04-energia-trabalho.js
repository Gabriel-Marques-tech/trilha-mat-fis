// Sem05 · Lição 4 · Energia e trabalho eletrostático
// Unidades das figuras: posição em m, carga em nC, potencial em V, energia em nJ. Q = +4 nC na origem: V = 36/r, E = 36/r².
(function(){
function carga(g,x,y,q,rot,dx,dy){var c=g.c,cor=q>0?'bad':(q<0?'accent':'muted');
  g.circ(x,y,13,cor,null,cor);
  c.fillStyle=g.T.surface;c.font='700 18px "Space Grotesk",system-ui,sans-serif';c.textAlign='center';c.textBaseline='middle';
  c.fillText(q>0?'+':(q<0?'−':'?'),g.X(x),g.Y(y)+1);c.textAlign='start';c.textBaseline='alphabetic';
  if(rot)g.texto(x,y,rot,cor,14,dx==null?-rot.length*3.8:dx,dy==null?-22:dy)}
function Ept(x,y){var r=Math.hypot(x,y),m=36/(r*r);return[m*x/r,m*y/r]}
var morro=function(x,y){return 36/Math.max(Math.hypot(x,y),.6)};
var Vex=function(p){return 36/Math.max(.3,Math.hypot(p[0],p[1]))};
// dois caminhos de A = (1,0), 36 V, até B = (0,2), 18 V
var A=[1,0],B=[0,2],Cb=[4.5,3],JC=[-1.5,4,-2,3.5];
function cam1(t){var s=t*(1+Math.PI);if(s<=1)return[1+s,0];var a=(s-1)/2;return[2*Math.cos(a),2*Math.sin(a)]} // reta radial, depois arco na equipotencial
function cam2(t){var u=1-t;return[u*u*A[0]+2*t*u*Cb[0]+t*t*B[0],u*u*A[1]+2*t*u*Cb[1]+t*t*B[1]]}      // desvio curvo
// trabalho acumulado somando E·Δl em passos pequenos (q = 1 nC, resultado em nJ)
function tab(fn){var N=800,P=[fn(0)],W=[0],k,p=P[0],q,E;
  for(k=1;k<=N;k++){q=fn(k/N);E=Ept((p[0]+q[0])/2,(p[1]+q[1])/2);W.push(W[k-1]+E[0]*(q[0]-p[0])+E[1]*(q[1]-p[1]));P.push(q);p=q}
  return{P:P,W:W,N:N}}
var T1=tab(cam1),T2=tab(cam2);
function caminhos(g,fr,rot){
  g.linha(T1.P,'accent',2.5);g.linha(T2.P,'div',2.5);
  g.texto(2.08,.45,'caminho 1','accent',14,0,0);g.texto(2.6,2.1,'caminho 2','div',14,0,0);
  carga(g,0,0,1,'Q',-5,34);
  g.ponto(A[0],A[1],'ink');g.texto(A[0],A[1],'A (36 V)','ink',14,-66,22);
  g.ponto(B[0],B[1],'ink');g.texto(B[0],B[1],'B (18 V)','ink',14,-70,-4);
  if(fr!=null){var k=Math.round(fr*T1.N),a=T1.P[k],b=T2.P[k];
    g.circ(a[0],a[1],8,'accent',null,'surface');g.circ(b[0],b[1],8,'div',null,'surface');
    if(rot&&k>0){g.texto(a[0],a[1],fmt(T1.W[k],1)+' nJ','accent',13,12,24);g.texto(b[0],b[1],fmt(T2.W[k],1)+' nJ','div',13,14,-18)}}
}
// carga solta em A andando ao longo de x, com barra de energia
function solta(g,r){var U=36/r,K=36-U,y=-1.45;
  carga(g,0,0,1,'Q = +4 nC',-34,36);
  g.linha([[1,0],[6.4,0]],'muted',1.2,[4,5]);g.ponto(1,0,'ink');g.texto(1,0,'A','ink',14,-5,-14);
  if(K>.01)g.seta(r+.12,0,r+.12+.22*Math.sqrt(K),0,'accent',4);
  g.circ(r,0,8,'ink',null,'surface');g.texto(r,0,'q','ink',14,-4,28);
  var c=g.c,x0=g.X(.4),x1=g.X(6.4),xm=x0+(x1-x0)*U/36,h=18,yy=g.Y(y);
  c.fillStyle=g.T.grad;c.fillRect(x0,yy,xm-x0,h);c.fillStyle=g.T.accent;c.fillRect(xm,yy,x1-xm,h);
  g.texto(.4,y,'U = '+fmt(U,1)+' nJ','grad',14,0,-8);if(K>.01)g.texto(6.4,y,'K = '+fmt(K,1)+' nJ','accent',14,-96,36);
}
var JSo=[-1,7,-2,2];

Licao({
titulo:'Energia e trabalho eletrostático',cor:'rot',
passos:[
{tipo:'ver',
 dado:'$Q=+4$ nC no centro, carga de teste $q=+1$ nC. Em $A$, $V_A=36$ V.',
 fala:'Leve a carga de teste para onde quiser. <small>O número é o trabalho que a força elétrica fez desde $A$. Descer o morro rende trabalho, subir custa.</small>',
 fig:{s:morro,levels:8,eixos:false,ponto:[2,0],arrasta:true,pCor:'rot',
  extra:function(g){carga(g,0,0,1,'Q',-5,34);g.ponto(1,0,'ink');g.texto(1,0,'A','ink',15,-5,-14);g.texto(g.st.p[0],g.st.p[1],'q','rot',14,12,-8)},
  leitura:function(st){var v=Vex(st.p);return[['V em A','36,0 V'],['V onde q está',fmt(v,1)+' V'],['trabalho desde A',fmt(36-v,1)+' nJ']]}}},

{tipo:'escolha',
 dado:'Carga de teste $q=+1$ nC vai de $A$ até $B$ por dois caminhos.',
 fala:'Em qual caminho a força elétrica faz mais trabalho?',
 fig:{jan:JC,s:morro,levels:8,eixos:false,extra:function(g){caminhos(g,g.st.fim?1:null,true)}},
 opcoes:['No caminho 1, o mais curto','No caminho 2, o mais longo','O mesmo nos dois'],certa:2,
 porque:'Trabalho não é força vezes comprimento do trajeto. Só conta o pedaço de cada passo na direção da força: o que o desvio ganha descendo a mais, devolve subindo de volta.'},

{tipo:'meta',rot:'De onde vem · 1',
 dado:'$q=+1$ nC$\\qquad V_A=36$ V$\\qquad V_B=18$ V',
 fala:'Leve as duas cargas de teste de $A$ até $B$, cada uma pelo seu caminho. <small>Os rótulos somam força vezes passo, pedacinho por pedacinho.</small>',
 fig:{jan:JC,s:morro,levels:8,eixos:false,controles:[{k:'t',rot:'avanço',min:0,max:100,passo:5,v:0,un:' %'}],
  extra:function(g){caminhos(g,g.st.v.t/100,true)},
  leitura:function(st){var k=Math.round(st.v.t/100*T1.N);return[['trabalho no caminho 1',fmt(T1.W[k],1)+' nJ'],['trabalho no caminho 2',fmt(T2.W[k],1)+' nJ']]}},
 meta:function(st){return st.v.t>=100},
 porque:'Os dois chegam com 18 nJ. No caminho 1 dá para ver o motivo: o trecho reto desce de 36 V para 18 V, e o arco anda sobre a equipotencial, onde a força é perpendicular ao passo e não trabalha.'},

{tipo:'deducao',rot:'De onde vem · 2',
 dado:'$q=+1$ nC$\\qquad V_A=36$ V$\\qquad V_B=18$ V<br>Trabalho medido: $18$ nJ nos dois caminhos',
 fala:'Por que o caminho não importa.',
 fig:{jan:JC,s:morro,levels:8,eixos:false,extra:function(g){caminhos(g,1,true)}},
 linhas:[
  {eq:'$$18\\ \\text{nJ}=\\underbrace{1\\ \\text{nC}}_{q}\\cdot\\big(\\underbrace{36}_{V_A}-\\underbrace{18}_{V_B}\\big)\\ \\text{V}$$',por:'O número medido bate com carga vezes a queda de potencial.'},
  {eq:'$$W=\\int_A^B\\vec F\\cdot d\\vec l=q\\int_A^B\\vec E\\cdot d\\vec l$$',por:'Trabalho é força vezes passo, somado ao longo do caminho. E a força é $\\vec F=q\\vec E$.'},
  {eq:'$$\\vec E=-\\nabla V\\quad\\Rightarrow\\quad\\vec E\\cdot d\\vec l=-\\nabla V\\cdot d\\vec l=-dV$$',por:'Da lição do gradiente: $\\nabla V\\cdot\\text{passo}$ é quanto $V$ muda naquele passo.'},
  {eq:'$$W=-q\\int_A^B dV=-q\\,(V_B-V_A)=q\\,(V_A-V_B)$$',por:'Somar todas as variações de $V$ dá só $V$ final menos $V$ inicial. O caminho sumiu da conta.'}],
 guarda:{nome:'Trabalho da força elétrica',tex:'$$W=q\\,(V_A-V_B)$$',nota:'De $A$ até $B$. Só depende dos pontos inicial e final, nunca do caminho.'}},

{tipo:'ver',rot:'De onde vem · energia 1',
 dado:'$Q=+4$ nC, carga de teste $q=+1$ nC solta parada em $A$ ($r=1$ m)',
 fala:'Deixe o campo empurrar a carga para longe. <small>A energia potencial $U$ cai, a cinética $K$ sobe, e a soma não muda.</small>',
 fig:{jan:JSo,asp:2,s:morro,levels:8,eixos:false,controles:[{k:'r',rot:'posição r',min:1,max:6,passo:.5,v:1,d:1,un:' m'}],
  extra:function(g){solta(g,g.st.v.r)},
  leitura:function(st){var r=st.v.r,U=36/r;return[['V',fmt(U,1)+' V'],['U = q × V',fmt(U,1)+' nJ'],['K',fmt(36-U,1)+' nJ'],['U + K','36,0 nJ']]}}},

{tipo:'deducao',rot:'De onde vem · energia 2',
 dado:'$q=+1$ nC solta parada em $A$ ($V_A=36$ V). Em $r=2$ m, $V=18$ V.',
 fala:'O trabalho do campo sai da energia potencial.',
 fig:{jan:JSo,asp:2,s:morro,levels:8,eixos:false,extra:function(g){solta(g,2)}},
 linhas:[
  {eq:'$$\\underbrace{36}_{U_A}+\\underbrace{0}_{K_A}=\\underbrace{18}_{U}+\\underbrace{18}_{K}\\quad\\text{nJ}$$',por:'Leitura do slider em $r=2$ m: a soma continua 36 nJ.'},
  {eq:'$$U=q\\,V$$',por:'Da definição $V=U/q$. Em $A$: $1\\ \\text{nC}\\cdot36\\ \\text{V}=36$ nJ.'},
  {eq:'$$\\Delta U=q\\,(V_B-V_A)=-W$$',por:'O campo fez $W=+18$ nJ e a energia potencial caiu 18 nJ. O que um ganha, o outro perde.'},
  {eq:'$$K_i+U_i=K_f+U_f$$',por:'Esse trabalho vira energia cinética. Com só a força elétrica atuando, $K+U$ se conserva.'}],
 guarda:{nome:'Energia potencial elétrica',tex:'$$U=q\\,V\\qquad\\Delta U=-W$$',nota:'Energia de uma carga de teste $q$ num ponto de potencial $V$. Entra o sinal de $q$.'}},

{tipo:'escolha',rot:'Energia de um par de cargas',
 dado:'Carga $q_2$ a uma distância $r$ de $q_1$. Potencial criado por $q_1$ nesse ponto: $V_1=\\dfrac{Kq_1}{r}$',
 fala:'Qual é a energia potencial do par?',g2:true,
 fig:{jan:[-3,3,-1.5,1.5],asp:2,eixos:false,extra:function(g){
    g.linha([[-1.5,-.5],[1.5,-.5]],'muted',1.5,[5,5]);g.texto(0,-.5,'r','muted',15,-4,20);
    carga(g,-1.5,0,1,'q₁');carga(g,1.5,0,1,'q₂')}},
 opcoes:['$\\dfrac{Kq_1q_2}{r}$','$\\dfrac{Kq_1q_2}{r^2}$','$\\dfrac{Kq_1}{r}$','$\\dfrac{K(q_1+q_2)}{r}$'],certa:0,
 porque:'É $U=q_2V_1$. Com $r^2$ embaixo é a força de Coulomb, não a energia.',
 conta:'$$U=q_2\\,V_1=q_2\\cdot\\frac{Kq_1}{r}=\\frac{Kq_1q_2}{r}$$',
 guarda:{nome:'Energia de um par',tex:'$$U=\\frac{Kq_1q_2}{r}$$',nota:'Com os sinais: positiva se as cargas se repelem, negativa se se atraem. Zero no infinito.'}},

{tipo:'numero',rot:'Trabalho com sinal',
 dado:'$q=+2\\ \\mu$C vai de $A$ ($V_A=20$ V) até $B$ ($V_B=50$ V).',
 fala:'Qual é o trabalho da força elétrica? <small>Em µJ, com sinal.</small>',
 fig:{s:function(x){return x},levels:7,eixos:false,extra:function(g){
    g.seta(-1.3,0,1.3,0,'ink',3);g.ponto(-1.5,0,'ink');g.ponto(1.5,0,'ink');
    g.texto(-1.5,0,'A (20 V)','ink',14,-30,-14);g.texto(1.5,0,'B (50 V)','ink',14,-30,-14);g.texto(0,0,'q = +2 µC','ink',13,-34,24);
    if(g.st.fim){g.seta(0,1,-1.2,1,'rot',4.5);g.texto(-1.2,1,'força elétrica','rot',14,0,-12)}}},
 resposta:-60,un:'µJ',tol:.5,
 porque:'A carga positiva subiu o morro de potencial: a força elétrica aponta contra o movimento, trabalho negativo. A energia potencial aumentou 60 µJ.',
 conta:'$$W=q\\,(V_A-V_B)=2\\cdot10^{-6}\\cdot(20-50)$$$$W=-60\\cdot10^{-6}\\ \\text{J}=-60\\ \\mu\\text{J}$$'},

{tipo:'numero',rot:'Energia de carga de teste',
 dado:'$q=+2$ nC é solta parada num ponto com $V=50$ V e passa por um ponto com $V=20$ V. Só a força elétrica atua.',
 fala:'Qual a energia cinética dela nesse segundo ponto? <small>Em nJ.</small>',
 fig:{s:function(x){return -x},levels:7,eixos:false,extra:function(g){
    g.seta(-1.3,0,1.3,0,'ink',3);g.ponto(-1.5,0,'ink');g.ponto(1.5,0,'ink');
    g.texto(-1.5,0,'50 V, K = 0','ink',14,-40,-14);g.texto(1.5,0,g.st.fim?'20 V, K = 60 nJ':'20 V, K = ?','ink',14,-50,-14)}},
 resposta:60,un:'nJ',tol:.5,
 porque:'A energia potencial que a carga perde vira energia cinética.',
 conta:'$$K_f=\\underbrace{K_i}_{0}+U_i-U_f=q\\,(V_i-V_f)$$$$K_f=2\\cdot10^{-9}\\cdot(50-20)=60\\cdot10^{-9}\\ \\text{J}$$'},

{tipo:'escolha',rot:'Equipotencial',
 dado:'A carga de teste anda de $C$ até $D$, dois pontos da mesma equipotencial ($V=18$ V).',
 fala:'Qual é o trabalho da força elétrica nesse trajeto?',g2:true,
 fig:{s:morro,levels:8,eixos:false,extra:function(g){g.nivel(18,'ink',2.5);
    carga(g,0,0,1,'Q',-5,34);g.ponto(2,0,'ink');g.texto(2,0,'C','ink',15,10,-8);g.ponto(-1.2,1.6,'ink');g.texto(-1.2,1.6,'D','ink',15,-20,-10);
    if(g.st.fim){g.seta(1.2,1.6,1.2+.6*.8,1.6+.8*.8,'ink',4);g.texto(1.68,2.24,'E','ink',15,8,0);g.seta(1.2,1.6,1.2-.8*.7,1.6+.6*.7,'accent',4);g.texto(.64,2.02,'passo','accent',14,-46,-6)}}},
 opcoes:['Zero','Positivo','Negativo','Depende do caminho'],certa:0,
 porque:'Mesmo potencial no começo e no fim. Sobre a equipotencial $\\vec E$ é perpendicular ao passo, então $\\vec E\\cdot d\\vec l=0$.',
 conta:'$$W=q\\,(V_C-V_D)=q\\,(18-18)=0$$'},

{tipo:'escolha',rot:'Caráter conservativo',
 dado:'A carga sai de $A$, dá um passeio qualquer e volta para $A$.',
 fala:'Qual é o trabalho total da força elétrica?',
 fig:{jan:JC,s:morro,levels:8,eixos:false,extra:function(g){
    g.linha(T1.P,'rot',2.5);g.linha(T2.P,'rot',2.5);g.seta(1.5,0,1.75,0,'rot',3);var m=T2.P[380],m2=T2.P[360];g.seta(m[0],m[1],m2[0],m2[1],'rot',3);
    carga(g,0,0,1,'Q',-5,34);g.ponto(A[0],A[1],'ink');g.texto(A[0],A[1],'A','ink',15,-5,26)}},
 opcoes:['Zero','Positivo: o campo empurra o tempo todo','Depende do tamanho da volta'],certa:0,
 porque:'Começo e fim iguais: mesma altura no morro. Força cujo trabalho em qualquer volta fechada é zero se chama conservativa.',
 conta:'$$W=q\\,(V_A-V_A)=0$$',
 guarda:{nome:'Campo conservativo',tex:'$$\\oint\\vec E\\cdot d\\vec l=0$$',nota:'Trabalho independe do caminho. Equivale a $\\nabla\\times\\vec E=\\vec 0$ e a existir $V$ com $\\vec E=-\\nabla V$.'}},

{tipo:'escolha',rot:'Caráter conservativo · rotacional',
 dado:'Semana 4: campo conservativo tem rotacional nulo. Em 2D: $\\ \\text{rot}=\\dfrac{\\partial E_y}{\\partial x}-\\dfrac{\\partial E_x}{\\partial y}$',
 fala:'Qual destes pode ser um campo eletrostático?',g2:true,
 fig:{f:function(x,y){return[-y,x]},N:9,fColor:'muted',extra:function(g){
    g.circ(0,0,(g.X(1.8)-g.X(0)),'rot',[6,5]);g.texto(-2.8,2.6,'campo (−y ; x)','muted',14,0,0);
    if(g.st.fim)g.texto(-2.8,-2.6,'cada volta daria trabalho de graça','rot',14,0,0)}},
 opcoes:['$\\vec E=(y\\,;\\,x)$','$\\vec E=(-y\\,;\\,x)$'],certa:0,
 porque:'No redemoinho $(-y\\,;\\,x)$ a força acompanha a volta inteira e o trabalho num circuito fechado não é zero. Campo eletrostático nunca faz isso. Já $(y\\,;\\,x)$ vem do potencial $V=-xy$.',
 conta:'$$(y\\,;\\,x):\\ \\frac{\\partial(x)}{\\partial x}-\\frac{\\partial(y)}{\\partial y}=1-1=0$$$$(-y\\,;\\,x):\\ \\frac{\\partial(x)}{\\partial x}-\\frac{\\partial(-y)}{\\partial y}=1-(-1)=2$$'},

{tipo:'escolha',rot:'Na prova · Atividade 7 dos slides',
 dado:'Partícula alfa (2 prótons, 2 nêutrons) vem de muito longe contra um núcleo de ouro parado (79 prótons). Ela para a $r_f=9{,}23$ fm do núcleo e volta.',
 fala:'O que a conservação de energia dá para a energia cinética inicial $K_i$?',g2:true,
 fig:{jan:[-3,3,-1.5,1.5],asp:2,eixos:false,extra:function(g){
    g.seta(-2.8,0,-1.6,0,'ink',3);g.texto(-2.8,0,'Kᵢ = ?','ink',14,0,-12);
    g.linha([[-.3,-.6],[1.6,-.6]],'muted',1.5,[5,5]);g.texto(.65,-.6,'r = 9,23 fm','muted',14,-36,20);
    g.circ(1.6,0,24,'bad',null,'bad');g.texto(1.6,0,'ouro, +79e','bad',14,-34,-34);
    g.circ(-.3,0,11,'bad',null,'bad');g.texto(-.3,0,'alfa, +2e (parada)','bad',14,-60,-22)}},
 opcoes:['$K_i=\\dfrac{Kq_1q_2}{r_f}$','$K_i=\\dfrac{Kq_1q_2}{r_f^2}$','$K_i=0$','$K_i=-\\dfrac{Kq_1q_2}{r_f}$'],certa:0,
 porque:'Longe, só energia cinética. No ponto de retorno, só potencial. Toda a cinética virou $U$ do par.',
 conta:'$$\\underbrace{K_i}_{?}+\\underbrace{U_i}_{0\\ (r\\to\\infty)}=\\underbrace{K_f}_{0\\ (\\text{parada})}+\\underbrace{U_f}_{Kq_1q_2/r_f}$$',
 guarda:{nome:'Conservação de energia',tex:'$$K_i+U_i=K_f+U_f$$',nota:'Só força eletrostática atuando. Muito longe: $U=0$. Parada: $K=0$.'}},

{tipo:'escolha',rot:'Na prova · Atividade 7 dos slides',
 dado:'Alfa: 2 prótons e 2 nêutrons. Ouro: 79 prótons.$\\quad e=1{,}602\\cdot10^{-19}$ C',
 fala:'Quais são as cargas $q_1$ (alfa) e $q_2$ (ouro)?',
 opcoes:['$3{,}2\\cdot10^{-19}$ C e $1{,}27\\cdot10^{-17}$ C','$1{,}6\\cdot10^{-19}$ C e $1{,}27\\cdot10^{-17}$ C','$6{,}4\\cdot10^{-19}$ C e $1{,}27\\cdot10^{-17}$ C','$3{,}2\\cdot10^{-19}$ C e $1{,}27\\cdot10^{-19}$ C'],certa:0,
 porque:'Só os prótons têm carga, cada um $+e$. Nêutrons não entram na conta.',
 conta:'$$q_1=2e=2\\cdot1{,}602\\cdot10^{-19}=3{,}204\\cdot10^{-19}\\ \\text{C}$$$$q_2=79e=79\\cdot1{,}602\\cdot10^{-19}=126{,}6\\cdot10^{-19}=1{,}266\\cdot10^{-17}\\ \\text{C}$$'},

{tipo:'escolha',rot:'Na prova · Atividade 7 dos slides',
 dado:'$q_1=3{,}204\\cdot10^{-19}$ C$\\quad q_2=1{,}266\\cdot10^{-17}$ C$\\quad r_f=9{,}23\\cdot10^{-15}$ m$\\quad K=9\\cdot10^{9}$ N·m²/C²',
 fala:'Quanto vale $K_i=\\dfrac{Kq_1q_2}{r_f}$?',g2:true,
 opcoes:['$3{,}95\\cdot10^{-12}$ J','$3{,}65\\cdot10^{-26}$ J','$4{,}3\\cdot10^{2}$ J','$3{,}95\\cdot10^{-15}$ J'],certa:0,
 porque:'Confira pela potência de 10: $9-19-17+15=-12$. $3{,}65\\cdot10^{-26}$ esquece de dividir por $r_f$, $4{,}3\\cdot10^{2}$ divide por $r_f^2$ (isso é a força, em N), e $10^{-15}$ erra o femto.',
 conta:'$$K_i=\\frac{9\\cdot10^{9}\\cdot3{,}204\\cdot10^{-19}\\cdot1{,}266\\cdot10^{-17}}{9{,}23\\cdot10^{-15}}=\\frac{3{,}65\\cdot10^{-26}}{9{,}23\\cdot10^{-15}}\\approx3{,}95\\cdot10^{-12}\\ \\text{J}$$'},

{tipo:'numero',rot:'Sem olhar o caderno',
 dado:'$q=2\\ \\mu$C vai de $A$ ($V_A=100$ V) até $B$ ($V_B=40$ V).',
 fala:'Qual o trabalho da força elétrica? <small>Em µJ.</small>',
 resposta:120,un:'µJ',tol:.5,
 porque:'Carga vezes potencial inicial menos potencial final.',
 conta:'$$W=q\\,(V_A-V_B)=2\\cdot10^{-6}\\cdot(100-40)$$$$W=120\\cdot10^{-6}\\ \\text{J}=120\\ \\mu\\text{J}$$'},

{tipo:'numero',rot:'Sem olhar o caderno',
 dado:'Carga de teste $q=-3$ nC num ponto onde $V=12$ V.',
 fala:'Qual é a energia potencial dela? <small>Em nJ, com sinal.</small>',
 resposta:-36,un:'nJ',tol:.5,
 porque:'O sinal da carga entra na conta: carga negativa em potencial positivo tem energia negativa.',
 conta:'$$U=q\\,V=(-3\\cdot10^{-9})\\cdot12=-36\\cdot10^{-9}\\ \\text{J}=-36\\ \\text{nJ}$$'},

{tipo:'escolha',rot:'Sem olhar o caderno',
 dado:'A força elétrica fez um trabalho de $+5$ J sobre uma carga.',
 fala:'Quanto variou a energia potencial elétrica dela?',g2:true,
 opcoes:['$-5$ J','$+5$ J','Zero','Depende do caminho'],certa:0,
 porque:'Para força conservativa, a variação da energia potencial é o negativo do trabalho.',
 conta:'$$\\Delta U=-W=-5\\ \\text{J}$$'},

{tipo:'escolha',rot:'Sem olhar o caderno',
 dado:'Três caminhos ligam $A$ a $B$, com 1 m, 2 m e 5 m. No de 1 m a força eletrostática faz 6 J de trabalho.',
 fala:'Quanto ela faz no caminho de 5 m?',g2:true,
 opcoes:['$6$ J','$30$ J','$1{,}2$ J','Não dá para saber'],certa:0,
 porque:'Campo eletrostático é conservativo (rotacional nulo): o trabalho só depende de $V_A$ e $V_B$, que são os mesmos nos três caminhos.',
 conta:'$$W=q\\,(V_A-V_B)\\ \\text{nos três caminhos}=6\\ \\text{J}$$'}
]});
})();

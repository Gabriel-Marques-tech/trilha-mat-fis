// Sem08 · Lição 4 · Séries de Taylor e Maclaurin
(function(){
/* ---- desenho reutilizável ---- */
function tc(g,x,y,s,cor,px,dy){g.c.textAlign='center';g.texto(x,y,s,cor,px||14,0,dy||0);g.c.textAlign='start'}
function num(v){return String(v).replace('-','−').replace('.',',')}
function eix(g,J,xs,ys){g.linha([[J[0],0],[J[1],0]],'muted',1.5);g.linha([[0,J[2]],[0,J[3]]],'muted',1.5);
  xs.forEach(function(n){tc(g,n,0,num(n),'muted',12,17)});(ys||[]).forEach(function(n){g.texto(0,n,num(n),'muted',12,7,4)})}
function fat(n){var f=1;for(;n>1;n--)f*=n;return f}

/* polinômios */
function senP(x,K){var s=0,k;for(k=0;k<K;k++)s+=(k%2?-1:1)*Math.pow(x,2*k+1)/fat(2*k+1);return s}
function cosP(x,K){var s=0,k;for(k=0;k<K;k++)s+=(k%2?-1:1)*Math.pow(x,2*k)/fat(2*k);return s}
function expP(x,N){var s=0,k;for(k=0;k<=N;k++)s+=Math.pow(x,k)/fat(k);return s}
function cosT(x,a,N){var s=0,k;for(k=0;k<=N;k++)s+=Math.cos(a+k*Math.PI/2)*Math.pow(x-a,k)/fat(k);return s}
var TS=['x','− x³/3!','+ x⁵/5!','− x⁷/7!','+ x⁹/9!','− x¹¹/11!','+ x¹³/13!'];

function figSen(g,K,cor){var J=[-7,7,-2.5,2.5];eix(g,J,[-6,-4,-2,2,4,6],[-1,1]);
  g.curva(Math.sin,'ink',2.5);if(K>0)g.curva(function(x){return senP(x,K)},cor||'rot',3.5);
  g.texto(-6.8,2.2,'preto: sen(x)','ink',15);if(K>0)g.texto(-6.8,1.85,'violeta: polinômio com '+K+(K>1?' termos':' termo'),cor||'rot',15)}
function figCos(g,K){var J=[-7,7,-2.5,2.5];eix(g,J,[-6,-4,-2,2,4,6],[-1,1]);
  g.curva(Math.cos,'ink',2.5);if(K>0)g.curva(function(x){return cosP(x,K)},'rot',3.5);
  g.texto(-6.8,2.2,'preto: cos(x)','ink',15);if(K>0)g.texto(-6.8,1.85,'violeta: 1 − x²/2! + x⁴/4!','rot',15)}

var DR=[['p(x) =',['5','4x','3x²','2x³'],'5 = c₀'],['p′(x) =',['4','6x','6x²'],'4 = c₁'],['p″(x) =',['6','12x'],'6 = 2·c₂'],['p‴(x) =',['12'],'12 = 3·2·c₃']];
function figDeriv(g,k){var j,y;for(j=0;j<=k;j++){y=5.3-j*1.25;g.texto(.3,y,DR[j][0],'ink',22);
    DR[j][1].forEach(function(t,m){var x=2.7+m*1.3;if(m>0)tc(g,x-.65,y,'+','muted',20);tc(g,x,y,t,m===0?'ok':'muted',24)});
    g.texto(7.2,y,'→  '+DR[j][2],'ok',20)}
  g.texto(.3,.75,'verde: sobrevive em x = 0','ok',15);g.texto(.3,.3,'cinza: ainda tem x, zera em x = 0','muted',15);
  g.texto(7.2,6.0-.15,'em x = 0','muted',14)}

var E2=Math.exp(2);
function figExp(g,N){var J=[-3,3,-1,9],p=expP(2,N);eix(g,J,[-2,-1,1,2],[2,4,6,8]);
  g.curva(Math.exp,'ink',2.5);g.curva(function(x){return expP(x,N)},'rot',3.5);
  g.linha([[2,-1],[2,9]],'muted',1,[3,4]);g.linha([[2,p],[2,E2]],'bad',4);g.ponto(2,E2,'ink');g.ponto(2,p,'rot');
  g.texto(-2.9,8.4,'preto: eˣ','ink',15);g.texto(-2.9,7.8,'violeta: polinômio de grau '+N,'rot',15);g.texto(2,(p+E2)/2,'erro','bad',14,-44,5)}

function figPeq(g,x){g.linha([[-.1,0],[1.65,0]],'muted',1.5);g.linha([[0,-.1],[0,1.65]],'muted',1.5);
  [.5,1,1.5].forEach(function(n){tc(g,n,0,num(n),'muted',12,17);g.texto(0,n,num(n),'muted',12,7,4)});
  g.linha([[0,0],[1.65,1.65]],'rot',3);g.curva(Math.sin,'ink',3,0,1.65);
  g.linha([[x,Math.sin(x)],[x,x]],'bad',4);g.ponto(x,x,'rot');g.ponto(x,Math.sin(x),'ink');
  g.texto(.2,1.55,'violeta: y = x','rot',15);g.texto(.2,1.43,'preto: sen(x)','ink',15);g.texto(.2,1.31,'vermelho: erro','bad',15)}

function figTay(g,a,N){var J=[-7,7,-2.5,2.5];eix(g,J,[-6,-4,-2,2,4,6],[-1,1]);
  g.curva(Math.cos,'ink',2.5);g.curva(function(x){return cosT(x,a,N)},'rot',3.5);g.ponto(a,Math.cos(a),'grad','A');
  g.texto(-6.8,2.2,'preto: f(x) = cos(x)','ink',15);g.texto(-6.8,1.85,'violeta: g(x), ordem '+N+', centro A = '+fmt(a,1),'rot',15)}

Licao({
titulo:'Séries de Taylor e Maclaurin',cor:'rot',
passos:[
{tipo:'ver',
 dado:'$f(x)=\\operatorname{sen}(x)$',
 fala:'Um polinômio tentando imitar o seno. <small>Adicione termos: ele cola cada vez mais longe do centro $x=0$.</small>',
 fig:{jan:[-7,7,-2.5,2.5],asp:1.6,eixos:false,controles:[{k:'K',rot:'termos',min:1,max:7,passo:1,v:1}],
  extra:function(g){figSen(g,g.st.v.K)},
  leitura:function(st){return[['polinômio',TS.slice(0,st.v.K).join(' ')]]}}},

{tipo:'escolha',
 dado:'$p(x)=c_0+c_1x+c_2x^2+c_3x^3+\\dots$',
 fala:'Para $p$ imitar $f$ perto de $x=0$, o primeiro ajuste é bater o valor em 0. Quem tem que ser $c_0$?',g2:true,
 opcoes:['$0$','$f(0)$','$f\\,\'(0)$','$1$'],certa:1,
 porque:'Em $x=0$ todos os termos com $x$ somem e sobra $c_0$. Para os outros coeficientes a ideia é a mesma, derivando antes.',
 conta:'$$p(0)=c_0+c_1\\cdot0+c_2\\cdot0^2+\\dots=c_0\\ \\Rightarrow\\ c_0=f(0)$$'},

{tipo:'meta',rot:'De onde vem · coeficientes · 1',
 dado:'$p(x)=5+4x+3x^2+2x^3\\qquad(c_0=5,\\ c_1=4,\\ c_2=3,\\ c_3=2)$',
 fala:'Derive e avalie em $x=0$. Vá até a 3ª derivada. <small>Em cada rodada só um termo sobrevive.</small>',
 fig:{jan:[0,10,0,6.2],asp:1.6,eixos:false,controles:[{k:'k',rot:'derivadas',min:0,max:3,passo:1,v:0}],
  extra:function(g){figDeriv(g,g.st.v.k)},
  leitura:function(st){var k=st.v.k,c=[5,4,3,2][k];return[['derivada de ordem '+k+' em x = 0',fat(k)*c],['k! · c_k',fat(k)+' · '+c]]}},
 meta:function(st){return st.v.k>=3},
 porque:'Os termos de grau menor já viraram zero ao derivar. Os de grau maior ainda têm $x$ e zeram em $x=0$. Sobra um só.',
 conta:'$$p(0)=5=0!\\cdot5\\qquad p\'(0)=4=1!\\cdot4$$$$p\'\'(0)=6=2!\\cdot3\\qquad p\'\'\'(0)=12=3!\\cdot2$$'},

{tipo:'deducao',rot:'De onde vem · coeficientes · 2',
 dado:'$p(x)=c_0+c_1x+c_2x^2+c_3x^3+\\dots$',
 fala:'Do polinômio de teste para a fórmula geral.',
 fig:{jan:[0,10,0,6.2],asp:1.6,eixos:false,extra:function(g){figDeriv(g,3)}},
 linhas:[
  {eq:'$$p\'\'\'(0)=3\\cdot2\\cdot1\\cdot c_3=12\\qquad(c_3=2)$$',por:'O que você acabou de ver: derivar $x^3$ três vezes solta $3\\cdot2\\cdot1=3!$.'},
  {eq:'$$p^{(n)}(0)=n!\\,c_n$$',por:'Derivar $n$ vezes e avaliar em 0 mata todos os termos menos o de grau $n$.'},
  {eq:'$$p^{(n)}(0)=f^{(n)}(0)$$',por:'Exigência para imitar $f$: mesmo valor, mesma inclinação, mesma curvatura, e assim por diante, no centro.'},
  {eq:'$$c_n=\\frac{f^{(n)}(0)}{n!}$$',por:'Junte as duas linhas e isole $c_n$. Essa é a série de Maclaurin (centro 0).'},
  {eq:'$$f(x)=\\sum_{n=0}^{\\infty}\\frac{f^{(n)}(a)}{n!}\\,(x-a)^n$$',por:'Centro em $a$: troque $x$ por $(x-a)$ e avalie as derivadas em $a$. Essa é a série de Taylor.'}],
 guarda:{nome:'Série de Taylor',tex:'$$f(x)=\\sum_{n=0}^{\\infty}\\frac{f^{(n)}(a)}{n!}(x-a)^n$$',nota:'Coeficiente: $c_n=f^{(n)}(a)/n!$. Maclaurin é o caso $a=0$.'}},

{tipo:'escolha',rot:'Teste a dedução',
 dado:'$f(x)=e^x\\qquad f\'(x)=f\'\'(x)=f\'\'\'(x)=\\dots=e^x$',
 fala:'Qual é o coeficiente de $x^3$ na série de Maclaurin de $e^x$?',g2:true,
 opcoes:['$1$','$\\dfrac13$','$\\dfrac16$','$\\dfrac{e}{6}$'],certa:2,
 porque:'Toda derivada de $e^x$ vale $e^0=1$ no centro. Então $c_n=1/n!$.',
 conta:'$$c_3=\\frac{f\'\'\'(0)}{3!}=\\frac{e^0}{3\\cdot2\\cdot1}=\\frac16$$',
 guarda:{nome:'Maclaurin de eˣ',tex:'$$e^x=1+x+\\frac{x^2}{2!}+\\frac{x^3}{3!}+\\dots$$',nota:'$\\sum x^n/n!$, vale para todo $x$.'}},

{tipo:'meta',rot:'Teste a dedução',
 dado:'$e^x\\approx1+x+\\dfrac{x^2}{2!}+\\dfrac{x^3}{3!}+\\dots+\\dfrac{x^N}{N!}$',
 fala:'Aumente o grau $N$ até o erro em $x=2$ ficar abaixo de 0,1.',
 fig:{jan:[-3,3,-1,9],asp:1.3,eixos:false,controles:[{k:'N',rot:'grau N',min:0,max:8,passo:1,v:1}],
  extra:function(g){figExp(g,g.st.v.N)},
  leitura:function(st){var p=expP(2,st.v.N);return[['polinômio em x = 2',fmt(p,3)],['e²',fmt(E2,3)],['erro',fmt(E2-p,3)]]}},
 meta:function(st){return E2-expP(2,st.v.N)<.1},
 porque:'Grau 6 já basta. Cada termo novo é menor que o anterior porque $n!$ cresce mais rápido que $2^n$.',
 conta:'$$1+2+\\frac42+\\frac86+\\frac{16}{24}+\\frac{32}{120}+\\frac{64}{720}\\approx7{,}356\\qquad e^2\\approx7{,}389$$'},

{tipo:'escolha',rot:'Seno, coeficiente por coeficiente',
 dado:'$f(x)=\\operatorname{sen}x:\\quad f(0)=0,\\quad f\'(0)=1,\\quad f\'\'(0)=0,\\quad f\'\'\'(0)=-1$',
 fala:'Qual é o coeficiente de $x^3$ na série de Maclaurin do seno?',g2:true,
 opcoes:['$\\dfrac16$','$-1$','$-\\dfrac13$','$-\\dfrac16$'],certa:3,
 porque:'As derivadas do seno em 0 giram em $0,\\ 1,\\ 0,\\ -1$. Os zeros apagam as potências pares.',
 conta:'$$f\'\'\'(x)=-\\cos x\\ \\Rightarrow\\ c_3=\\frac{f\'\'\'(0)}{3!}=\\frac{-1}{6}$$'},

{tipo:'escolha',rot:'Na prova · Atividade 6a dos slides',
 dado:'$\\operatorname{sen}(x)$, derivadas em 0: $\\ 0,\\ 1,\\ 0,\\ -1,\\ 0,\\ 1,\\dots$',
 fala:'Quais são os três primeiros termos não nulos da série de Maclaurin?',
 fig:{jan:[-7,7,-2.5,2.5],asp:1.6,eixos:false,extra:function(g){figSen(g,g.st.fim?3:0)}},
 opcoes:['$x-\\dfrac{x^3}{3}+\\dfrac{x^5}{5}$','$x-\\dfrac{x^3}{3!}+\\dfrac{x^5}{5!}$','$1-\\dfrac{x^2}{2!}+\\dfrac{x^4}{4!}$','$x+\\dfrac{x^3}{3!}+\\dfrac{x^5}{5!}$'],certa:1,
 porque:'Só potências ímpares, sinal alternando e fatorial (não o número puro) embaixo.',
 conta:'$$\\operatorname{sen}x=\\underbrace{\\frac{1}{1!}}_{c_1}x+\\underbrace{\\frac{-1}{3!}}_{c_3}x^3+\\underbrace{\\frac{1}{5!}}_{c_5}x^5-\\dots=x-\\frac{x^3}{6}+\\frac{x^5}{120}-\\dots$$',
 guarda:{nome:'Maclaurin de sen',tex:'$$\\operatorname{sen}x=x-\\frac{x^3}{3!}+\\frac{x^5}{5!}-\\dots$$',nota:'Só ímpares, sinal alterna. Vale para todo $x$.'}},

{tipo:'ver',rot:'Atividade 6b dos slides · com números',
 dado:'$\\operatorname{sen}x=x-\\dfrac{x^3}{6}+\\dfrac{x^5}{120}-\\dots$',
 fala:'Compare $\\operatorname{sen}x$ com a reta $y=x$. <small>Diminua $x$ até 0,1 e veja o 2º e o 3º termos sumirem.</small>',
 fig:{jan:[-.12,1.68,-.12,1.68],asp:1.15,eixos:false,controles:[{k:'x',rot:'x (rad)',min:.1,max:1.5,passo:.1,v:1,d:1}],
  extra:function(g){figPeq(g,g.st.v.x)},
  leitura:function(st){var x=st.v.x;return[['1º termo: x',fmt(x,1)],['2º: x³/6',fmt(x*x*x/6,6)],['3º: x⁵/120',fmt(Math.pow(x,5)/120,8)],['sen x',fmt(Math.sin(x),6)]]}}},

{tipo:'escolha',rot:'Na prova · Atividade 6b dos slides',
 dado:'$\\operatorname{sen}x=x-\\dfrac{x^3}{3!}+\\dots\\qquad x=0{,}1$ rad',
 fala:'O 2º termo tem que fração do tamanho do 1º?',g2:true,
 opcoes:['$\\dfrac16$','$\\dfrac{1}{60}$','$\\dfrac{1}{600}$','$\\dfrac{1}{100}$'],certa:2,
 porque:'O segundo termo é 600 vezes menor que o primeiro. Por isso $\\operatorname{sen}x\\approx x$ quando $x$ é pequeno.',
 conta:'$$\\frac{x^3/6}{x}=\\frac{x^2}{6}=\\frac{0{,}01}{6}=\\frac{1}{600}\\qquad\\left(\\frac{x^3}{6}=\\frac{0{,}001}{6}\\approx0{,}000167\\right)$$'},

{tipo:'escolha',rot:'Na prova · Atividade 6b dos slides',
 dado:'$\\operatorname{sen}x=x-\\dfrac{x^3}{3!}+\\dfrac{x^5}{5!}-\\dots\\qquad$ termo geral: $\\ \\pm\\dfrac{x^{2n+1}}{(2n+1)!}$',
 fala:'Por que os termos depois do primeiro ficam desprezíveis quando $x$ é pequeno?',
 opcoes:['Porque os sinais alternam e se cancelam','Porque potência maior de $x$ pequeno encolhe, e o fatorial embaixo cresce','Porque o seno fica sempre entre $-1$ e $1$'],certa:1,
 porque:'Dois efeitos juntos: $x^{2n+1}$ fica cada vez menor e $(2n+1)!$ cada vez maior. A série é dominada pelo primeiro termo, $x$.',
 conta:'$$x=0{,}1:\\qquad x=0{,}1\\qquad\\frac{x^3}{3!}\\approx0{,}000167\\qquad\\frac{x^5}{5!}\\approx0{,}000000083$$',
 guarda:{nome:'Pequenos ângulos',tex:'$$\\operatorname{sen}x\\approx x$$',nota:'$x$ pequeno e em radianos. O que se despreza é da ordem de $x^3/6$.'}},

{tipo:'escolha',rot:'Séries comuns',
 dado:'$\\cos x$, derivadas em 0: $\\ 1,\\ 0,\\ -1,\\ 0,\\ 1,\\dots$',
 fala:'Qual é a série de Maclaurin do cosseno?',
 fig:{jan:[-7,7,-2.5,2.5],asp:1.6,eixos:false,extra:function(g){figCos(g,g.st.fim?3:0)}},
 opcoes:['$x-\\dfrac{x^3}{3!}+\\dfrac{x^5}{5!}-\\dots$','$1+\\dfrac{x^2}{2!}+\\dfrac{x^4}{4!}+\\dots$','$1-\\dfrac{x^2}{2}+\\dfrac{x^4}{4}-\\dots$','$1-\\dfrac{x^2}{2!}+\\dfrac{x^4}{4!}-\\dots$'],certa:3,
 porque:'Agora os zeros caem nas ordens ímpares: sobram as potências pares, com sinal alternado.',
 conta:'$$c_0=\\frac{1}{0!}=1\\qquad c_2=\\frac{-1}{2!}\\qquad c_4=\\frac{1}{4!}$$$$\\cos x=1-\\frac{x^2}{2}+\\frac{x^4}{24}-\\dots$$',
 guarda:{nome:'Maclaurin de cos',tex:'$$\\cos x=1-\\frac{x^2}{2!}+\\frac{x^4}{4!}-\\dots$$',nota:'Só pares, sinal alterna. Vale para todo $x$.'}},

{tipo:'ver',rot:'Atividade 7 dos slides (GeoGebra)',
 dado:'$f(x)=\\cos(x)\\qquad g(x)$: polinômio de Taylor de $f$ centrado em $A$',
 fala:'Mude o centro $A$ e a ordem de $g$. <small>$g$ cola em $f$ perto de $A$, e cada termo a mais estica a região onde cola.</small>',
 fig:{jan:[-7,7,-2.5,2.5],asp:1.6,eixos:false,controles:[{k:'a',rot:'centro A',min:-4,max:4,passo:.5,v:1,d:1},{k:'N',rot:'ordem',min:0,max:10,passo:1,v:2}],
  extra:function(g){figTay(g,g.st.v.a,g.st.v.N)}}},

{tipo:'escolha',rot:'Séries comuns',
 dado:'$e^x=\\displaystyle\\sum\\frac{x^n}{n!}\\qquad\\operatorname{sen}x,\\ \\cos x\\qquad\\dfrac{1}{1-x}=\\displaystyle\\sum_{n=0}^{\\infty}x^n$',
 fala:'Qual dessas séries de Maclaurin NÃO vale para todo $x$?',g2:true,
 opcoes:['$e^x$','$\\operatorname{sen}x$','$\\cos x$','$\\dfrac{1}{1-x}$'],certa:3,
 porque:'É a geométrica de razão $x$: só vale com $|x|&lt;1$. As outras três têm fatorial embaixo, que vence qualquer $x$.',
 guarda:{nome:'Geométrica como Maclaurin',tex:'$$\\frac{1}{1-x}=1+x+x^2+x^3+\\dots$$',nota:'Só para $|x|&lt;1$.'}},

{tipo:'numero',rot:'Calcule',
 dado:'$\\cos x\\approx1-\\dfrac{x^2}{2}$',
 fala:'Aproxime $\\cos(0{,}2)$ usando esses dois termos.',
 resposta:.98,tol:.0005,porque:'O valor real é 0,98007. O termo seguinte, $x^4/24$, vale só 0,00007.',
 conta:'$$\\cos(0{,}2)\\approx1-\\frac{0{,}2^2}{2}=1-\\frac{0{,}04}{2}=1-0{,}02=0{,}98$$'},

{tipo:'escolha',rot:'Taylor com centro fora do zero',
 dado:'$f(x)=e^x\\qquad$ centro $a=1$',
 fala:'Qual é o coeficiente de $(x-1)^2$ na série de Taylor?',g2:true,
 opcoes:['$\\dfrac{e}{2}$','$\\dfrac12$','$e$','$\\dfrac{e^2}{2}$'],certa:0,
 porque:'Mesma fórmula, mas as derivadas são avaliadas no centro $a=1$, não em 0.',
 conta:'$$c_2=\\frac{f\'\'(a)}{2!}=\\frac{e^1}{2}=\\frac e2$$'},

{tipo:'escolha',rot:'Sem olhar o caderno',
 fala:'Qual é o coeficiente $c_n$ da série de Taylor de $f$ centrada em $a$?',g2:true,
 opcoes:['$\\dfrac{f^{(n)}(a)}{n}$','$n!\\,f^{(n)}(a)$','$\\dfrac{f^{(n)}(a)}{n!}$','$\\dfrac{f(a)}{n!}$'],certa:2,
 porque:'Derivar $n$ vezes o termo $c_n(x-a)^n$ solta $n!$, que passa dividindo.',
 conta:'$$n!\\,c_n=f^{(n)}(a)\\ \\Rightarrow\\ c_n=\\frac{f^{(n)}(a)}{n!}$$'},

{tipo:'numero',rot:'Sem olhar o caderno',
 dado:'$f(0)=2,\\qquad f\'(0)=3,\\qquad f\'\'(0)=8$',
 fala:'Qual é o coeficiente de $x^2$ na série de Maclaurin de $f$?',
 resposta:4,porque:'Não esqueça de dividir pelo fatorial.',
 conta:'$$c_2=\\frac{f\'\'(0)}{2!}=\\frac82=4\\qquad f(x)\\approx2+3x+4x^2$$'},

{tipo:'escolha',rot:'Sem olhar o caderno',
 fala:'Qual é a série de Maclaurin de $\\operatorname{sen}x$?',
 opcoes:['$1-\\dfrac{x^2}{2!}+\\dfrac{x^4}{4!}-\\dots$','$1+x+\\dfrac{x^2}{2!}+\\dfrac{x^3}{3!}+\\dots$','$1+x+x^2+x^3+\\dots$','$x-\\dfrac{x^3}{3!}+\\dfrac{x^5}{5!}-\\dots$'],certa:3,
 porque:'As outras são $\\cos x$, $e^x$ e $\\dfrac{1}{1-x}$. O seno é ímpar e começa em $x$.'}
]});
})();

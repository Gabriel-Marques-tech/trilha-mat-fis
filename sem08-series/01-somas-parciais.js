// Sem08 · Lição 1 · Somas parciais e testes de convergência
(function(){
/* ---- desenho reutilizável ---- */
function ret(g,x0,x1,y0,y1,cor,al){var c=g.c,a=g.X(x0),b=g.Y(Math.max(y0,y1));c.globalAlpha=al==null?1:al;c.fillStyle=g.T[cor]||cor;
  c.fillRect(a,b,g.X(x1)-a,Math.abs(g.Y(y0)-g.Y(y1)));c.globalAlpha=1}
function tc(g,x,y,s,cor,px,dy){g.c.textAlign='center';g.texto(x,y,s,cor,px||14,0,dy||0);g.c.textAlign='start'}
function parc(f,N,n0){var s=0,S=[],n;for(n=n0;n<n0+N;n++){s+=f(n);S.push(s)}return S}
function degraus(g,S,cor,w){var ps=[[0,0]],p=0;S.forEach(function(s,k){ps.push([k+1,p]);ps.push([k+1,s]);p=s});ps.push([S.length+.7,p]);g.linha(ps,cor,w||3)}
function chao(g,x1,ns){g.linha([[0,0],[x1,0]],'muted',1.5);(ns||[]).forEach(function(n){tc(g,n,0,String(n),'muted',12,17)})}
function teto(g,x1,y,s,cor){g.linha([[0,y],[x1,y]],cor,1.5,[6,5]);g.texto(0,y,s,cor,15,8,-8)}

/* ---- sequências usadas ---- */
var pa=function(n){return 1+3*(n-1)}, pg=function(n){return Math.pow(2,n-1)};
var geo=function(n){return Math.pow(.5,n)};            // n começa em 0
var dob=function(n){return Math.pow(2,n)};             // n começa em 0
var har=function(n){return 1/n};
var a1a=function(n){return n*n/(5*n*n+4)};
var a1b=function(n){return n*n*n/Math.pow(3,n)};
var raz=function(n){return Math.pow(1+1/n,3)/3};

function figMeia(g,N){var k,S=parc(geo,N,0);chao(g,12.7,[1,2,4,6,8,10,12]);teto(g,12.7,2,'2','ok');
  for(k=0;k<N;k++)ret(g,k+.72,k+1.28,0,geo(k),'accent',.3);
  degraus(g,S,'accent');g.ponto(N,S[N-1],'accent');
  g.texto(7,.95,'degraus = soma parcial','accent',15);g.texto(7,.65,'barras = cada termo','muted',15);return S}

var BL=[[2,2],[3,4],[5,8],[9,16],[17,32]],BC=['accent','grad','div','rot','accent'];
function somaBl(b){var s=0,n;for(n=b[0];n<=b[1];n++)s+=1/n;return s}
function figBlocos(g,k,piso){var n,j,b,on;chao(g,33,[1,2,4,8,16,32]);ret(g,.6,1.4,0,1,'muted',.35);
  for(j=0;j<5;j++){b=BL[j];on=j<k;for(n=b[0];n<=b[1];n++)ret(g,n-.4,n+.4,0,1/n,on?BC[j]:'muted',on?.8:.15);
    if(on){tc(g,(b[0]+b[1])/2,1/b[0],fmt(somaBl(b)),BC[j],15,-10);
      if(piso&&j>0)g.linha([[b[0]-.45,1/b[1]],[b[1]+.45,1/b[1]]],'ink',2.5,[5,3])}}
  g.texto(11,1.0,'número em cima = soma do bloco','ink',15);g.texto(11,.89,piso?'tracejado = menor termo do bloco':'cada bloco soma pelo menos 0,50','muted',15)}

function figTermos(g,N,lim){var n;chao(g,41.5,[1,10,20,30,40]);
  for(n=1;n<=40;n++)ret(g,n-.38,n+.38,0,a1a(n),'accent',n<=N?.75:.12);
  if(lim)teto(g,41.5,.2,'0,2 = 1/5','bad')}

function figRazao(g,n,lim){var k;chao(g,30.7,[1,5,10,15,20,25,30]);
  for(k=1;k<=30;k++)ret(g,k-.36,k+.36,0,a1b(k),'muted',.3);
  g.linha([[0,.45],[30.7,.45]],'muted',1,[3,4]);g.texto(0,.45,'0,45','muted',13,8,-6);
  if(lim){g.linha([[0,1/3],[30.7,1/3]],'ok',2,[6,5]);g.texto(22,1/3,'L = 1/3','ok',15,0,22)}
  for(k=1;k<=n;k++)g.circ(k,raz(k),4,'accent',null,'accent');
  g.ponto(n,raz(n),'accent');tc(g,Math.min(n,29.2),raz(n),fmt(raz(n)),'accent',15,-13);
  g.texto(12,2.65,'pontos = razão entre termos vizinhos','accent',15);g.texto(12,2.35,'barras = termos n³/3ⁿ','muted',15)}

function figAlt(g,soma){var n,S=parc(function(n){return (n%2?-1:1)*a1b(n)},12,1);chao(g,12.7,[]);
  for(n=1;n<=12;n++){ret(g,n-.3,n+.3,0,(n%2?-1:1)*a1b(n),n%2?'bad':'accent',.6);}
  g.texto(7.5,1.05,'termos com sinal alternado','muted',15);
  if(soma){degraus(g,S,'ok',3);g.texto(7.5,.8,'soma parcial estaciona','ok',15)}}

/* tira a resposta certa da 1ª posição: gira as alternativas de forma fixa por tela */
function gira(ps){ps.forEach(function(p,i){if(p.tipo!=='escolha'||p.certa!==0)return;var n=p.opcoes.length,r=(i*2+Math.floor(i/3))%n;
  p.opcoes=p.opcoes.slice(n-r).concat(p.opcoes.slice(0,n-r));p.certa=r});return ps}

Licao({
titulo:'Somas parciais e testes de convergência',cor:'accent',proxima:'02-serie-geometrica.html',
passos:gira([
{tipo:'ver',
 dado:'PA: $1,\\ 4,\\ 7,\\ 10,\\dots\\qquad$ PG: $1,\\ 2,\\ 4,\\ 8,\\dots$',
 fala:'Sequência é uma lista de números com regra. <small>Avance $n$ e veja o termo $a_n$ de cada uma.</small>',
 fig:{jan:[0,7,-5,38],asp:1.4,eixos:false,controles:[{k:'n',rot:'n',min:1,max:6,passo:1,v:3}],
  extra:function(g){var n=g.st.v.n,k,al;chao(g,6.8,[1,2,3,4,5,6]);
   for(k=1;k<=6;k++){al=k<=n?(k===n?1:.45):.1;ret(g,k-.36,k-.04,0,pa(k),'accent',al);ret(g,k+.04,k+.36,0,pg(k),'grad',al)}
   tc(g,n-.2,pa(n),String(pa(n)),'accent',16,-8);tc(g,n+.2,pg(n),String(pg(n)),'grad',16,-8);
   g.texto(.3,35,'PA: soma 3 a cada passo','accent',15);g.texto(.3,32,'PG: multiplica por 2 a cada passo','grad',15)},
  leitura:function(st){var n=st.v.n;return[['PA: 1 + 3·(n − 1)',pa(n)],['PG: 2^(n − 1)',pg(n)]]}},
 guarda:{nome:'PA e PG',tex:'$$a_1+r\\,(n-1)\\qquad a_1\\,q^{\\,n-1}$$',nota:'Termo geral $a_n$. PA: soma a razão $r$. PG: multiplica pela razão $q$.'}},

{tipo:'escolha',
 dado:'$1+\\dfrac12+\\dfrac14+\\dfrac18+\\dots\\quad$ (infinitos termos, todos positivos)',
 fala:'Quanto dá essa soma que nunca acaba?',g2:true,
 opcoes:['Infinito','$2$','$1$','Não dá para saber'],certa:1,
 porque:'Infinitos termos não significa soma infinita. Cada termo cobre só metade do que faltava para 2. Veja na próxima tela.'},

{tipo:'meta',
 dado:'$1+\\dfrac12+\\dfrac14+\\dfrac18+\\dots$',
 fala:'Some termo a termo até faltar menos de 0,01 para chegar em 2.',
 fig:{jan:[0,13,-.3,2.5],asp:1.4,eixos:false,controles:[{k:'N',rot:'termos somados',min:1,max:12,passo:1,v:2}],
  extra:function(g){figMeia(g,g.st.v.N)},
  leitura:function(st){var N=st.v.N,S=parc(geo,N,0)[N-1];return[['último termo',fmt(geo(N-1),4)],['soma parcial',fmt(S,4)],['falta para 2',fmt(2-S,4)]]}},
 meta:function(st){var N=st.v.N;return 2-parc(geo,N,0)[N-1]<.01},
 porque:'A soma dos primeiros termos (soma parcial) estaciona em 2. Ela chega cada vez mais perto e nunca passa.',
 conta:'$$s_8=1+\\frac12+\\frac14+\\dots+\\frac1{128}=2-\\frac1{128}\\approx1{,}992$$',
 guarda:{nome:'Soma parcial',tex:'$$s_n=a_1+a_2+\\dots+a_n$$',nota:'Soma só dos $n$ primeiros termos.'}},

{tipo:'meta',
 dado:'$1+2+4+8+\\dots$',
 fala:'Mesma brincadeira com a PG de razão 2. Some até passar de 1000.',
 fig:{jan:[0,13,-400,4400],asp:1.4,eixos:false,controles:[{k:'N',rot:'termos somados',min:1,max:12,passo:1,v:2}],
  extra:function(g){var N=g.st.v.N,S=parc(dob,N,0);chao(g,12.7,[1,2,4,6,8,10,12]);teto(g,12.7,1000,'1000','bad');
   degraus(g,S,'grad');g.ponto(N,S[N-1],'grad',String(S[N-1]))},
  leitura:function(st){var N=st.v.N;return[['último termo',dob(N-1)],['soma parcial',parc(dob,N,0)[N-1]]]}},
 meta:function(st){var N=st.v.N;return parc(dob,N,0)[N-1]>1000},
 porque:'Aqui a soma parcial foge: não existe número onde ela estacione. Essa série diverge.',
 conta:'$$s_{10}=1+2+4+\\dots+512=1023$$'},

{tipo:'deducao',rot:'De onde vem · série = limite das somas parciais',
 dado:'$1+\\dfrac12+\\dfrac14+\\dfrac18+\\dots$',
 fala:'O que o slider fez, em símbolos.',
 fig:{jan:[0,13,-.3,2.5],asp:1.4,eixos:false,extra:function(g){var n=g.st.n,S=figMeia(g,n>=4?12:4);
   if(n===2||n===3){g.linha([[4.4,S[3]],[4.4,2]],'bad',4);g.texto(4.4,1.94,'falta 1/8','bad',16,10,5)}}},
 linhas:[
  {eq:'$$s_4=1+\\frac12+\\frac14+\\frac18=1{,}875$$',por:'Soma parcial com 4 termos, como no slider.'},
  {eq:'$$2-s_4=\\frac18$$',por:'O que falta para 2 é igual ao último termo somado. Cada termo novo cobre metade do que faltava.'},
  {eq:'$$s_n=2-\\left(\\frac12\\right)^{n-1}$$',por:'O mesmo com $n$ termos: o último deles é $(1/2)^{n-1}$.'},
  {eq:'$$\\sum_{n=0}^{\\infty}\\left(\\frac12\\right)^{n}=\\lim_{n\\to\\infty}s_n=2-0=2$$',por:'A falta morre. A série É esse limite: ela converge e a soma vale 2.'}],
 guarda:{nome:'Série',tex:'$$\\sum_{n=1}^{\\infty}a_n=\\lim_{n\\to\\infty}s_n$$',nota:'Limite existe e é finito: converge. Não existe: diverge.'}},

{tipo:'escolha',
 dado:'$a_n=\\dfrac1n:\\qquad 1,\\ \\dfrac12,\\ \\dfrac13,\\ \\dfrac14,\\dots\\ \\to\\ 0$',
 fala:'Os termos vão para zero. A soma $1+\\frac12+\\frac13+\\frac14+\\dots$ estaciona?',
 fig:{jan:[0,21,-.12,1.15],asp:1.4,eixos:false,extra:function(g){var n;chao(g,20.7,[1,5,10,15,20]);
   for(n=1;n<=20;n++)ret(g,n-.36,n+.36,0,1/n,'rot',.7);g.texto(8,.9,'termos 1/n encolhendo','rot',15)}},
 opcoes:['Sim, termo indo a zero garante que a soma para','Não, ela cresce sem parar'],certa:1,
 porque:'Ir a zero é necessário, mas não basta: $1/n$ encolhe devagar demais. Confira na próxima tela.'},

{tipo:'meta',
 dado:'Harmônica: $\\displaystyle\\sum_{n=1}^{\\infty}\\frac1n\\qquad$ Geométrica: $\\displaystyle\\sum_{n=0}^{\\infty}\\frac1{2^n}$',
 fala:'Some termos da harmônica até a soma passar de 4. <small>Compare com a geométrica, que travou em 2.</small>',
 fig:{jan:[0,63,-.45,5.3],asp:1.4,eixos:false,controles:[{k:'N',rot:'termos somados',min:1,max:60,passo:1,v:4}],
  extra:function(g){var N=g.st.v.N,H=parc(har,N,1),G=parc(geo,N,0);chao(g,62,[1,10,20,30,40,50,60]);
   teto(g,62,2,'2','accent');teto(g,62,4,'4','ok');degraus(g,G,'accent',2.5);degraus(g,H,'rot',3);g.ponto(N,H[N-1],'rot');
   g.texto(30,1.25,'harmônica: 1 + 1/2 + 1/3 + ...','rot',15);g.texto(30,.8,'geométrica: 1 + 1/2 + 1/4 + ...','accent',15)},
  leitura:function(st){var N=st.v.N;return[['harmônica',fmt(parc(har,N,1)[N-1],3)],['geométrica',fmt(parc(geo,N,0)[N-1],3)]]}},
 meta:function(st){var N=st.v.N;return parc(har,N,1)[N-1]>4},
 porque:'Foram 31 termos para passar de 4, e seriam 83 para passar de 5. Devagar, mas sem teto.'},

{tipo:'ver',rot:'De onde vem · harmônica diverge · 1',
 dado:'$1+\\dfrac12+\\left(\\dfrac13+\\dfrac14\\right)+\\left(\\dfrac15+\\dots+\\dfrac18\\right)+\\dots$',
 fala:'Agrupe a harmônica em blocos que dobram de tamanho. <small>Adicione blocos e leia a soma de cada um: nenhuma fica abaixo de 0,50.</small>',
 fig:{jan:[0,34,-.15,1.15],asp:1.4,eixos:false,controles:[{k:'k',rot:'blocos',min:1,max:5,passo:1,v:2}],
  extra:function(g){figBlocos(g,g.st.v.k,false)},
  leitura:function(st){var k=st.v.k,s=0,j;for(j=0;j<k;j++)s+=somaBl(BL[j]);return[['soma real dos blocos',fmt(s)],['garantido: '+k+' × 0,5',fmt(k/2,1)]]}}},

{tipo:'deducao',rot:'De onde vem · harmônica diverge · 2',
 dado:'$1+\\dfrac12+\\left(\\dfrac13+\\dfrac14\\right)+\\left(\\dfrac15+\\dots+\\dfrac18\\right)+\\dots$',
 fala:'Por que cada bloco vale pelo menos 1/2.',
 fig:{jan:[0,34,-.15,1.15],asp:1.4,eixos:false,extra:function(g){figBlocos(g,Math.min(5,g.st.n+1),true)}},
 linhas:[
  {eq:'$$\\frac13+\\frac14\\ >\\ \\frac14+\\frac14=\\frac12$$',por:'Troque cada termo pelo menor do bloco. A soma real (0,58) só pode ser maior.'},
  {eq:'$$\\frac15+\\frac16+\\frac17+\\frac18\\ >\\ 4\\cdot\\frac18=\\frac12$$',por:'Bloco de 4 termos, o menor é 1/8. Soma real: 0,63.'},
  {eq:'$$\\sum_{n=1}^{\\infty}\\frac1n\\ >\\ 1+\\frac12+\\frac12+\\frac12+\\dots$$',por:'O bloco seguinte tem 8 termos de pelo menos 1/16, depois 16 de pelo menos 1/32. Os blocos nunca acabam.'},
  {eq:'$$\\sum_{n=1}^{\\infty}\\frac1n=\\infty$$',por:'Somar 1/2 infinitas vezes não tem teto. A harmônica diverge, mesmo com $a_n\\to0$.'}],
 guarda:{nome:'Série harmônica',tex:'$$\\sum_{n=1}^{\\infty}\\frac1n=\\infty$$',nota:'Diverge, mesmo com $a_n\\to0$. Blocos que somam pelo menos 1/2.'}},

{tipo:'meta',
 dado:'$a_n=\\dfrac{n^2}{5n^2+4}$',
 fala:'Agora termos que NÃO vão a zero. Some até a soma parcial passar de 5. <small>Repare para onde a altura das barras vai.</small>',
 fig:{jan:[0,42,-.035,.27],asp:1.4,eixos:false,controles:[{k:'N',rot:'termos somados',min:1,max:40,passo:1,v:3}],
  extra:function(g){figTermos(g,g.st.v.N,g.st.fim)},
  leitura:function(st){var N=st.v.N;return[['último termo',fmt(a1a(N),3)],['soma parcial',fmt(parc(a1a,N,1)[N-1])]]}},
 meta:function(st){var N=st.v.N;return parc(a1a,N,1)[N-1]>5},
 porque:'Os termos estacionam em 0,2. Somar quase 0,2 para sempre não tem como parar.'},

{tipo:'escolha',rot:'Na prova · Atividade 1a dos slides',
 dado:'$\\displaystyle\\sum_{n=1}^{\\infty}\\frac{n^2}{5n^2+4}$',
 fala:'Primeiro passo: quanto vale $\\displaystyle\\lim_{n\\to\\infty}a_n$?',g2:true,
 fig:{jan:[0,42,-.035,.27],asp:1.4,eixos:false,extra:function(g){figTermos(g,40,g.st.fim)}},
 opcoes:['$\\dfrac15$','$0$','$\\dfrac14$','$\\infty$'],certa:0,
 porque:'Divida em cima e embaixo por $n^2$, a maior potência. O que fica com $n$ no denominador morre.',
 conta:'$$\\lim_{n\\to\\infty}\\frac{n^2}{5n^2+4}=\\lim_{n\\to\\infty}\\frac{\\overbrace{n^2/n^2}^{1}}{\\underbrace{5n^2/n^2}_{5}+\\underbrace{4/n^2}_{\\to\\,0}}=\\frac{1}{5+0}=\\frac15$$'},

{tipo:'escolha',rot:'Na prova · Atividade 1a dos slides',
 dado:'$\\displaystyle\\sum_{n=1}^{\\infty}\\frac{n^2}{5n^2+4},\\qquad\\lim_{n\\to\\infty}a_n=\\frac15$',
 fala:'O que esse limite diz sobre a série?',
 fig:{jan:[0,42,-.035,.27],asp:1.4,eixos:false,extra:function(g){figTermos(g,40,true)}},
 opcoes:['A série diverge','A série converge para $\\frac15$','A série converge, mas não sei a soma','Nada se conclui'],certa:0,
 porque:'$1/5$ é o limite do TERMO, não a soma. Termo que não vai a zero: a série diverge.',
 conta:'$$\\lim_{n\\to\\infty}a_n=\\frac15\\neq0\\ \\Rightarrow\\ \\text{a série diverge}$$',
 guarda:{nome:'Teste da divergência',tex:'$$\\lim_{n\\to\\infty}a_n\\neq0\\ \\Rightarrow\\ \\text{diverge}$$',nota:'Limite não existe: também diverge. Limite $=0$: nada se conclui (a harmônica tem limite 0 e diverge).'}},

{tipo:'meta',
 dado:'$a_n=\\dfrac{n^3}{3^n}$',
 fala:'Divida cada termo pelo anterior. Avance $n$ até essa razão ficar abaixo de 0,45. <small>Numa PG a razão é fixa. Aqui ela muda, mas vai estacionando.</small>',
 fig:{jan:[0,31.5,-.35,3],asp:1.4,eixos:false,controles:[{k:'n',rot:'n',min:1,max:30,passo:1,v:2}],
  extra:function(g){figRazao(g,g.st.v.n,g.st.fim)},
  leitura:function(st){var n=st.v.n;return[['a(n+1) ÷ a(n)',fmt(raz(n),3)]]}},
 meta:function(st){return raz(st.v.n)<.45},
 porque:'A razão estaciona em $1/3$. Lá na frente, cada termo é cerca de 1/3 do anterior: a série se comporta como uma PG de razão 1/3.'},

{tipo:'deducao',rot:'De onde vem · teste da razão',
 dado:'$a_n=\\dfrac{n^3}{3^n}$',
 fala:'A razão entre vizinhos, em símbolos.',
 fig:{jan:[0,31.5,-.35,3],asp:1.4,eixos:false,extra:function(g){figRazao(g,10,g.st.n>=3)}},
 linhas:[
  {eq:'$$\\frac{a_{n+1}}{a_n}=\\frac{(n+1)^3}{3^{n+1}}\\cdot\\frac{3^n}{n^3}$$',por:'Dividir por $a_n$ é multiplicar pelo inverso dele.'},
  {eq:'$$=\\frac13\\left(\\frac{n+1}{n}\\right)^3=\\frac13\\left(1+\\frac1n\\right)^3$$',por:'Sobra um 3 embaixo. Com $n=10$: $\\frac13\\cdot1{,}1^3=\\frac{1{,}331}{3}\\approx0{,}44$, o número que você achou.'},
  {eq:'$$L=\\lim_{n\\to\\infty}\\frac13\\left(1+\\frac1n\\right)^3=\\frac13$$',por:'$1/n$ morre e sobra $\\frac13\\cdot1^3$.'},
  {eq:'$$a_{n+1}\\approx L\\cdot a_n$$',por:'Para $n$ grande é uma PG de razão $L$. Razão 1/2 somou 2 (convergiu), razão 2 fugiu.'},
  {eq:'$$L&lt;1:\\ \\text{converge}\\qquad L&gt;1:\\ \\text{diverge}$$',por:'Com $L=1$ o teste não decide.'}],
 guarda:{nome:'Teste da razão',tex:'$$L=\\lim_{n\\to\\infty}\\left|\\frac{a_{n+1}}{a_n}\\right|$$',nota:'$L&lt;1$: converge (absolutamente). $L&gt;1$ ou $L\\to\\infty$: diverge. $L=1$: inconclusivo.'}},

{tipo:'escolha',rot:'Na prova · Atividade 1b dos slides',
 dado:'$\\displaystyle\\sum_{n=1}^{\\infty}(-1)^n\\,\\frac{n^3}{3^n}$',
 fala:'Quanto vale $\\left|\\dfrac{a_{n+1}}{a_n}\\right|$ simplificado?',g2:true,
 fig:{jan:[0,13,-1.3,1.3],asp:1.4,eixos:false,extra:function(g){figAlt(g,false)}},
 opcoes:['$\\dfrac13\\left(1+\\dfrac1n\\right)^3$','$-\\dfrac13\\left(1+\\dfrac1n\\right)^3$','$3\\left(1+\\dfrac1n\\right)^3$','$\\left(1+\\dfrac1n\\right)^3$'],certa:0,
 porque:'O sinal alternado vira $-1$ na divisão e some dentro do módulo. É para isso que o teste usa valor absoluto.',
 conta:'$$\\left|\\frac{a_{n+1}}{a_n}\\right|=\\Bigg|\\underbrace{\\frac{(-1)^{n+1}}{(-1)^n}}_{-1}\\cdot\\underbrace{\\frac{(n+1)^3}{n^3}}_{(1+1/n)^3}\\cdot\\underbrace{\\frac{3^n}{3^{n+1}}}_{1/3}\\Bigg|=\\frac13\\left(1+\\frac1n\\right)^3$$'},

{tipo:'escolha',rot:'Na prova · Atividade 1b dos slides',
 dado:'$\\displaystyle\\sum_{n=1}^{\\infty}(-1)^n\\,\\frac{n^3}{3^n},\\qquad\\left|\\frac{a_{n+1}}{a_n}\\right|=\\frac13\\left(1+\\frac1n\\right)^3$',
 fala:'Calcule $L$ e conclua.',g2:true,
 fig:{jan:[0,13,-1.3,1.3],asp:1.4,eixos:false,extra:function(g){figAlt(g,g.st.fim)}},
 opcoes:['$L=\\frac13$, converge','$L=\\frac13$, diverge','$L=1$, inconclusivo','$L=3$, diverge'],certa:0,
 porque:'$L$ menor que 1: a série converge. Atenção: $1/3$ é a razão limite, não o valor da soma.',
 conta:'$$L=\\lim_{n\\to\\infty}\\frac13\\Big(1+\\underbrace{\\frac1n}_{\\to\\,0}\\Big)^3=\\frac13\\cdot1^3=\\frac13&lt;1\\ \\Rightarrow\\ \\text{converge}$$'},

{tipo:'escolha',rot:'Limite do teste da razão',
 dado:'Harmônica: $\\displaystyle\\sum_{n=1}^{\\infty}\\frac1n$',
 fala:'O teste da razão consegue mostrar que a harmônica diverge?',
 opcoes:['Não: dá $L=1$, inconclusivo','Sim: dá $L&gt;1$','Ele dá $L&lt;1$, então ela converge'],certa:0,
 porque:'Com $L=1$ o teste se cala. Foi preciso outro argumento: os blocos de 1/2.',
 conta:'$$L=\\lim_{n\\to\\infty}\\frac{1/(n+1)}{1/n}=\\lim_{n\\to\\infty}\\frac{n}{n+1}=1$$'},

{tipo:'escolha',rot:'Sem olhar o caderno',
 dado:'$\\displaystyle\\lim_{n\\to\\infty}a_n=3$',
 fala:'O que acontece com $\\sum a_n$?',
 opcoes:['Diverge','Converge para 3','Nada se conclui'],certa:0,
 porque:'Teste da divergência: termo que não vai a zero, série diverge.',
 conta:'$$\\lim_{n\\to\\infty}a_n=3\\neq0\\ \\Rightarrow\\ \\text{diverge}$$'},

{tipo:'numero',rot:'Sem olhar o caderno',
 dado:'$\\displaystyle\\sum_{n=1}^{\\infty}\\frac{n}{2^n}$',
 fala:'Quanto vale $L$ no teste da razão?',
 resposta:.5,d:1,porque:'$L=0{,}5$, menor que 1: a série converge.',
 conta:'$$L=\\lim_{n\\to\\infty}\\frac{n+1}{2^{n+1}}\\cdot\\frac{2^n}{n}=\\lim_{n\\to\\infty}\\frac12\\left(1+\\frac1n\\right)=\\frac12$$'},

{tipo:'escolha',rot:'Sem olhar o caderno',
 fala:'Qual afirmação é verdadeira?',
 opcoes:['Se a série converge, então $a_n\\to0$','Se $a_n\\to0$, então a série converge','Se $L=1$ no teste da razão, a série converge','Se $a_n\\to0$, então a série diverge'],certa:0,
 porque:'A ida vale, a volta não: a harmônica tem $a_n\\to0$ e diverge. Por isso o limite do termo só serve para provar divergência.'}
])});
})();

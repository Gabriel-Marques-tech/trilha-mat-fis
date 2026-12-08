// Sem08 · Lição 2 · Série geométrica e séries de funções
(function(){
/* ---- desenho reutilizável ---- */
function ret(g,x0,x1,y0,y1,cor,al){var c=g.c,a=g.X(x0),b=g.Y(Math.max(y0,y1));c.globalAlpha=al==null?1:al;c.fillStyle=g.T[cor]||cor;
  c.fillRect(a,b,g.X(x1)-a,Math.abs(g.Y(y0)-g.Y(y1)));c.globalAlpha=1}
function tc(g,x,y,s,cor,px,dy){g.c.textAlign='center';g.texto(x,y,s,cor,px||14,0,dy||0);g.c.textAlign='start'}
function parc(f,N,n0){var s=0,S=[],n;for(n=n0;n<n0+N;n++){s+=f(n);S.push(s)}return S}
function degraus(g,S,cor,w){var ps=[[0,0]],p=0;S.forEach(function(s,k){ps.push([k+1,p]);ps.push([k+1,s]);p=s});ps.push([S.length+.7,p]);g.linha(ps,cor,w||3)}
function chao(g,x1,ns){g.linha([[0,0],[x1,0]],'muted',1.5);(ns||[]).forEach(function(n){tc(g,n,0,String(n),'muted',12,17)})}
function teto(g,x1,y,s,cor){g.linha([[0,y],[x1,y]],cor,1.5,[6,5]);g.texto(0,y,s,cor,15,8,-8)}
function pgS(a,q,N){return parc(function(n){return a*Math.pow(q,n)},N,0)}

/* quadrado de área 1 sendo preenchido por 1/2, 1/4, 1/8... */
function figQuad(g,N){var R=[0,1,0,1],k,p,lab=['1/2','1/4','1/8','1/16','1/32'];
  for(k=0;k<N;k++){
    if(k%2===0){p=[R[0],(R[0]+R[1])/2,R[2],R[3]];R=[p[1],R[1],R[2],R[3]]}
    else{p=[R[0],R[1],R[2],(R[2]+R[3])/2];R=[R[0],R[1],p[3],R[3]]}
    ret(g,p[0],p[1],p[2],p[3],k%2?'accent':'grad',.7);
    g.linha([[p[0],p[2]],[p[1],p[2]],[p[1],p[3]],[p[0],p[3]],[p[0],p[2]]],'surface',2);
    if(k<5)tc(g,(p[0]+p[1])/2,(p[2]+p[3])/2,lab[k],'ink',k<2?22:(k<4?16:12),6)}
  g.linha([[0,0],[1,0],[1,1],[0,1],[0,0]],'ink',2.5);
  if(N<=2)tc(g,(R[0]+R[1])/2,(R[2]+R[3])/2,'falta pintar','muted',15,5)}

/* S e 2S alinhados, com pares riscados */
function figCancela(g,k,fim){var S=[1,2,4,8,16],D=[2,4,8,16,32],j,x,on,c=g.c;
  g.texto(.4,4.6,'S  =','ink',24);g.texto(.4,3.2,'2S =','grad',24);
  for(j=0;j<5;j++){x=2.4+j*1.25;on=j>=1&&j<=k;tc(g,x,4.6,String(S[j]),on?'muted':'ink',26);if(j<4)tc(g,x+.62,4.6,'+','muted',20);
    if(on)g.linha([[x-.35,4.45],[x+.35,4.95]],'bad',3)}
  for(j=0;j<5;j++){x=2.4+(j+1)*1.25;on=j<k;tc(g,x,3.2,String(D[j]),on?'muted':'grad',26);if(j<4)tc(g,x+.62,3.2,'+','muted',20);
    if(on)g.linha([[x-.35,3.05],[x+.35,3.55]],'bad',3)}
  g.texto(.4,5.6,'iguais ficam um em cima do outro','muted',15);
  if(k>=4){g.linha([[.4,2.4],[9.6,2.4]],'muted',1.5);
    g.texto(.4,1.5,'S − 2S  =  1 − 32','ok',26);if(fim)g.texto(.4,.6,'−S = −31,  então  S = 31','ok',22)}}

function figPot(g,n){var k,qs=[[.5,'ok','0,5ⁿ'],[.9,'accent','0,9ⁿ'],[1.1,'bad','1,1ⁿ']];chao(g,30.7,[1,5,10,15,20,25,30]);
  g.linha([[0,1],[30.7,1]],'muted',1,[3,4]);g.texto(0,1,'1','muted',13,8,-6);
  qs.forEach(function(q){var ps=[];for(k=0;k<=n;k++)ps.push([k,Math.pow(q[0],k)]);g.linha(ps,q[1],2.5);
    var y=Math.pow(q[0],n);if(y<3.3)g.ponto(n,y,q[1])});
  g.texto(20,3.0,'1,1ⁿ explode','bad',15);g.texto(20,2.7,'0,9ⁿ morre devagar','accent',15);g.texto(20,2.4,'0,5ⁿ morre rápido','ok',15)}

function figAtv2(g,x){var a=x*x,q=1/(1+x*x),S=pgS(a,q,30);chao(g,30.7,[1,5,10,15,20,25,30]);
  degraus(g,S,'grad');g.ponto(30,S[29],'grad');
  g.texto(11,5.5,'soma parcial da série para x = '+fmt(x,1),'grad',15)}

function figF(g,fim){g.linha([[-2.2,0],[2.2,0]],'muted',1.5);g.linha([[0,-.4],[0,5.4]],'muted',1.5);
  [-2,-1,1,2].forEach(function(n){tc(g,n,0,String(n).replace('-','−'),'muted',12,17)});
  g.curva(function(x){return 1+x*x},'grad',3,-2.1,-.06);g.curva(function(x){return 1+x*x},'grad',3,.06,2.1);
  g.texto(.12,4.9,'f(x) = 1 + x²  (x ≠ 0)','grad',15);
  if(fim){g.circ(0,1,7,'grad',null,'surface');g.ponto(0,0,'ok');g.texto(0,0,'f(0) = 0','ok',15,12,-10);g.texto(0,1,'buraco','muted',13,12,-8)}
  else g.texto(0,1,'x = 0 ?','bad',15,12,-8)}

function figQ(g,fim){g.linha([[-3,0],[3,0]],'muted',1.5);g.linha([[0,-.15],[0,1.35]],'muted',1.5);
  [-2,-1,1,2].forEach(function(n){tc(g,n,0,String(n).replace('-','−'),'muted',12,17)});
  g.linha([[-3,1],[3,1]],'bad',1.5,[6,5]);g.texto(-2.9,1,'1','bad',15,0,-8);
  g.curva(function(x){return 1/(1+x*x)},'grad',3,-3,3);g.texto(.9,.75,'q = 1/(1 + x²)','grad',15);
  if(fim){g.ponto(0,1,'bad');g.texto(0,1,'só encosta em 1 quando x = 0','bad',14,12,-10)}}

var ctlN=function(max,v){return[{k:'N',rot:'termos somados',min:1,max:max,passo:1,v:v}]};

/* tira a resposta certa da 1ª posição: gira as alternativas de forma fixa por tela */
function gira(ps){ps.forEach(function(p,i){if(p.tipo!=='escolha'||p.certa!==0)return;var n=p.opcoes.length,r=(i*2+Math.floor(i/3))%n;
  p.opcoes=p.opcoes.slice(n-r).concat(p.opcoes.slice(0,n-r));p.certa=r});return ps}

Licao({
titulo:'Série geométrica e séries de funções',cor:'grad',proxima:'03-series-de-potencias.html',
passos:gira([
{tipo:'ver',
 dado:'$\\dfrac12+\\dfrac14+\\dfrac18+\\dfrac1{16}+\\dots$',
 fala:'Cada termo pinta metade do que sobrou de um quadrado de área 1. <small>Adicione termos: a área pintada cresce, mas não tem como passar de 1.</small>',
 fig:{jan:[-.06,1.06,-.06,1.06],asp:1,eixos:false,controles:ctlN(10,2),
  extra:function(g){figQuad(g,g.st.v.N)},
  leitura:function(st){var N=st.v.N,s=1-Math.pow(.5,N);return[['área pintada (soma parcial)',fmt(s,4)],['falta',fmt(1-s,4)]]}}},

{tipo:'escolha',
 dado:'$1+q+q^2+q^3+\\dots\\quad$ (PG de razão $q$)',
 fala:'Mexa na razão $q$. Para quais valores a soma parcial estaciona?',g2:true,
 fig:{jan:[0,21.5,-6,10],asp:1.4,eixos:false,controles:[{k:'q',rot:'razão q',min:-1.5,max:1.5,passo:.25,v:.5,d:2}],
  extra:function(g){var q=g.st.v.q,S=pgS(1,q,20);chao(g,20.7,[1,5,10,15,20]);degraus(g,S,'grad');
   g.texto(8,9,'soma parcial de 20 termos, q = '+fmt(q),'grad',15)},
  leitura:function(st){return[['soma de 20 termos',fmt(pgS(1,st.v.q,20)[19])]]}},
 opcoes:['$q&lt;1$','$-1&lt;q&lt;1$','$q\\le1$','Qualquer $q$'],certa:1,
 porque:'Com $q=-1{,}5$ a soma oscila cada vez mais longe, e com $q=1$ ela sobe sem parar. O que importa é o tamanho da razão: $|q|&lt;1$.'},

{tipo:'meta',rot:'De onde vem · soma da PG · 1',
 dado:'$S=1+2+4+8+16\\qquad(q=2)$',
 fala:'Multiplique $S$ pela razão e alinhe embaixo. Risque todos os pares iguais.',
 fig:{jan:[0,10,0,6.2],asp:1.6,eixos:false,controles:[{k:'k',rot:'pares riscados',min:0,max:4,passo:1,v:0}],
  extra:function(g){figCancela(g,g.st.v.k,g.st.fim)},
  leitura:function(st){var k=st.v.k;return[['sobra em S − 2S',k>=4?'1 − 32':'ainda há pares para riscar']]}},
 meta:function(st){return st.v.k>=4},
 porque:'Sobram só o primeiro termo de $S$ e o último de $2S$. Não foi preciso somar nada.',
 conta:'$$S-2S=1-32\\ \\Rightarrow\\ -S=-31\\ \\Rightarrow\\ S=31$$'},

{tipo:'deducao',rot:'De onde vem · soma da PG · 2',
 dado:'$S_n=a_1+a_1q+a_1q^2+\\dots+a_1q^{\\,n-1}$',
 fala:'O mesmo truque com letras.',
 fig:{jan:[0,10,0,6.2],asp:1.6,eixos:false,extra:function(g){figCancela(g,4,true)}},
 linhas:[
  {eq:'$$S_5-2\\,S_5=1-32=1-1\\cdot2^5$$',por:'O cancelamento que você fez: sobra o primeiro termo menos o termo que viria depois do último.'},
  {eq:'$$S_n-q\\,S_n=a_1-a_1q^{\\,n}$$',por:'Com letras: $qS_n$ é $S_n$ empurrada uma casa, tudo do meio cancela.'},
  {eq:'$$S_n\\,(1-q)=a_1\\,(1-q^{\\,n})$$',por:'Põe $S_n$ em evidência de um lado e $a_1$ do outro.'},
  {eq:'$$S_n=a_1\\,\\frac{1-q^{\\,n}}{1-q}$$',por:'Divide por $(1-q)$, o que exige $q\\neq1$. Se $q=1$ os termos são todos iguais: $S_n=n\\cdot a_1$.'}],
 guarda:{nome:'Soma parcial da PG',tex:'$$S_n=a_1\\,\\frac{1-q^{\\,n}}{1-q}$$',nota:'Vem de $S_n-qS_n=a_1-a_1q^n$. Se $q=1$: $S_n=n\\,a_1$.'}},

{tipo:'numero',rot:'Calcule',
 dado:'$3+6+12+24\\qquad a_1=3,\\quad q=2,\\quad n=4$',
 fala:'Use a fórmula da soma parcial. Quanto dá?',
 fig:{jan:[0,5.5,-4,30],asp:1.4,eixos:false,extra:function(g){chao(g,5.2,[1,2,3,4]);[3,6,12,24].forEach(function(v,k){
   ret(g,k+.65,k+1.35,0,v,'grad',.7);tc(g,k+1,v,String(v),'grad',16,-8)})}},
 resposta:45,porque:'Confere somando direto: $3+6+12+24=45$.',
 conta:'$$S_4=3\\cdot\\frac{1-2^4}{1-2}=3\\cdot\\frac{1-16}{-1}=3\\cdot15=45$$'},

{tipo:'ver',rot:'De onde vem · soma infinita · 1',
 dado:'$S_n=a_1\\,\\dfrac{1-q^{\\,n}}{1-q}$',
 fala:'Na fórmula, só $q^n$ muda com $n$. <small>Aumente $n$: com $|q|&lt;1$ ele morre, com $|q|&gt;1$ ele explode.</small>',
 fig:{jan:[0,31.5,-.3,3.3],asp:1.4,eixos:false,controles:[{k:'n',rot:'n',min:1,max:30,passo:1,v:3}],
  extra:function(g){figPot(g,g.st.v.n)},
  leitura:function(st){var n=st.v.n;return[['0,5ⁿ',fmt(Math.pow(.5,n),4)],['0,9ⁿ',fmt(Math.pow(.9,n),4)],['1,1ⁿ',fmt(Math.pow(1.1,n),2)]]}}},

{tipo:'deducao',rot:'De onde vem · soma infinita · 2',
 dado:'$S_n=a_1\\,\\dfrac{1-q^{\\,n}}{1-q}$',
 fala:'Mande $n$ para o infinito.',
 fig:{jan:[0,13,-.3,2.5],asp:1.4,eixos:false,extra:function(g){var S=pgS(1,.5,12),k;chao(g,12.7,[1,2,4,6,8,10,12]);
   for(k=0;k<12;k++)ret(g,k+.72,k+1.28,0,Math.pow(.5,k),'grad',.3);degraus(g,S,'grad');
   if(g.st.n>=2)teto(g,12.7,2,'1/(1 − 0,5) = 2','ok');g.texto(6,.9,'a₁ = 1,  q = 0,5','grad',15)}},
 linhas:[
  {eq:'$$S_n=1\\cdot\\frac{1-0{,}5^{\\,n}}{1-0{,}5}$$',por:'A série $1+\\frac12+\\frac14+\\dots$ tem $a_1=1$ e $q=0{,}5$.'},
  {eq:'$$0{,}5^{\\,n}\\to0\\ \\Rightarrow\\ S_\\infty=\\frac{1-0}{0{,}5}=2$$',por:'O termo $q^n$ morre, como no slider.'},
  {eq:'$$|q|&lt;1\\ \\Rightarrow\\ q^{\\,n}\\to0\\ \\Rightarrow\\ S_\\infty=\\frac{a_1}{1-q}$$',por:'Vale para qualquer razão de tamanho menor que 1, inclusive negativa.'},
  {eq:'$$|q|\\ge1\\ \\Rightarrow\\ \\text{diverge}$$',por:'$q^n$ não morre: os termos $a_1q^n$ não vão a zero (teste da divergência).'}],
 guarda:{nome:'Série geométrica',tex:'$$S_\\infty=\\frac{a_1}{1-q}$$',nota:'Só se $|q|&lt;1$. Se $|q|\\ge1$, diverge.'}},

{tipo:'meta',rot:'Teste a dedução',
 dado:'$1+q+q^2+\\dots\\qquad S_\\infty=\\dfrac{1}{1-q}$',
 fala:'Ajuste $q$ até a soma estacionar em 4.',
 fig:{jan:[0,41.5,-.8,6.5],asp:1.4,eixos:false,controles:[{k:'q',rot:'razão q',min:0,max:.9,passo:.05,v:.5,d:2}],
  extra:function(g){var q=g.st.v.q,S=pgS(1,q,40);chao(g,40.7,[1,10,20,30,40]);teto(g,40.7,4,'alvo: 4','ok');degraus(g,S,'grad');
   if(S[39]<6.4)g.ponto(40,S[39],'grad')},
  leitura:function(st){var q=st.v.q;return[['soma de 40 termos',fmt(pgS(1,q,40)[39])],['1 ÷ (1 − q)',fmt(1/(1-q))]]}},
 meta:function(st){return Math.abs(st.v.q-.75)<.01},
 porque:'Com $q=0{,}75$ falta $1-q=0{,}25$, e $1$ dividido por $0{,}25$ dá 4.',
 conta:'$$\\frac{1}{1-q}=4\\ \\Rightarrow\\ 1-q=\\frac14\\ \\Rightarrow\\ q=\\frac34$$'},

{tipo:'numero',rot:'Calcule',
 dado:'$6+2+\\dfrac23+\\dfrac29+\\dots$',
 fala:'Quanto vale a soma infinita?',
 fig:{jan:[0,11,-1.2,10.5],asp:1.4,eixos:false,extra:function(g){var S=pgS(6,1/3,10),k;chao(g,10.7,[1,2,3,4,5,6,7,8,9,10]);
   for(k=0;k<10;k++)ret(g,k+.7,k+1.3,0,6*Math.pow(1/3,k),'grad',.35);
   if(g.st.fim){degraus(g,S,'grad');teto(g,10.7,9,'9','ok')}else g.texto(4,5,'barras = termos da série','muted',15)}},
 resposta:9,porque:'Razão = um termo dividido pelo anterior. Como $|q|&lt;1$, a soma existe.',
 conta:'$$q=\\frac26=\\frac13\\qquad S_\\infty=\\frac{a_1}{1-q}=\\frac{6}{1-\\frac13}=\\frac{6}{\\,2/3\\,}=6\\cdot\\frac32=9$$'},

{tipo:'escolha',rot:'Razão negativa',
 dado:'$1-\\dfrac12+\\dfrac14-\\dfrac18+\\dots$',
 fala:'Quanto vale essa soma?',g2:true,
 fig:{jan:[0,11,-.25,1.3],asp:1.4,eixos:false,extra:function(g){var S=pgS(1,-.5,10);chao(g,10.7,[1,2,3,4,5,6,7,8,9,10]);degraus(g,S,'grad');
   g.texto(5,1.15,'soma parcial sobe e desce','grad',15);if(g.st.fim)teto(g,10.7,2/3,'2/3','ok')}},
 opcoes:['$\\dfrac23$','$2$','Diverge, porque os sinais alternam','$\\dfrac12$'],certa:0,
 porque:'Razão negativa também vale, basta $|q|&lt;1$. Cuidado com o sinal: $1-q$ vira $1+\\frac12$.',
 conta:'$$q=-\\frac12\\qquad S_\\infty=\\frac{1}{1-\\left(-\\frac12\\right)}=\\frac{1}{\\,3/2\\,}=\\frac23$$'},

{tipo:'ver',rot:'Série de funções · Atividade 2 dos slides',
 dado:'$\\displaystyle\\sum_{n=0}^{\\infty}\\frac{x^2}{(1+x^2)^n}$',
 fala:'Série de funções: cada $x$ gera uma série numérica diferente. <small>Mude $x$: primeiro termo, razão e soma mudam junto.</small>',
 fig:{jan:[0,31.5,-.6,6.2],asp:1.4,eixos:false,controles:[{k:'x',rot:'x',min:-2,max:2,passo:.5,v:1,d:1}],
  extra:function(g){figAtv2(g,g.st.v.x)},
  leitura:function(st){var x=st.v.x,a=x*x,q=1/(1+x*x);return[['1º termo: x²',fmt(a)],['razão: 1/(1 + x²)',fmt(q)],['soma de 60 termos',fmt(pgS(a,q,60)[59])]]}},
 guarda:{nome:'Série de funções',tex:'$$f(x)=\\sum_{n=1}^{\\infty}f_n(x)$$',nota:'Domínio de convergência: os $x$ onde a série converge. Só ali a função soma $f$ existe.'}},

{tipo:'escolha',rot:'Na prova · Atividade 2 dos slides',
 dado:'$\\displaystyle\\sum_{n=0}^{\\infty}x^2\\left(\\frac{1}{1+x^2}\\right)^{n}\\qquad a_1=x^2,\\quad q=\\frac{1}{1+x^2}$',
 fala:'É geométrica. Para $x\\neq0$, quando vale $|q|&lt;1$?',g2:true,
 fig:{jan:[-3.2,3.2,-.2,1.4],asp:1.4,eixos:false,extra:function(g){figQ(g,g.st.fim)}},
 opcoes:['Sempre','Só se $|x|&lt;1$','Só se $|x|&gt;1$','Nunca'],certa:0,
 porque:'O denominador $1+x^2$ é maior que 1 para todo $x\\neq0$, então $q$ fica entre 0 e 1.',
 conta:'$$x\\neq0\\ \\Rightarrow\\ x^2&gt;0\\ \\Rightarrow\\ 1+x^2&gt;1\\ \\Rightarrow\\ 0&lt;\\frac{1}{1+x^2}&lt;1$$'},

{tipo:'escolha',rot:'Na prova · Atividade 2 dos slides',
 dado:'$\\displaystyle\\sum_{n=0}^{\\infty}x^2\\left(\\frac{1}{1+x^2}\\right)^{n}\\qquad a_1=x^2,\\quad q=\\frac{1}{1+x^2}$',
 fala:'Para $x\\neq0$, qual é a função soma $f(x)$?',g2:true,
 opcoes:['$1+x^2$','$x^2$','$\\dfrac{1+x^2}{x^2}$','$\\dfrac{x^2}{1+x^2}$'],certa:0,
 porque:'Arrume primeiro o denominador $1-q$ numa fração só, depois divida.',
 conta:'$$f(x)=\\frac{a_1}{1-q}=\\frac{x^2}{1-\\frac{1}{1+x^2}}=\\frac{x^2}{\\ \\frac{(1+x^2)-1}{1+x^2}\\ }=x^2\\cdot\\frac{1+x^2}{x^2}=1+x^2$$'},

{tipo:'escolha',rot:'Na prova · Atividade 2 dos slides',
 dado:'$\\displaystyle\\sum_{n=0}^{\\infty}\\frac{x^2}{(1+x^2)^n}\\qquad$ em $x=0$: $\\ q=\\dfrac{1}{1+0}=1$',
 fala:'Em $x=0$ a razão é 1 e a fórmula não vale. O que acontece com a série?',
 fig:{jan:[-2.3,2.3,-.6,5.6],asp:1.4,eixos:false,extra:function(g){figF(g,g.st.fim)}},
 opcoes:['Converge para 0','Diverge, porque $q=1$','Converge para 1, pela fórmula $1+x^2$'],certa:0,
 porque:'Todo termo vale 0, então a soma é 0. A série converge para todo $x$ real, mas a função soma dá um salto em $x=0$.',
 conta:'$$\\sum_{n=0}^{\\infty}\\frac{0^2}{(1+0^2)^n}=0+0+0+\\dots=0$$$$f(x)=\\begin{cases}1+x^2,&amp;x\\neq0\\\\0,&amp;x=0\\end{cases}$$'},

{tipo:'escolha',rot:'Qual teste usar?',
 dado:'$\\displaystyle\\sum_{n=0}^{\\infty}\\left(\\frac23\\right)^n$',
 fala:'Qual é o caminho mais curto para decidir se converge?',
 opcoes:['Série geométrica: olhar $|q|$','Teste da divergência','Teste da razão'],certa:0,
 porque:'Número fixo elevado a $n$ é PG. E só a geométrica entrega também o valor da soma.',
 conta:'$$q=\\frac23,\\quad|q|&lt;1\\ \\Rightarrow\\ \\text{converge, e } S_\\infty=\\frac{1}{1-\\frac23}=3$$'},

{tipo:'escolha',rot:'Qual teste usar?',
 dado:'$\\displaystyle\\sum_{n=1}^{\\infty}\\frac{2n+1}{3n+5}$',
 fala:'Qual é o caminho mais curto para decidir se converge?',
 opcoes:['Teste da divergência','Série geométrica: olhar $|q|$','Teste da razão'],certa:0,
 porque:'Polinômios de mesmo grau em cima e embaixo: o termo não vai a zero. Olhe isso sempre primeiro, é o teste mais rápido.',
 conta:'$$\\lim_{n\\to\\infty}\\frac{2n+1}{3n+5}=\\lim_{n\\to\\infty}\\frac{2+1/n}{3+5/n}=\\frac23\\neq0\\ \\Rightarrow\\ \\text{diverge}$$'},

{tipo:'escolha',rot:'Qual teste usar?',
 dado:'$\\displaystyle\\sum_{n=1}^{\\infty}\\frac{n^2}{4^n}$',
 fala:'Qual é o caminho mais curto para decidir se converge?',
 opcoes:['Teste da razão','Teste da divergência','Série geométrica: olhar $|q|$'],certa:0,
 porque:'O termo vai a zero (a divergência se cala) e o $n^2$ impede de ser PG. Com $n$ no expoente, a razão resolve.',
 conta:'$$L=\\lim_{n\\to\\infty}\\frac{(n+1)^2}{4^{n+1}}\\cdot\\frac{4^n}{n^2}=\\lim_{n\\to\\infty}\\frac14\\left(1+\\frac1n\\right)^2=\\frac14&lt;1\\ \\Rightarrow\\ \\text{converge}$$',
 guarda:{nome:'Qual teste?',tex:'$$a_n\\not\\to0\\ ?\\qquad\\text{PG}\\ ?\\qquad L\\ ?$$',nota:'1) Termo não vai a zero: diverge. 2) É PG: olhe $|q|$ e use $a_1/(1-q)$. 3) Tem $n$ no expoente ou fatorial: teste da razão.'}},

{tipo:'numero',rot:'Sem olhar o caderno',
 dado:'$5+\\dfrac52+\\dfrac54+\\dfrac58+\\dots$',
 fala:'Quanto vale a soma infinita?',
 resposta:10,porque:'Razão 1/2: a soma é o dobro do primeiro termo.',
 conta:'$$q=\\frac12\\qquad S_\\infty=\\frac{5}{1-\\frac12}=\\frac{5}{\\,1/2\\,}=10$$'},

{tipo:'escolha',rot:'Sem olhar o caderno',
 dado:'$\\displaystyle\\sum_{n=0}^{\\infty}\\left(\\frac32\\right)^n=1+\\frac32+\\frac94+\\dots$',
 fala:'O que acontece com essa série?',
 opcoes:['Diverge','Converge para $-2$','Converge para $3$'],certa:0,
 porque:'A fórmula daria $-2$, mas ela só vale com $|q|&lt;1$. Soma de termos positivos nunca dá negativo.',
 conta:'$$|q|=\\frac32\\ge1\\ \\Rightarrow\\ \\text{diverge}\\qquad\\left(\\frac{1}{1-\\frac32}=-2\\ \\text{não vale}\\right)$$'},

{tipo:'escolha',rot:'Sem olhar o caderno',
 dado:'$\\displaystyle\\sum_{n=0}^{\\infty}\\left(\\frac{x}{3}\\right)^n$',
 fala:'Para quais $x$ essa série de funções converge?',g2:true,
 opcoes:['$|x|&lt;3$','$|x|&lt;1$','$|x|&lt;\\frac13$','Todo $x$'],certa:0,
 porque:'É geométrica de razão $x/3$. O domínio de convergência sai de $|q|&lt;1$.',
 conta:'$$|q|=\\left|\\frac x3\\right|&lt;1\\ \\Rightarrow\\ |x|&lt;3$$'}
])});
})();

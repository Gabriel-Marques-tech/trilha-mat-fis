// Sem08 · Lição 3 · Séries de potências: raio e intervalo de convergência
(function(){
/* ---- desenho reutilizável ---- */
function ret(g,x0,x1,y0,y1,cor,al){var c=g.c,a=g.X(x0),b=g.Y(Math.max(y0,y1));c.globalAlpha=al==null?1:al;c.fillStyle=g.T[cor]||cor;
  c.fillRect(a,b,g.X(x1)-a,Math.abs(g.Y(y0)-g.Y(y1)));c.globalAlpha=1}
function tc(g,x,y,s,cor,px,dy){g.c.textAlign='center';g.texto(x,y,s,cor,px||14,0,dy||0);g.c.textAlign='start'}
function parc(f,N,n0){var s=0,S=[],n;for(n=n0;n<n0+N;n++){s+=f(n);S.push(s)}return S}
function degraus(g,S,cor,w){var ps=[[0,0]],p=0;S.forEach(function(s,k){ps.push([k+1,p]);ps.push([k+1,s]);p=s});ps.push([S.length+.7,p]);g.linha(ps,cor,w||3)}
function chao(g,x1,ns){g.linha([[0,0],[x1,0]],'muted',1.5);(ns||[]).forEach(function(n){tc(g,n,0,String(n),'muted',12,17)})}
function num(v){return String(v).replace('-','−').replace('.',',')}
function eix(g,J,xs){g.linha([[J[0],0],[J[1],0]],'muted',1.5);g.linha([[0,J[2]],[0,J[3]]],'muted',1.5);
  xs.forEach(function(n){tc(g,n,0,num(n),'muted',12,17)})}
/* reta numérica com faixa de convergência */
function reta(g,x0,x1,ts){g.linha([[x0,0],[x1,0]],'muted',2);ts.forEach(function(t){g.linha([[t,-.1],[t,.1]],'muted',2);tc(g,t,0,num(t),'muted',14,32)})}
function ponta(g,x,f){if(f===true)g.circ(x,0,9,'ok',null,'ok');else if(f===false)g.circ(x,0,9,'bad',null,'surface');
  else{g.circ(x,0,9,'muted',null,'surface');tc(g,x,0,'?','ink',17,-20)}}
function faixa(g,a,b,fa,fb){g.linha([[a,0],[b,0]],'ok',9);ponta(g,a,fa);ponta(g,b,fb)}

function polGeo(x,N){var s=0,k;for(k=0;k<N;k++)s+=Math.pow(x,k);return s}
function figGeoX(g,N,fim){var J=[-2,2,-3,6];if(fim)ret(g,-1,1,-3,6,'ok',.1);eix(g,J,[-1,1]);
  g.curva(function(x){return 1/(1-x)},'ink',2.5,-2,.86);g.curva(function(x){return 1/(1-x)},'ink',2.5,1.2,2);
  g.curva(function(x){return polGeo(x,N)},'div',3.5,-2,2);
  g.texto(-1.9,5.4,'preto: 1/(1 − x)','ink',15);g.texto(-1.9,4.8,'ciano: soma de '+N+(N>1?' termos':' termo'),'div',15);
  if(fim)g.texto(.08,-2.4,'cola só aqui: −1 < x < 1','ok',15)}

function figCentro(g,a,R){reta(g,-1.3,11.3,[0,1,2,3,4,5,6,7,8,9,10]);faixa(g,a-R,a+R);
  g.ponto(a,0,'div');tc(g,a,0,'centro a','div',15,-20);
  tc(g,a,1.15,'converge','ok',17);
  if(a-R>.9)tc(g,(a-R-1.3)/2,1.15,'diverge','bad',17);if(a+R<9.1)tc(g,(a+R+11.3)/2,1.15,'diverge','bad',17);
  g.seta(a,-1.05,a+R,-1.05,'ink',2.5);tc(g,a+R/2,-1.05,'R','ink',16,24)}

function Lx(x){return Math.abs(x-3)}
function figRazX(g,x,fim){reta(g,.6,5.4,[1,2,3,4,5]);var L=Lx(x),cor=Math.abs(L-1)<1e-9?'grad':(L<1?'ok':'bad');
  if(fim)faixa(g,2,4);
  g.ponto(x,0,cor);tc(g,x,.75,'x = '+fmt(x),cor,17);tc(g,x,1.25,'L = '+fmt(L),cor,19);
  tc(g,3,-1.2,'centro: 3','muted',14)}

function figHarm(g){var S=parc(function(n){return 1/n},30,1);chao(g,30.7,[1,5,10,15,20,25,30]);degraus(g,S,'bad');
  g.texto(11,1.2,'1 + 1/2 + 1/3 + ...  sobe sem teto','bad',15)}
function figAltH(g,fim){var S=parc(function(n){return (n%2?-1:1)/n},30,1);chao(g,30.7,[]);degraus(g,S,'div');
  g.texto(11,-.25,'−1 + 1/2 − 1/3 + 1/4 − ...','div',15);
  if(fim){g.linha([[0,-Math.LN2],[30.7,-Math.LN2]],'ok',1.5,[6,5]);g.texto(18,-Math.LN2,'estaciona perto de −0,69','ok',15,0,46)}}

function polA4(x,N){var s=0,k;for(k=0;k<N;k++)s+=Math.pow(-2*x,k);return s}
function figA4(g,N,fim){var J=[-1,1,-1,4.5];if(fim)ret(g,-.5,.5,-1,4.5,'ok',.1);eix(g,J,[-.5,.5]);
  g.curva(function(x){return 1/(1+2*x)},'ink',2.5,-.4,1);
  g.curva(function(x){return polA4(x,N)},'div',3.5,-1,1);
  g.texto(.05,4.1,'preto: 1/(1 + 2x)','ink',15);g.texto(.05,3.7,'ciano: soma de '+N+(N>1?' termos':' termo'),'div',15);
  if(fim)g.texto(.04,-.7,'|x| < 0,5','ok',15)}

function figT(g,fim,T){reta(g,-2,42,[0,10,20,30,40]);if(fim)faixa(g,10,30,false,false);
  g.ponto(20,0,'div');tc(g,20,0,'T₀ = 20 °C','div',15,-20);
  if(fim){g.seta(20,-1.05,30,-1.05,'ink',2.5);tc(g,25,-1.05,'R = 10','ink',16,24);tc(g,20,1.15,'converge','ok',17)}
  if(T!=null){g.ponto(T,0,'grad');tc(g,T,.6,'T = '+T,'grad',15)}}

/* tira a resposta certa da 1ª posição: gira as alternativas de forma fixa por tela */
function gira(ps){ps.forEach(function(p,i){if(p.tipo!=='escolha'||p.certa!==0)return;var n=p.opcoes.length,r=(i*2+Math.floor(i/3))%n;
  p.opcoes=p.opcoes.slice(n-r).concat(p.opcoes.slice(0,n-r));p.certa=r});return ps}

Licao({
titulo:'Séries de potências: raio e intervalo',cor:'div',proxima:'04-taylor-maclaurin.html',
passos:gira([
{tipo:'ver',
 dado:'$1+x+x^2+x^3+\\dots\\quad$ (PG de razão $x$)',
 fala:'Some mais termos e veja o polinômio tentar colar em $\\dfrac{1}{1-x}$. <small>Repare: ele só consegue numa faixa de $x$.</small>',
 fig:{jan:[-2,2,-3,6],asp:1.4,eixos:false,controles:[{k:'N',rot:'termos',min:1,max:14,passo:1,v:2}],
  extra:function(g){figGeoX(g,g.st.v.N,false)},
  leitura:function(st){var N=st.v.N;return[['em x = 0,5 (alvo 2)',fmt(polGeo(.5,N),3)],['em x = −1,5 (alvo 0,4)',fmt(polGeo(-1.5,N),1)]]}}},

{tipo:'escolha',
 dado:'$1+x+x^2+x^3+\\dots\\qquad$ e $\\qquad\\dfrac{1}{1-x}$',
 fala:'Em que faixa a soma cola na função?',g2:true,
 fig:{jan:[-2,2,-3,6],asp:1.4,eixos:false,controles:[{k:'N',rot:'termos',min:1,max:14,passo:1,v:6}],
  extra:function(g){figGeoX(g,g.st.v.N,g.st.fim)}},
 opcoes:['$-1&lt;x&lt;1$','$x&lt;1$','Todo $x\\neq1$','$0&lt;x&lt;1$'],certa:0,
 porque:'É uma PG de razão $x$: só converge com $|x|&lt;1$. Fora daí a função existe, mas a série não chega nela.',
 conta:'$$x=2:\\qquad 1+2+4+8+\\dots=\\infty\\qquad\\text{mas}\\qquad\\frac{1}{1-2}=-1$$'},

{tipo:'ver',rot:'Nome',
 dado:'$\\displaystyle\\sum_{n=0}^{\\infty}c_n(x-a)^n=c_0+c_1(x-a)+c_2(x-a)^2+\\dots$',
 fala:'Série de potências: centro $a$ e coeficientes $c_n$. <small>Ela converge numa faixa de raio $R$ em volta do centro. Mexa em $a$ e em $R$.</small>',
 fig:{jan:[-1.7,11.7,-2,2],asp:2.2,eixos:false,controles:[{k:'a',rot:'centro a',min:2,max:8,passo:1,v:3},{k:'R',rot:'raio R',min:.5,max:3,passo:.5,v:1,d:1}],
  extra:function(g){figCentro(g,g.st.v.a,g.st.v.R)},
  leitura:function(st){var a=st.v.a,R=st.v.R;return[['converge se |x − a| < R',fmt(a-R,1)+' < x < '+fmt(a+R,1)],['nas pontas','testar à parte']]}},
 guarda:{nome:'Série de potências',tex:'$$\\sum_{n=0}^{\\infty}c_n(x-a)^n$$',nota:'Converge se $|x-a|&lt;R$, diverge se $|x-a|&gt;R$. $R$ é o raio de convergência.'}},

{tipo:'escolha',
 dado:'$\\displaystyle\\sum_{n=0}^{\\infty}c_n(x-a)^n=c_0+c_1(x-a)+c_2(x-a)^2+\\dots$',
 fala:'Quanto vale a série exatamente no centro, $x=a$?',g2:true,
 opcoes:['$c_0$','$0$','Depende de $R$','Pode divergir'],certa:0,
 porque:'No centro só sobra $c_0$. Por isso toda série de potências converge pelo menos em $x=a$, mesmo quando $R=0$.',
 conta:'$$c_0+c_1\\underbrace{(a-a)}_{0}+c_2\\underbrace{(a-a)^2}_{0}+\\dots=c_0$$'},

{tipo:'meta',rot:'De onde vem · raio de convergência · 1',
 dado:'$\\displaystyle\\sum_{n=1}^{\\infty}\\frac{(x-3)^n}{n}$',
 fala:'Para cada $x$, a razão entre termos vizinhos estaciona num $L$. Ache um $x$ em que $L$ é exatamente 1. <small>Verde: $L&lt;1$, converge. Vermelho: $L&gt;1$, diverge.</small>',
 fig:{jan:[.4,5.6,-2,2],asp:2.2,eixos:false,controles:[{k:'x',rot:'x',min:1,max:5,passo:.25,v:3.5,d:2}],
  extra:function(g){figRazX(g,g.st.v.x,g.st.fim)},
  leitura:function(st){var L=Lx(st.v.x);return[['razão com n = 10',fmt(L*10/11,3)],['com n = 1000',fmt(L*1000/1001,3)],['limite L',fmt(L)]]}},
 meta:function(st){return Math.abs(Lx(st.v.x)-1)<1e-9},
 porque:'Em $x=2$ e em $x=4$ dá $L=1$: o teste da razão não decide. São as pontas da faixa verde.'},

{tipo:'deducao',rot:'De onde vem · Atividade 3 dos slides',
 dado:'$\\displaystyle\\sum_{n=1}^{\\infty}\\frac{(x-3)^n}{n}$',
 fala:'O teste da razão com $x$ como letra.',
 fig:{jan:[.4,5.6,-2,2],asp:2.2,eixos:false,extra:function(g){var n=g.st.n;reta(g,.6,5.4,[1,2,3,4,5]);
   if(n>=4){faixa(g,2,4);tc(g,3,1.15,'L < 1: converge','ok',17);g.seta(3,-1.05,4,-1.05,'ink',2.5);tc(g,3.5,-1.05,'R = 1','ink',16,24)}
   g.ponto(3,0,'div');tc(g,3,0,'centro 3','div',15,-20);
   if(n<4){g.ponto(3.5,0,'ok');tc(g,3.5,.9,'x = 3,5:  L = 0,5','ok',16)}}},
 linhas:[
  {eq:'$$\\left|\\frac{a_{n+1}}{a_n}\\right|=\\left|\\frac{(x-3)^{n+1}}{n+1}\\cdot\\frac{n}{(x-3)^n}\\right|$$',por:'$a_n=\\dfrac{(x-3)^n}{n}$. Dividir é multiplicar pelo inverso.'},
  {eq:'$$=|x-3|\\cdot\\frac{n}{n+1}$$',por:'Sobra um $(x-3)$. Em $x=3{,}5$ e $n=10$: $0{,}5\\cdot\\frac{10}{11}\\approx0{,}455$, o número do slider.'},
  {eq:'$$L=|x-3|\\cdot\\lim_{n\\to\\infty}\\frac{n}{n+1}=|x-3|$$',por:'$\\dfrac{n}{n+1}\\to1$. O limite $L$ depende de $x$.'},
  {eq:'$$L&lt;1\\ \\Leftrightarrow\\ |x-3|&lt;1\\ \\Leftrightarrow\\ 2&lt;x&lt;4$$',por:'Converge onde $L&lt;1$. Centro 3, raio $R=1$.'}],
 guarda:{nome:'Raio de convergência',tex:'$$L(x)&lt;1\\ \\Leftrightarrow\\ |x-a|&lt;R$$',nota:'Teste da razão com $x$ como letra. Depois resolva $L&lt;1$.'}},

{tipo:'escolha',rot:'Na prova · Atividade 3 dos slides',
 dado:'$\\displaystyle\\sum_{n=1}^{\\infty}\\frac{(x-3)^n}{n}\\qquad$ na ponta $x=4$',
 fala:'Troque $x$ por 4. A série que aparece converge?',
 fig:{jan:[0,31.5,-.5,4.6],asp:1.4,eixos:false,extra:function(g){if(g.st.fim)figHarm(g);else{chao(g,30.7,[1,5,10,15,20,25,30]);
   for(var n=1;n<=30;n++)ret(g,n-.36,n+.36,0,1/n,'div',.6);g.texto(11,1.2,'termos da série em x = 4','div',15)}}},
 opcoes:['Não: é a harmônica, que diverge','Sim: os termos vão a zero','Sim: no teste da razão deu $L=1$'],certa:0,
 porque:'Termo indo a zero não basta, e $L=1$ não decide nada. A série tem que ser reconhecida: é a harmônica.',
 conta:'$$\\sum_{n=1}^{\\infty}\\frac{(4-3)^n}{n}=\\sum_{n=1}^{\\infty}\\frac{1^n}{n}=\\sum_{n=1}^{\\infty}\\frac1n\\quad\\text{diverge}$$'},

{tipo:'escolha',rot:'Na prova · Atividade 3 dos slides',
 dado:'$\\displaystyle\\sum_{n=1}^{\\infty}\\frac{(x-3)^n}{n}\\qquad$ na ponta $x=2$',
 fala:'Troque $x$ por 2. Que série aparece?',
 fig:{jan:[0,31.5,-1.25,.3],asp:1.4,eixos:false,extra:function(g){figAltH(g,g.st.fim)}},
 opcoes:['Harmônica alternada, que converge','Harmônica, que diverge','Geométrica de razão $-1$, que diverge'],certa:0,
 porque:'Com sinais alternados a soma vai e volta cada vez menos, até estacionar. Os slides usam esse fato pronto: harmônica alternada converge.',
 conta:'$$\\sum_{n=1}^{\\infty}\\frac{(2-3)^n}{n}=\\sum_{n=1}^{\\infty}\\frac{(-1)^n}{n}=-1+\\frac12-\\frac13+\\frac14-\\dots$$',
 guarda:{nome:'Harmônica alternada',tex:'$$\\sum_{n=1}^{\\infty}\\frac{(-1)^n}{n}$$',nota:'Converge. Já a harmônica $\\sum 1/n$ diverge.'}},

{tipo:'escolha',rot:'Na prova · Atividade 3 dos slides',
 dado:'Centro 3, raio $R=1$. Em $x=2$ converge. Em $x=4$ diverge.',
 fala:'Qual é o intervalo de convergência?',g2:true,
 fig:{jan:[.4,5.6,-2,2],asp:2.2,eixos:false,extra:function(g){reta(g,.6,5.4,[1,2,3,4,5]);
   if(g.st.fim){faixa(g,2,4,true,false);tc(g,2,.8,'entra','ok',15);tc(g,4,.8,'não entra','bad',15)}else faixa(g,2,4);
   g.ponto(3,0,'div')}},
 opcoes:['$[\\,2,\\ 4\\,[$','$]\\,2,\\ 4\\,[$','$[\\,2,\\ 4\\,]$','$]\\,2,\\ 4\\,]$'],certa:0,
 porque:'Colchete fechado só na ponta em que a série converge.',
 conta:'$$\\underbrace{2}_{\\text{converge}}\\le x&lt;\\underbrace{4}_{\\text{diverge}}\\quad\\Rightarrow\\quad[\\,2,\\ 4\\,[$$',
 guarda:{nome:'Intervalo de convergência',tex:'$$]\\,a-R,\\ a+R\\,[\\ +\\ \\text{pontas}$$',nota:'1) Razão dá $R$. 2) Teste $x=a-R$ e $x=a+R$ à mão. 3) Feche o colchete onde converge.'}},

{tipo:'escolha',rot:'Os três casos',
 dado:'$\\displaystyle\\sum_{n=0}^{\\infty}\\frac{x^n}{n!}$',
 fala:'Qual é o raio de convergência dessa série?',g2:true,
 opcoes:['$R=\\infty$','$R=0$','$R=1$','$R=|x|$'],certa:0,
 porque:'$L=0$ para qualquer $x$: converge na reta toda. Os três casos possíveis: só no centro ($R=0$), numa faixa ($R$ finito) ou em todo $x$ ($R=\\infty$).',
 conta:'$$L=\\lim_{n\\to\\infty}\\left|\\frac{x^{n+1}}{(n+1)!}\\cdot\\frac{n!}{x^n}\\right|=\\lim_{n\\to\\infty}\\frac{|x|}{n+1}=0&lt;1\\ \\text{ para todo } x$$',
 guarda:{nome:'Três casos do raio',tex:'$$R=0\\qquad 0&lt;R&lt;\\infty\\qquad R=\\infty$$',nota:'Só no centro, numa faixa, ou em toda a reta $]-\\infty,\\infty[$.'}},

{tipo:'escolha',rot:'Na prova · Atividade 4 dos slides',
 dado:'$f(x)=\\dfrac{1}{1+2x}\\qquad$ molde: $\\ \\dfrac{a_1}{1-q}$',
 fala:'Para escrever $f$ como série geométrica, quem são $a_1$ e $q$?',g2:true,
 opcoes:['$a_1=1,\\ \\ q=-2x$','$a_1=1,\\ \\ q=2x$','$a_1=2,\\ \\ q=-x$','$a_1=1,\\ \\ q=1+2x$'],certa:0,
 porque:'O molde tem sinal de menos embaixo. Para aparecer $+2x$, a razão precisa ser $-2x$.',
 conta:'$$\\frac{1}{1+2x}=\\frac{1}{1-(-2x)}\\ \\Rightarrow\\ a_1=1,\\quad q=-2x$$'},

{tipo:'escolha',rot:'Na prova · Atividade 4 dos slides',
 dado:'$\\dfrac{1}{1+2x}=\\displaystyle\\sum_{n=0}^{\\infty}a_1q^n\\qquad a_1=1,\\quad q=-2x$',
 fala:'Qual é a série de potências?',
 opcoes:['$1-2x+4x^2-8x^3+\\dots$','$1+2x+4x^2+8x^3+\\dots$','$1-2x+2x^2-2x^3+\\dots$','$1-2x-4x^2-8x^3-\\dots$'],certa:0,
 porque:'O 2 também é elevado a $n$, e o sinal alterna por causa do $(-1)^n$.',
 conta:'$$\\sum_{n=0}^{\\infty}(-2x)^n=\\sum_{n=0}^{\\infty}(-1)^n\\,2^n\\,x^n=1-2x+4x^2-8x^3+\\dots$$'},

{tipo:'numero',rot:'Na prova · Atividade 4 dos slides',
 dado:'$\\dfrac{1}{1+2x}=\\displaystyle\\sum_{n=0}^{\\infty}(-2x)^n$',
 fala:'Qual é o raio de convergência $R$?',
 fig:{jan:[-1,1,-1,4.5],asp:1.4,eixos:false,controles:[{k:'N',rot:'termos',min:1,max:12,passo:1,v:4}],
  extra:function(g){figA4(g,g.st.v.N,g.st.fim)}},
 resposta:.5,d:1,porque:'Geométrica converge se $|q|&lt;1$. Nas pontas $|q|=1$ e ela diverge: intervalo aberto $]-0{,}5\\,;\\ 0{,}5[$.',
 conta:'$$|q|&lt;1\\ \\Rightarrow\\ |-2x|&lt;1\\ \\Rightarrow\\ 2\\,|x|&lt;1\\ \\Rightarrow\\ |x|&lt;\\frac12\\ \\Rightarrow\\ R=0{,}5$$'},

{tipo:'escolha',rot:'Na prova · Atividade 5 dos slides',
 dado:'Consumo de um sensor: $C(T)=C_0\\displaystyle\\sum_{n=0}^{\\infty}\\big[d\\,(T-T_0)\\big]^n$<br>$C_0=100$ mW, $\\ T_0=20\\,^\\circ$C, $\\ d=0{,}1\\ (^\\circ\\text{C})^{-1}$',
 fala:'Para quais temperaturas a série converge?',g2:true,
 fig:{jan:[-4,44,-2,2],asp:2.2,eixos:false,extra:function(g){figT(g,g.st.fim)}},
 opcoes:['$10&lt;T&lt;30$','$19&lt;T&lt;21$','$0&lt;T&lt;40$','$T&lt;30$'],certa:0,
 porque:'É geométrica de razão $q=d\\,(T-T_0)$. Dividir por 0,1 é multiplicar por 10.',
 conta:'$$|0{,}1\\,(T-20)|&lt;1\\ \\Rightarrow\\ |T-20|&lt;10\\ \\Rightarrow\\ 10&lt;T&lt;30$$'},

{tipo:'numero',rot:'Na prova · Atividade 5 dos slides',
 dado:'$C(T)=100\\displaystyle\\sum_{n=0}^{\\infty}\\big[0{,}1\\,(T-20)\\big]^n\\qquad$ intervalo: $]\\,10,\\ 30\\,[$',
 fala:'Qual é o raio de convergência $R$?',
 fig:{jan:[-4,44,-2,2],asp:2.2,eixos:false,extra:function(g){reta(g,-2,42,[0,10,20,30,40]);faixa(g,10,30,false,false);
   g.ponto(20,0,'div');tc(g,20,0,'T₀ = 20 °C','div',15,-20);if(g.st.fim){g.seta(20,-1.05,30,-1.05,'ink',2.5);tc(g,25,-1.05,'R = 10','ink',16,24)}}},
 resposta:10,un:'°C',porque:'O raio é a distância do centro até uma ponta do intervalo.',
 conta:'$$]\\,T_0-R,\\ T_0+R\\,[\\ =\\ ]\\,10,\\ 30\\,[\\ \\Rightarrow\\ R=30-20=10$$'},

{tipo:'numero',rot:'Na prova · mesma série da Atividade 5',
 dado:'$C(T)=100\\displaystyle\\sum_{n=0}^{\\infty}\\big[0{,}1\\,(T-20)\\big]^n\\quad$ (mW), converge para $10&lt;T&lt;30$',
 fala:'Quanto vale o consumo em $T=25\\,^\\circ$C?',
 fig:{jan:[-4,44,-2,2],asp:2.2,eixos:false,extra:function(g){figT(g,true,25)}},
 resposta:200,un:'mW',porque:'Dentro do intervalo a série tem soma: é a geométrica $a_1/(1-q)$ com $a_1=C_0$.',
 conta:'$$q=0{,}1\\cdot(25-20)=0{,}5\\qquad C=\\frac{C_0}{1-q}=\\frac{100}{1-0{,}5}=200$$'},

{tipo:'numero',rot:'Sem olhar o caderno',
 dado:'$\\displaystyle\\sum_{n=0}^{\\infty}\\frac{(x-1)^n}{2^n}$',
 fala:'Qual é o raio de convergência?',
 resposta:2,porque:'É geométrica de razão $(x-1)/2$, com centro em 1.',
 conta:'$$\\left|\\frac{x-1}{2}\\right|&lt;1\\ \\Rightarrow\\ |x-1|&lt;2\\ \\Rightarrow\\ R=2$$'},

{tipo:'escolha',rot:'Sem olhar o caderno',
 dado:'Série de potências com centro $a=5$ e raio $R=3$',
 fala:'Onde ela converge com certeza?',g2:true,
 opcoes:['$2&lt;x&lt;8$','$-3&lt;x&lt;3$','$5&lt;x&lt;8$','$3&lt;x&lt;5$'],certa:0,
 porque:'A faixa vai de $a-R$ até $a+R$, o centro fica no meio.',
 conta:'$$|x-5|&lt;3\\ \\Rightarrow\\ 5-3&lt;x&lt;5+3\\ \\Rightarrow\\ 2&lt;x&lt;8$$'},

{tipo:'escolha',rot:'Sem olhar o caderno',
 fala:'O teste da razão já deu o raio $R$. O que falta para fechar o intervalo de convergência?',
 opcoes:['Trocar $x$ por $a-R$ e por $a+R$ e testar cada série','Nada: as pontas sempre entram','Nada: as pontas nunca entram','Refazer o teste da razão nas pontas'],certa:0,
 porque:'Nas pontas $L=1$ e o teste da razão se cala. Cada ponta vira uma série numérica que você reconhece (harmônica, alternada, geométrica).'}
])});
})();

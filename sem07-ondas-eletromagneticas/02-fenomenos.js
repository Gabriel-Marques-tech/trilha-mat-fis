// Sem07 · Lição 2 · Fenômenos ondulatórios
(function(){
var PI=Math.PI;
function p(s){return Math.exp(-s*s/.6)}

/* ---------- reflexão ---------- */
// parede em x = 10. xi = centro do pulso incidente (pode passar de 10), sinal = -1 (fixa) ou +1 (livre)
function parede(g,tipo){
  var i;
  if(tipo==='fixa'){g.linha([[10,-1.6],[10,1.6]],'ink',5);for(i=-3;i<=3;i++)g.linha([[10,i*.5-.1],[10.45,i*.5+.25]],'muted',1.5);
    g.texto(10,-1.6,'extremidade fixa','ink',14,-112,22)}
  else if(tipo==='livre'){g.linha([[10,-1.6],[10,2.2]],'muted',2);g.texto(10,-1.6,'extremidade livre','ink',14,-112,22)}
  else{g.linha([[10,-1.6],[10,1.6]],'muted',2,[5,5]);g.texto(10,1.6,'?','grad',26,10,10)}
}
function figRef(g,tipo,xi,mostra){
  var s=tipo==='livre'?1:-1,xr=20-xi,f=function(x){return p(x-xi)+(mostra===false?0:s*p(x-xr))};
  g.linha([[0,0],[10,0]],'line',1,[4,5]);
  parede(g,mostra===false?'?':tipo);
  g.curva(f,'ink',3,0,10);
  if(tipo==='livre'&&mostra!==false)g.circ(10,f(10),7,'div',null,'surface');
  if(xi<8.6){g.seta(xi-.6,1.5,xi+.6,1.5,'accent',2.5);g.texto(xi,1.5,'incidente','accent',13,-30,-10)}
  else if(xi>11.4&&mostra!==false){g.seta(xr+.6,s>0?1.5:-1.5,xr-.6,s>0?1.5:-1.5,'grad',2.5);g.texto(xr,s>0?1.5:-1.5,'refletido','grad',13,-28,s>0?-10:22)}
}
// método do pulso fantasma: slider t, incidente em 4+t, fantasma em 16-t
function figFant(g,tipo,tfix){
  var t=tfix==null?g.st.v.t:tfix,s=tipo==='livre'?1:-1,xi=4+t,xg=16-t,c=g.c,
      inc=function(x){return p(x-xi)},gh=function(x){return s*p(x-xg)},soma=function(x){return inc(x)+gh(x)};
  c.fillStyle=g.T.muted;c.globalAlpha=.1;c.fillRect(g.X(10),0,g.W-g.X(10),g.H);c.globalAlpha=1;
  g.texto(10,2.1,'atrás da parede (imaginário)','muted',13,10,0);
  g.linha([[0,0],[16,0]],'line',1,[4,5]);
  g.curva(inc,'accent',1.5,0,16);g.curva(gh,'bad',1.5,0,16);
  g.curva(soma,'ink',3.5,0,10);
  if(tipo==='livre'){g.linha([[10,-1.6],[10,2.3]],'muted',2);g.circ(10,soma(10),7,'div',null,'surface')}
  else{g.linha([[10,-1.6],[10,1.6]],'ink',5)}
  g.texto(xi,1,'incidente','accent',13,-30,-12);
  g.texto(xg,s,s>0?'reflexo':'reflexo invertido',s>0?'bad':'bad',13,-30,s>0?-12:24);
  g.texto(.2,-1.9,'grosso: a corda de verdade (soma dos dois)','ink',13);
}
function leFant(tipo){return function(st){var t=st.v.t,a=p(10-(4+t)),s=tipo==='livre'?1:-1;
  return[['incidente na ponta',(a>=0?'+':'')+fmt(a)],['reflexo na ponta',(s>0?'+':'−')+fmt(a)],[tipo==='livre'?'altura da ponta':'soma na ponta',fmt(a+s*a)]]}}

/* ---------- refração ---------- */
// vista de cima: frentes de onda, fronteira em x = 6, f = 2 Hz, v1 = 6 m/s
function figRefr(g,v2,rot){
  var t=g.st.t%10,T=.5,v1=6,c=g.c,n,dt,x,n0=Math.floor(t/T);
  c.fillStyle=g.T.div;c.globalAlpha=.13;c.fillRect(g.X(6),g.Y(6),g.X(12)-g.X(6),g.Y(0)-g.Y(6));c.globalAlpha=1;
  for(n=n0-8;n<=n0+3;n++){dt=t-n*T;x=6+(dt<0?v1:v2)*dt;if(x>0&&x<12)g.linha([[x,.25],[x,5.75]],dt<0?'accent':'div',3)}
  var fl=(t%T)<.1;g.linha([[6,0],[6,6]],fl?'grad':'ink',fl?5:2,fl?[]:[6,5]);
  g.texto(.2,6.05,'meio 1:  v = 6 m/s','accent',14,0,-2);g.texto(6.2,6.05,'meio 2:  v = '+fmt(v2,0)+' m/s','div',14,0,-2);
  if(rot!==false){
    g.seta(1.5,-.25,4.5,-.25,'accent',2);g.seta(4.5,-.25,1.5,-.25,'accent',2);g.texto(1.5,-.25,'λ₁ = 3,0 m','accent',13,20,18);
    g.seta(7,-.25,7+v2/2,-.25,'div',2);g.seta(7+v2/2,-.25,7,-.25,'div',2);g.texto(7,-.25,'λ₂ = '+fmt(v2/2,1)+' m','div',13,4,18)}
}
var JR=[0,12,-1,6.6];
function leRefr(st){var n=Math.floor((st.t%10)/.5);return[['tempo',fmt(st.t%10,1)+' s'],['cristas que chegaram na fronteira',n],['cristas que saíram',n]]}

/* ---------- difração ---------- */
function figDif(g){
  var a=g.st.v.a,lam=1.5,ph=(g.st.t*1.2)%lam,n,d,i,ps,q,th=Math.min(PI/2,Math.asin(Math.min(1,lam/a))),c=g.c;
  for(n=0;n<5;n++){
    g.linha([[-(lam-ph)-n*lam,-4],[-(lam-ph)-n*lam,4]],'accent',2.5);
    d=ph+n*lam;ps=[];
    for(i=0;i<=24;i++){q=th*(1-i/24);ps.push([d*Math.cos(q),a/2+d*Math.sin(q)])}
    for(i=0;i<=24;i++){q=th*i/24;ps.push([d*Math.cos(q),-a/2-d*Math.sin(q)])}
    c.globalAlpha=Math.max(.25,1-d/9);g.linha(ps,'div',2.5);c.globalAlpha=1;
  }
  g.linha([[0,a/2],[0,4.3]],'grad',8);g.linha([[0,-a/2],[0,-4.3]],'grad',8);
  g.seta(-5.6,3.6,-3.6,3.6,'accent',2.5);g.texto(-5.6,3.6,'onda chegando','accent',13,0,-10);
  g.texto(.3,-3.8,'abertura = '+fmt(a,1)+' m','grad',14);
}

/* ---------- interferência ---------- */
function figFase(g){
  var fi=g.st.v.fi*PI/180,t=g.st.t,k=2*PI/4,w=2*PI/2.5,
      a=function(x){return Math.sin(k*x-w*t)},b=function(x){return Math.sin(k*x-w*t-fi)};
  g.linha([[0,3.3],[12,3.3]],'line',1,[4,5]);g.linha([[0,.6],[12,.6]],'line',1,[4,5]);g.linha([[0,-3],[12,-3]],'line',1,[4,5]);
  g.curva(function(x){return 3.3+a(x)},'accent',2.5);g.curva(function(x){return .6+b(x)},'div',2.5);
  g.curva(function(x){return -3+a(x)+b(x)},'ink',3.5);
  g.texto(.2,4.75,'onda 1','accent',14);g.texto(.2,2.05,'onda 2','div',14);g.texto(.2,-.75,'soma das duas','ink',14);
}
// duas fontes, caminhos d1 = 6 e d2, ponto P em x = 11, lambda = 2 m, T = 2 s
function ampP(d2){return 2*Math.abs(Math.cos(PI*(d2-6)/2))}
function figCam(g,d2fix){
  var d2=d2fix==null?g.st.v.d2:d2fix,t=g.st.t,k=PI,w=PI,x1=5,x2=11-d2,
      f1=function(x){return 3.3+.8*Math.sin(k*(x-x1)-w*t)},f2=function(x){return .7+.8*Math.sin(k*(x-x2)-w*t)},
      S=function(tau){return .8*(Math.sin(k*6-w*tau)+Math.sin(k*d2-w*tau))},tau=t%4;
  g.linha([[11,-.5],[11,4.6]],'muted',1.5,[4,4]);g.texto(11,4.6,'P','ink',16,8,10);
  g.curva(f1,'accent',2.5,x1,11);g.curva(f2,'div',2.5,x2,11);
  g.ponto(x1,3.3,'accent');g.texto(x1,2.5,'fonte 1:  d₁ = 6,0 m até P','accent',13,-6,20);
  g.ponto(x2,.7,'div');g.texto(x2,-.1,'fonte 2:  d₂ = '+fmt(d2,1)+' m até P','div',13,-6,20);
  g.ponto(11,f1(11),'accent');g.ponto(11,f2(11),'div');
  g.linha([[4,-3.2],[11,-3.2]],'muted',1.5);g.texto(4,-3.2,'tempo','muted',12,-44,4);
  g.curva(function(x){return -3.2+S((x-4)*4/7)},'ink',3,4,11);
  g.ponto(4+tau*7/4,-3.2+S(tau),'ink');
  g.texto(.2,-3.2,'o que P sente','ink',14,0,-34);
}
var ctlT=function(v){return[{k:'t',rot:'tempo',min:0,max:12,passo:.5,v:v,d:1,un:' s'}]};
var JF=[0,16,-2.2,2.6],JX=[0,12,-2.2,2.6];

Licao({
titulo:'Fenômenos ondulatórios',cor:'div',proxima:'03-descricao-matematica.html',
passos:[
{tipo:'escolha',
 fala:'Um pulso para cima chega a uma ponta presa na parede. Como ele volta?',
 fig:{jan:JX,asp:1.7,eixos:false,anima:true,extra:function(g){var st=g.st;
   if(st.fim)figRef(g,'fixa',2+2*(st.t%8));else figRef(g,'fixa',Math.min(9,2+2*(st.t%4.5)),false)}},
 opcoes:['Volta igual, para cima','Volta invertido, para baixo','Não volta, a parede absorve tudo'],certa:1,
 porque:'Extremidade fixa: o pulso reflete e inverte (mudança de fase). As próximas telas mostram de onde vem a inversão.',
 guarda:{nome:'Reflexão',tex:'$$\\text{fixa: inverte}\\qquad\\text{livre: não inverte}$$',nota:'A onda rebate e volta ao meio original, com a mesma velocidade.'}},

{tipo:'meta',rot:'De onde vem · 1',
 dado:'A ponta presa nunca se mexe: na parede, $y=0$ o tempo todo (condição de contorno).',
 fala:'Avance o tempo até a crista do pulso azul chegar à parede. <small>Olhe a soma na ponta em cada instante.</small>',
 fig:{jan:JF,asp:1.7,eixos:false,controles:ctlT(2),extra:function(g){figFant(g,'fixa')},leitura:leFant('fixa')},
 meta:function(st){return st.v.t===6},
 porque:'Na parede chegam $+1{,}00$ do incidente e $-1{,}00$ do reflexo. A soma é zero em todo instante, e só um reflexo invertido consegue isso.'},

{tipo:'deducao',rot:'De onde vem · 2',
 dado:'Ponta presa na parede: $y_{\\text{ponta}}=0$ sempre.',
 fala:'A inversão é a única forma de a ponta ficar parada.',
 fig:{jan:JF,asp:1.7,eixos:false,extra:function(g){figFant(g,'fixa',g.st.n>=3?9:5)}},
 linhas:[
  {eq:'$$\\underbrace{+1{,}00}_{\\text{incidente}}+\\underbrace{(-1{,}00)}_{\\text{reflexo}}=0$$',por:'O que você leu na parede com o slider em $t=6$ s.'},
  {eq:'$$y_{\\text{inc}}+y_{\\text{ref}}=0\\quad\\text{na parede}$$',por:'A corda de verdade é a soma das duas ondas (superposição), e a ponta presa exige soma zero.'},
  {eq:'$$y_{\\text{ref}}=-\\,y_{\\text{inc}}$$',por:'O reflexo tem que ser o incidente de cabeça para baixo: o pulso volta invertido.'},
  {eq:'$$-\\operatorname{sen}\\theta=\\operatorname{sen}(\\theta+\\pi)$$',por:'Para uma onda senoidal, inverter é somar $\\pi$ na fase. Por isso os slides chamam a inversão de mudança de fase.'}],
 guarda:{nome:'Condição de contorno',tex:'$$y_{\\text{ponta fixa}}=0\\ \\Rightarrow\\ y_{\\text{ref}}=-y_{\\text{inc}}$$',nota:'Inverter equivale a uma mudança de fase de $\\pi$.'}},

{tipo:'meta',
 dado:'Agora a ponta é um anel solto numa haste: nada segura a ponta, ela sobe e desce livre.',
 fala:'Ache o instante em que a ponta fica mais alta.',
 fig:{jan:JF,asp:1.7,eixos:false,controles:ctlT(1),extra:function(g){figFant(g,'livre')},leitura:leFant('livre')},
 meta:function(st){return st.v.t===6},
 porque:'Na ponta livre o reflexo vem do mesmo lado: $1{,}00+1{,}00=2{,}00$. A ponta sobe o dobro e o pulso volta sem inverter.'},

{tipo:'escolha',
 dado:'Um pulso para cima foi enviado para a direita. A figura mostra o pulso que voltou.',
 fala:'Como é a extremidade da direita?',g2:true,
 fig:{jan:JX,asp:1.7,eixos:false,extra:function(g){var f=function(x){return -p(x-5)};
   g.linha([[0,0],[10,0]],'line',1,[4,5]);parede(g,g.st.fim?'fixa':'?');g.curva(f,'ink',3,0,10);
   g.seta(5.6,-1.5,4.4,-1.5,'grad',2.5);g.texto(5,-1.5,'refletido','grad',13,-28,22)}},
 opcoes:['Fixa','Livre'],certa:0,
 porque:'Voltou de cabeça para baixo: só a extremidade fixa inverte.'},

{tipo:'escolha',
 dado:'Um pulso anda a $2$ m/s numa corda, reflete na ponta e volta pela mesma corda.',
 fala:'Qual a velocidade do pulso refletido?',g2:true,
 fig:{jan:JX,asp:1.7,eixos:false,anima:true,extra:function(g){figRef(g,'livre',2+2*(g.st.t%8))}},
 opcoes:['$1$ m/s','$2$ m/s','$4$ m/s','Depende da ponta'],certa:1,
 porque:'Na reflexão a onda volta ao meio original, então mantém a velocidade. Quem define a velocidade é o meio.'},

{tipo:'escolha',
 fala:'Frentes de onda passam para um meio onde andam mais devagar. O que é igual dos dois lados?',
 fig:{jan:JR,asp:1.6,eixos:false,anima:true,extra:function(g){figRefr(g,4,g.st.fim)},leitura:function(st){return st.fim?leRefr(st):[]}},
 opcoes:['A velocidade','O comprimento de onda (distância entre cristas)','A frequência (cristas por segundo)'],certa:2,
 porque:'As cristas ficam mais juntas e mais lentas, mas o número de cristas que passa por segundo é o mesmo. Isso é a refração.'},

{tipo:'ver',rot:'De onde vem · 1',
 dado:'$f=2$ Hz: chegam $2$ cristas por segundo na fronteira, uma a cada $0{,}5$ s.',
 fala:'Mude a velocidade no meio 2 e confira os dois contadores. <small>A fronteira pisca a cada crista que cruza.</small>',
 fig:{jan:JR,asp:1.6,eixos:false,anima:true,controles:[{k:'v2',rot:'v no meio 2',min:2,max:6,passo:1,v:4,un:' m/s'}],
  extra:function(g){figRefr(g,g.st.v.v2)},leitura:leRefr}},

{tipo:'deducao',rot:'De onde vem · 2',
 dado:'Meio 1: $v_1=6$ m/s, $\\lambda_1=3$ m. Meio 2: $v_2=4$ m/s. Chegam $2$ cristas por segundo.',
 fala:'Crista não some nem se acumula na fronteira.',
 fig:{jan:JR,asp:1.6,eixos:false,anima:true,extra:function(g){figRefr(g,4,g.st.n>=3)}},
 linhas:[
  {eq:'$$\\underbrace{2\\ \\text{cristas/s}}_{\\text{chegam}}=\\underbrace{2\\ \\text{cristas/s}}_{\\text{saem}}\\ \\Rightarrow\\ f_1=f_2=2\\ \\text{Hz}$$',por:'Os dois contadores andam juntos. Se saíssem menos do que chegam, as cristas se empilhariam na fronteira para sempre.'},
  {eq:'$$T=\\frac{1}{f}=\\frac{1}{2}=0{,}5\\ \\text{s}$$',por:'Sai uma crista a cada $0{,}5$ s, dos dois lados.'},
  {eq:'$$\\lambda_2=v_2\\,T=4\\cdot 0{,}5=2\\ \\text{m}$$',por:'Quando a próxima crista sai, a anterior já andou $v_2T$. Essa distância entre cristas é o comprimento de onda.'},
  {eq:'$$\\frac{\\lambda_1}{v_1}=\\frac{\\lambda_2}{v_2}=T$$',por:'Mesmo $T$ dos dois lados: se $v$ cai, $\\lambda$ cai na mesma proporção. Confira: $3/6=2/4=0{,}5$.'}],
 guarda:{nome:'Refração',tex:'$$f_1=f_2\\qquad\\frac{\\lambda_1}{v_1}=\\frac{\\lambda_2}{v_2}$$',nota:'Muda de meio: mudam $v$ e $\\lambda$, a frequência fica constante.'}},

{tipo:'meta',rot:'Teste a dedução',
 dado:'$f=2$ Hz dos dois lados. Meio 1: $v_1=6$ m/s e $\\lambda_1=3$ m.',
 fala:'Ajuste a velocidade no meio 2 para o comprimento de onda cair pela metade.',
 fig:{jan:JR,asp:1.6,eixos:false,anima:true,controles:[{k:'v2',rot:'v no meio 2',min:2,max:6,passo:1,v:5,un:' m/s'}],
  extra:function(g){figRefr(g,g.st.v.v2)},leitura:function(st){return[['f no meio 2','2 Hz'],['λ₂',fmt(st.v.v2/2,1)+' m']]}},
 meta:function(st){return st.v.v2===3},
 porque:'Metade da velocidade, metade do comprimento de onda, mesma frequência.',
 conta:'$$\\lambda_2=v_2\\,T=3\\cdot 0{,}5=1{,}5\\ \\text{m}=\\frac{\\lambda_1}{2}$$'},

{tipo:'numero',rot:'Na prova',
 dado:'Uma onda com $f=5$ Hz e $\\lambda_1=4$ m passa para um meio onde a velocidade é a metade. Use $v=\\lambda f$.',
 fala:'Qual o comprimento de onda no segundo meio?',
 fig:{jan:JR,asp:1.6,eixos:false,anima:true,extra:function(g){figRefr(g,3,false)}},
 resposta:2,un:'m',
 porque:'A frequência não muda na refração, então $\\lambda$ cai junto com $v$.',
 conta:'$$v_1=\\lambda_1 f=4\\cdot5=20\\ \\text{m/s}\\qquad v_2=\\frac{20}{2}=10\\ \\text{m/s}$$$$\\lambda_2=\\frac{v_2}{f}=\\frac{10}{\\underbrace{5}_{f\\ \\text{não muda}}}=2\\ \\text{m}$$'},

{tipo:'escolha',rot:'Na prova',
 dado:'A luz passa do ar para o vidro e fica mais lenta.',
 fala:'O que acontece com a frequência e com o comprimento de onda?',
 fig:{jan:JR,asp:1.6,eixos:false,anima:true,extra:function(g){figRefr(g,4,g.st.fim)}},
 opcoes:['$f$ diminui, $\\lambda$ fica igual','$f$ fica igual, $\\lambda$ diminui','$f$ e $\\lambda$ diminuem','$f$ fica igual, $\\lambda$ aumenta'],certa:1,
 porque:'A frequência é imposta pela fonte e atravessa a fronteira intacta. Com $v$ menor, as cristas ficam mais próximas.'},

{tipo:'meta',
 fala:'Uma onda reta chega a uma parede com uma abertura. Feche a abertura até a onda se espalhar para todos os lados.',
 fig:{jan:[-6,6,-4.2,4.2],asp:1.43,eixos:false,anima:true,
  controles:[{k:'a',rot:'abertura',min:1.5,max:7.5,passo:1.5,v:6,d:1,un:' m'}],extra:figDif,
  leitura:function(st){return[['comprimento de onda λ','1,5 m'],['abertura ÷ λ',fmt(st.v.a/1.5,0)]]}},
 meta:function(st){return st.v.a<=1.5},
 porque:'Isso é difração: a onda se curva e se espalha ao passar por uma abertura ou contornar um obstáculo. Fica mais forte quando a abertura tem tamanho próximo de $\\lambda$.',
 guarda:{nome:'Difração',tex:'$$\\text{abertura}\\sim\\lambda\\ \\Rightarrow\\ \\text{espalha muito}$$',nota:'Curvatura ou espalhamento das ondas ao passarem por um obstáculo ou por uma abertura.'}},

{tipo:'escolha',rot:'Na prova · aplicação aos projetos (slides)',
 dado:'Numa fábrica, o sinal de rádio de um sensor chega a um receptor escondido atrás de um tanque de aço, sem linha de visão.',
 fala:'Que fenômeno permite ao sinal contornar o tanque?',g2:true,
 fig:{jan:[-6,6,-4.2,4.2],asp:1.43,eixos:false,anima:true,controles:[{k:'a',rot:'abertura',min:1.5,max:7.5,passo:1.5,v:3,d:1,un:' m'}],extra:figDif},
 opcoes:['Refração','Reflexão','Difração','Interferência'],certa:2,
 porque:'Contornar obstáculo ou espalhar depois de uma abertura é difração. Refração é trocar de meio, reflexão é rebater.'},

{tipo:'meta',
 dado:'Duas ondas iguais no mesmo lugar: o resultado é a soma dos deslocamentos, ponto a ponto.',
 fala:'Atrase a onda 2 até a soma desaparecer.',
 fig:{jan:[0,12,-5.2,5.2],asp:1.35,eixos:false,anima:true,
  controles:[{k:'fi',rot:'defasagem',min:0,max:360,passo:30,v:60,un:'°'}],extra:figFase,
  leitura:function(st){return[['atraso em ciclos',fmt(st.v.fi/360,2)],['amplitude da soma',fmt(2*Math.abs(Math.cos(st.v.fi*PI/360)),2)]]}},
 meta:function(st){return st.v.fi===180},
 porque:'Com meio ciclo de atraso ($180^\\circ$), crista cai em cima de vale e as duas se cancelam: interferência destrutiva. Com $0^\\circ$ ou $360^\\circ$, crista com crista: construtiva.',
 guarda:{nome:'Interferência (superposição)',tex:'$$y=y_1+y_2$$',nota:'Soma algébrica dos deslocamentos. Construtiva: amplitudes se somam. Destrutiva: se cancelam.'}},

{tipo:'meta',rot:'De onde vem · 1',
 dado:'Duas fontes vibram juntas, $\\lambda=2$ m. A onda 1 anda $d_1=6$ m até $P$. A onda 2 anda $d_2$.',
 fala:'Afaste a fonte 2 até o ponto $P$ ficar parado.',
 fig:{jan:[0,12,-5.2,5.2],asp:1.35,eixos:false,anima:true,
  controles:[{k:'d2',rot:'d₂',min:6,max:10,passo:.5,v:8,d:1,un:' m'}],extra:function(g){figCam(g)},
  leitura:function(st){var D=st.v.d2-6;return[['diferença de caminho d₂ − d₁',fmt(D,1)+' m'],['em comprimentos de onda',fmt(D/2,2)+' λ'],['amplitude em P',fmt(.8*ampP(st.v.d2),2)]]}},
 meta:function(st){return ampP(st.v.d2)<.01},
 porque:'A onda 2 andou meio comprimento de onda a mais (ou um e meio) e chegou meio ciclo atrasada: crista com vale.'},

{tipo:'deducao',rot:'De onde vem · 2',
 dado:'Fontes em fase, $\\lambda=2$ m, $d_1=6$ m.',
 fala:'O atraso da onda 2 é a diferença de caminho medida em comprimentos de onda.',
 fig:{jan:[0,12,-5.2,5.2],asp:1.35,eixos:false,anima:true,extra:function(g){figCam(g,g.st.n>=3?7:8)}},
 linhas:[
  {eq:'$$\\Delta=d_2-d_1=8-6=2\\ \\text{m}=1\\,\\lambda$$',por:'Posição inicial do slider. A onda 2 chega atrasada exatamente um ciclo inteiro: crista com crista, amplitude dobrada.'},
  {eq:'$$\\Delta=n\\,\\lambda\\quad(n=0,1,2,\\dots)\\ \\Rightarrow\\ \\text{construtiva}$$',por:'Atrasar um número inteiro de ciclos não muda nada: o seno se repete.'},
  {eq:'$$\\Delta=7-6=1\\ \\text{m}=\\tfrac12\\,\\lambda$$',por:'Um dos pontos em que $P$ ficou parado ($d_2=7$ m). Meio ciclo de atraso: crista com vale.'},
  {eq:'$$\\Delta=\\left(n+\\tfrac12\\right)\\lambda\\ \\Rightarrow\\ \\text{destrutiva}$$',por:'Meio ciclo, um e meio, dois e meio: sempre sobra meio ciclo de atraso.'}],
 guarda:{nome:'Diferença de caminho',tex:'$$\\Delta=n\\lambda$$$$\\Delta=\\left(n+\\tfrac12\\right)\\lambda$$',nota:'Primeira: construtiva. Segunda: destrutiva. $\\Delta=d_2-d_1$ é a diferença de caminho, com fontes em fase e $n=0,1,2,\\dots$'}},

{tipo:'escolha',rot:'Na prova',
 dado:'Duas antenas em fase emitem com $\\lambda=4$ m. Um receptor está a $10$ m de uma e a $16$ m da outra.',
 fala:'Como é a interferência no receptor?',g2:true,
 opcoes:['Construtiva','Destrutiva'],certa:1,
 porque:'Sobra meio comprimento de onda: uma onda chega meio ciclo atrasada em relação à outra.',
 conta:'$$\\Delta=16-10=6\\ \\text{m}\\qquad\\frac{\\Delta}{\\lambda}=\\frac{6}{4}=1{,}5=1+\\tfrac12$$'},

{tipo:'escolha',rot:'Na prova',
 dado:'Duas ondas de mesma amplitude $y_m$ se encontram em interferência totalmente construtiva.',
 fala:'Qual a amplitude da onda resultante?',g2:true,
 fig:{jan:[0,12,-5.2,5.2],asp:1.35,eixos:false,anima:true,controles:[{k:'fi',rot:'defasagem',min:0,max:360,passo:30,v:0,un:'°'}],extra:figFase},
 opcoes:['$0$','$y_m$','$2\\,y_m$','$y_m^2$'],certa:2,
 porque:'A resultante é a soma algébrica dos deslocamentos. Na destrutiva seria $y_m-y_m=0$.',
 conta:'$$y_m+y_m=2\\,y_m$$'},

{tipo:'escolha',rot:'Sem olhar o caderno',
 fala:'Um pulso para cima reflete numa extremidade livre. Como ele volta?',
 opcoes:['Para cima, sem inverter','Para baixo, invertido','Não volta'],certa:0,
 porque:'Só a extremidade fixa inverte. Na livre a ponta sobe junto e devolve o pulso do mesmo lado.'},

{tipo:'escolha',rot:'Sem olhar o caderno',
 fala:'Na refração, qual grandeza permanece constante?',g2:true,
 opcoes:['Velocidade','Comprimento de onda','Frequência','Nenhuma'],certa:2,
 porque:'Cristas que chegam por segundo = cristas que saem por segundo. Velocidade e comprimento de onda mudam juntos.'},

{tipo:'escolha',rot:'Sem olhar o caderno',
 dado:'Fontes em fase, $\\lambda=0{,}5$ m. Distâncias até o ponto: $d_1=3$ m e $d_2=4$ m.',
 fala:'Que interferência acontece nesse ponto?',g2:true,
 opcoes:['Construtiva','Destrutiva'],certa:0,
 porque:'A diferença de caminho é um número inteiro de comprimentos de onda.',
 conta:'$$\\Delta=4-3=1\\ \\text{m}\\qquad\\frac{\\Delta}{\\lambda}=\\frac{1}{0{,}5}=2\\ \\text{(inteiro)}$$'},

{tipo:'escolha',rot:'Sem olhar o caderno',
 fala:'Você ouve alguém falando do outro lado de uma porta entreaberta, sem ver a pessoa. Que fenômeno espalha o som depois da fresta?',g2:true,
 opcoes:['Difração','Refração','Interferência','Reflexão'],certa:0,
 porque:'Espalhamento da onda ao passar por uma abertura: difração.'}
]});
})();

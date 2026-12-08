// Sem07 · Lição 3 · Descrição matemática da onda
(function(){
var PI=Math.PI;
function dseta(g,x0,y0,x1,y1,cor,w){g.seta(x0,y0,x1,y1,cor,w||2);g.seta(x1,y1,x0,y0,cor,w||2)}
function regua(g,y,x0,x1,un,cada,h){h=h||.22;for(var i=x0;i<=x1;i++){g.linha([[i,y],[i,y-h]],'muted',1.5);
  if((i-x0)%(cada||2)===0)g.texto(i,y-h,i+(un||''),'muted',12,-8,16)}g.linha([[x0,y],[x1,y]],'muted',1.5)}

// onda progressiva com sliders (ym, lam, f) ou valores fixos. vfix: velocidade imposta pelo meio (lam = v/f)
function figLivre(g,o){
  var st=g.st,v=st.v,ym=o.ym||v.ym,f=o.f||v.f,lam=o.vfix?o.vfix/f:(o.lam||v.lam);
  st.ph=(st.ph||0)+2*PI*f*(st.t-(st.lt||0));st.lt=st.t;
  var y=function(x){return ym*Math.sin(2*PI*x/lam-st.ph)};
  g.linha([[0,0],[12,0]],'line',1,[4,5]);
  g.linha([[6,-ym],[6,ym]],'grad',2,[4,4]);
  g.curva(y,'ink',3);g.ponto(6,y(6),'grad');
  dseta(g,1,2.5,1+lam,2.5,'accent');g.texto(1,2.5,'λ = '+fmt(lam,1)+' m','accent',13,10,-9);
  dseta(g,11.2,0,11.2,ym,'div');g.texto(11.2,ym,'amplitude','div',13,-66,-8);
  g.seta(1,-2.5,3,-2.5,'ink',2.5);g.texto(3,-2.5,'v = '+fmt(lam*f,1)+' m/s','ink',13,10,5);
}
// deslocamento de UM ponto ao longo do tempo
function figT(g){
  var T=g.st.v.T,c=g.c;
  c.fillStyle=g.T.accent;c.globalAlpha=.13;c.fillRect(g.X(0),g.Y(1.2),g.X(1)-g.X(0),g.Y(-1.2)-g.Y(1.2));c.globalAlpha=1;
  g.linha([[0,0],[2.05,0]],'line',1,[4,5]);g.linha([[0,-1.35],[0,1.5]],'muted',1.5);g.linha([[0,-1.35],[2.05,-1.35]],'muted',1.5);
  [0,.5,1,1.5,2].forEach(function(k){g.linha([[k,-1.35],[k,-1.45]],'muted',1.5);g.texto(k,-1.45,fmt(k,1)+' s','muted',12,-14,16)});
  g.curva(function(t){return Math.sin(2*PI*t/T)},'ink',3,0,2);
  dseta(g,0,1.38,T,1.38,'grad');g.texto(T/2,1.38,'T','grad',16,-5,-9);
  g.texto(1,1.75,'janela de 1 segundo','accent',13,-128,0);
  g.texto(0,1.75,'y do ponto','muted',12,-4,0);
}
// cronômetro + régua: lambda = 4 m, T = 2 s, crista sai de x = 2
function figCron(g,t){
  var k=PI/2,w=PI,y=function(x){return Math.cos(k*(x-2)-w*t)},xc=2+2*t,c=g.c;
  g.linha([[0,0],[12,0]],'line',1,[4,5]);g.linha([[2,-1],[2,1]],'grad',2,[4,4]);
  g.curva(y,'ink',3,0,12);regua(g,-1.6,0,12,' m',2);
  g.linha([[2,1],[2,1.8]],'accent',1.5,[3,3]);
  if(xc<=12){g.linha([[xc,1],[xc,1.8]],'accent',1.5,[3,3]);g.ponto(xc,1,'accent')}
  if(t>.2)g.seta(2,1.65,Math.min(xc,12),1.65,'accent',2.5);
  g.texto(2,1.65,'crista andou '+fmt(2*t,1)+' m','accent',14,4,-11);
  g.ponto(2,y(2),'grad');
  var cx=g.X(10.9),cy=g.Y(2.45),r=17;c.strokeStyle=g.T.ink;c.lineWidth=2.5;c.beginPath();c.arc(cx,cy,r,0,7);c.stroke();
  c.beginPath();c.moveTo(cx,cy);c.lineTo(cx+r*.8*Math.sin(w*t),cy-r*.8*Math.cos(w*t));c.stroke();
  g.texto(10.9,2.45,fmt(t,2)+' s','ink',14,-80,5);
}
// foto da onda: y = sen(0,5π x + fi)
function figFoto(g,o){
  var fi=o.fi||0,y=function(x){return Math.sin(PI*x/2+fi)},un=o.eixo==='t'?' s':' m';
  g.linha([[0,0],[8.3,0]],'line',1,[4,5]);g.linha([[0,-1.3],[0,1.5]],'muted',1.5);
  regua(g,-1.3,0,8,un,2,.12);
  g.curva(y,'ink',3,0,8);
  if(o.rep){dseta(g,0,1.35,4,1.35,'accent');g.texto(2,1.35,o.rep,'accent',14,-60,-10)}
  if(o.x!=null){g.linha([[o.x,-1.3],[o.x,y(o.x)]],'grad',1.5,[3,3]);g.ponto(0,y(0),'muted');g.ponto(o.x,y(o.x),'grad')}
  if(o.zero){g.ponto(0,y(0),'grad');g.texto(0,y(0),'y(0,0)','grad',13,12,22)}
}
// seguir uma crista. s = +1: sen(kx - wt), anda para +x. s = -1: sen(kx + wt), anda para -x
function figCrista(g,t,s){
  var k=PI/2,w=PI,y=function(x){return Math.sin(k*x-s*w*t)},xc=s>0?1+2*t:9-2*t;
  g.linha([[0,0],[12,0]],'line',1,[4,5]);
  g.curva(y,'ink',3,0,12);regua(g,-1.6,0,12,' m',2);
  g.linha([[xc,-1.6],[xc,1]],'grad',1.5,[3,3]);g.ponto(xc,1,'grad');
  g.seta(xc-.7*s,1.7,xc+.7*s,1.7,'grad',2.5);g.texto(xc,1.7,'crista','grad',14,-20,-11);
  g.texto(.2,2.6,s>0?'y = sen(kx − ωt)':'y = sen(kx + ωt)','ink',15);
}
// Atividade 3: y = 6,0 sen(0,020π x + 4,0π t), cm e s. Câmera lenta 4x.
function uA3(st){return 24*PI*Math.cos(.02*PI*125+4*PI*st.t*.25)}
function figA3(g,o){
  var tt=g.st.t*.25,y=function(x){return 6*Math.sin(.02*PI*x+4*PI*tt)},i;
  g.linha([[0,0],[250,0]],'line',1,[4,5]);
  g.linha([[0,-8.4],[250,-8.4]],'muted',1.5);
  for(i=0;i<=250;i+=50){g.linha([[i,-8.4],[i,-9]],'muted',1.5);g.texto(i,-9,i+(i===250?' cm':''),'muted',12,i===250?-22:-6,16)}
  if(o.amp){g.linha([[0,6],[250,6]],'div',1.5,[5,5]);g.linha([[0,-6],[250,-6]],'div',1.5,[5,5]);
    g.texto(4,6,'+6,0 cm','div',13,0,-6);g.texto(4,-6,'−6,0 cm','div',13,0,16)}
  g.curva(y,'ink',3,0,250);
  if(o.lam){dseta(g,50,9.6,150,9.6,'accent');g.texto(100,9.6,'λ = 100 cm','accent',13,-36,-9)}
  if(o.sent){g.seta(240,9.6,190,9.6,'grad',3);g.texto(190,9.6,'onda','grad',13,14,-9)}
  if(o.part){var u=uA3(g.st);g.linha([[125,-6],[125,6]],'grad',1.5,[4,4]);
    if(Math.abs(u)>6)g.seta(125,y(125),125,y(125)+u/75.4*3.5,'bad',3);g.ponto(125,y(125),'grad');
    g.texto(125,-6,'partícula','grad',13,8,-2)}
  g.texto(0,10.6,'câmera lenta 4×','muted',12,0,0);
}
var JA=[-10,264,-11.5,12],J1=[0,12,-3,3],JC=[-.5,12.6,-2.6,3],JFo=[-.4,8.5,-1.9,2];
var EQ3='$y(x,t)=6{,}0\\operatorname{sen}(0{,}020\\pi x+4{,}0\\pi t)$, com $x$ e $y$ em cm e $t$ em s';
var EQS='$y(x,t)=0{,}5\\operatorname{sen}(\\pi x-10\\pi t)$, com $x$ e $y$ em m e $t$ em s';
var MOLDE='<br>Molde: $y_m\\operatorname{sen}(kx\\pm\\omega t)$';
function a3(o){return{jan:JA,asp:1.6,eixos:false,anima:true,extra:function(g){figA3(g,g.st.fim?o:{})}}}

Licao({
titulo:'Descrição matemática da onda',cor:'grad',proxima:'04-eletromagneticas.html',
passos:[
{tipo:'ver',
 fala:'Mexa nos três controles e veja o que cada um muda. <small>O ponto laranja é um pedaço da corda: ele só sobe e desce.</small>',
 fig:{jan:J1,asp:1.6,eixos:false,anima:true,
  controles:[{k:'ym',rot:'amplitude',min:.5,max:2,passo:.5,v:1,d:1,un:' m'},{k:'lam',rot:'λ',min:2,max:6,passo:1,v:4,un:' m'},{k:'f',rot:'frequência',min:.25,max:1,passo:.25,v:.5,d:2,un:' Hz'}],
  extra:function(g){figLivre(g,{})},
  leitura:function(st){return[['período T',fmt(1/st.v.f,2)+' s'],['velocidade da onda',fmt(st.v.lam*st.v.f,2)+' m/s']]}}},

{tipo:'meta',rot:'De onde vem · f = 1/T',
 dado:'O gráfico mostra a altura de UM ponto da corda ao longo do tempo. $T$ é o tempo de uma oscilação completa.',
 fala:'Ajuste o período para caberem 4 oscilações em 1 segundo.',
 fig:{jan:[-.14,2.14,-1.9,2],asp:1.6,eixos:false,controles:[{k:'T',rot:'período T',min:.25,max:1,passo:.25,v:.5,d:2,un:' s'}],extra:figT,
  leitura:function(st){return[['oscilações em 1 s',fmt(1/st.v.T,2)]]}},
 meta:function(st){return st.v.T===.25},
 porque:'Se cada oscilação gasta $T$ segundos, em 1 segundo cabem $1/T$ oscilações. Esse número é a frequência.',
 conta:'$$f=\\frac{1}{T}=\\frac{1}{0{,}25\\ \\text{s}}=4\\ \\text{Hz}$$',
 guarda:{nome:'Frequência e período',tex:'$$f=\\frac{1}{T}$$',nota:'$T$: tempo de uma oscilação (s). $f$: oscilações por segundo (Hz). $\\lambda$: distância de uma oscilação completa (m). $y_m$: amplitude, deslocamento máximo.'}},

{tipo:'escolha',
 fala:'Enquanto o ponto laranja faz UMA oscilação completa, quanto a crista azul anda?',
 fig:{jan:JC,asp:1.6,eixos:false,anima:true,extra:function(g){figCron(g,g.st.t%4)}},
 opcoes:['Meio comprimento de onda','Exatamente um comprimento de onda','Depende da amplitude'],certa:1,
 porque:'Quando o ponto volta ao topo, é a crista de trás que chegou nele. A da frente já está um $\\lambda$ adiante.'},

{tipo:'meta',rot:'De onde vem · 1',
 dado:'Onda com $\\lambda=4$ m e $T=2$ s. O ponteiro do cronômetro dá uma volta por período.',
 fala:'Avance o cronômetro até o ponto laranja completar exatamente uma oscilação.',
 fig:{jan:JC,asp:1.6,eixos:false,controles:[{k:'t',rot:'cronômetro',min:0,max:3,passo:.25,v:0,d:2,un:' s'}],
  extra:function(g){figCron(g,g.st.v.t)},
  leitura:function(st){return[['oscilações do ponto',fmt(st.v.t/2,3)],['régua: crista andou',fmt(2*st.v.t,1)+' m']]}},
 meta:function(st){return st.v.t===2},
 porque:'Em um período ($2$ s) a crista andou exatamente um comprimento de onda ($4$ m).'},

{tipo:'deducao',rot:'De onde vem · 2',
 dado:'Cronômetro: $2$ s (um período). Régua: a crista andou $4$ m (um comprimento de onda).',
 fala:'Velocidade é distância sobre tempo, com os números que você mediu.',
 fig:{jan:JC,asp:1.6,eixos:false,extra:function(g){figCron(g,2)}},
 linhas:[
  {eq:'$$v=\\frac{\\Delta x}{\\Delta t}=\\frac{4\\ \\text{m}}{2\\ \\text{s}}=2\\ \\text{m/s}$$',por:'Régua dividida por cronômetro.'},
  {eq:'$$v=\\frac{\\lambda}{T}$$',por:'Os $4$ m são um comprimento de onda e os $2$ s são um período. Vale para qualquer onda.'},
  {eq:'$$v=\\lambda\\cdot\\frac{1}{T}=\\lambda f$$',por:'Porque $f=1/T$. Confira: $4\\cdot0{,}5=2$ m/s.'}],
 guarda:{nome:'Velocidade da onda',tex:'$$v=\\frac{\\lambda}{T}=\\lambda f$$',nota:'Em um período a onda anda um comprimento de onda. O valor de $v$ é determinado pelo meio.'}},

{tipo:'escolha',
 dado:'Mesma corda, $v=4$ m/s. Você balança a ponta com $f=0{,}5$ Hz e depois dobra para $f=1$ Hz.',
 fala:'O que acontece ao dobrar a frequência?',
 fig:{jan:J1,asp:1.6,eixos:false,anima:true,controles:[{k:'f',rot:'frequência',min:.5,max:2,passo:.5,v:.5,d:1,un:' Hz'}],
  extra:function(g){figLivre(g,{ym:1,vfix:4})},leitura:function(st){return[['v (a corda é a mesma)','4,0 m/s'],['λ',fmt(4/st.v.f,2)+' m']]}},
 opcoes:['A velocidade dobra','O comprimento de onda cai pela metade','O comprimento de onda dobra'],certa:1,
 porque:'A velocidade é determinada pelas propriedades do meio. Com $v$ travado, dobrar $f$ obriga $\\lambda$ a cair pela metade.',
 conta:'$$\\lambda=\\frac{v}{f}:\\qquad\\frac{4}{0{,}5}=8\\ \\text{m}\\quad\\longrightarrow\\quad\\frac{4}{1}=4\\ \\text{m}$$'},

{tipo:'meta',rot:'De onde vem · k',
 dado:'Foto da onda: $y=\\operatorname{sen}(kx)$ com $k=0{,}5\\pi$ rad/m. O número dentro do seno é a fase.',
 fala:'Ande com o ponto até a onda voltar, pela primeira vez, ao mesmo estado de $x=0$.',
 fig:{jan:JFo,asp:1.6,eixos:false,controles:[{k:'x',rot:'x',min:0,max:8,passo:.5,v:1,d:1,un:' m'}],
  extra:function(g){figFoto(g,{x:g.st.v.x,rep:g.st.fim?'λ = 4 m':null})},
  leitura:function(st){return[['fase k·x','0,5π × '+fmt(st.v.x,1)+' = '+fmt(st.v.x/2,2)+'π rad'],['y',fmt(Math.sin(PI*st.v.x/2),2)]]}},
 meta:function(st){return st.v.x===4},
 porque:'Em $x=2$ m a altura também é zero, mas a onda está descendo. Ela só se repete de verdade em $x=4$ m, onde a fase vale exatamente $2\\pi$.',
 conta:'$$k\\,x=0{,}5\\pi\\cdot4=2\\pi$$'},

{tipo:'deducao',rot:'De onde vem · k e ω',
 dado:'O seno se repete a cada $2\\pi$. A onda se repete a cada $\\lambda$ no espaço e a cada $T$ no tempo.',
 fala:'Andar um $\\lambda$ tem que somar exatamente $2\\pi$ na fase.',
 fig:{jan:JFo,asp:1.6,eixos:false,extra:function(g){var n=g.st.n;figFoto(g,n>=3?{eixo:'t',rep:'um período T'}:{rep:'λ = 4 m'})}},
 linhas:[
  {eq:'$$\\underbrace{0{,}5\\pi}_{k}\\cdot\\underbrace{4}_{\\lambda}=2\\pi$$',por:'O que você achou: a onda repetiu em $x=4$ m, com fase $2\\pi$.'},
  {eq:'$$k\\,\\lambda=2\\pi\\ \\Rightarrow\\ k=\\frac{2\\pi}{\\lambda}$$',por:'Número de onda angular, em rad/m. Diz quantos radianos de fase cabem em cada metro.'},
  {eq:'$$\\omega\\,T=2\\pi$$',por:'Mesma ideia no tempo: parado num ponto, esperar um período $T$ tem que somar $2\\pi$ na fase.'},
  {eq:'$$\\omega=\\frac{2\\pi}{T}=2\\pi f$$',por:'Frequência angular, em rad/s.'}],
 guarda:{nome:'k e ω',tex:'$$k=\\frac{2\\pi}{\\lambda}\\qquad\\omega=\\frac{2\\pi}{T}=2\\pi f$$',nota:'$k$ em rad/m, $\\omega$ em rad/s. Vêm de: um $\\lambda$ (ou um $T$) soma $2\\pi$ na fase.'}},

{tipo:'meta',rot:'De onde vem · sentido · 1',
 dado:'$y=\\operatorname{sen}(kx-\\omega t)$ com $k=0{,}5\\pi$ rad/m e $\\omega=\\pi$ rad/s. A crista é o ponto onde a fase vale $0{,}5\\pi$.',
 fala:'Avance o tempo até $4$ s e acompanhe a crista. <small>Veja o que acontece com cada pedaço da fase.</small>',
 fig:{jan:JC,asp:1.6,eixos:false,controles:[{k:'t',rot:'tempo',min:0,max:4,passo:.5,v:0,d:1,un:' s'}],
  extra:function(g){figCrista(g,g.st.v.t,1)},
  leitura:function(st){var t=st.v.t,x=1+2*t;return[['crista em x',fmt(x,1)+' m'],['k·x',fmt(x/2,1)+'π'],['ω·t',fmt(t,1)+'π'],['fase k·x − ω·t',fmt(x/2-t,1)+'π']]}},
 meta:function(st){return st.v.t===4},
 porque:'A fase da crista ficou sempre em $0{,}5\\pi$. Como $\\omega t$ cresceu, $kx$ teve que crescer igual: a crista foi para a direita.'},

{tipo:'deducao',rot:'De onde vem · sentido · 2',
 dado:'$k=0{,}5\\pi$ rad/m, $\\omega=\\pi$ rad/s. Seguir uma crista é manter a fase constante.',
 fala:'O sinal dentro do seno decide para onde a crista tem que ir.',
 fig:{jan:JC,asp:1.6,eixos:false,anima:true,extra:function(g){figCrista(g,g.st.t%4,g.st.n>=4?-1:1)}},
 linhas:[
  {eq:'$$\\underbrace{0{,}5\\pi\\cdot9}_{kx\\,=\\,4{,}5\\pi}-\\underbrace{\\pi\\cdot4}_{\\omega t\\,=\\,4\\pi}=0{,}5\\pi$$',por:'Em $t=4$ s a crista estava em $x=9$ m, com a mesma fase $0{,}5\\pi$ que tinha em $t=0$ ($x=1$ m).'},
  {eq:'$$kx-\\omega t=\\text{constante}$$',por:'$t$ cresce, então $\\omega t$ cresce. Para a conta não mudar, $kx$ tem que crescer: $x$ aumenta, a onda vai para $+x$.'},
  {eq:'$$x=\\frac{\\text{const}}{k}+\\frac{\\omega}{k}\\,t\\ \\Rightarrow\\ v=\\frac{\\omega}{k}=\\frac{\\pi}{0{,}5\\pi}=2\\ \\text{m/s}$$',por:'Isolando $x$: a crista anda $\\omega/k$ metros por segundo. Bate com a régua: de $1$ m a $9$ m em $4$ s.'},
  {eq:'$$kx+\\omega t=\\text{constante}\\ \\Rightarrow\\ x=\\frac{\\text{const}}{k}-\\frac{\\omega}{k}\\,t$$',por:'Com sinal de mais, quando $t$ cresce $x$ tem que diminuir: a onda vai para $-x$, com a mesma rapidez $\\omega/k$.'}],
 guarda:{nome:'Sentido e velocidade',tex:'$$v=\\frac{\\omega}{k}$$',nota:'$(kx-\\omega t)$: vai para $+x$. $(kx+\\omega t)$: vai para $-x$. Vem de seguir uma crista: fase constante.'}},

{tipo:'ver',rot:'A equação completa',
 dado:'$y(x,t)=y_m\\operatorname{sen}(kx\\pm\\omega t+\\phi_0)$',
 fala:'Falta só $\\phi_0$, a fase inicial. Gire e veja a foto em $t=0$. <small>Ela só diz em que ponto do ciclo a onda está em $x=0$, $t=0$.</small>',
 fig:{jan:JFo,asp:1.6,eixos:false,controles:[{k:'fi',rot:'φ₀',min:-180,max:180,passo:45,v:0,un:'°'}],
  extra:function(g){figFoto(g,{fi:g.st.v.fi*PI/180,zero:true})},
  leitura:function(st){return[['φ₀',fmt(st.v.fi/180,2)+'π rad'],['y(0,0) = sen φ₀',fmt(Math.sin(st.v.fi*PI/180),2)]]}},
 guarda:{nome:'Onda progressiva',tex:'$$y(x,t)=y_m\\operatorname{sen}(kx\\pm\\omega t+\\phi_0)$$',nota:'$y_m$ amplitude, $k$ número de onda angular, $\\omega$ frequência angular, $\\phi_0$ fase inicial (rad). Sinal $-$: vai para $+x$. Sinal $+$: vai para $-x$.'}},

{tipo:'numero',rot:'Na prova · Atividade 3a dos slides',
 dado:EQ3+MOLDE,
 fala:'Qual a amplitude?',
 fig:a3({amp:1}),resposta:6,un:'cm',
 porque:'A amplitude é o número que multiplica o seno. O seno vai de $-1$ a $1$, então $y$ vai de $-6$ a $6$.',
 conta:'$$y=\\underbrace{6{,}0}_{y_m}\\operatorname{sen}(\\dots)\\ \\Rightarrow\\ y_m=6{,}0\\ \\text{cm}$$'},

{tipo:'numero',rot:'Na prova · Atividade 3a dos slides',
 dado:EQ3+MOLDE,
 fala:'Qual o comprimento de onda, em cm?',
 fig:a3({lam:1}),resposta:100,un:'cm',
 porque:'O número que multiplica $x$ é $k$. A unidade sai em cm porque $x$ está em cm.',
 conta:'$$k=0{,}020\\pi\\ \\text{rad/cm}\\qquad\\lambda=\\frac{2\\pi}{k}=\\frac{2\\pi}{0{,}020\\pi}=\\frac{2}{0{,}020}=100\\ \\text{cm}$$'},

{tipo:'numero',rot:'Na prova · Atividade 3a dos slides',
 dado:EQ3+MOLDE,
 fala:'Qual a frequência?',
 fig:a3({}),resposta:2,un:'Hz',
 porque:'O número que multiplica $t$ é $\\omega$, e $\\omega=2\\pi f$.',
 conta:'$$\\omega=4{,}0\\pi\\ \\text{rad/s}\\qquad f=\\frac{\\omega}{2\\pi}=\\frac{4{,}0\\pi}{2\\pi}=2\\ \\text{Hz}$$'},

{tipo:'numero',rot:'Na prova · mesma equação',
 dado:EQ3+'<br>Já achado: $f=2$ Hz',
 fala:'Qual o período?',
 fig:a3({}),resposta:.5,un:'s',
 porque:'Duas oscilações por segundo, meio segundo para cada uma.',
 conta:'$$T=\\frac{1}{f}=\\frac{1}{2}=0{,}5\\ \\text{s}\\qquad\\text{ou}\\qquad T=\\frac{2\\pi}{\\omega}=\\frac{2\\pi}{4{,}0\\pi}=0{,}5\\ \\text{s}$$'},

{tipo:'numero',rot:'Na prova · Atividade 3b dos slides',
 dado:EQ3+'<br>Já achado: $\\lambda=100$ cm, $f=2$ Hz',
 fala:'Qual a velocidade de propagação, em cm/s?',
 fig:a3({lam:1,sent:1}),resposta:200,un:'cm/s',
 porque:'Um comprimento de onda por período. Em metros: $2{,}0$ m/s.',
 conta:'$$v=\\lambda f=100\\cdot2=200\\ \\text{cm/s}\\qquad\\text{ou}\\qquad v=\\frac{\\omega}{k}=\\frac{4{,}0\\pi}{0{,}020\\pi}=200\\ \\text{cm/s}$$'},

{tipo:'escolha',rot:'Na prova · Atividade 3b dos slides',
 dado:EQ3,
 fala:'Para que lado a onda se propaga?',g2:true,
 fig:a3({sent:1}),
 opcoes:['$+x$ (direita)','$-x$ (esquerda)'],certa:1,
 porque:'Sinal de mais entre $kx$ e $\\omega t$: para a fase ficar constante, $x$ tem que diminuir quando $t$ cresce.'},

{tipo:'ver',rot:'De onde vem · velocidade da partícula · 1',
 dado:EQ3,
 fala:'A onda corre para o lado. A partícula só sobe e desce. <small>Compare as duas velocidades na leitura. A seta vermelha é a velocidade da partícula.</small>',
 fig:{jan:JA,asp:1.6,eixos:false,anima:true,extra:function(g){figA3(g,{part:1,sent:1,amp:1})},
  leitura:function(st){return[['onda (horizontal)','200 cm/s, sempre'],['partícula (vertical) agora',fmt(uA3(st),1)+' cm/s']]}}},

{tipo:'deducao',rot:'De onde vem · velocidade da partícula · 2',
 dado:'$y(x,t)=y_m\\operatorname{sen}(kx+\\omega t)$, com $y_m=6{,}0$ cm e $\\omega=4{,}0\\pi$ rad/s',
 fala:'A velocidade da partícula é o quanto $y$ muda com o tempo, com $x$ parado.',
 fig:{jan:JA,asp:1.6,eixos:false,anima:true,extra:function(g){figA3(g,{part:1,amp:1})}},
 linhas:[
  {eq:'$$v_{\\text{onda}}=200\\ \\text{cm/s (fixa)}\\qquad u_{\\text{partícula}}:\\ \\text{de }-75{,}4\\text{ a }+75{,}4\\ \\text{cm/s}$$',por:'O que a leitura mostrou: são duas velocidades diferentes. Uma é do desenho da onda, a outra é de um pedaço de corda.'},
  {eq:'$$u(x,t)=\\frac{\\partial y}{\\partial t}$$',por:'A partícula não sai do seu $x$. Derivada parcial em $t$: trata $x$ como número.'},
  {eq:'$$u=y_m\\cos(kx+\\omega t)\\cdot\\underbrace{\\omega}_{\\partial(kx+\\omega t)/\\partial t}$$',por:'Regra da cadeia: derivada do seno é cosseno, vezes a derivada do que está dentro em relação a $t$.'},
  {eq:'$$u_m=\\omega\\,y_m$$',por:'O cosseno vale no máximo $1$, então a maior velocidade da partícula é $\\omega y_m$. Não confunda com $v=\\omega/k$.'}],
 guarda:{nome:'Velocidade da partícula',tex:'$$u=\\frac{\\partial y}{\\partial t}\\qquad u_m=\\omega\\,y_m$$',nota:'Transversal (sobe e desce) e varia no tempo. A velocidade da onda é outra coisa: $v=\\omega/k=\\lambda f$.'}},

{tipo:'escolha',rot:'Na prova · Atividade 3c dos slides',
 dado:EQ3,
 fala:'Qual a velocidade transversal máxima de uma partícula da corda?',g2:true,
 fig:{jan:JA,asp:1.6,eixos:false,anima:true,extra:function(g){figA3(g,{part:1})}},
 opcoes:['$200$ cm/s','$24\\pi\\approx75{,}4$ cm/s','$6{,}0$ cm/s','$0{,}12\\pi\\approx0{,}38$ cm/s'],certa:1,
 porque:'Derivar em $t$ faz descer o $\\omega$ (não o $k$). $200$ cm/s é a velocidade da onda, não da partícula.',
 conta:'$$u=\\frac{\\partial y}{\\partial t}=6{,}0\\cos(0{,}020\\pi x+4{,}0\\pi t)\\cdot4{,}0\\pi=24\\pi\\cos(\\dots)$$$$u_m=\\underbrace{4{,}0\\pi}_{\\omega}\\cdot\\underbrace{6{,}0}_{y_m}=24\\pi\\approx75{,}4\\ \\text{cm/s}$$'},

{tipo:'escolha',rot:'Na prova · Atividade 3d dos slides',
 dado:EQ3+'<br>Use $\\operatorname{sen}(0{,}11\\pi)\\approx0{,}34$',
 fala:'Qual o deslocamento em $x=3{,}5$ cm e $t=0{,}26$ s?',g2:true,
 opcoes:['$+2{,}0$ cm','$-2{,}0$ cm','$+6{,}0$ cm','$-6{,}0$ cm'],certa:1,
 porque:'A fase deu um pouco mais que $\\pi$: o seno já passou do zero e está negativo.',
 conta:'$$\\underbrace{0{,}020\\pi\\cdot3{,}5}_{0{,}07\\pi}+\\underbrace{4{,}0\\pi\\cdot0{,}26}_{1{,}04\\pi}=1{,}11\\pi$$$$y=6{,}0\\operatorname{sen}(1{,}11\\pi)=6{,}0\\cdot\\underbrace{\\left(-\\operatorname{sen}0{,}11\\pi\\right)}_{-0{,}34}\\approx-2{,}0\\ \\text{cm}$$'},

{tipo:'deducao',rot:'Na prova · Atividade 4 dos slides',
 dado:'Prove que $y=y_m\\operatorname{sen}(kx-\\omega t)$ satisfaz $\\dfrac{\\partial^2y}{\\partial x^2}=\\dfrac{1}{v^2}\\dfrac{\\partial^2y}{\\partial t^2}$',
 fala:'Derive duas vezes em $x$, duas vezes em $t$, e compare. <small>Nunca parta da igualdade que quer provar.</small>',
 linhas:[
  {eq:'$$\\frac{\\partial y}{\\partial x}=k\\,y_m\\cos(kx-\\omega t)\\quad\\Rightarrow\\quad\\frac{\\partial^2y}{\\partial x^2}=-k^2y_m\\operatorname{sen}(kx-\\omega t)$$',por:'Cada derivada em $x$ faz descer um $k$ (regra da cadeia). Seno vira cosseno, cosseno vira menos seno.'},
  {eq:'$$\\frac{\\partial y}{\\partial t}=-\\omega\\,y_m\\cos(kx-\\omega t)\\quad\\Rightarrow\\quad\\frac{\\partial^2y}{\\partial t^2}=-\\omega^2y_m\\operatorname{sen}(kx-\\omega t)$$',por:'Cada derivada em $t$ faz descer um $-\\omega$, e $(-\\omega)^2=\\omega^2$. O sinal de menos que sobra vem do cosseno virar menos seno.'},
  {eq:'$$\\frac{\\partial^2y/\\partial t^2}{\\partial^2y/\\partial x^2}=\\frac{-\\omega^2y_m\\operatorname{sen}(\\dots)}{-k^2y_m\\operatorname{sen}(\\dots)}=\\left(\\frac{\\omega}{k}\\right)^2=v^2$$',por:'Dividindo uma pela outra, o seno e a amplitude cancelam. Sobra $\\omega/k$, que é a velocidade da onda.'},
  {eq:'$$\\frac{\\partial^2y}{\\partial x^2}=\\frac{1}{v^2}\\frac{\\partial^2y}{\\partial t^2}\\qquad\\text{c.q.d.}$$',por:'Passando $v^2$ para o outro lado. Curvatura no espaço igual a aceleração no tempo dividida por $v^2$.'}],
 guarda:{nome:'Equação geral da onda',tex:'$$\\frac{\\partial^2y}{\\partial x^2}=\\frac{1}{v^2}\\frac{\\partial^2y}{\\partial t^2}$$',nota:'Vale para qualquer onda (som, luz). Liga a curvatura no espaço com a aceleração no tempo.'}},

{tipo:'numero',rot:'Sem olhar o caderno',
 dado:EQS,
 fala:'Qual o comprimento de onda?',
 resposta:2,un:'m',
 porque:'O número que multiplica $x$ é $k$, e um $\\lambda$ soma $2\\pi$ na fase.',
 conta:'$$k=\\pi\\ \\text{rad/m}\\qquad\\lambda=\\frac{2\\pi}{k}=\\frac{2\\pi}{\\pi}=2\\ \\text{m}$$'},

{tipo:'numero',rot:'Sem olhar o caderno',
 dado:EQS,
 fala:'Qual a frequência?',
 resposta:5,un:'Hz',
 porque:'O número que multiplica $t$ é $\\omega=2\\pi f$.',
 conta:'$$\\omega=10\\pi\\ \\text{rad/s}\\qquad f=\\frac{\\omega}{2\\pi}=\\frac{10\\pi}{2\\pi}=5\\ \\text{Hz}$$'},

{tipo:'escolha',rot:'Sem olhar o caderno',
 dado:EQS,
 fala:'Qual a velocidade da onda e para onde ela vai?',g2:true,
 opcoes:['$10$ m/s para $+x$','$10$ m/s para $-x$','$5\\pi$ m/s para $+x$','$0{,}1$ m/s para $+x$'],certa:0,
 porque:'Sinal de menos: vai para $+x$. $5\\pi$ m/s é a velocidade máxima da partícula, não da onda.',
 conta:'$$v=\\frac{\\omega}{k}=\\frac{10\\pi}{\\pi}=10\\ \\text{m/s}\\qquad(\\text{ou }\\lambda f=2\\cdot5)$$'},

{tipo:'escolha',rot:'Sem olhar o caderno',
 dado:EQS,
 fala:'Qual a velocidade transversal máxima de uma partícula do meio?',g2:true,
 opcoes:['$10$ m/s','$0{,}5\\pi$ m/s','$5\\pi\\approx15{,}7$ m/s','$10\\pi$ m/s'],certa:2,
 porque:'Derivando em $t$ desce o $\\omega$, e o cosseno vale no máximo $1$.',
 conta:'$$u_m=\\omega\\,y_m=10\\pi\\cdot0{,}5=5\\pi\\approx15{,}7\\ \\text{m/s}$$'}
]});
})();

// Sem04 · Lição 3 · Rotacional
(function(){
/* ---------- desenho reutilizável ---------- */
// setas de f(u,v) num quadrado do mundo centrado em (cx,cy), meia-largura R. u,v vão de -esc a esc.
function campo(g,f,cx,cy,R,N,cor,esc){
  var c=g.c,pts=[],max=0,i,j,cell=2*R/N;
  for(i=0;i<N;i++)for(j=0;j<N;j++){var u=(i+.5)/N*2-1,v=(j+.5)/N*2-1,w=f(u*esc,v*esc),m=Math.hypot(w[0],w[1]);pts.push([u,v,w,m]);if(m>max)max=m}
  pts.forEach(function(q){var x=cx+q[0]*R,y=cy+q[1]*R;
    if(q[3]<1e-9||!max){g.circ(x,y,1.5,cor,null,cor);return}
    var k=Math.sqrt(q[3]/max),L=cell*(.28+.62*k),ux=q[2][0]/q[3],uy=q[2][1]/q[3];
    c.globalAlpha=.35+.6*k;g.seta(x-ux*L/2,y-uy*L/2,x+ux*L/2,y+uy*L/2,cor,1.5);c.globalAlpha=1});
}
// rodinha de pás: ang positivo = anti-horário. Uma pá é pintada para o giro aparecer.
function rodinha(g,x,y,r,ang,cor){
  var c=g.c,k,col=g.T[cor||'rot'];
  c.save();c.translate(g.X(x),g.Y(y));c.rotate(-ang);c.lineWidth=2.5;c.strokeStyle=col;c.setLineDash([]);
  c.fillStyle=g.T.surface;c.globalAlpha=.9;c.beginPath();c.arc(0,0,r,0,7);c.fill();c.globalAlpha=1;c.stroke();
  for(k=0;k<4;k++){c.rotate(Math.PI/2);c.beginPath();c.moveTo(0,0);c.lineTo(r,0);c.stroke();
    c.fillStyle=k===0?col:g.T.surface;c.beginPath();c.arc(r*.68,0,r*.18,0,7);c.fill();c.stroke()}
  c.restore();
}
// soma o giro de uma rodinha ao longo do tempo (w pode mudar de um quadro para o outro)
function avanca(st,k,w){var a=st['_t'+k]||0,dt=Math.min(.05,Math.max(0,st.t-a));st['_t'+k]=st.t;st[k]=(st[k]||0)+w*dt*.9;return st[k]}
function par(v){return v<0?'('+fmt(v,0)+')':fmt(v,0)}
// rodinha na origem do campo F=(b·y, a·x), com o empurrão em cada uma das quatro pás
function rodaCampo(g,a,b){
  var c=g.c,r=g.X(1)-g.X(0),s=.35;
  campo(g,function(x,y){return[b*y,a*x]},0,0,3,11,'muted',3);
  rodinha(g,0,0,r,avanca(g.st,'w',a-b));
  if(a){g.seta(1,0,1,a*s,'accent',4);g.seta(-1,0,-1,-a*s,'accent',4)}
  if(b){g.seta(0,1,b*s,1,'grad',4);g.seta(0,-1,-b*s,-1,'grad',4)}
  g.texto(1,a*s,'Q = '+fmt(a,0),'accent',15,10,a<0?14:0);
  c.textAlign='right';g.texto(-1,-a*s,'Q = '+fmt(-a,0),'accent',15,-10,a<0?0:14);
  c.textAlign='center';g.texto(b*s,1,'P = '+fmt(b,0),'grad',15,0,-12);g.texto(-b*s,-1,'P = '+fmt(-b,0),'grad',15,0,24);
  c.textAlign='start';
}
// determinante do rotacional. tampa = coluna coberta (0 i, 1 j, 2 k) ou null. leg = legenda embaixo.
function matriz(g,ult,tampa,leg,legCor){
  var c=g.c,M=[['i','j','k'],['∂/∂x','∂/∂y','∂/∂z'],ult],r,k;
  g.linha([[.06,2.95],[.06,.05]],'ink',3);g.linha([[2.94,2.95],[2.94,.05]],'ink',3);
  if(tampa!=null){
    var cs=[0,1,2].filter(function(q){return q!==tampa}),a=cs[0],b=cs[1];
    c.globalAlpha=.1;c.fillStyle=g.T.muted;c.fillRect(g.X(tampa+.08),g.Y(2.9),g.X(tampa+.92)-g.X(tampa+.08),g.Y(.1)-g.Y(2.9));
    c.globalAlpha=.4;c.lineCap='round';
    g.linha([[a+.5,1.5],[b+.5,.5]],'accent',9);g.linha([[b+.5,1.5],[a+.5,.5]],'grad',9);
    c.globalAlpha=1;
  }
  c.textAlign='center';
  for(r=0;r<3;r++)for(k=0;k<3;k++){
    var cor='ink';
    if(tampa!=null){if(r===0)cor=k===tampa?'rot':'line';else if(k===tampa)cor='line'}
    g.texto(k+.5,2.5-r,M[r][k],cor,r===0?32:26,0,9);
  }
  if(leg)g.texto(1.5,-.3,leg,legCor||'muted',20,0,6);
  c.textAlign='start';
}

/* ---------- campos ---------- */
var giro=function(x,y){return[-y,x]}, cis=function(x,y){return[y,0]}, rio=function(x,y){return[9-y*y,0]};
var A7=['xz','xyz','−y²'], XIS='azul menos âmbar';

Licao({
titulo:'Rotacional',cor:'rot',proxima:'04-conservativos.html',
passos:[
{tipo:'ver',
 fala:'Solte uma rodinha de pás na água. <small>Arraste para qualquer lugar. Ela gira igual em todo ponto, não só no centro do redemoinho.</small>',
 fig:{f:giro,N:11,fColor:'muted',ponto:[1.5,1],arrasta:true,pCor:'rot',anima:true,
  extra:function(g){var p=g.st.p;rodinha(g,p[0],p[1],g.W*.075,avanca(g.st,'w',2))},
  leitura:function(){return[['giro da rodinha','2,0 (anti-horário)']]}}},

{tipo:'escolha',
 dado:'$\\vec F=(y,\\ 0)$: rio reto, mais rápido em cima',
 fala:'Nenhuma seta faz curva. A rodinha gira?',
 fig:{jan:[-3,3,0,6],eixos:false,f:cis,N:9,fColor:'muted',anima:true,
  extra:function(g){var f=g.st.fim;rodinha(g,0,3,g.X(1)-g.X(0),f?avanca(g.st,'w',-1):0);
    if(f){g.seta(0,4,4*.45,4,'grad',5);g.seta(0,2,2*.45,2,'grad',5);
      g.texto(4*.45,4,'empurrão 4','grad',15,8,5);g.texto(2*.45,2,'empurrão 2','grad',15,8,5)}}},
 opcoes:['Não gira: as setas são retas e paralelas','Gira no sentido horário','Gira no sentido anti-horário'],certa:1,
 porque:'A pá de cima leva empurrão maior que a de baixo. Rotacional mede giro local, não curva das setas.'},

{tipo:'ver',rot:'De onde vem · 1',
 dado:'$\\vec F=(P,\\,Q)$ com $\\dfrac{\\partial Q}{\\partial x}$ e $\\dfrac{\\partial P}{\\partial y}$ nos sliders',
 fala:'Quatro pás, quatro empurrões. <small>Setas azuis ($Q$, pás laterais) giram no anti-horário. Setas âmbar ($P$, pás de cima e de baixo) giram no horário. Mexa nos dois.</small>',
 fig:{anima:true,controles:[{k:'a',rot:'∂Q/∂x',min:-3,max:3,passo:1,v:3},{k:'b',rot:'∂P/∂y',min:-3,max:3,passo:1,v:1}],
  extra:function(g){rodaCampo(g,g.st.v.a,g.st.v.b)},
  leitura:function(st){var a=st.v.a,b=st.v.b;return[['laterais, anti-horário',fmt(a,0)],['cima e baixo, horário',fmt(b,0)],['giro = '+par(a)+' − '+par(b),fmt(a-b,0)]]}}},

{tipo:'deducao',rot:'De onde vem · 2',
 dado:'$\\vec F=(P,\\,Q)=(y,\\ 3x)\\qquad\\dfrac{\\partial Q}{\\partial x}=3\\qquad\\dfrac{\\partial P}{\\partial y}=1$',
 fala:'A mesma subtração, agora em símbolos.',
 fig:{anima:true,extra:function(g){var n=g.st.n;rodaCampo(g,3,1);
   if(n>=2&&n<4){g.linha([[-1,0],[1,0]],'ink',2,[6,5]);g.texto(0,0,'2r','ink',16,14,-8)}
   if(n>=4)g.texto(-2.85,2.6,'⊙ eixo z: sai da tela','rot',17)}},
 linhas:[
  {eq:'$$\\text{giro}=\\underbrace{3}_{\\text{laterais}}-\\underbrace{1}_{\\text{cima e baixo}}=2$$',por:'A conta dos sliders. $Q$ crescendo em $x$ gira a rodinha no anti-horário. $P$ crescendo em $y$ gira no horário.'},
  {eq:'$$\\underbrace{\\frac{Q(x+r,y)-Q(x-r,y)}{2r}}_{\\text{anti-horário}}-\\underbrace{\\frac{P(x,y+r)-P(x,y-r)}{2r}}_{\\text{horário}}$$',por:'Com letras: diferença de empurrão entre pás opostas, dividida pela distância $2r$ entre elas.'},
  {eq:'$$r\\to 0:\\qquad\\frac{\\partial Q}{\\partial x}-\\frac{\\partial P}{\\partial y}$$',por:'Rodinha encolhendo: cada fração vira uma derivada parcial. Aqui: $3-1=2$.'},
  {eq:'$$\\nabla\\times\\vec F=\\left(0,\\ 0,\\ \\frac{\\partial Q}{\\partial x}-\\frac{\\partial P}{\\partial y}\\right)$$',por:'O giro é no plano $xy$, então o eixo da rodinha é $z$. O rotacional é um vetor ao longo desse eixo: só a componente $\\vec k$ sobra.'}],
 guarda:{nome:'Rotacional no plano',tex:'$$\\frac{\\partial Q}{\\partial x}-\\frac{\\partial P}{\\partial y}$$',nota:'Componente $\\vec k$ de $\\nabla\\times\\vec F$ para $\\vec F=(P,Q,0)$. Diferença de empurrão em pás opostas da rodinha.'}},

{tipo:'meta',rot:'Teste a dedução',
 dado:'$\\text{giro}=\\dfrac{\\partial Q}{\\partial x}-\\dfrac{\\partial P}{\\partial y}$',
 fala:'Faça a rodinha parar sem zerar nenhum dos dois sliders.',
 fig:{anima:true,controles:[{k:'a',rot:'∂Q/∂x',min:-3,max:3,passo:1,v:3},{k:'b',rot:'∂P/∂y',min:-3,max:3,passo:1,v:-2}],
  extra:function(g){rodaCampo(g,g.st.v.a,g.st.v.b)},
  leitura:function(st){var a=st.v.a,b=st.v.b;return[['giro = '+par(a)+' − '+par(b),fmt(a-b,0)]]}},
 meta:function(st){return st.v.a===st.v.b&&st.v.a!==0},
 porque:'Com $\\partial Q/\\partial x=\\partial P/\\partial y$ os empurrões se cancelam e o rotacional é zero. Guarde essa igualdade, ela volta na próxima lição.'},

{tipo:'meta',rot:'Rotação local',
 dado:'$\\vec F=(9-y^2,\\ 0)$: rio rápido no meio, lento nas margens',
 fala:'Calcule onde o rotacional é zero e leve a rodinha até lá.',
 fig:{f:rio,N:11,fColor:'muted',ponto:[-1,2],arrasta:true,pCor:'rot',anima:true,
  extra:function(g){var p=g.st.p;if(g.st.fim)g.linha([[-3,0],[3,0]],'ok',2,[6,5]);rodinha(g,p[0],p[1],g.W*.075,avanca(g.st,'w',2*p[1]))},
  leitura:function(st){var y=st.p[1];return[['∂Q/∂x','0'],['∂P/∂y = −2y',fmt(-2*y,1)],['giro',fmt(2*y,1)]]}},
 meta:function(st){return Math.abs(st.p[1])<.1},
 porque:'No meio do rio a água é a mais rápida, mas empurra igual dos dois lados da rodinha. O rotacional muda de ponto para ponto.',
 conta:'$$\\frac{\\partial Q}{\\partial x}-\\frac{\\partial P}{\\partial y}=\\underbrace{\\frac{\\partial 0}{\\partial x}}_{0}-\\underbrace{\\frac{\\partial(9-y^2)}{\\partial y}}_{-2y}=2y=0\\ \\Rightarrow\\ y=0$$'},

{tipo:'escolha',rot:'Nulo ou não nulo · A e C são a Atividade 4 dos slides',
 dado:'A: $(x,\\,y)$ &nbsp; B: $(-x,\\,-y)$ &nbsp; C: $(-y,\\,x)$ &nbsp; D: $(y,\\,0)$',
 fala:'Em quais campos a rodinha gira?',g2:true,
 fig:{jan:[0,2,0,2],eixos:false,anima:true,extra:function(g){
   var fs=[function(u,v){return[u,v]},function(u,v){return[-u,-v]},function(u,v){return[-v,u]},function(u,v){return[v,0]}],
       nm=['A','B','C','D'],rt=[0,0,2,-1],tx=['rot = 0','rot = 0','rot = 2 · anti-horário','rot = −1 · horário'];
   g.linha([[1,0],[1,2]],'line',2);g.linha([[0,1],[2,1]],'line',2);
   fs.forEach(function(f,n){var cx=.5+(n%2),cy=1.5-Math.floor(n/2);
     campo(g,f,cx,cy,.42,7,'ink',1);
     rodinha(g,cx,cy,g.W*.07,g.st.fim?avanca(g.st,'w'+n,rt[n]):0);
     g.texto(cx-.47,cy+.47,nm[n],'rot',20,0,16);
     if(g.st.fim)g.texto(cx-.47,cy-.47,tx[n],rt[n]?'rot':'muted',15,0,-4)})}},
 opcoes:['Só em C','Em C e D','Em A, B e C','Em todos'],certa:1,
 porque:'Fonte e sumidouro empurram as pás opostas com a mesma força: não giram. Giro e cisalhamento giram.',
 conta:'$$A:\\ \\underbrace{\\frac{\\partial y}{\\partial x}}_{0}-\\underbrace{\\frac{\\partial x}{\\partial y}}_{0}=0\\qquad B:\\ 0-0=0$$$$C:\\ \\underbrace{\\frac{\\partial x}{\\partial x}}_{1}-\\underbrace{\\frac{\\partial(-y)}{\\partial y}}_{-1}=2\\qquad D:\\ \\underbrace{\\frac{\\partial 0}{\\partial x}}_{0}-\\underbrace{\\frac{\\partial y}{\\partial y}}_{1}=-1$$',
 guarda:{nome:'Sinal do rotacional',tex:'$$(\\nabla\\times\\vec F)_z\\ \\gtrless\\ 0$$',nota:'Positivo: anti-horário. Negativo: horário. Zero em todo ponto: campo irrotacional.'}},

{tipo:'deducao',rot:'De onde vem · 3D',
 dado:'$\\vec F=(F_x,\\ F_y,\\ F_z)$. No plano: $P=F_x$ e $Q=F_y$',
 fala:'No espaço a rodinha pode girar em torno de três eixos. Cada eixo dá uma componente.',
 fig:{jan:[0,3,-.6,3],eixos:false,extra:function(g){var n=g.st.n;
   matriz(g,['Fx','Fy','Fz'],n===1?2:(n===2?0:(n===3?1:null)),
     n===1?'tampe k: '+XIS:(n===2?'tampe i: '+XIS:(n===3?'tampe j: sinal trocado, âmbar menos azul':'nabla na 2ª linha, F na 3ª')))}},
 linhas:[
  {eq:'$$\\vec k:\\quad\\frac{\\partial F_y}{\\partial x}-\\frac{\\partial F_x}{\\partial y}$$',por:'Giro em torno de $z$: a conta que você já fez no plano $xy$.'},
  {eq:'$$\\vec i:\\quad\\frac{\\partial F_z}{\\partial y}-\\frac{\\partial F_y}{\\partial z}$$',por:'Giro em torno de $x$: a mesma ideia no plano $yz$. Troque as letras em roda: $x\\to y\\to z\\to x$.'},
  {eq:'$$\\vec j:\\quad\\frac{\\partial F_x}{\\partial z}-\\frac{\\partial F_z}{\\partial x}$$',por:'Giro em torno de $y$, no plano $zx$. Mais uma volta na roda das letras.'},
  {eq:'$$\\nabla\\times\\vec F=\\begin{vmatrix}\\vec i&\\vec j&\\vec k\\\\[3pt]\\frac{\\partial}{\\partial x}&\\frac{\\partial}{\\partial y}&\\frac{\\partial}{\\partial z}\\\\[5pt]F_x&F_y&F_z\\end{vmatrix}$$',por:'Jeito de lembrar das três de uma vez: o determinante do produto vetorial. Tampe uma coluna e faça o xis no que sobra.'}],
 guarda:{nome:'Rotacional',tex:'$$\\nabla\\times\\vec F=\\begin{vmatrix}\\vec i&\\vec j&\\vec k\\\\[3pt]\\frac{\\partial}{\\partial x}&\\frac{\\partial}{\\partial y}&\\frac{\\partial}{\\partial z}\\\\[5pt]F_x&F_y&F_z\\end{vmatrix}$$',nota:'Tampe a coluna e faça o xis. Na coluna $\\vec j$ o sinal troca. O resultado é um vetor, e só existe em 3D.'}},

{tipo:'escolha',rot:'Na prova · Atividade 7 dos slides',
 dado:'$\\vec F=xz\\,\\vec i+xyz\\,\\vec j-y^2\\,\\vec k$',
 fala:'Tampe a coluna $\\vec i$ e faça o xis. Qual é a componente $\\vec i$ do rotacional?',g2:true,
 fig:{jan:[0,3,-.6,3],eixos:false,extra:function(g){matriz(g,A7,0,g.st.fim?'i:  −2y − xy':XIS,g.st.fim?'ok':'muted')}},
 opcoes:['$-2y+xy$','$-2y-xy$','$xy+2y$','$-2y$'],certa:1,
 porque:'Diagonal azul primeiro, depois subtrai a âmbar.',
 conta:'$$\\vec i:\\quad\\underbrace{\\frac{\\partial(-y^2)}{\\partial y}}_{-2y}-\\underbrace{\\frac{\\partial(xyz)}{\\partial z}}_{xy}=-2y-xy$$'},

{tipo:'escolha',rot:'Na prova · Atividade 7 dos slides',
 dado:'$\\vec F=xz\\,\\vec i+xyz\\,\\vec j-y^2\\,\\vec k$',
 fala:'Agora a coluna $\\vec j$, a do sinal trocado. Qual é a componente $\\vec j$?',g2:true,
 fig:{jan:[0,3,-.6,3],eixos:false,extra:function(g){matriz(g,A7,1,g.st.fim?'j:  x':'coluna j: âmbar menos azul',g.st.fim?'ok':'muted')}},
 opcoes:['$-x$','$z$','$x$','$0$'],certa:2,
 porque:'O xis normal daria $0-x=-x$. Na coluna $\\vec j$ o determinante troca o sinal, e fica $+x$.',
 conta:'$$\\vec j:\\quad\\underbrace{\\frac{\\partial(xz)}{\\partial z}}_{x}-\\underbrace{\\frac{\\partial(-y^2)}{\\partial x}}_{0}=x$$'},

{tipo:'escolha',rot:'Na prova · Atividade 7 dos slides',
 dado:'$\\vec F=xz\\,\\vec i+xyz\\,\\vec j-y^2\\,\\vec k$',
 fala:'Por último a coluna $\\vec k$. Qual é a componente $\\vec k$?',g2:true,
 fig:{jan:[0,3,-.6,3],eixos:false,extra:function(g){matriz(g,A7,2,g.st.fim?'k:  yz':XIS,g.st.fim?'ok':'muted')}},
 opcoes:['$yz$','$-yz$','$yz-x$','$xz$'],certa:0,
 porque:'$xz$ não tem $y$, então a segunda derivada é zero.',
 conta:'$$\\vec k:\\quad\\underbrace{\\frac{\\partial(xyz)}{\\partial x}}_{yz}-\\underbrace{\\frac{\\partial(xz)}{\\partial y}}_{0}=yz$$$$\\nabla\\times\\vec F=(-2y-xy,\\ x,\\ yz)$$'},

{tipo:'escolha',rot:'Na prova · avaliação pontual',
 dado:'$\\nabla\\times\\vec F=(-2y-xy,\\ x,\\ yz)$ (Atividade 7)',
 fala:'Quanto vale o rotacional no ponto $(1,\\,1,\\,2)$?',g2:true,
 opcoes:['$(-1,\\,1,\\,2)$','$(-3,\\,-1,\\,2)$','$(3,\\,1,\\,2)$','$(-3,\\,1,\\,2)$'],certa:3,
 porque:'Deriva tudo com letras, troca os números só no fim. A resposta continua sendo um vetor.',
 conta:'$$(-2\\cdot1-1\\cdot1,\\ \\ 1,\\ \\ 1\\cdot2)=(-3,\\ 1,\\ 2)$$'},

{tipo:'escolha',rot:'Na prova · Atividade 4b dos slides',
 dado:'$\\vec F(x,y)=-y\\,\\vec i+x\\,\\vec j$',
 fala:'Rotacional só existe em 3D. Complete o campo com componente $z$ igual a zero. Quanto dá?',g2:true,
 fig:{f:giro,N:11,fColor:'muted',anima:true,extra:function(g){rodinha(g,0,0,g.W*.1,g.st.fim?avanca(g.st,'w',2):0);
   if(g.st.fim)g.texto(0,0,'⊙ sai da tela','rot',16,g.W*.1+8,-g.W*.1)}},
 opcoes:['$2$','$(0,\\,0,\\,2)$','$(0,\\,0,\\,0)$','$(2,\\,0,\\,0)$'],certa:1,
 porque:'Campo no plano gira em torno de $z$: só a componente $\\vec k$ sobra. E rotacional é sempre vetor, nunca um número solto.',
 conta:'$$\\begin{vmatrix}\\vec i&\\vec j&\\vec k\\\\[3pt]\\frac{\\partial}{\\partial x}&\\frac{\\partial}{\\partial y}&\\frac{\\partial}{\\partial z}\\\\[5pt]-y&x&0\\end{vmatrix}=\\Big(0-0,\\ \\ 0-0,\\ \\ \\underbrace{\\frac{\\partial x}{\\partial x}}_{1}-\\underbrace{\\frac{\\partial(-y)}{\\partial y}}_{-1}\\Big)=(0,\\,0,\\,2)$$'},

{tipo:'escolha',rot:'Na prova · rotacional nulo',
 dado:'$\\vec F=(yz,\\ xz,\\ xy)$',
 fala:'Qual é o rotacional?',g2:true,
 fig:{jan:[0,3,-.6,3],eixos:false,extra:function(g){matriz(g,['yz','xz','xy'],null,g.st.fim?'(x − x,  y − y,  z − z)':'três colunas, três xis',g.st.fim?'ok':'muted')}},
 opcoes:['$(2x,\\,2y,\\,2z)$','$(x,\\,y,\\,z)$','$(0,\\,0,\\,0)$','$(0,\\,2y,\\,0)$'],certa:2,
 porque:'As três componentes zeram em todo ponto: o campo é irrotacional. Uma rodinha solta nele não gira em torno de nenhum eixo.',
 conta:'$$\\vec i:\\ \\underbrace{\\frac{\\partial(xy)}{\\partial y}}_{x}-\\underbrace{\\frac{\\partial(xz)}{\\partial z}}_{x}=0\\qquad\\vec j:\\ \\underbrace{\\frac{\\partial(yz)}{\\partial z}}_{y}-\\underbrace{\\frac{\\partial(xy)}{\\partial x}}_{y}=0$$$$\\vec k:\\ \\underbrace{\\frac{\\partial(xz)}{\\partial x}}_{z}-\\underbrace{\\frac{\\partial(yz)}{\\partial y}}_{z}=0$$'},

{tipo:'escolha',rot:'Rotação local · regra da mão direita',
 dado:'Num ponto, $\\nabla\\times\\vec F=(0,\\,0,\\,-4)$',
 fala:'Olhando de cima, com o eixo $z$ apontando para você, como a rodinha gira?',
 fig:{f:function(x,y){return[2*y,-2*x]},N:11,fColor:'muted',anima:true,extra:function(g){rodinha(g,0,0,g.W*.1,g.st.fim?avanca(g.st,'w',-4):0);
   if(g.st.fim)g.texto(0,0,'⊗ entra na tela','rot',16,g.W*.1+8,-g.W*.1)}},
 opcoes:['Anti-horário','Horário','Não gira','Gira em torno do eixo $x$'],certa:1,
 porque:'Mão direita: polegar no vetor rotacional, dedos mostram o giro. Polegar em $-z$ (entrando na tela) dá sentido horário. O tamanho 4 é a intensidade do giro.',
 guarda:{nome:'Mão direita',tex:'$$\\nabla\\times\\vec F\\ \\parallel\\ \\text{eixo do giro}$$',nota:'Polegar no rotacional, dedos no sentido do giro. Módulo: intensidade da rotação local.'}},

{tipo:'escolha',rot:'Sem olhar o caderno',
 dado:'$\\vec F=(yz,\\ xz^2,\\ x^2y)$',
 fala:'Qual é a componente $\\vec j$ do rotacional?',g2:true,
 opcoes:['$2xy-y$','$y-2xy$','$x^2-2xz$','$z^2-z$'],certa:1,
 porque:'A componente $\\vec j$ é a do sinal trocado: $\\partial F_x/\\partial z$ vem primeiro.',
 conta:'$$\\vec j:\\quad\\underbrace{\\frac{\\partial F_x}{\\partial z}}_{\\partial(yz)/\\partial z\\,=\\,y}-\\underbrace{\\frac{\\partial F_z}{\\partial x}}_{\\partial(x^2y)/\\partial x\\,=\\,2xy}=y-2xy$$'},

{tipo:'numero',rot:'Sem olhar o caderno',
 dado:'$\\vec F=(3y,\\ 5x,\\ 0)$',
 fala:'Quanto vale a componente $\\vec k$ do rotacional?',
 resposta:2,porque:'Positivo: a rodinha gira no sentido anti-horário.',
 conta:'$$\\underbrace{\\frac{\\partial(5x)}{\\partial x}}_{5}-\\underbrace{\\frac{\\partial(3y)}{\\partial y}}_{3}=2$$'},

{tipo:'escolha',rot:'Sem olhar o caderno',
 fala:'O rotacional recebe o quê e devolve o quê?',
 opcoes:['Recebe campo vetorial, devolve campo escalar','Recebe campo escalar, devolve campo vetorial','Recebe campo vetorial em 3D, devolve campo vetorial em 3D','Recebe campo escalar, devolve campo escalar'],certa:2,
 porque:'Vetor entra, vetor sai: o eixo e a intensidade do giro. Vetor que vira número é o divergente.'}
]});
})();

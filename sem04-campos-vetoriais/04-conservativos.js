// Sem04 · Lição 4 · Campos conservativos e função potencial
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
// rodinha de pás: ang positivo = anti-horário
function rodinha(g,x,y,r,ang,cor){
  var c=g.c,k,col=g.T[cor||'rot'];
  c.save();c.translate(g.X(x),g.Y(y));c.rotate(-ang);c.lineWidth=2.5;c.strokeStyle=col;c.setLineDash([]);
  c.fillStyle=g.T.surface;c.globalAlpha=.9;c.beginPath();c.arc(0,0,r,0,7);c.fill();c.globalAlpha=1;c.stroke();
  for(k=0;k<4;k++){c.rotate(Math.PI/2);c.beginPath();c.moveTo(0,0);c.lineTo(r,0);c.stroke();
    c.fillStyle=k===0?col:g.T.surface;c.beginPath();c.arc(r*.68,0,r*.18,0,7);c.fill();c.stroke()}
  c.restore();
}
function avanca(st,k,w){var a=st['_t'+k]||0,dt=Math.min(.05,Math.max(0,st.t-a));st['_t'+k]=st.t;st[k]=(st[k]||0)+w*dt*.9;return st[k]}
// determinante do rotacional com uma coluna tampada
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
// texto sobre uma placa clara, para ficar legível em cima de mapa e setas
function placa(g,x,y,t,cor,px){var c=g.c;px=px||16;c.font='600 '+px+'px "Space Grotesk",system-ui,sans-serif';
  var w=c.measureText(t).width;c.globalAlpha=.9;c.fillStyle=g.T.surface;c.fillRect(g.X(x)-8,g.Y(y)-px-5,w+16,px+16);c.globalAlpha=1;g.texto(x,y,t,cor,px)}
// roteiro da função potencial: n = passo atual (1 a 5)
var PASSOS=['1   integre P em x, sobra h(y)','2   derive o resultado em y','3   iguale a Q e ache h′(y)','4   integre h′(y) em y','5   junte tudo e confira ∇g = F'];
function roteiro(g,n){
  var c=g.c;
  PASSOS.forEach(function(t,i){var y=4.5-i,at=i===n-1,cor=at?'accent':(i<n-1?'ok':'muted');
    if(at){c.globalAlpha=.14;c.fillStyle=g.T.accent;c.fillRect(g.X(.2),g.Y(y+.38),g.X(3.8)-g.X(.2),g.Y(y-.38)-g.Y(y+.38));c.globalAlpha=1}
    g.linha([[.2,y-.38],[3.8,y-.38],[3.8,y+.38],[.2,y+.38],[.2,y-.38]],at?'accent':'line',at?3:2);
    g.texto(.4,y,t,cor,17,0,6);
    if(i<4)g.seta(2,y-.4,2,y-.6,'line',2)});
}

/* ---------- campos ---------- */
var terr=function(x,y){return x*x*y-y*y*y}, gT=function(x,y){return[2*x*y,x*x-3*y*y]};
var giro=function(x,y){return[-y,x]}, rad=function(x,y){return[x,y]};
var pot=function(x,y){return x*x*y+3*x-2*y*y}, gP=function(x,y){return[2*x*y+3,x*x-4*y]};
var DADO_T='$f=x^2y-y^3\\qquad\\vec F=\\nabla f=(2xy,\\ x^2-3y^2)$';

Licao({
titulo:'Campos conservativos',cor:'accent',
passos:[
{tipo:'ver',
 dado:DADO_T,
 fala:'Estas setas são o gradiente de um terreno, como na lição 1. <small>Arraste a rodinha pelo mapa. Ela gira em algum lugar?</small>',
 fig:{s:terr,sColor:'accent',levels:9,f:gT,N:11,fColor:'muted',ponto:[1.5,1],arrasta:true,pCor:'rot',
  extra:function(g){var p=g.st.p;rodinha(g,p[0],p[1],g.W*.075,0)},
  leitura:function(st){var v=gT(st.p[0],st.p[1]);return[['∇f','('+fmt(v[0],1)+' ; '+fmt(v[1],1)+')'],['giro da rodinha','0,0']]}}},

{tipo:'escolha',
 dado:'$\\vec F=(-y,\\ x)$',
 fala:'Gradiente aponta para a subida. Este campo pode ser o gradiente de algum terreno?',
 fig:{f:giro,N:11,fColor:'muted',anima:true,extra:function(g){var a=g.st.t*.7;
   g.circ(0,0,2*g.W/6,'accent',[6,5]);g.ponto(2,0,'ink','partida');
   g.seta(2*Math.cos(a),2*Math.sin(a),2*Math.cos(a)-.8*Math.sin(a),2*Math.sin(a)+.8*Math.cos(a),'accent',5);
   g.ponto(2*Math.cos(a),2*Math.sin(a),'accent');
   if(g.st.fim)placa(g,-2.85,-2.7,'subiu a volta inteira e chegou na mesma altura?','bad',16)}},
 opcoes:['Sim: todo campo vetorial é o gradiente de alguma função','Não: seguindo as setas você sobe sempre e volta ao ponto de partida','Sim: basta um terreno em espiral'],certa:1,
 porque:'Dar a volta subindo o tempo todo e chegar na mesma altura é impossível. Campo que é gradiente de alguma $g$ se chama <b>conservativo</b>, e $g$ é a sua <b>função potencial</b>.',
 guarda:{nome:'Campo conservativo',tex:'$$\\vec F=\\nabla g$$',nota:'$g$ é a função potencial de $\\vec F$. Nem todo campo tem uma.'}},

{tipo:'escolha',rot:'De onde vem · 1',
 dado:'$\\vec F=\\nabla f=(P,\\,Q)=(2xy,\\ x^2-3y^2)$',
 fala:'Derive $P$ em $y$. Quanto dá?',g2:true,
 fig:{s:terr,sColor:'accent',levels:9,f:gT,N:11,fColor:'muted'},
 opcoes:['$2x$','$2y$','$2xy$','$-6y$'],certa:0,
 porque:'Derivando em $y$, o $2x$ é um número multiplicando $y$.',
 conta:'$$\\frac{\\partial P}{\\partial y}=\\frac{\\partial(2xy)}{\\partial y}=2x$$'},

{tipo:'escolha',rot:'De onde vem · 2',
 dado:'$\\vec F=\\nabla f=(P,\\,Q)=(2xy,\\ x^2-3y^2)$',
 fala:'Agora derive $Q$ em $x$. Quanto dá?',g2:true,
 fig:{s:terr,sColor:'accent',levels:9,f:gT,N:11,fColor:'muted'},
 opcoes:['$-6y$','$2x-6y$','$2x$','$x^2$'],certa:2,
 porque:'Deu o mesmo $2x$ da tela anterior. Não é coincidência.',
 conta:'$$\\frac{\\partial Q}{\\partial x}=\\underbrace{x^2}_{2x}\\ \\underbrace{-\\,3y^2}_{0}=2x$$'},

{tipo:'ver',rot:'De onde vem · 3',
 dado:DADO_T,
 fala:'As duas derivadas cruzadas empatam em todo ponto. <small>Mova a rodinha e compare os dois números. O giro é a diferença entre eles.</small>',
 fig:{s:terr,sColor:'accent',levels:9,f:gT,N:11,fColor:'muted',ponto:[1.5,1],arrasta:true,pCor:'rot',
  extra:function(g){var p=g.st.p;rodinha(g,p[0],p[1],g.W*.075,0)},
  leitura:function(st){var x=st.p[0];return[['∂Q/∂x = 2x',fmt(2*x,1)],['∂P/∂y = 2x',fmt(2*x,1)],['giro = diferença','0,0']]}}},

{tipo:'deducao',rot:'De onde vem · 4',
 dado:DADO_T,
 fala:'Por que as cruzadas sempre empatam quando o campo é um gradiente.',
 fig:{s:terr,sColor:'accent',levels:9,f:gT,N:11,fColor:'muted',extra:function(g){var n=g.st.n;
   rodinha(g,1.5,1,g.W*.075,0);
   placa(g,-2.85,2.6,n>=3?'em x e depois em y = em y e depois em x':(n>=2?'P = ∂f/∂x     Q = ∂f/∂y':'∂Q/∂x = 2x     ∂P/∂y = 2x'),'ink',17)}},
 linhas:[
  {eq:'$$\\frac{\\partial Q}{\\partial x}-\\frac{\\partial P}{\\partial y}=2x-2x=0$$',por:'O que você leu na figura: as cruzadas são iguais em todo ponto e a rodinha nunca gira.'},
  {eq:'$$\\frac{\\partial P}{\\partial y}=\\frac{\\partial}{\\partial y}\\!\\left(\\frac{\\partial f}{\\partial x}\\right)\\qquad\\frac{\\partial Q}{\\partial x}=\\frac{\\partial}{\\partial x}\\!\\left(\\frac{\\partial f}{\\partial y}\\right)$$',por:'Como $\\vec F=\\nabla f$, $P$ e $Q$ já são derivadas de $f$. As cruzadas são $f$ derivada duas vezes, em ordens trocadas.'},
  {eq:'$$\\frac{\\partial^2 f}{\\partial y\\,\\partial x}=\\frac{\\partial^2 f}{\\partial x\\,\\partial y}$$',por:'A ordem de derivar não importa: Teorema de Clairaut-Schwarz (vale com derivadas segundas contínuas).'},
  {eq:'$$\\nabla\\times(\\nabla f)=\\vec 0$$',por:'Em 3D o mesmo cancelamento acontece nas três componentes. Rotacional de gradiente é sempre o vetor nulo.'}],
 guarda:{nome:'Rotacional do gradiente',tex:'$$\\nabla\\times(\\nabla f)=\\vec 0$$',nota:'Porque as derivadas cruzadas são iguais (Clairaut-Schwarz). Logo, todo campo conservativo tem rotacional nulo.'}},

{tipo:'meta',rot:'Teste a dedução',
 dado:'$\\vec F=(P,\\,Q)=(k\\,y,\\ 2x)$',
 fala:'Ajuste $k$ até o campo virar conservativo.',
 fig:{anima:true,controles:[{k:'k',rot:'k',min:-2,max:4,passo:1,v:-1}],
  extra:function(g){var k=g.st.v.k;
    if(k===2)[-4,-1.5,1.5,4].forEach(function(c){var fn=function(x){return c/(2*x)};g.curva(fn,'accent',1.6,.12,3);g.curva(fn,'accent',1.6,-3,-.12)});
    campo(g,function(x,y){return[k*y,2*x]},0,0,3,11,'muted',3);
    rodinha(g,0,0,g.W*.1,avanca(g.st,'w',2-k));
    if(k===2)placa(g,-2.85,2.6,'curvas de nível de g = 2xy','accent',16)},
  leitura:function(st){var k=st.v.k;return[['∂Q/∂x','2'],['∂P/∂y = k',fmt(k,0)],['giro',fmt(2-k,0)]]}},
 meta:function(st){return st.v.k===2},
 porque:'Com $k=2$ as cruzadas empatam, a rodinha para e aparece um potencial: $g=2xy$, com as setas cruzando as curvas de nível em ângulo reto.',
 conta:'$$\\underbrace{\\frac{\\partial(2x)}{\\partial x}}_{2}=\\underbrace{\\frac{\\partial(k\\,y)}{\\partial y}}_{k}\\ \\Rightarrow\\ k=2\\qquad\\text{confere: }\\nabla(2xy)=(2y,\\ 2x)$$',
 guarda:{nome:'Teste do conservativo',tex:'$$\\frac{\\partial Q}{\\partial x}=\\frac{\\partial P}{\\partial y}$$',nota:'Em 3D: $\\nabla\\times\\vec F=\\vec 0$. Deu diferente de zero, não existe potencial.'}},

{tipo:'escolha',rot:'Na prova · Atividade 4 dos slides',
 dado:'(a) $\\vec F=x\\,\\vec i+y\\,\\vec j\\qquad$ (b) $\\vec F=-y\\,\\vec i+x\\,\\vec j$',
 fala:'Use o rotacional: qual destes campos é conservativo?',g2:true,
 fig:{jan:[0,2,0,1],asp:2,eixos:false,anima:true,extra:function(g){var f=g.st.fim;
   g.linha([[1,0],[1,1]],'line',2);
   campo(g,function(u,v){return[u,v]},.5,.5,.42,7,'ink',1);campo(g,function(u,v){return[-v,u]},1.5,.5,.42,7,'ink',1);
   rodinha(g,.68,.64,g.W*.04,0);rodinha(g,1.68,.64,g.W*.04,f?avanca(g.st,'w',2):0);
   g.texto(.04,.96,'(a)','accent',19,0,16);g.texto(1.04,.96,'(b)','accent',19,0,16);
   if(f){g.texto(.04,.04,'rot = (0, 0, 0) · conservativo','ok',15,0,-4);g.texto(1.04,.04,'rot = (0, 0, 2) · não é','bad',15,0,-4)}}},
 opcoes:['Só (a)','Só (b)','Os dois','Nenhum'],certa:0,
 porque:'Em 2D complete com componente $z=0$: só a componente $\\vec k$ pode sobrar. Em (b) ela vale 2, então não existe potencial.',
 conta:'$$(a):\\ \\underbrace{\\frac{\\partial y}{\\partial x}}_{0}-\\underbrace{\\frac{\\partial x}{\\partial y}}_{0}=0\\ \\Rightarrow\\ \\nabla\\times\\vec F=\\vec 0$$$$(b):\\ \\underbrace{\\frac{\\partial x}{\\partial x}}_{1}-\\underbrace{\\frac{\\partial(-y)}{\\partial y}}_{-1}=2\\ \\Rightarrow\\ \\nabla\\times\\vec F=(0,\\,0,\\,2)\\neq\\vec 0$$'},

{tipo:'ver',rot:'Função potencial · de onde vem 1',
 dado:'$\\dfrac{\\partial g}{\\partial x}=2xy+3$. No corte $y=1$: $\\ g=x^2+3x+h$',
 fala:'Suba ou desça o corte inteiro: a inclinação em $x$ não muda. <small>Então conhecer $\\partial g/\\partial x$ deixa uma sobra livre para cada $y$: uma função $h(y)$.</small>',
 fig:{jan:[-3,3,-8,24],ex:'x',ey:'g',controles:[{k:'h',rot:'sobra h',min:-4,max:4,passo:1,v:0}],
  extra:function(g){var h=g.st.v.h,q,ps=[];
    for(q=0;q<=60;q++){var x=-3+q/10;ps.push([x,x*x+3*x])}
    g.linha(ps,'muted',1.5,[5,5]);
    g.curva(function(x){return x*x+3*x+h},'accent',3.5);
    g.linha([[.2,4+h-4],[1.8,4+h+4]],'grad',3);
    g.ponto(1,4+h,'grad');g.texto(1.8,8+h,'inclinação 5','grad',16,8,4);
    g.texto(-2.85,22,'corte em y = 1','ink',16)},
  leitura:function(st){var h=st.v.h;return[['inclinação em x = 1','5,0'],['altura em x = 1',fmt(4+h,1)]]}}},

{tipo:'deducao',rot:'Função potencial · de onde vem 2',
 dado:'$\\vec F=(P,\\,Q)=(2xy+3,\\ x^2-4y)$',
 fala:'Reconstrua $g$ desfazendo as derivadas, uma de cada vez.',
 fig:{jan:[0,4,0,5],asp:.8,eixos:false,extra:function(g){roteiro(g,g.st.n)}},
 linhas:[
  {eq:'$$g=\\int(2xy+3)\\,dx=x^2y+3x+h(y)$$',por:'Desfaz a derivada em $x$. A sobra $h(y)$ é a que você moveu no slider: ela some ao derivar em $x$. Em $y=1$ dá o corte $x^2+3x+h$.'},
  {eq:'$$\\frac{\\partial g}{\\partial y}=x^2+h^{\\prime}(y)$$',por:'Derive em $y$ o $g$ que você acabou de montar.'},
  {eq:'$$x^2+h^{\\prime}(y)=\\underbrace{x^2-4y}_{Q}\\ \\Rightarrow\\ h^{\\prime}(y)=-4y$$',por:'Tem que bater com $Q$, a outra componente de $\\vec F$.'},
  {eq:'$$h(y)=-2y^2+C$$',por:'Desfaz a derivada em $y$. Agora a sobra é só um número $C$.'},
  {eq:'$$g=x^2y+3x-2y^2+C$$',por:'Confira derivando: $\\nabla g=(2xy+3,\\ x^2-4y)=\\vec F$.'}],
 guarda:{nome:'Função potencial',tex:'$$g=\\int P\\,dx+h(y)$$',nota:'Integre $P$ em $x$, derive em $y$, iguale a $Q$, ache $h$. Confira com $\\nabla g=\\vec F$.'}},

{tipo:'ver',rot:'Função potencial · confira',
 dado:'$\\vec F=(2xy+3,\\ x^2-4y)\\qquad g=x^2y+3x-2y^2$',
 fala:'O campo cruza as curvas de nível do potencial em ângulo reto, subindo. <small>É o gradiente da lição 1, lido de trás para frente. Mova o ponto.</small>',
 fig:{s:pot,sColor:'accent',levels:11,f:gP,N:11,fColor:'muted',ponto:[1,1],arrasta:true,pCor:'accent',
  extra:function(g){var p=g.st.p,v=gP(p[0],p[1]);g.nivel(pot(p[0],p[1]),'ink',2);g.seta(p[0],p[1],p[0]+v[0]*.14,p[1]+v[1]*.14,'accent',5)},
  leitura:function(st){var p=st.p,v=gP(p[0],p[1]);return[['potencial g',fmt(pot(p[0],p[1]),1)],['F = ∇g','('+fmt(v[0],1)+' ; '+fmt(v[1],1)+')']]}}},

{tipo:'escolha',rot:'Na prova · Atividade 4a dos slides',
 dado:'$\\vec F=(x,\\ y)\\quad\\Rightarrow\\quad\\dfrac{\\partial g}{\\partial x}=x$',
 fala:'Primeiro passo: integre em $x$. O que sai?',g2:true,
 fig:{jan:[0,4,0,5],asp:.8,eixos:false,extra:function(g){roteiro(g,1)}},
 opcoes:['$\\dfrac{x^2}{2}+C$','$\\dfrac{x^2}{2}+h(y)$','$x^2+h(y)$','$\\dfrac{x^2}{2}+y$'],certa:1,
 porque:'Qualquer parcela só com $y$ some ao derivar em $x$. Por isso a sobra é uma função $h(y)$, não apenas um número.',
 conta:'$$g=\\int x\\,dx=\\frac{x^2}{2}+h(y)$$'},

{tipo:'escolha',rot:'Na prova · Atividade 4a dos slides',
 dado:'$\\vec F=(x,\\ y)\\qquad g=\\dfrac{x^2}{2}+h(y)$',
 fala:'Derive em $y$, iguale a $Q=y$ e feche. Qual é o potencial?',g2:true,
 fig:{f:rad,N:11,fColor:'muted',extra:function(g){if(g.st.fim){[1,1.6,2.2,2.8].forEach(function(r){g.circ(0,0,r*g.W/6,'accent')});
   placa(g,-2.85,2.6,'curvas de nível de g: círculos','accent',16)}}},
 opcoes:['$\\dfrac{x^2}{2}+y+C$','$xy+C$','$x^2+y^2+C$','$\\dfrac{x^2}{2}+\\dfrac{y^2}{2}+C$'],certa:3,
 porque:'Os slides integram $Q$ em $y$ e juntam as duas respostas, o que dá o mesmo resultado.',
 conta:"$$\\frac{\\partial g}{\\partial y}=h'(y)=y\\ \\Rightarrow\\ h(y)=\\frac{y^2}{2}+C$$$$g=\\frac{x^2}{2}+\\frac{y^2}{2}+C\\qquad\\text{confere: }\\nabla g=(x,\\ y)$$"},

{tipo:'escolha',rot:'Na prova · Atividade 9 dos slides',
 dado:'$\\vec F=xy^2z^2\\,\\vec i+z^2\\operatorname{sen}y\\,\\vec j+x^2e^{y}\\,\\vec k$',
 fala:'Basta uma componente do rotacional diferente de zero. Calcule a $\\vec k$ e conclua.',
 fig:{jan:[0,3,-.6,3],eixos:false,extra:function(g){matriz(g,['xy²z²','z² sen y','x² e^y'],2,g.st.fim?'k:  0 − 2xyz²':'azul menos âmbar',g.st.fim?'ok':'muted')}},
 opcoes:['$0$, então é conservativo','$-2xyz^2$, então não é conservativo','$2xyz^2$, então é conservativo','$-2xyz^2$, então é conservativo'],certa:1,
 porque:'Rotacional não nulo: não existe função potencial. Os slides calculam as três componentes, mas uma não nula já encerra a questão.',
 conta:'$$\\vec k:\\quad\\underbrace{\\frac{\\partial(z^2\\operatorname{sen}y)}{\\partial x}}_{0}-\\underbrace{\\frac{\\partial(xy^2z^2)}{\\partial y}}_{2xyz^2}=-2xyz^2$$$$\\nabla\\times\\vec F=\\big(x^2e^{y}-2z\\operatorname{sen}y,\\ \\ 2xy^2z-2xe^{y},\\ \\ -2xyz^2\\big)\\neq\\vec 0$$'},

{tipo:'escolha',rot:'Na prova · potencial em 3D',
 dado:'$\\vec F=(2xy+z^2,\\ x^2+3y^2,\\ 2xz)$, com $\\nabla\\times\\vec F=\\vec 0$',
 fala:'Qual é a função potencial?',g2:true,
 opcoes:['$x^2y+y^3+C$','$x^2y+xz^2+3y^2+C$','$x^2y+xz^2+y^3+C$','$2xy+xz^2+y^3+C$'],certa:2,
 porque:'Mesma receita com um passo a mais: a sobra da primeira integral é $h(y,z)$. Na dúvida, derive a alternativa e veja se volta em $\\vec F$.',
 conta:"$$g=\\int(2xy+z^2)\\,dx=x^2y+xz^2+h(y,z)$$$$\\frac{\\partial g}{\\partial y}=x^2+\\frac{\\partial h}{\\partial y}=x^2+3y^2\\ \\Rightarrow\\ h=y^3+k(z)$$$$\\frac{\\partial g}{\\partial z}=2xz+k'(z)=2xz\\ \\Rightarrow\\ k=C\\qquad g=x^2y+xz^2+y^3+C$$"},

{tipo:'escolha',rot:'Na prova · Atividade 10 dos slides',
 dado:'$f(x,y,z)$ qualquer, com derivadas segundas contínuas',
 fala:'Qual é o rotacional do gradiente de $f$?',
 opcoes:['Depende da função $f$','Sempre o vetor nulo, porque as derivadas parciais cruzadas são iguais','Sempre o número zero, porque gradiente não gira','O próprio $\\nabla f$'],certa:1,
 porque:'Na dissertativa: monte o determinante com $\\nabla f$ na terceira linha, mostre as três diferenças e cite o Teorema de Clairaut-Schwarz.',
 conta:'$$\\nabla\\times(\\nabla f)=\\begin{vmatrix}\\vec i&\\vec j&\\vec k\\\\[3pt]\\frac{\\partial}{\\partial x}&\\frac{\\partial}{\\partial y}&\\frac{\\partial}{\\partial z}\\\\[5pt]\\frac{\\partial f}{\\partial x}&\\frac{\\partial f}{\\partial y}&\\frac{\\partial f}{\\partial z}\\end{vmatrix}$$$$\\vec i:\\ \\frac{\\partial^2 f}{\\partial y\\,\\partial z}-\\frac{\\partial^2 f}{\\partial z\\,\\partial y}=0\\qquad\\vec j:\\ \\frac{\\partial^2 f}{\\partial z\\,\\partial x}-\\frac{\\partial^2 f}{\\partial x\\,\\partial z}=0$$$$\\vec k:\\ \\frac{\\partial^2 f}{\\partial x\\,\\partial y}-\\frac{\\partial^2 f}{\\partial y\\,\\partial x}=0$$'},

{tipo:'numero',rot:'Sem olhar o caderno',
 dado:'$\\vec F=(4xy,\\ k\\,x^2)$',
 fala:'Para qual valor de $k$ o campo é conservativo?',
 resposta:2,porque:'As derivadas cruzadas precisam empatar.',
 conta:'$$\\underbrace{\\frac{\\partial(k\\,x^2)}{\\partial x}}_{2kx}=\\underbrace{\\frac{\\partial(4xy)}{\\partial y}}_{4x}\\ \\Rightarrow\\ k=2$$'},

{tipo:'escolha',rot:'Sem olhar o caderno',
 dado:'$\\nabla\\times\\vec F=(0,\\ 3x,\\ 0)$',
 fala:'Existe função potencial para $\\vec F$?',
 opcoes:['Sim, porque duas das três componentes são zero','Não: o rotacional teria que ser o vetor nulo em todo ponto','Sim, mas só nos pontos com $x=0$'],certa:1,
 porque:'Conservativo exige $\\nabla\\times\\vec F=\\vec 0$, com as três componentes zeradas em todo ponto.'},

{tipo:'numero',rot:'Sem olhar o caderno',
 dado:'$\\vec F=(y,\\ x)$, potencial $g$ com $g(0,0)=0$',
 fala:'Quanto vale $g(2,\\,3)$?',
 resposta:6,porque:'Integra em $x$, deriva em $y$, compara com $Q$.',
 conta:"$$g=\\int y\\,dx=xy+h(y)$$$$\\frac{\\partial g}{\\partial y}=x+h'(y)=x\\ \\Rightarrow\\ h=C=0$$$$g=xy\\qquad g(2,3)=2\\cdot3=6$$"}
]});
})();

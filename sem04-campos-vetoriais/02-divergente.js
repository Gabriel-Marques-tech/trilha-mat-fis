// Sem04 · Lição 2 · Divergente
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
// o que atravessa cada face de uma caixa centrada em (x,y), meia-largura h
function fluxo(F,x,y,h){
  var o={Pd:F(x+h,y)[0],Pe:F(x-h,y)[0],Qc:F(x,y+h)[1],Qb:F(x,y-h)[1]};
  o.sx=(o.Pd-o.Pe)*2*h;o.sy=(o.Qc-o.Qb)*2*h;o.saldo=o.sx+o.sy;return o;
}
// caixa com as quatro setas de face: âmbar sai, azul entra
function caixa(g,F,x,y,h,s,rot,d){
  var o=fluxo(F,x,y,h),c=g.c,cor=Math.abs(o.saldo)<.05?'muted':(o.saldo>0?'grad':'accent');
  c.globalAlpha=.13;c.fillStyle=g.T[cor];c.fillRect(g.X(x-h),g.Y(y+h),g.X(x+h)-g.X(x-h),g.Y(y-h)-g.Y(y+h));c.globalAlpha=1;
  g.linha([[x-h,y-h],[x+h,y-h],[x+h,y+h],[x-h,y+h],[x-h,y-h]],cor,3);
  function face(px,py,nx,ny,v){
    var L=Math.abs(v)*s,k=v>0?'grad':'accent',ex=px+nx*L,ey=py+ny*L;
    if(L>.04){if(v>0)g.seta(px,py,ex,ey,k,4);else g.seta(ex,ey,px,py,k,4)}
    if(!rot||Math.abs(v)<1e-9)return;
    var t=(v>0?'sai ':'entra ')+fmt(Math.abs(v),d==null?1:d);
    if(nx<0){c.textAlign='right';g.texto(ex,ey,t,k,14,-7,5);c.textAlign='start'}
    else if(nx>0)g.texto(ex,ey,t,k,14,7,5);
    else g.texto(px,(py+ey)/2,t,k,14,12,5);
  }
  face(x+h,y,1,0,o.Pd);face(x-h,y,-1,0,-o.Pe);face(x,y+h,0,1,o.Qc);face(x,y-h,0,-1,-o.Qb);
  return o;
}
// nome da caixa (fonte, sumidouro), do lado que cabe na janela
function rotulo(g,p,s){var t=s>.05?'fonte':(s<-.05?'sumidouro':'equilíbrio'),k=s>.05?'grad':(s<-.05?'accent':'muted'),e=p[0]>0,b=p[1]<-2.8;
  g.c.textAlign=e?'right':'left';g.texto(p[0]+(e?-.5:.5),p[1]+(b?.5:-.5),t,k,15,e?-8:8,b?-8:18);g.c.textAlign='start'}
// tabela "componente × variável": o divergente soma a diagonal
function tabela(g,comps,cel,fim){
  var c=g.c,vars=['∂/∂x','∂/∂y','∂/∂z'],r,k;
  c.textAlign='center';
  for(k=0;k<3;k++)g.texto(k+1.5,3.5,vars[k],'muted',20,0,6);
  for(r=0;r<3;r++){
    g.texto(.5,2.5-r,comps[r],'ink',22,0,7);
    for(k=0;k<3;k++){
      if(k===r){c.globalAlpha=.16;c.fillStyle=g.T[fim?'ok':'div'];c.fillRect(g.X(k+1.06),g.Y(2.94-r),g.X(k+1.94)-g.X(k+1.06),g.Y(2.06-r)-g.Y(2.94-r));c.globalAlpha=1;
        g.linha([[k+1.06,2.06-r],[k+1.94,2.06-r],[k+1.94,2.94-r],[k+1.06,2.94-r],[k+1.06,2.06-r]],fim?'ok':'div',2.5);
        g.texto(k+1.5,2.5-r,fim?cel[r]:'?',fim?'ok':'div',22,0,7)}
      else g.texto(k+1.5,2.5-r,'·','muted',20,0,7);
    }
  }
  g.texto(2,-.25,fim?'divergente = soma da diagonal':'cada componente com a sua variável','muted',16,0,5);
  c.textAlign='start';
  g.linha([[1,3.15],[1,.05]],'line',2);g.linha([[.1,3.1],[3.95,3.1]],'line',2);
}
// mancha de fluido levada por F=(k/2·x − y, k/2·y + x): área cresce à taxa k
function mancha(g,k,t){
  var tau=(t%3)/3*1.2,e=.7*Math.exp(k*(tau-.6)/2),a=tau-.6,ca=Math.cos(a),sa=Math.sin(a),i,j,ps=[];
  function P(u,v){return[e*(u*ca-v*sa),e*(u*sa+v*ca)]}
  var cor=k>0?'grad':(k<0?'accent':'ink'),c=g.c,q=[P(-1,-1),P(1,-1),P(1,1),P(-1,1)];
  c.globalAlpha=.16;c.fillStyle=g.T[cor];c.beginPath();q.forEach(function(p,n){n?c.lineTo(g.X(p[0]),g.Y(p[1])):c.moveTo(g.X(p[0]),g.Y(p[1]))});c.closePath();c.fill();c.globalAlpha=1;
  g.linha(q.concat([q[0]]),cor,3);
  for(i=-2;i<=2;i++)for(j=-2;j<=2;j++){var p=P(i/2.5,j/2.5);g.circ(p[0],p[1],3.5,cor,null,cor)}
}

/* ---------- campos ---------- */
var vento=function(x,y){return[1+.25*y,.9*Math.sin(1.3*x)]};
var ondas=function(x,y){return[Math.sin(x),Math.sin(y)]};
var lin=function(x,y){return[2*x,3*y]};
var quad=function(x,y){return[x*x,-2*y]};
var A7=['xz','xyz','−y²'];

Licao({
titulo:'Divergente',cor:'div',proxima:'03-rotacional.html',
passos:[
{tipo:'ver',rot:'Base',
 fala:'Vento sobre um mapa: uma seta em cada ponto. Isso é um <b>campo vetorial</b>. <small>Mova o ponto e leia o vetor. O morro da lição 1 era um campo escalar: um número em cada ponto.</small>',
 fig:{f:vento,N:11,fColor:'muted',ponto:[1,1],arrasta:true,pCor:'div',
  extra:function(g){var p=g.st.p,v=vento(p[0],p[1]);g.seta(p[0],p[1],p[0]+v[0]*.7,p[1]+v[1]*.7,'div',5)},
  leitura:function(st){var v=vento(st.p[0],st.p[1]);return[['F','('+fmt(v[0],1)+' ; '+fmt(v[1],1)+')'],['intensidade',fmt(Math.hypot(v[0],v[1]),1)]]}}},

{tipo:'escolha',rot:'Base',
 fala:'Qual destes é um campo vetorial?',g2:true,
 opcoes:['Temperatura da sala','Velocidade do vento','Pressão do ar','Altitude do terreno'],certa:1,
 porque:'Vento tem direção e intensidade: um vetor em cada ponto. Os outros três são um número por ponto (campos escalares).',
 guarda:{nome:'Campos',tex:'$$f:\\mathbb R^n\\to\\mathbb R\\qquad \\vec F:\\mathbb R^n\\to\\mathbb R^n$$',nota:'Escalar $f$: um número em cada ponto. Vetorial $\\vec F$: um vetor em cada ponto.'}},

{tipo:'ver',
 fala:'As setas são a velocidade da água. A caixa mede o saldo: o que sai menos o que entra. <small>Arraste a caixa. Seta âmbar sai, seta azul entra.</small>',
 fig:{jan:[-4,4,-4,4],f:ondas,N:13,fColor:'muted',ponto:[.4,.3],arrasta:true,pCor:'ink',
  extra:function(g){var p=g.st.p,o=caixa(g,ondas,p[0],p[1],.5,.55);
    rotulo(g,p,o.saldo)},
  leitura:function(st){var o=fluxo(ondas,st.p[0],st.p[1],.5);return[['direita − esquerda',fmt(o.sx)],['cima − baixo',fmt(o.sy)],['saldo (sai − entra)',fmt(o.saldo)]]}}},

{tipo:'meta',
 fala:'Ache um lugar onde entra bem mais água do que sai. <small>Leve o saldo abaixo de −1,2.</small>',
 fig:{jan:[-4,4,-4,4],f:ondas,N:13,fColor:'muted',ponto:[.4,.3],arrasta:true,pCor:'ink',
  extra:function(g){var p=g.st.p,o=caixa(g,ondas,p[0],p[1],.5,.55);
    rotulo(g,p,o.saldo)},
  leitura:function(st){var o=fluxo(ondas,st.p[0],st.p[1],.5);return[['saldo (sai − entra)',fmt(o.saldo)]]}},
 meta:function(st){return fluxo(ondas,st.p[0],st.p[1],.5).saldo<-1.2},
 porque:'Ali as setas convergem e a água se acumula: é um <b>sumidouro</b>. Saldo positivo é <b>fonte</b>.'},

{tipo:'escolha',
 dado:'$\\vec F=(x,\\ 0)$, caixa de $x=2$ até $x=3$',
 fala:'Todas as setas apontam para a direita, cada vez maiores. A caixa é o quê?',
 fig:{jan:[0,6,-3,3],eixos:false,f:function(x,y){return[x,0]},N:9,fColor:'muted',
  extra:function(g){var F=function(x,y){return[x,0]};
    if(g.st.fim)caixa(g,F,2.5,0,.5,.3,true,0);
    else{g.linha([[2,-.5],[3,-.5],[3,.5],[2,.5],[2,-.5]],'ink',3);g.texto(2,.5,'caixa','ink',15,0,-9)}}},
 opcoes:['Nada: as setas são paralelas, a água só atravessa','Fonte: sai mais do que entra','Sumidouro: a água se acumula'],certa:1,
 porque:'Fonte não exige setas abrindo em leque. Basta sair mais do que entra: entra 2 pela esquerda, sai 3 pela direita.',
 conta:'$$\\underbrace{3}_{\\text{sai pela direita}}-\\underbrace{2}_{\\text{entra pela esquerda}}=+1\\ &gt;\\ 0$$'},

{tipo:'ver',rot:'De onde vem · 1',
 dado:'$\\vec F=(P,\\,Q)=(2x,\\ 3y)$',
 fala:'A caixa é uma régua imaginária: o tamanho quem escolhe é você. <small>Cada parede deixa passar (campo ali) × (lado L). Saldo = (direita − esquerda) + (cima − baixo). Arraste o lado L: o saldo muda com a caixa. Agora olhe o saldo ÷ área.</small>',
 fig:{jan:[-1,6,-1,6],f:lin,N:9,fColor:'muted',
  controles:[{k:'L',rot:'lado L',min:.5,max:2,passo:.5,v:1,d:1},{k:'x0',rot:'posição x',min:1,max:2,passo:.5,v:1,d:1}],
  extra:function(g){var L=g.st.v.L,x0=g.st.v.x0;caixa(g,lin,x0+L/2,1+L/2,L/2,.15,true)},
  leitura:function(st){var L=st.v.L,x0=st.v.x0,o=fluxo(lin,x0+L/2,1+L/2,L/2);return[
    ['em x: ('+fmt(o.Pd,1)+' − '+fmt(o.Pe,1)+') × '+fmt(L,1),fmt(o.sx)],
    ['em y: ('+fmt(o.Qc,1)+' − '+fmt(o.Qb,1)+') × '+fmt(L,1),fmt(o.sy)],
    ['saldo',fmt(o.saldo)],['saldo ÷ área',fmt(o.saldo/(L*L))]]}}},

{tipo:'deducao',rot:'De onde vem · 2',
 dado:'$\\vec F=(P,\\,Q)=(2x,\\ 3y)$, caixa de lado $L=1$ com canto em $(1,1)$',
 fala:'O mesmo saldo, agora em símbolos.',
 fig:{jan:[-1,6,-1,6],f:lin,N:9,fColor:'muted',
  extra:function(g){var n=g.st.n,L=n>=4?.5:1;caixa(g,lin,1+L/2,1+L/2,L/2,.15,n<4);
    if(n>=2&&n<4){g.texto(1.5,1,'L','ink',16,-4,20);g.texto(1,1.5,'L','ink',16,-18,5)}
    if(n>=4)g.texto(1.5,1.5,'L → 0','ink',16,8,-6)}},
 linhas:[
  {eq:'$$\\underbrace{(4-2)}_{\\text{direita}-\\text{esquerda}}\\cdot 1\\ +\\ \\underbrace{(6-3)}_{\\text{cima}-\\text{baixo}}\\cdot 1=5$$',por:'É o saldo que você leu: o que sai menos o que entra, em $x$ e em $y$. Cada face deixa passar (valor do campo) × (comprimento da face).'},
  {eq:'$$\\text{saldo}=\\big[P(x+L,y)-P(x,y)\\big]L+\\big[Q(x,y+L)-Q(x,y)\\big]L$$',por:'As mesmas quatro faces, com letras no lugar dos números.'},
  {eq:'$$\\frac{\\text{saldo}}{L^2}=\\frac{P(x+L,y)-P(x,y)}{L}+\\frac{Q(x,y+L)-Q(x,y)}{L}$$',por:'Divide pela área da caixa. Foi o número que não mudava quando você mexia no tamanho.'},
  {eq:'$$L\\to 0:\\qquad \\frac{\\partial P}{\\partial x}+\\frac{\\partial Q}{\\partial y}$$',por:'Variação dividida pelo passo, com o passo encolhendo, é a derivada parcial. Aqui: $2+3=5$, o mesmo valor da tela anterior.'},
  {eq:'$$\\nabla\\cdot\\vec F=\\left(\\frac{\\partial}{\\partial x},\\frac{\\partial}{\\partial y}\\right)\\cdot(P,\\,Q)$$',por:'Par com par e soma: é um produto escalar do nabla com $\\vec F$. Daí o nome divergente e a notação com ponto.'}],
 guarda:{nome:'Divergente',tex:'$$\\nabla\\cdot\\vec F=\\frac{\\partial P}{\\partial x}+\\frac{\\partial Q}{\\partial y}$$',nota:'Saldo de fluxo (sai − entra) por área, numa caixinha que encolhe. O resultado é um número.'}},

{tipo:'escolha',rot:'Operador nabla',
 dado:'$\\nabla=\\left(\\dfrac{\\partial}{\\partial x},\\ \\dfrac{\\partial}{\\partial y},\\ \\dfrac{\\partial}{\\partial z}\\right)$',
 fala:'Sozinho, sem nenhuma função depois dele, quanto vale $\\nabla$?',
 opcoes:['Zero','Nada: é um operador, precisa agir sobre uma função','Um vetor de tamanho 1','Depende do ponto'],certa:1,
 porque:'Nabla é uma lista de ordens: derive em $x$, derive em $y$, derive em $z$. Só produz resultado quando é aplicado a um campo.',
 guarda:{nome:'Nabla',tex:'$$\\nabla=\\left(\\frac{\\partial}{\\partial x},\\frac{\\partial}{\\partial y},\\frac{\\partial}{\\partial z}\\right)$$',nota:'Operador, não vetor. $\\nabla f$ gradiente, $\\nabla\\cdot\\vec F$ divergente, $\\nabla\\times\\vec F$ rotacional.'}},

{tipo:'meta',rot:'Teste a dedução',
 dado:'$\\vec F=(x^2,\\ -2y)$',
 fala:'Calcule onde o divergente é zero e leve a caixa até lá.',
 fig:{f:quad,N:11,fColor:'muted',ponto:[-1.5,1],arrasta:true,pCor:'ink',
  extra:function(g){var p=g.st.p;caixa(g,quad,p[0],p[1],.5,.13);if(g.st.fim)g.linha([[1,-3],[1,3]],'ok',2,[6,5])},
  leitura:function(st){var o=fluxo(quad,st.p[0],st.p[1],.5);return[['em x: direita − esquerda',fmt(o.sx)],['em y: cima − baixo',fmt(o.sy)],['saldo',fmt(o.saldo)]]}},
 meta:function(st){return Math.abs(2*st.p[0]-2)<.2},
 porque:'Em $x=1$ o que sobra em $x$ é cancelado pelo que falta em $y$. Vale na reta inteira, para qualquer $y$.',
 conta:'$$\\nabla\\cdot\\vec F=\\underbrace{\\frac{\\partial(x^2)}{\\partial x}}_{2x}+\\underbrace{\\frac{\\partial(-2y)}{\\partial y}}_{-2}=2x-2=0\\ \\Rightarrow\\ x=1$$'},

{tipo:'escolha',rot:'Fontes e sumidouros',
 dado:'A: $(x,\\,y)$ &nbsp; B: $(-x,\\,-y)$ &nbsp; C: $(-y,\\,x)$ &nbsp; D: $(y,\\,0)$',
 fala:'Em quais campos o divergente é zero?',g2:true,
 fig:{jan:[0,2,0,2],eixos:false,extra:function(g){
   var fs=[function(u,v){return[u,v]},function(u,v){return[-u,-v]},function(u,v){return[-v,u]},function(u,v){return[v,0]}],
       nm=['A','B','C','D'],dv=['div = 2 · fonte','div = −2 · sumidouro','div = 0','div = 0'],cr=['grad','accent','ok','ok'];
   g.linha([[1,0],[1,2]],'line',2);g.linha([[0,1],[2,1]],'line',2);
   fs.forEach(function(f,n){var cx=.5+(n%2),cy=1.5-Math.floor(n/2);
     campo(g,f,cx,cy,.42,7,'ink',1);
     g.circ(cx,cy,g.W*.105,g.st.fim?cr[n]:'div',[6,5]);
     g.texto(cx-.47,cy+.47,nm[n],'div',20,0,16);
     if(g.st.fim)g.texto(cx-.47,cy-.47,dv[n],cr[n],15,0,-4)})}},
 opcoes:['Só em C','Em C e D','Só em D','Em nenhum'],certa:1,
 porque:'No giro (C) e no cisalhamento (D) o que entra no círculo é igual ao que sai. Seta grande não significa fonte.',
 conta:'$$A:\\ 1+1=2\\qquad B:\\ -1-1=-2$$$$C:\\ \\underbrace{\\frac{\\partial(-y)}{\\partial x}}_{0}+\\underbrace{\\frac{\\partial x}{\\partial y}}_{0}=0\\qquad D:\\ \\underbrace{\\frac{\\partial y}{\\partial x}}_{0}+\\underbrace{\\frac{\\partial 0}{\\partial y}}_{0}=0$$',
 guarda:{nome:'Sinal do divergente',tex:'$$\\nabla\\cdot\\vec F\\ \\gtrless\\ 0$$',nota:'Positivo: fonte (sai mais do que entra). Negativo: sumidouro. Zero: incompressível.'}},

{tipo:'ver',rot:'Variação de volume',
 fala:'O divergente também é a taxa com que uma mancha pequena de fluido cresce. <small>Mude o divergente. Com zero a mancha gira e se desloca, mas o tamanho não muda.</small>',
 fig:{anima:true,controles:[{k:'k',rot:'divergente',min:-2,max:2,passo:1,v:2}],
  extra:function(g){var k=g.st.v.k;campo(g,function(x,y){return[k/2*x-y,k/2*y+x]},0,0,3,11,'muted',3);mancha(g,k,g.st.t)},
  leitura:function(st){var k=st.v.k;return[['volume da mancha',k>0?'crescendo':(k<0?'encolhendo':'constante')],['densidade',k>0?'caindo':(k<0?'subindo':'constante')]]}},
 guarda:{nome:'Variação de volume',tex:'$$\\nabla\\cdot\\vec F=\\frac{1}{V}\\frac{dV}{dt}$$',nota:'Taxa de crescimento de um volume pequeno de fluido, por unidade de volume.'}},

{tipo:'escolha',rot:'Variação de volume',
 dado:'Num ponto, $\\nabla\\cdot\\vec F=-3$',
 fala:'O que acontece com o fluido em volta desse ponto?',
 fig:{anima:true,extra:function(g){campo(g,function(x,y){return[-1.5*x,-1.5*y]},0,0,3,11,'muted',3);
   if(g.st.fim)mancha(g,-2,g.st.t);else g.circ(0,0,g.W*.14,'div',[6,5])}},
 opcoes:['Expande e fica menos denso','Comprime e fica mais denso','Mantém o volume, só gira','Fica parado'],certa:1,
 porque:'Divergente negativo: entra mais do que sai, o volume encolhe e a densidade sobe. Positivo é o contrário. Zero mantém a densidade (incompressível).'},

{tipo:'escolha',rot:'Na prova · Atividade 7 dos slides',
 dado:'$\\vec F=xz\\,\\vec i+xyz\\,\\vec j-y^2\\,\\vec k$',
 fala:'Em 3D entra mais uma parcela. Quais três derivadas somam o divergente?',
 fig:{jan:[0,4,-.6,4],eixos:false,extra:function(g){tabela(g,A7,['xz em x','xyz em y','−y² em z'],g.st.fim)}},
 opcoes:['$\\dfrac{\\partial(xz)}{\\partial z}+\\dfrac{\\partial(xyz)}{\\partial x}+\\dfrac{\\partial(-y^2)}{\\partial y}$',
         '$\\dfrac{\\partial(xz)}{\\partial x}+\\dfrac{\\partial(xyz)}{\\partial y}+\\dfrac{\\partial(-y^2)}{\\partial z}$',
         '$\\dfrac{\\partial(xz)}{\\partial y}+\\dfrac{\\partial(xyz)}{\\partial z}+\\dfrac{\\partial(-y^2)}{\\partial x}$'],certa:1,
 porque:'Cada componente com a sua própria variável: a 1ª em $x$, a 2ª em $y$, a 3ª em $z$.',
 guarda:{nome:'Divergente em 3D',tex:'$$\\nabla\\cdot\\vec F=\\frac{\\partial F_x}{\\partial x}+\\frac{\\partial F_y}{\\partial y}+\\frac{\\partial F_z}{\\partial z}$$',nota:'$F_x,F_y,F_z$ são as componentes de $\\vec F$, não derivadas.'}},

{tipo:'escolha',rot:'Na prova · Atividade 7 dos slides',
 dado:'$\\vec F=xz\\,\\vec i+xyz\\,\\vec j-y^2\\,\\vec k$',
 fala:'Quanto vale $\\nabla\\cdot\\vec F$?',g2:true,
 fig:{jan:[0,4,-.6,4],eixos:false,extra:function(g){tabela(g,A7,['z','xz','0'],g.st.fim)}},
 opcoes:['$z+xz$','$z+xz-2y$','$(z,\\ xz,\\ 0)$','$x+xy$'],certa:0,
 porque:'O $-y^2$ não tem $z$, então a terceira parcela é zero. E a resposta é um número, nunca um vetor.',
 conta:'$$\\nabla\\cdot\\vec F=\\underbrace{\\frac{\\partial(xz)}{\\partial x}}_{z}+\\underbrace{\\frac{\\partial(xyz)}{\\partial y}}_{xz}+\\underbrace{\\frac{\\partial(-y^2)}{\\partial z}}_{0}=z+xz$$'},

{tipo:'numero',rot:'Na prova · avaliação pontual',
 dado:'$\\nabla\\cdot\\vec F=z+xz$ (Atividade 7)',
 fala:'Quanto vale o divergente no ponto $(2,\\,1,\\,-1)$?',
 resposta:-3,porque:'Deu negativo: nesse ponto o campo é sumidouro.',
 conta:'$$z+xz=\\underbrace{(-1)}_{z}+\\underbrace{2\\cdot(-1)}_{xz}=-3$$'},

{tipo:'escolha',rot:'Na prova · cálculo',
 dado:'$\\vec F=(x^2y,\\ yz,\\ z^2-x)$',
 fala:'Qual é o divergente?',g2:true,
 fig:{jan:[0,4,-.6,4],eixos:false,extra:function(g){tabela(g,['x²y','yz','z² − x'],['2xy','z','2z'],g.st.fim)}},
 opcoes:['$x^2+y+2z$','$2xy+z+2z-1$','$2xy+3z$','$(2xy,\\ z,\\ 2z)$'],certa:2,
 porque:'Na terceira parcela o $-x$ some: derivando em $z$ ele é constante.',
 conta:'$$\\underbrace{\\frac{\\partial(x^2y)}{\\partial x}}_{2xy}+\\underbrace{\\frac{\\partial(yz)}{\\partial y}}_{z}+\\underbrace{\\frac{\\partial(z^2-x)}{\\partial z}}_{2z}=2xy+3z$$'},

{tipo:'escolha',rot:'Na prova · fonte ou sumidouro',
 dado:'$\\nabla\\cdot\\vec F=2xy+3z\\qquad A=(1,\\,2,\\,-1)\\quad B=(1,\\,1,\\,-1)$',
 fala:'Classifique os pontos $A$ e $B$.',g2:true,
 opcoes:['A sumidouro, B fonte','Os dois são fonte','A fonte, B sumidouro','Os dois são sumidouro'],certa:2,
 porque:'O mesmo campo pode ser fonte num ponto e sumidouro em outro: o divergente depende da posição.',
 conta:'$$A:\\ 2\\cdot1\\cdot2+3\\cdot(-1)=4-3=1\\ &gt;\\ 0\\quad\\text{(fonte)}$$$$B:\\ 2\\cdot1\\cdot1+3\\cdot(-1)=2-3=-1\\ &lt;\\ 0\\quad\\text{(sumidouro)}$$'},

{tipo:'numero',rot:'Sem olhar o caderno',
 dado:'$\\vec F=(x^2y,\\ xy^2)$, ponto $(1,\\,2)$',
 fala:'Quanto vale o divergente nesse ponto?',
 resposta:8,porque:'Deriva primeiro, troca os números só no fim.',
 conta:'$$\\underbrace{\\frac{\\partial(x^2y)}{\\partial x}}_{2xy}+\\underbrace{\\frac{\\partial(xy^2)}{\\partial y}}_{2xy}=4xy=4\\cdot1\\cdot2=8$$'},

{tipo:'numero',rot:'Sem olhar o caderno',
 dado:'$\\vec F=(y^2,\\ x^2)$, ponto $(1,\\,3)$',
 fala:'Quanto vale o divergente nesse ponto?',
 resposta:0,porque:'A 1ª componente não tem $x$ e a 2ª não tem $y$. Derivar $y^2$ em $y$ seria a derivada errada.',
 conta:'$$\\underbrace{\\frac{\\partial(y^2)}{\\partial x}}_{0}+\\underbrace{\\frac{\\partial(x^2)}{\\partial y}}_{0}=0$$'},

{tipo:'escolha',rot:'Sem olhar o caderno',
 fala:'O divergente recebe o quê e devolve o quê?',
 opcoes:['Recebe campo escalar, devolve campo vetorial','Recebe campo vetorial, devolve campo escalar','Recebe campo vetorial, devolve campo vetorial','Recebe campo escalar, devolve campo escalar'],certa:1,
 porque:'Saldo de fluxo é um número em cada ponto. Escalar que vira vetor é o gradiente.'}
]});
})();

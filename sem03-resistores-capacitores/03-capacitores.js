// Sem03 · Lição 3 · Capacitores
(function(){
/* ---------- desenho de circuito ---------- */
var PI2=Math.PI*2;
function cor(g,k){return g.T[k]||k}
function px(g,d){return Math.abs(g.X(d)-g.X(0))}
function ctr(g,x,y,s,k,p,dx,dy){var c=g.c;c.textAlign='center';c.textBaseline='middle';g.texto(x,y,s,k,p||17,dx||0,dy||0);c.textAlign='left';c.textBaseline='alphabetic'}
function fio(g,ps,k,w,tr){g.linha(ps,k||'ink',w||2.5,tr)}
function no(g,x,y,k,r){var c=g.c;c.fillStyle=cor(g,k||'ink');c.beginPath();c.arc(g.X(x),g.Y(y),r||5,0,PI2);c.fill()}
function resistor(g,x0,y0,x1,y1,k,w){
  var dx=x1-x0,dy=y1-y0,L=Math.hypot(dx,dy),ux=dx/L,uy=dy/L,nx=-uy,ny=ux,b=Math.min(L,1.5),l0=(L-b)/2,a=.2,ps=[[x0,y0],[x0+ux*l0,y0+uy*l0]],n=6,q;
  for(q=0;q<n;q++){var t=l0+b*(q+.5)/n,s=q%2?-1:1;ps.push([x0+ux*t+nx*a*s,y0+uy*t+ny*a*s])}
  ps.push([x0+ux*(l0+b),y0+uy*(l0+b)]);ps.push([x1,y1]);g.linha(ps,k||'ink',w||2.5)}
function fonteV(g,x,y,r,k){g.circ(x,y,px(g,r),k||'ink',null,'surface');ctr(g,x,y+r*.45,'+',k||'ink',18);ctr(g,x,y-r*.45,'−',k||'ink',18)}
function fonteI(g,x,y,r,k){g.circ(x,y,px(g,r),k||'ink',null,'surface');g.seta(x,y-r*.6,x,y+r*.65,k||'ink',2.5)}
function capacitor(g,x0,y0,x1,y1,k){
  var dx=x1-x0,dy=y1-y0,L=Math.hypot(dx,dy),ux=dx/L,uy=dy/L,nx=-uy,ny=ux,h=.13,p=.4,mx=(x0+x1)/2,my=(y0+y1)/2;
  g.linha([[x0,y0],[mx-ux*h,my-uy*h]],k||'ink',2.5);g.linha([[mx+ux*h,my+uy*h],[x1,y1]],k||'ink',2.5);
  g.linha([[mx-ux*h+nx*p,my-uy*h+ny*p],[mx-ux*h-nx*p,my-uy*h-ny*p]],k||'ink',3.5);
  g.linha([[mx+ux*h+nx*p,my+uy*h+ny*p],[mx+ux*h-nx*p,my+uy*h-ny*p]],k||'ink',3.5)}
function indutor(g,x0,y,x1,k){
  var c=g.c,b=Math.min(x1-x0,1.4),a=(x0+x1)/2-b/2,r=b/8,q;
  g.linha([[x0,y],[a,y]],k||'ink',2.5);g.linha([[a+b,y],[x1,y]],k||'ink',2.5);
  c.strokeStyle=cor(g,k||'ink');c.lineWidth=2.5;c.beginPath();
  for(q=0;q<4;q++)c.arc(g.X(a+r*(2*q+1)),g.Y(y),px(g,r),Math.PI,0);
  c.stroke()}
function cargas(g,ps,s0,n,k,r){
  var L=[],tot=0,q,j;
  for(q=0;q<ps.length-1;q++){var d=Math.hypot(ps[q+1][0]-ps[q][0],ps[q+1][1]-ps[q][1]);L.push(d);tot+=d}
  for(j=0;j<n;j++){var s=((s0+j*tot/n)%tot+tot)%tot;
    for(q=0;q<L.length;q++){if(s<=L[q]){var f=s/L[q];no(g,ps[q][0]+(ps[q+1][0]-ps[q][0])*f,ps[q][1]+(ps[q+1][1]-ps[q][1])*f,k||'accent',r||5);break}s-=L[q]}}}
/* ---------- figuras desta lição ---------- */
var J=[0,10,0,7],A=10/7;
function ret(g,x0,y0,x1,y1,k,al){var c=g.c;c.globalAlpha=al==null?1:al;c.fillStyle=cor(g,k);c.fillRect(g.X(x0),g.Y(y1),g.X(x1)-g.X(x0),g.Y(y0)-g.Y(y1));c.globalAlpha=1}
function poli(g,ps,k,al){var c=g.c;c.globalAlpha=al==null?1:al;c.fillStyle=cor(g,k);c.beginPath();ps.forEach(function(p,n){n?c.lineTo(g.X(p[0]),g.Y(p[1])):c.moveTo(g.X(p[0]),g.Y(p[1]))});c.closePath();c.fill();c.globalAlpha=1}
// eixos de gráfico com origem em (0,0). passo dos números: tx, ty
function eixosG(g,xm,ym,rx,ry,tx,ty){var v;
  fio(g,[[0,0],[xm,0]],'muted',1.5);fio(g,[[0,0],[0,ym]],'muted',1.5);
  for(v=tx;v<=xm+1e-9;v+=tx)ctr(g,v,0,String(Math.round(v*100)/100).replace('.',','),'muted',14,0,15);
  for(v=ty;v<=ym+1e-9;v+=ty)ctr(g,0,v,String(Math.round(v*100)/100).replace('.',','),'muted',14,-16,0);
  ctr(g,0,0,'0','muted',14,-14,14);
  ctr(g,xm,0,rx,'muted',15,-4,38);ctr(g,0,ym,ry,'muted',15,26,-12);
}
// capacitor grande com cargas nas placas
function figCap(g,C,v){
  var q=C*v,n=Math.round(q/2),h=.8+C*.45,cy=3.8,r,rows=Math.ceil(n/2),k;
  fio(g,[[1.5,cy],[4.2,cy]]);fio(g,[[5.8,cy],[8.5,cy]]);
  ret(g,4.2,cy-h,5.8,cy+h,'grad',.1);
  fio(g,[[4.2,cy-h],[4.2,cy+h]],'grad',7);fio(g,[[5.8,cy-h],[5.8,cy+h]],'grad',7);
  for(k=0;k<n;k++){r=Math.floor(k/2);var y=cy+h*(1-(2*r+1)/rows),dx=k%2?.62:.3;
    ctr(g,4.2+dx,y,'+','bad',22);ctr(g,5.8-dx,y,'−','accent',22)}
  no(g,1.5,cy,'ink',6);no(g,8.5,cy,'ink',6);ctr(g,1.5,cy+.5,'+','ink',20);ctr(g,8.5,cy+.5,'−','ink',20);
  ctr(g,5,6.65,'q = '+q+' μC em cada placa','grad',20);
  ctr(g,1.9,2.9,'v = '+v+' V','ink',18);ctr(g,8.1,2.9,'C = '+C+' μF','ink',18);
}
// tensão subindo com corrente constante. janela [-0.7,4.7,-1.4,9.6]
function figRampa(g,I,C){
  var m=I/C,te=Math.min(4.2,8.8/m),tt=((g.st.t||0)%4)/4*te;
  eixosG(g,4.3,9,'t (s)','v (V)',1,2);
  fio(g,[[0,0],[te,m*te]],'grad',4);
  fio(g,[[1,m],[2,m],[2,2*m]],'accent',2.5,[6,5]);
  ctr(g,1.5,m,'1 s','accent',16,0,-13);ctr(g,2,1.5*m,'+'+fmt(m,m%1?2:0)+' V','accent',16,44,0);
  if(tt>0)no(g,tt,m*tt,'grad',8);
  ctr(g,3.3,.9,'inclinação = I / C','grad',16);
}
// carga, patamar, descarga. janela [-0.8,6,-1.4,8.2]
function figTrechos(g){
  var f=g.st.fim;
  eixosG(g,5.5,7.4,'t (s)','v (V)',1,2);
  fio(g,[[0,0],[2,6]],'ok',4);fio(g,[[2,6],[4,6]],'accent',4);fio(g,[[4,6],[5,0]],'bad',4);
  ctr(g,.75,3.7,'A','ok',22);ctr(g,3,6.6,'B','accent',22);ctr(g,4.95,3.4,'C','bad',22);
  if(f){ctr(g,1.9,2.6,'i = +6 A','ok',17);ctr(g,3,5.3,'i = 0','accent',17);ctr(g,5.05,2.2,'i = −12 A','bad',17)}
}
// barramento durante um pulso. janela [-0.7,4.7,-1.1,7]
function figBus(g,C){
  var dv=2/C,ok=5-dv>=4.4-1e-9,k=ok?'ok':'bad';
  ret(g,1,0,2,6.2,'rot',.12);ctr(g,1.5,6.5,'rádio puxa 2 A','rot',16);
  eixosG(g,4.3,6.2,'t (ms)','v (V)',1,1);
  fio(g,[[0,4.4],[4.3,4.4]],'bad',1.5,[6,5]);ctr(g,.5,4.4,'mínimo: 4,4 V','bad',14,0,15);
  fio(g,[[0,5],[1,5],[2,5-dv],[4.3,5-dv]],k,4);
  ctr(g,.5,5,'5 V','ink',16,0,-14);
  fio(g,[[2.25,5],[2.25,5-dv]],k,2);ctr(g,3.1,5-dv/2+(dv<.6?.35:0),'caiu '+fmt(dv,2)+' V',k,17,0,dv<.6?-6:0);
}
// gráfico v x q com C = 2 F. janela [-1.1,9.3,-.9,5.1]
function figVQ(g,q,trap){
  var k;
  eixosG(g,8.7,4.5,'q (C)','v (V)',1,1);
  fio(g,[[0,0],[8.6,4.3]],'muted',1.5,[5,5]);
  if(trap){poli(g,[[0,0],[4,0],[4,2]],'muted',.3);poli(g,[[4,0],[8,0],[8,4],[4,2]],'ok',g.st.fim?.5:.28);
    fio(g,[[0,0],[8,4]],'grad',4);fio(g,[[8,0],[8,4]],'ink',2);fio(g,[[4,0],[4,2]],'ink',2);
    no(g,8,4,'ink',6);no(g,4,2,'ink',6);ctr(g,8,4,'começa: 4 V','ink',16,-10,-16);ctr(g,4,2,'termina: 2 V','ink',16,-52,-16);
    ctr(g,2.7,.55,g.st.fim?'ficou: 4 J':'ficou','muted',16);ctr(g,6.2,1.3,g.st.fim?'entregou: 12 J':'entregou: ?','ok',18);
    return}
  for(k=1;k<=q;k++){ret(g,k-1,0,k,(k-.5)/2,'grad',.35);fio(g,[[k-1,0],[k-1,(k-.5)/2],[k,(k-.5)/2],[k,0]],'grad',1.5)}
  if(q<8)fio(g,[[q,0],[q,(q+.5)/2],[q+1,(q+.5)/2],[q+1,0]],'accent',2,[5,4]);
  if(q>0){fio(g,[[0,0],[q,q/2]],'grad',4);no(g,q,q/2,'grad',7)}
  ctr(g,2.9,4.1,'energia gasta = área = '+fmt(q*q/4,2)+' J','grad',17);
  if(q<8)ctr(g,q+.5,(q+.5)/2,'próximo','accent',14,0,-12);
}
function figCeq(g,serie){
  var f=g.st.fim;
  if(serie){capacitor(g,1.5,3.5,5,3.5,'grad');capacitor(g,5,3.5,8.5,3.5,'rot');no(g,1.5,3.5,'ink',6);no(g,8.5,3.5,'ink',6);
    ctr(g,3.25,4.5,'3 μF','grad',19);ctr(g,6.75,4.5,'6 μF','rot',19);
    ctr(g,5,1.6,f?'mesma carga q, tensões somam: 2 μF':'em fila: a mesma carga q passa pelos dois',f?'ok':'muted',17)}
  else{fio(g,[[1.5,5.5],[7,5.5]]);fio(g,[[1.5,1.5],[7,1.5]]);capacitor(g,4,5.5,4,1.5,'grad');capacitor(g,7,5.5,7,1.5,'rot');
    no(g,1.5,5.5,'ink',6);no(g,1.5,1.5,'ink',6);no(g,4,5.5);no(g,4,1.5);
    ctr(g,3,3.5,'3 μF','grad',19);ctr(g,8,3.5,'6 μF','rot',19);
    ctr(g,5,.6,f?'mesma tensão v, cargas somam: 9 μF':'lado a lado: a mesma tensão v nos dois',f?'ok':'muted',17)}
}
// carga em circuito RC. janela [-1.3,13.4,-1.9,12.2]
function figRC(g,R,C){
  var tau=R*C,ok=tau===6,k=ok?'ok':'grad',v1=10*(1-Math.exp(-1));
  eixosG(g,12.6,11,'t (s)','v (V)',2,2);
  fio(g,[[0,10],[12.6,10]],'muted',1.5,[6,5]);ctr(g,10.6,10,'fonte: 10 V','muted',15,0,-13);
  fio(g,[[6,0],[6,11]],'ok',1.5,[3,5]);ctr(g,6,11,'alvo: 6 s','ok',15,0,-10);
  g.curva(function(t){return 10*(1-Math.exp(-t/tau))},'grad',4,0,12.6);
  fio(g,[[0,v1],[tau,v1],[tau,0]],k,2,[6,5]);no(g,tau,v1,k,8);
  ctr(g,tau,v1,'63% em τ = '+tau+' s',k,17,74,16);
}

Licao({
titulo:'Capacitores',cor:'grad',
passos:[
{tipo:'ver',
 fala:'Um capacitor guarda carga nas placas: $+q$ de um lado, $-q$ do outro. <small>Suba a tensão, depois troque o capacitor por um maior. Veja quanta carga cabe.</small>',
 fig:{jan:J,asp:A,eixos:false,
  controles:[{k:'v',rot:'tensão v',min:0,max:10,passo:1,v:3,un:' V'},{k:'C',rot:'capacitância C',min:1,max:4,passo:1,v:2,un:' μF'}],
  extra:function(g){figCap(g,g.st.v.C,g.st.v.v)},
  leitura:function(st){return[['q = C · v',st.v.C+' μF × '+st.v.v+' V = '+st.v.C*st.v.v+' μC'],['carga por volt',st.v.C+' μC/V']]}},
 guarda:{nome:'Capacitância',tex:'$$q=C\\,v$$',nota:'Carga guardada por volt. $1\\,\\text{F}=1\\,\\text{C/V}$. $C$ depende só da geometria (área das placas, distância).'}},

{tipo:'escolha',
 dado:'Um capacitor de $2\\,\\mu\\text{F}$ está em $5\\,\\text{V}$. A tensão sobe para $10\\,\\text{V}$.',
 fala:'O que acontece com a capacitância?',g2:true,
 fig:{jan:J,asp:A,eixos:false,extra:function(g){figCap(g,2,g.st.fim?10:5)}},
 opcoes:['Continua $2\\,\\mu\\text{F}$','Dobra','Cai pela metade','Depende da carga'],certa:0,
 porque:'$C$ vem da construção (área das placas, distância entre elas), não da carga nem da tensão. Quem dobra é a carga.',
 conta:'$$q=C\\,v:\\qquad 2\\,\\mu\\text{F}\\cdot5\\,\\text{V}=10\\,\\mu\\text{C}\\quad\\to\\quad2\\,\\mu\\text{F}\\cdot10\\,\\text{V}=20\\,\\mu\\text{C}$$'},

{tipo:'ver',rot:'De onde vem · corrente (1)',
 dado:'Uma corrente constante $I$ empurra carga para dentro de um capacitor $C$ vazio.',
 fala:'Cada volt a mais custa $C$ coulombs, então a tensão sobe $I/C$ volts por segundo. <small>Mexa em $I$ e em $C$ e veja a inclinação.</small>',
 fig:{jan:[-.7,4.7,-1.4,9.6],asp:A,eixos:false,anima:true,
  controles:[{k:'I',rot:'corrente I',min:1,max:4,passo:1,v:4,un:' A'},{k:'C',rot:'capacitância C',min:1,max:4,passo:1,v:2,un:' F'}],
  extra:function(g){figRampa(g,g.st.v.I,g.st.v.C)},
  leitura:function(st){var I=st.v.I,C=st.v.C;return[['entra por segundo',I+' C'],['cada volt custa',C+' C'],['tensão sobe',I+' / '+C+' = '+fmt(I/C,2)+' V/s']]}}},

{tipo:'deducao',rot:'De onde vem · corrente (2)',
 dado:'$C=2\\,\\text{F}$ recebendo uma corrente de $4\\,\\text{A}$.',
 fala:'A inclinação da reta, agora em símbolos.',
 fig:{jan:[-.7,4.7,-1.4,9.6],asp:A,eixos:false,extra:function(g){figRampa(g,4,2)}},
 linhas:[
  {eq:'$$\\underbrace{4}_{\\text{C/s}}\\div\\underbrace{2}_{\\text{C/V}}=2\\,\\text{V/s}$$',por:'O que os sliders mostraram: entram 4 C por segundo e cada volt custa 2 C.'},
  {eq:'$$q=C\\,v$$',por:'A relação entre carga e tensão do capacitor.'},
  {eq:'$$\\frac{dq}{dt}=C\\,\\frac{dv}{dt}$$',por:'Derivando os dois lados no tempo. $C$ é constante e sai da derivada.'},
  {eq:'$$i=C\\,\\frac{dv}{dt}$$',por:'$dq/dt$ é a corrente. Confere: $4=2\\cdot2$.'}],
 guarda:{nome:'Corrente no capacitor',tex:'$$i=C\\,\\frac{dv}{dt}$$',nota:'Sai de $q=Cv$ derivando no tempo. Só há corrente enquanto a tensão muda.'}},

{tipo:'escolha',rot:'Dinâmica de carga e descarga',
 dado:'$C=2\\,\\text{F}$. A tensão sobe de 0 a 6 V em 2 s (A), fica parada por 2 s (B) e cai a 0 em 1 s (C).',
 fala:'Em qual trecho a corrente é mais intensa?',
 fig:{jan:[-.8,6,-1.4,8.2],asp:A,eixos:false,extra:figTrechos},
 opcoes:['A, carregando','B, com a tensão no máximo','C, descarregando'],certa:2,
 porque:'A corrente segue a inclinação, não o valor da tensão. Em B a tensão é máxima mas não muda: corrente zero. Em C o sinal negativo indica descarga.',
 conta:'$$i=C\\,\\frac{dv}{dt}:\\qquad A:\\ 2\\cdot\\frac{6}{2}=6\\,\\text{A}$$$$B:\\ 2\\cdot0=0\\qquad\\qquad C:\\ 2\\cdot\\frac{-6}{1}=-12\\,\\text{A}$$',
 guarda:{nome:'Carga e descarga',tex:'$$\\frac{dv}{dt}&gt;0:\\ i&gt;0$$$$\\frac{dv}{dt}&lt;0:\\ i&lt;0$$',nota:'Tensão subindo: carrega. Caindo: descarrega (devolve carga). Tensão constante: corrente zero, o capacitor cheio bloqueia.'}},

{tipo:'meta',rot:'Sustentação de barramento',
 dado:'Barramento (fio de alimentação dos chips) em $5\\,\\text{V}$. O rádio puxa $2\\,\\text{A}$ por $1\\,\\text{ms}$ e, nesse pulso, só o capacitor fornece a corrente.',
 fala:'Aumente $C$ até o barramento aguentar o pulso sem desligar o chip.',
 fig:{jan:[-.7,4.7,-1.1,7],asp:A,eixos:false,
  controles:[{k:'C',rot:'capacitor C',min:1,max:10,passo:1,v:1,un:' mF'}],
  extra:function(g){figBus(g,g.st.v.C)},
  leitura:function(st){var C=st.v.C;return[['carga que o pulso tira','2 A × 1 ms = 2 mC'],['queda = 2 mC / '+C+' mF',fmt(2/C,2)+' V'],['tensão no fim do pulso',fmt(5-2/C,2)+' V']]}},
 meta:function(st){return 5-2/st.v.C>=4.4-1e-9},
 porque:'O pulso tira $i\\,\\Delta t=2\\,\\text{mC}$ do capacitor. Quanto maior $C$, menos a tensão sente essa perda.',
 conta:'$$i=C\\,\\frac{dv}{dt}\\ \\Rightarrow\\ \\Delta v=\\frac{i\\,\\Delta t}{C}=\\frac{2\\,\\text{A}\\cdot1\\,\\text{ms}}{4\\,\\text{mF}}=0{,}5\\,\\text{V}$$',
 guarda:{nome:'Sustentação de barramento',tex:'$$\\Delta v=\\frac{i\\,\\Delta t}{C}$$',nota:'Vem de $i=C\\,dv/dt$ com corrente constante. Capacitor maior segura melhor a tensão durante um pico de corrente.'}},

{tipo:'ver',rot:'De onde vem · energia (1)',
 dado:'$C=2\\,\\text{F}$: com carga $q$ nas placas, a tensão é $v=q/2$.',
 fala:'Cada coulomb novo entra contra a tensão que já existe, então custa mais que o anterior. <small>Vá colocando carga e veja a energia gasta crescer como a área sob a reta.</small>',
 fig:{jan:[-1.1,9.3,-.9,5.1],asp:A,eixos:false,
  controles:[{k:'q',rot:'carga colocada',min:0,max:8,passo:1,v:2,un:' C'}],
  extra:function(g){figVQ(g,g.st.v.q)},
  leitura:function(st){var q=st.v.q;return[['tensão agora',fmt(q/2,1)+' V'],['próximo coulomb custa','≈ '+fmt((q+.5)/2,2)+' J'],['energia gasta',fmt(q*q/4,2)+' J'],['½ · q · v','½ · '+q+' · '+fmt(q/2,1)+' = '+fmt(q*q/4,2)+' J']]}}},

{tipo:'deducao',rot:'De onde vem · energia (2)',
 dado:'$C=2\\,\\text{F}$ carregado até $q=8\\,\\text{C}$, ou seja, $v=4\\,\\text{V}$.',
 fala:'A área do triângulo, agora em símbolos.',
 fig:{jan:[-1.1,9.3,-.9,5.1],asp:A,eixos:false,extra:function(g){figVQ(g,8)}},
 linhas:[
  {eq:'$$U_E=\\underbrace{\\tfrac12\\cdot8\\cdot4}_{\\text{área do triângulo}}=16\\,\\text{J}$$',por:'A área que você encheu: base $q$, altura $v$.'},
  {eq:'$$dU=v\\,dq$$',por:'Tensão é energia por carga: pôr um pedacinho $dq$ contra a tensão $v$ custa $v\\,dq$. É o $p\\,dt=v\\,i\\,dt$ dos slides, pois $i\\,dt=dq$.'},
  {eq:'$$dU=v\\cdot C\\,dv$$',por:'De $q=Cv$ sai $dq=C\\,dv$.'},
  {eq:'$$U_E=C\\int_0^{v}v\\,dv=\\frac12\\,C\\,v^2$$',por:'Somando todos os pedacinhos, de 0 até a tensão final. Confere: $\\tfrac12\\cdot2\\cdot4^2=16\\,\\text{J}$.'}],
 guarda:{nome:'Energia no capacitor',tex:'$$U_E=\\frac12\\,C\\,v^2$$',nota:'Área do triângulo no gráfico $v\\times q$: carregar aos poucos contra uma tensão que cresce. Dobrou a tensão, a energia quadruplica.'}},

{tipo:'escolha',rot:'Energia disponibilizada',
 dado:'Um capacitor de $2\\,\\text{F}$ alimenta um circuito e sua tensão cai de $4\\,\\text{V}$ para $2\\,\\text{V}$.',
 fala:'Quanta energia ele entregou?',g2:true,
 fig:{jan:[-1.1,9.3,-.9,5.1],asp:A,eixos:false,extra:function(g){figVQ(g,8,true)}},
 opcoes:['$12\\,\\text{J}$','$4\\,\\text{J}$','$8\\,\\text{J}$','$16\\,\\text{J}$'],certa:0,
 porque:'Entregou a diferença entre as duas energias. $4\\,\\text{J}$ é o erro clássico: fazer $\\tfrac12C(\\Delta v)^2$.',
 conta:'$$\\Delta U=\\underbrace{\\tfrac12\\cdot2\\cdot4^2}_{16\\ \\text{J antes}}-\\underbrace{\\tfrac12\\cdot2\\cdot2^2}_{4\\ \\text{J depois}}=12\\,\\text{J}$$',
 guarda:{nome:'Energia disponibilizada',tex:'$$\\Delta U=\\tfrac12\\,C\\left(v_1^2-v_2^2\\right)$$',nota:'Diferença das energias, não energia da diferença de tensão.'}},

{tipo:'escolha',rot:'Na prova · Atividade 8 dos slides (1 de 3)',
 dado:'Queremos guardar $10\\,\\text{kWh}$ num capacitor.$\\quad1\\,\\text{W}=1\\,\\text{J/s}\\quad1\\,\\text{h}=3600\\,\\text{s}$',
 fala:'Quanto é $10\\,\\text{kWh}$ em joules?',g2:true,
 opcoes:['$3{,}6\\times10^{7}\\,\\text{J}$','$3{,}6\\times10^{4}\\,\\text{J}$','$3{,}6\\times10^{6}\\,\\text{J}$','$10^{4}\\,\\text{J}$'],certa:0,
 porque:'kWh é potência vezes tempo, ou seja, energia. Converta para joules antes de usar a fórmula.',
 conta:'$$10\\,\\text{kWh}=\\underbrace{10\\cdot10^{3}}_{\\text{W}}\\times\\underbrace{3600}_{\\text{s}}=3{,}6\\times10^{7}\\,\\text{J}$$'},

{tipo:'numero',rot:'Na prova · Atividade 8 dos slides (2 de 3)',
 dado:'$U_E=3{,}6\\times10^{7}\\,\\text{J}$ com tensão de $1000\\,\\text{V}$.',
 fala:'Qual capacitância é necessária?',un:'F',
 resposta:72,porque:'Isole $C$ na fórmula da energia.',
 conta:'$$U_E=\\tfrac12\\,C\\,v^2\\ \\Rightarrow\\ C=\\frac{2\\,U_E}{v^2}=\\frac{2\\cdot3{,}6\\times10^{7}}{(10^{3})^2}=\\frac{7{,}2\\times10^{7}}{10^{6}}=72\\,\\text{F}$$'},

{tipo:'numero',rot:'Na prova · Atividade 8 dos slides (3 de 3)',
 dado:'$C=72\\,\\text{F}$ carregado a $1000\\,\\text{V}$.',
 fala:'Qual a carga nas placas, em kC?',un:'kC',
 resposta:72,porque:'Relação entre tensão e carga: $q=Cv$.',
 conta:'$$q=C\\,v=72\\cdot1000=72\\,000\\,\\text{C}=72\\,\\text{kC}$$'},

{tipo:'escolha',rot:'Capacitância equivalente',
 dado:'Capacitores de $3\\,\\mu\\text{F}$ e $6\\,\\mu\\text{F}$ em paralelo.',
 fala:'Qual a capacitância equivalente?',g2:true,
 fig:{jan:J,asp:A,eixos:false,extra:function(g){figCeq(g,false)}},
 opcoes:['$9\\,\\mu\\text{F}$','$2\\,\\mu\\text{F}$','$4{,}5\\,\\mu\\text{F}$','$18\\,\\mu\\text{F}$'],certa:0,
 porque:'É o oposto dos resistores. Em paralelo a tensão é a mesma e as cargas somam, como uma placa maior.',
 conta:'$$q=q_1+q_2=C_1v+C_2v=(C_1+C_2)\\,v$$$$C_{eq}=C_1+C_2=3+6=9\\,\\mu\\text{F}$$',
 guarda:{nome:'Capacitores em paralelo',tex:'$$C_{eq}=C_1+C_2+\\dots+C_n$$',nota:'Mesma tensão, cargas somam. Regra trocada em relação aos resistores.'}},

{tipo:'numero',rot:'Capacitância equivalente',
 dado:'Os mesmos $3\\,\\mu\\text{F}$ e $6\\,\\mu\\text{F}$, agora em série.',
 fala:'Qual a capacitância equivalente, em μF?',un:'μF',
 fig:{jan:J,asp:A,eixos:false,extra:function(g){figCeq(g,true)}},
 resposta:2,porque:'Em série a carga é a mesma e as tensões somam: soma dos inversos, como resistores em paralelo.',
 conta:'$$v=v_1+v_2=\\frac{q}{C_1}+\\frac{q}{C_2}$$$$\\frac{1}{C_{eq}}=\\frac13+\\frac16=\\frac12\\ \\Rightarrow\\ C_{eq}=2\\,\\mu\\text{F}$$',
 guarda:{nome:'Capacitores em série',tex:'$$\\frac{1}{C_{eq}}=\\frac{1}{C_1}+\\frac{1}{C_2}+\\dots+\\frac{1}{C_n}$$',nota:'Mesma carga, tensões somam.'}},

{tipo:'meta',rot:'Além dos slides · circuito RC (livro)',
 dado:'Fonte de $10\\,\\text{V}$ carrega $C$ através de $R$. A corrente $i=(10-v)/R$ diminui conforme o capacitor enche.',
 fala:'Ajuste $R$ e $C$ para a tensão chegar a 63% em $6\\,\\text{s}$.',
 fig:{jan:[-1.3,13.4,-1.9,12.2],asp:A,eixos:false,
  controles:[{k:'R',rot:'R',min:1,max:4,passo:1,v:1,un:' Ω'},{k:'C',rot:'C',min:1,max:3,passo:1,v:1,un:' F'}],
  extra:function(g){figRC(g,g.st.v.R,g.st.v.C)},
  leitura:function(st){var R=st.v.R,C=st.v.C;return[['τ = R · C',R+' × '+C+' = '+R*C+' s'],['corrente inicial 10 / R',fmt(10/R,1)+' A'],['inclinação inicial i / C',fmt(10/R/C,2)+' V/s']]}},
 meta:function(st){return st.v.R*st.v.C===6},
 porque:'Mais resistência deixa passar menos corrente, mais capacitância pede mais carga: os dois atrasam. O tempo típico é $\\tau=RC$.',
 conta:'$$\\tau=R\\cdot C=6\\,\\text{s}\\qquad v(\\tau)=10\\left(1-e^{-1}\\right)\\approx6{,}3\\,\\text{V}$$',
 guarda:{nome:'Constante de tempo (RC)',tex:'$$\\tau=R\\,C$$',nota:'Não está nos slides, está no livro. Carga: $v=V(1-e^{-t/\\tau})$. Descarga: $v=V\\,e^{-t/\\tau}$. Em $t=\\tau$ a carga chega a 63%.'}},

{tipo:'numero',rot:'Sem olhar o caderno',
 dado:'Capacitor de $4\\,\\mu\\text{F}$ ligado em $5\\,\\text{V}$.',
 fala:'Qual a carga armazenada, em μC?',un:'μC',
 resposta:20,porque:'Relação entre tensão e carga.',
 conta:'$$q=C\\,v=4\\,\\mu\\text{F}\\cdot5\\,\\text{V}=20\\,\\mu\\text{C}$$'},

{tipo:'numero',rot:'Sem olhar o caderno',
 dado:'Num capacitor de $2\\,\\text{F}$, a tensão sobe $3\\,\\text{V}$ a cada segundo.',
 fala:'Qual a corrente?',un:'A',
 resposta:6,porque:'Corrente é capacitância vezes a taxa de variação da tensão.',
 conta:'$$i=C\\,\\frac{dv}{dt}=2\\cdot3=6\\,\\text{A}$$'},

{tipo:'numero',rot:'Sem olhar o caderno',
 dado:'Capacitor de $4\\,\\text{F}$ carregado a $3\\,\\text{V}$.',
 fala:'Qual a energia armazenada?',un:'J',
 resposta:18,porque:'Metade de $C$ vezes a tensão ao quadrado.',
 conta:'$$U_E=\\tfrac12\\,C\\,v^2=\\tfrac12\\cdot4\\cdot3^2=18\\,\\text{J}$$'},

{tipo:'numero',rot:'Sem olhar o caderno',
 dado:'Um capacitor de $2\\,\\text{mF}$ segura sozinho um pulso de $4\\,\\text{A}$ durante $1\\,\\text{ms}$.',
 fala:'Quanto a tensão do barramento cai?',un:'V',
 resposta:2,porque:'O pulso tira $4\\,\\text{mC}$ do capacitor, e cada volt vale $2\\,\\text{mC}$.',
 conta:'$$\\Delta v=\\frac{i\\,\\Delta t}{C}=\\frac{4\\,\\text{A}\\cdot1\\,\\text{ms}}{2\\,\\text{mF}}=2\\,\\text{V}$$'}
]});
})();

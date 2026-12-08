// Sem03 · Lição 1 · Leis de Kirchhoff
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
var LOOP=[[1.5,3.5],[1.5,6],[8.5,6],[8.5,1],[1.5,1],[1.5,3.5]];
function circSimples(g,i,brilho){
  fio(g,[[1.5,4.2],[1.5,6],[8.5,6]]);fio(g,[[8.5,1],[1.5,1],[1.5,2.8]]);
  if(brilho){var c=g.c;c.globalAlpha=Math.min(.55,brilho);c.fillStyle=cor(g,'grad');c.beginPath();c.arc(g.X(8.5),g.Y(3.5),px(g,.5+brilho*1.6),0,PI2);c.fill();c.globalAlpha=1}
  cargas(g,LOOP,g.st.t*i*.7,16,'accent');
  resistor(g,8.5,6,8.5,1);fonteV(g,1.5,3.5,.7);
}
// nó com fios. fs: [{ang, i, ent, rot, txt, k}]
function figNo(g,fs,saldo){
  var cx=5,cy=3.5,ent=0,sai=0;
  fs.forEach(function(f){
    var a=f.ang*Math.PI/180,ux=Math.cos(a),uy=Math.sin(a),k=f.k||(f.ent?'accent':'div'),len=f.i==null?1.2:Math.max(.4,f.i*.5),nx=-uy,ny=ux;
    if(ny<0){nx=-nx;ny=-ny}
    fio(g,[[cx,cy],[cx+ux*4.2,cy+uy*4.2]],'muted',2);
    if(f.i==null||f.i>.05){
      if(f.ent)g.seta(cx+ux*(.55+len),cy+uy*(.55+len),cx+ux*.55,cy+uy*.55,k,5);
      else g.seta(cx+ux*.55,cy+uy*.55,cx+ux*(.55+len),cy+uy*(.55+len),k,5)}
    if(f.i!=null){if(f.ent)ent+=f.i;else sai+=f.i}
    ctr(g,cx+ux*3.1+nx*.6,cy+uy*3.1+ny*.6,f.txt||(f.rot+' = '+fmt(f.i,f.d||0)+' A'),k,18);
  });
  var s=ent-sai,z=Math.abs(s)<.01;
  if(saldo){no(g,cx,cy,z?'ok':'bad',8+Math.min(16,5*Math.abs(s)));
    ctr(g,cx,cy-1.2,z?'nada sobra no nó':(s>0?'sobra ':'falta ')+fmt(Math.abs(s),1)+' C por segundo',z?'ok':'bad',17)}
  else no(g,cx,cy,'ink',8);
}
// Atividade 3 dos slides. et = etapa em destaque
function figA3(g,et){
  var fim=g.st.fim,m='muted';
  fio(g,[[.3,3.4],[5.2,3.4]]);fio(g,[[2.6,.6],[2.6,3.4]]);
  fio(g,[[5.2,.6],[5.2,5.9],[1.2,5.9]]);fio(g,[[5.2,4.6],[9.7,4.6]]);
  fio(g,[[5.2,2.4],[9.7,2.4]]);fio(g,[[7.4,2.4],[7.4,1],[9.7,1]]);
  g.seta(.6,3.75,1.8,3.75,m,2.5);ctr(g,1.2,4.15,'i₂ = 2 A',et===1?'ink':m,17);
  g.seta(2.25,1.2,2.25,2.4,m,2.5);ctr(g,1.5,1.8,'i₃ = 3 A',et===1?'ink':m,17);
  g.seta(3.6,6.25,2.2,6.25,m,2.5);ctr(g,2.9,6.65,'i₁ = 1 A',et===2?'ink':m,17);
  g.seta(7.2,4.95,8.6,4.95,m,2.5);ctr(g,7.9,5.35,'i₅ = 2 A',et===2?'ink':m,17);
  g.seta(4.85,1.0,4.85,2.1,m,2.5);ctr(g,4.1,1.5,'i₄ = 4 A',et===2?'ink':m,17);
  g.seta(9.3,2.75,8.1,2.75,m,2.5);ctr(g,8.7,3.15,'i₆ = 2 A',et===3?'ink':m,17);
  // iA
  g.seta(3.2,3.75,4.4,3.75,'accent',3.5);
  ctr(g,3.8,4.15,(et>1||fim)?'iA = 5 A':'iA = ?','accent',18);
  if(et>=2){g.seta(6.9,2.75,5.8,2.75,'rot',3.5);ctr(g,6.35,3.15,(et>2||fim)?'iB = −6 A':'iB = ?','rot',18)}
  if(et>=3){g.seta(9.3,.65,8.1,.65,'grad',3.5);ctr(g,8.7,.3,fim?'i = −8 A':'i = ?','grad',18,0,-2);
    if(fim){g.seta(8.1,1.35,9.3,1.35,'ok',4.5);ctr(g,8.7,1.75,'real: 8 A','ok',17)}}
  no(g,2.6,3.4,et===1?'accent':'ink',et===1?8:5);
  [[5.2,4.6],[5.2,3.4],[5.2,2.4]].forEach(function(p){no(g,p[0],p[1],et===2?'rot':'ink',et===2?7:5)});
  if(et===2)fio(g,[[5.2,2.4],[5.2,4.6]],'rot',5);
  no(g,7.4,2.4,et===3?'grad':'ink',et===3?8:5);
}
// malha com "altímetro" de tensão. janela [0,12,0,7]
function figAlt(g,V,v1,v2,rot2){
  var yv=function(v){return 1.8+v*.33},fimV=V-v1-v2,z=Math.abs(fimV)<.01;
  fio(g,[[1.6,4.2],[1.6,5.8],[4.8,5.8]]);fio(g,[[4.8,1.2],[1.6,1.2],[1.6,2.8]]);
  resistor(g,1.6,5.8,4.8,5.8,'div',3);resistor(g,4.8,5.8,4.8,1.2,'rot',3);fonteV(g,1.6,3.5,.7,'accent');
  no(g,1.6,1.2,'ink',6);ctr(g,1.15,.9,'a','ink',18);
  ctr(g,3.2,6.4,'R₁ cai '+v1+' V','div',17);ctr(g,.48,3.5,'+'+V+' V','accent',17);ctr(g,3.65,3.8,'R₂','rot',17);ctr(g,3.65,3.25,rot2||('cai '+v2+' V'),'rot',17);
  // gráfico
  fio(g,[[6.6,.7],[6.6,6.5]],'muted',1.5);ctr(g,9.1,6.72,'energia de cada coulomb (J/C = V)','muted',15);
  fio(g,[[6.6,yv(0)],[11.7,yv(0)]],'muted',1.5,[5,5]);
  fio(g,[[6.8,yv(0)],[7.4,yv(0)]],'ink',3);
  fio(g,[[7.4,yv(0)],[7.4,yv(V)]],'accent',4);fio(g,[[7.4,yv(V)],[8.6,yv(V)]],'ink',3);
  fio(g,[[8.6,yv(V)],[8.6,yv(V-v1)]],'div',4);fio(g,[[8.6,yv(V-v1)],[10,yv(V-v1)]],'ink',3);
  fio(g,[[10,yv(V-v1)],[10,yv(fimV)]],'rot',4);fio(g,[[10,yv(fimV)],[11.3,yv(fimV)]],'ink',3);
  ctr(g,7.4,yv(V)+.35,'fonte +'+V,'accent',16);ctr(g,9.25,yv(V-v1/2),'R₁ −'+v1,'div',16);
  ctr(g,10.75,yv(V-v1-v2/2)+(v2<1.5?.4:0),'R₂ −'+v2,'rot',16);
  no(g,6.8,yv(0),'ink',6);ctr(g,6.95,yv(0)-.38,'sai de a','ink',13,16);
  no(g,11.3,yv(fimV),z?'ok':'bad',7);
  ctr(g,10.6,yv(fimV)-.42,z?'voltou em a: 0 V':'chegou com '+fmt(fimV,0)+' V',z?'ok':'bad',16);
}
// Atividade 4 dos slides. janela [0,12,0,7.8]
function figA4(g,modo){
  var xs=[2,6,10],fim=g.st.fim,q;
  fio(g,[[2,.6],[10,.6]]);
  for(q=0;q<3;q++){var x=xs[q],a=3*q+1,b=3*q+2;
    fio(g,[[x,6.6],[x,5.3]]);fio(g,[[x,4.1],[x,3.4]]);resistor(g,x,3.4,x,.6);fonteV(g,x,4.7,.6);
    ctr(g,x-1,4.7,'v'+'₁₂₃₄₅₆₇₈'[a-1],'ink',18);ctr(g,x-1,2,'v'+'₁₂₃₄₅₆₇₈'[b-1],'ink',18);
    ctr(g,x-.45,2.75,'+','ink',17);ctr(g,x-.45,1.25,'−','ink',17);
    g.seta(x+.95,4.2,x+.95,5.2,'ok',3);ctr(g,x+1.4,4.7,'i'+'₁₂₃₄₅₆₇₈'[a-1],'ok',18);
    g.seta(x+.6,2.5,x+.6,1.5,'bad',3);ctr(g,x+1.05,2,'i'+'₁₂₃₄₅₆₇₈'[b-1],'bad',18);
    no(g,x,3.6,'ink',4)}
  [[2,6,'₃'],[6,10,'₆']].forEach(function(r){
    resistor(g,r[0],6.6,r[1],6.6);var m=(r[0]+r[1])/2;
    ctr(g,m-1,6.98,'+','ink',17);ctr(g,m+1,6.98,'−','ink',17);ctr(g,m,6.05,'v'+r[2],'ink',18);
    g.seta(m-.5,7.25,m+.5,7.25,'bad',3);ctr(g,m+.95,7.3,'i'+r[2],'bad',18)});
  if(modo==='no'){g.circ(6,6.6,13,'accent',null,fim?'accent':null);if(!fim)no(g,6,6.6,'accent',6)}
  else{no(g,6,6.6,'ink',5);
    var c=g.c;c.strokeStyle=cor(g,'accent');c.lineWidth=3;c.setLineDash([7,6]);c.beginPath();c.arc(g.X(4),g.Y(3.9),px(g,.75),Math.PI*.9,Math.PI*2.6);c.stroke();c.setLineDash([]);
    g.seta(4.62,4.32,4.45,4.5,'accent',3);ctr(g,4,3.9,'volta','accent',15)}
  no(g,2,6.6,'ink',5);no(g,10,6.6,'ink',5);no(g,6,.6,'ink',5);
}
// circuito do slide de topologia
function figTopo(g){
  var fim=g.st.fim;
  fio(g,[[1.5,4.2],[1.5,5.5]]);resistor(g,1.5,5.5,5,5.5);resistor(g,5,5.5,8.5,5.5);resistor(g,5,5.5,5,1.5);
  fio(g,[[8.5,5.5],[8.5,4.2]]);fio(g,[[8.5,2.8],[8.5,1.5],[1.5,1.5],[1.5,2.8]],fim?'ok':'ink',fim?4:2.5);
  fonteV(g,1.5,3.5,.7);fonteI(g,8.5,3.5,.7);
  ctr(g,.4,3.5,'10 V');ctr(g,9.45,3.5,'2 A');ctr(g,3.25,6.1,'5 Ω');ctr(g,6.75,6.1,'3 Ω');ctr(g,5.7,3.5,'4 Ω');
  no(g,1.5,5.5,'bad',6);no(g,5,5.5,'bad',6);no(g,8.5,5.5,'bad',6);
  ctr(g,1.5,6.05,'A','bad',17);ctr(g,5,6.05,'B','bad',17);ctr(g,8.5,6.05,'C','bad',17);
  if(fim){no(g,5,1.5,'ok',7);ctr(g,5,.85,'D: o fio de baixo inteiro é um nó só','ok',17)}
  else{no(g,1.5,1.5,'ink',6);no(g,5,1.5,'ink',6);no(g,8.5,1.5,'ink',6)}
}
// circuito das Atividades 1 e 2. janela [0,10.6,0,7]
function figA1(g){
  var fim=g.st.fim,s=fim?'ok':'ink';
  fio(g,[[1.2,4],[1.2,5.6]],s);resistor(g,1.2,5.6,3.6,5.6,s);fio(g,[[1.2,2.8],[1.2,1.2],[3.6,1.2]]);
  indutor(g,3.6,5.6,5.5);capacitor(g,5.5,5.6,7,5.6);resistor(g,7,5.6,9.4,5.6);resistor(g,9.4,5.6,9.4,1.2);
  capacitor(g,3.6,5.6,3.6,1.2);capacitor(g,7,5.6,7,1.2);resistor(g,3.6,1.2,7,1.2);fio(g,[[7,1.2],[9.4,1.2]]);
  fonteV(g,1.2,3.4,.6,s);
  ctr(g,.4,3.4,'Vs',s,18);ctr(g,2.4,6.2,'3 kΩ',s);ctr(g,4.55,6.2,'2 H');ctr(g,6.25,6.4,'0,5 pF');ctr(g,8.2,6.2,'5 kΩ');
  ctr(g,10,3.4,'1 kΩ');ctr(g,4.35,3.4,'1 pF');ctr(g,7.75,3.4,'1 pF');ctr(g,5.3,.6,'2 kΩ');
  [[1.2,5.6,'A',-.3,.4],[3.6,5.6,'B',0,.5],[5.5,5.6,'C',0,-.5],[7,5.6,'D',0,.5],[9.4,5.6,'E',.3,.4],[3.6,1.2,'F',0,-.5],[7,1.2,'G',0,-.5]].forEach(function(p){
    no(g,p[0],p[1],'ink',5);ctr(g,p[0]+p[3],p[1]+p[4],p[2],'bad',18)});
}
// elemento genérico com polaridade e corrente
function figRamo(g){
  var fim=g.st.fim,c=g.c;
  fio(g,[[5,6.4],[5,5]]);fio(g,[[5,2],[5,.6]]);
  c.fillStyle=cor(g,'surface');c.strokeStyle=cor(g,'ink');c.lineWidth=3;c.beginPath();c.rect(g.X(3.8),g.Y(5),px(g,2.4),px(g,3));c.fill();c.stroke();
  ctr(g,5,3.5,fim?'fornece 20 W':'ramo',fim?'ok':'ink',17);
  ctr(g,4.3,4.5,'+','ink',22);ctr(g,4.3,2.5,'−','ink',22);ctr(g,2.9,3.5,'10 V','ink',17);
  g.seta(5.5,5.3,5.5,6.3,'accent',4.5);ctr(g,6.6,5.8,'2 A sai pelo +','accent',16,26);
  g.seta(5.5,.7,5.5,1.7,'accent',4.5);
}
function figSerie(g){
  var fim=g.st.fim;
  fio(g,[[1.5,4.2],[1.5,6]]);resistor(g,1.5,6,8.5,6,'div',3);resistor(g,8.5,6,8.5,1,'rot',3);fio(g,[[8.5,1],[1.5,1],[1.5,2.8]]);
  fonteV(g,1.5,3.5,.7,'accent');
  ctr(g,3.2,3.5,'fornece 24 W','accent',18);ctr(g,.4,3.5,'12 V','accent');
  ctr(g,5,6.6,'R₁ = 2 Ω','div',18);ctr(g,5,5.3,'absorve 8 W','div',18);
  ctr(g,7.3,3.8,'R₂ = 4 Ω','rot',18);ctr(g,7.3,3.2,fim?'absorve 16 W':'absorve ?','rot',18);
  g.seta(2.4,6.45,3.4,6.45,'ink',2.5);ctr(g,2.9,6.8,'2 A','ink',16);
}

var J=[0,10,0,7],A=10/7;

Licao({
titulo:'Leis de Kirchhoff',cor:'accent',proxima:'02-redes-resistivas.html',
passos:[
{tipo:'ver',
 fala:'Corrente é carga passando por segundo. <small>Mexa na corrente e veja as cargas andarem mais rápido pelo fio.</small>',
 fig:{jan:J,asp:A,eixos:false,anima:true,
  controles:[{k:'i',rot:'corrente i',min:1,max:5,passo:1,v:2,un:' A'}],
  extra:function(g){var i=g.st.v.i;circSimples(g,i);
    fio(g,[[5,5.35],[5,6.65]],'div',3,[6,5]);ctr(g,5,4.9,'por aqui passam '+i+' C a cada segundo','div',17);
    g.seta(2.6,6.5,3.8,6.5,'accent',3);ctr(g,3.2,6.8,'i','accent',18);ctr(g,2.75,3.5,'fonte');ctr(g,7.55,3.5,'resistor')},
  leitura:function(st){return[['corrente',st.v.i+' A'],['carga que passa em 1 s',st.v.i+' C'],['em 10 s',10*st.v.i+' C']]}},
 guarda:{nome:'Corrente',tex:'$$i=\\frac{dq}{dt}$$',nota:'Carga por tempo. $1\\,\\text{A}=1\\,\\text{C/s}$. Sentido convencional: do $+$ para o $-$ por fora da fonte.'}},

{tipo:'meta',
 dado:'Entram no nó: $i_1=3\\,\\text{A}$ e $i_2$.$\\quad$Sai: $i_3=5\\,\\text{A}$.',
 fala:'Ajuste $i_2$ até não sobrar nem faltar carga no nó.',
 fig:{jan:J,asp:A,eixos:false,
  controles:[{k:'i2',rot:'i₂',min:0,max:6,passo:.5,v:.5,d:1,un:' A'}],
  extra:function(g){figNo(g,[{ang:150,i:3,ent:1,rot:'i₁'},{ang:210,i:g.st.v.i2,ent:1,rot:'i₂',d:1},{ang:0,i:5,ent:0,rot:'i₃'}],true)},
  leitura:function(st){var e=3+st.v.i2;return[['entra por segundo','3 + '+fmt(st.v.i2,1)+' = '+fmt(e,1)+' C'],['sai por segundo','5 C'],['saldo no nó',fmt(e-5,1)+' C/s']]}},
 meta:function(st){return Math.abs(st.v.i2-2)<.01},
 porque:'Um nó é só um ponto de fio, não é um reservatório. Tudo que entra por segundo tem que sair.',
 conta:'$$\\underbrace{3+2}_{\\text{entra}}=\\underbrace{5}_{\\text{sai}}$$'},

{tipo:'escolha',
 dado:'Num nó entram $2\\,\\text{A}$ e $4\\,\\text{A}$. Um terceiro fio, bem fino, é a única saída.',
 fala:'Quanta corrente sai pelo fio fino?',g2:true,
 fig:{jan:J,asp:A,eixos:false,extra:function(g){var f=g.st.fim;
   figNo(g,[{ang:150,i:2,ent:1,rot:'i₁'},{ang:210,i:4,ent:1,rot:'i₂'},{ang:0,i:f?6:null,ent:0,rot:'i₃',txt:f?'i₃ = 6 A':'i₃ = ?'}],f)}},
 opcoes:['$6\\,\\text{A}$','Menos de $6\\,\\text{A}$, o fio fino segura','$3\\,\\text{A}$','$2\\,\\text{A}$'],certa:0,
 porque:'Fio fino muda a corrente do circuito todo, mas no nó a conta sempre fecha: se entram 6, saem 6.',
 conta:'$$i_3=i_1+i_2=2+4=6\\,\\text{A}$$'},

{tipo:'deducao',rot:'De onde vem · LKC',
 dado:'Entram $3\\,\\text{A}$ e $2\\,\\text{A}$, sai $5\\,\\text{A}$.',
 fala:'A conta do nó, agora em símbolos.',
 fig:{jan:J,asp:A,eixos:false,extra:function(g){
   figNo(g,[{ang:150,i:3,ent:1,rot:'i₁'},{ang:210,i:2,ent:1,rot:'i₂'},{ang:0,i:5,ent:0,rot:'i₃'}],g.st.n>=3)}},
 linhas:[
  {eq:'$$\\underbrace{3+2}_{\\text{entra, C/s}}-\\underbrace{5}_{\\text{sai, C/s}}=0$$',por:'É o saldo que você zerou com o slider.'},
  {eq:'$$\\frac{dq_{\\text{nó}}}{dt}=\\sum i_{\\text{entra}}-\\sum i_{\\text{sai}}$$',por:'Conservação de carga: carga não some nem aparece. O que entra menos o que sai é o que ficaria parado no nó.'},
  {eq:'$$\\frac{dq_{\\text{nó}}}{dt}=0$$',por:'Um nó não armazena nem acumula carga.'},
  {eq:'$$\\sum i_{\\text{entra}}=\\sum i_{\\text{sai}}$$',por:'Lei de Kirchhoff das Correntes (LKC).'}],
 guarda:{nome:'LKC (nó)',tex:'$$\\sum i_{\\text{entra}}=\\sum i_{\\text{sai}}$$',nota:'Vem da conservação de carga: nó não acumula carga.'}},

{tipo:'numero',rot:'Na prova · Atividade 3 dos slides (1 de 3)',
 dado:'No nó da esquerda entram $i_2=2\\,\\text{A}$ e $i_3=3\\,\\text{A}$. Sai $i_A$.',
 fala:'Quanto vale $i_A$?',un:'A',
 fig:{jan:J,asp:A,eixos:false,extra:function(g){figA3(g,1)}},
 resposta:5,porque:'Comece pelo nó em que só falta uma corrente.',
 conta:'$$i_A=i_2+i_3=2+3=5\\,\\text{A}$$'},

{tipo:'numero',rot:'Na prova · Atividade 3 dos slides (2 de 3)',
 dado:'Nó central (a barra roxa é um nó só).<br>Entram: $i_A=5$, $i_4=4$ e $i_B$ (seta chutada entrando).<br>Saem: $i_1=1$ e $i_5=2$.',
 fala:'Quanto vale $i_B$, com sinal?',un:'A',
 fig:{jan:J,asp:A,eixos:false,extra:function(g){figA3(g,2)}},
 resposta:-6,porque:'Deu negativo: a corrente real vai contra a seta chutada. Não apague, siga com o sinal.',
 conta:'$$\\underbrace{5+4+i_B}_{\\text{entra}}=\\underbrace{1+2}_{\\text{sai}}\\ \\Rightarrow\\ i_B=3-9=-6\\,\\text{A}$$'},

{tipo:'escolha',rot:'Na prova · Atividade 3 dos slides (3 de 3)',
 dado:'Nó da direita: entram $i$ (seta chutada para a esquerda) e $i_6=2\\,\\text{A}$. Sai $i_B=-6\\,\\text{A}$.',
 fala:'Qual é a corrente $i$ de verdade?',g2:true,
 fig:{jan:J,asp:A,eixos:false,extra:function(g){figA3(g,3)}},
 opcoes:['$8\\,\\text{A}$ para a direita','$8\\,\\text{A}$ para a esquerda','$4\\,\\text{A}$ para a direita','$4\\,\\text{A}$ para a esquerda'],certa:0,
 porque:'$i=-8\\,\\text{A}$ com a seta para a esquerda. O sinal negativo inverte: 8 A para a direita.',
 conta:'$$i+i_6=i_B\\ \\Rightarrow\\ i=\\underbrace{-6}_{i_B}-\\underbrace{2}_{i_6}=-8\\,\\text{A}$$',
 guarda:{nome:'Corrente negativa',tex:'$$i&lt;0\\ \\Rightarrow\\ \\text{sentido oposto}$$',nota:'Chute um sentido, faça a conta com sinal. Se der negativo, a corrente real vai contra a seta.'}},

{tipo:'meta',
 dado:'Volta completa saindo de $a$: a fonte sobe $12\\,\\text{V}$, $R_1$ cai $5\\,\\text{V}$, $R_2$ cai o que você escolher.',
 fala:'Ajuste a queda em $R_2$ até a volta terminar na mesma altura em que começou.',
 fig:{jan:[0,12,0,7],asp:12/7,eixos:false,
  controles:[{k:'v2',rot:'queda em R₂',min:0,max:10,passo:1,v:2,un:' V'}],
  extra:function(g){figAlt(g,12,5,g.st.v.v2)},
  leitura:function(st){return[['sobe na fonte','+12 V'],['cai em R₁','−5 V'],['cai em R₂','−'+st.v.v2+' V'],['soma da volta',fmt(7-st.v.v2,0)+' V']]}},
 meta:function(st){return st.v.v2===7},
 porque:'Tensão é energia por carga. O coulomb que deu a volta está no mesmo ponto, então tem a mesma energia de antes.',
 conta:'$$+12-5-7=0$$',
 guarda:{nome:'Tensão',tex:'$$v=\\frac{dw}{dq}$$',nota:'Energia por carga. $1\\,\\text{V}=1\\,\\text{J/C}$.'}},

{tipo:'deducao',rot:'De onde vem · LKT',
 dado:'Fonte: $+12\\,\\text{V}$.$\\quad$Quedas: $5\\,\\text{V}$ em $R_1$ e $7\\,\\text{V}$ em $R_2$.',
 fala:'A volta na malha, agora em símbolos.',
 fig:{jan:[0,12,0,7],asp:12/7,eixos:false,extra:function(g){figAlt(g,12,5,7)}},
 linhas:[
  {eq:'$$+12-5-7=0$$',por:'A volta que você fechou: sobe na fonte, desce nos resistores.'},
  {eq:'$$v=\\frac{dw}{dq}$$',por:'Tensão é energia por carga. A fonte dá 12 J a cada coulomb, os resistores tiram 5 J e 7 J.'},
  {eq:'$$\\Delta w_{\\text{volta}}=0$$',por:'Conservação de energia: o coulomb voltou ao ponto $a$, então voltou à energia que tinha em $a$.'},
  {eq:'$$\\sum_{\\text{malha}} v=0$$',por:'Lei de Kirchhoff das Tensões (LKT). Aumento entra com $+$, queda entra com $-$.'}],
 guarda:{nome:'LKT (malha)',tex:'$$\\sum_{\\text{malha}} v=0$$',nota:'Vem da conservação de energia. Vale para qualquer caminho fechado. Aumentos com $+$, quedas com $-$.'}},

{tipo:'escolha',rot:'Na prova · Atividade 4 dos slides',
 dado:'Convenção passiva: no resistor a corrente entra pelo $+$. Na fonte ela sai pelo $+$. As setas já seguem essa regra.',
 fala:'Qual é a LKC do nó marcado em azul?',
 fig:{jan:[0,12,0,7.8],asp:12/7.8,eixos:false,extra:function(g){figA4(g,'no')}},
 opcoes:['$i_3+i_4=i_6$','$i_3=i_4+i_6$','$i_3+i_4+i_6=0$','$i_4=i_6$'],certa:0,
 porque:'$i_3$ e $i_4$ apontam para o nó, $i_6$ sai dele. (Os slides listam 6 equações e esquecem o nó entre $v_4$ e $v_5$: $i_4+i_5=0$.)',
 conta:'$$\\underbrace{i_3+i_4}_{\\text{entram}}=\\underbrace{i_6}_{\\text{sai}}$$',
 guarda:{nome:'Convenção passiva',tex:'$$\\text{passivo: } i \\text{ entra no } +$$',nota:'Resistor, capacitor, indutor: corrente entra pelo $+$ (queda de tensão). Fonte: corrente sai pelo $+$ (aumento de tensão).'}},

{tipo:'escolha',rot:'Na prova · Atividade 4 dos slides',
 dado:'Malha da esquerda, sentido horário, começando embaixo à esquerda: $v_2 \\to v_1 \\to v_3 \\to v_4 \\to v_5$.',
 fala:'Qual é a equação da LKT?',
 fig:{jan:[0,12,0,7.8],asp:12/7.8,eixos:false,extra:function(g){figA4(g,'malha')}},
 opcoes:['$+v_2+v_1-v_3-v_4-v_5=0$','$+v_2+v_1+v_3+v_4+v_5=0$','$+v_2+v_1-v_3+v_4+v_5=0$','$+v_1-v_3-v_4=0$'],certa:0,
 porque:'Atravessou do $-$ para o $+$: subiu, sinal $+$. Atravessou do $+$ para o $-$: caiu, sinal $-$.',
 conta:'$$\\underbrace{+v_2+v_1}_{\\text{subindo, de − para +}}\\ \\underbrace{-v_3-v_4-v_5}_{\\text{de + para −}}=0$$'},

{tipo:'escolha',rot:'Modelagem topológica',
 dado:'Ramo: um elemento. Nó: ponto onde ramos se ligam. Malha: caminho fechado.',
 fala:'Quantos nós tem este circuito?',g2:true,
 fig:{jan:J,asp:A,eixos:false,extra:figTopo},
 opcoes:['4','6','5','3'],certa:0,
 porque:'Fio ideal não tem diferença de potencial: os três pontos de baixo são o mesmo nó D. Ramos: 5 (um por elemento). Malhas: ABDA, BCDB, ABCDA.',
 guarda:{nome:'Topologia',tex:'$$\\text{ramo}\\quad\\text{nó}\\quad\\text{malha}$$',nota:'Ramo: um elemento. Nó: ponto de ligação (o fio inteiro é um nó só). Malha: caminho que começa e termina no mesmo nó.'}},

{tipo:'escolha',rot:'Na prova · Atividades 1 e 2 dos slides',
 dado:'Nós: A, B, C, D, E, F, G (7). Ramos: 9, um por componente.',
 fala:'Qual par de componentes está em série?',
 fig:{jan:[0,10.6,0,7],asp:10.6/7,eixos:false,extra:figA1},
 opcoes:['A fonte Vs e o resistor de 3 kΩ','O resistor de 3 kΩ e o indutor de 2 H','Os dois capacitores de 1 pF','O resistor de 2 kΩ e o capacitor de 1 pF'],certa:0,
 porque:'Série = mesma corrente: o nó entre os dois só pode ter esses dois ramos (nó A). Em B chegam três. Também em série: 2 H com 0,5 pF, e 5 kΩ com 1 kΩ. Em paralelo: nenhum par divide os mesmos dois nós.',
 guarda:{nome:'Série e paralelo',tex:'$$\\text{série: mesma } i$$$$\\text{paralelo: mesma } v$$',nota:'Série: nó entre eles sem terceiro ramo. Paralelo: ligados nos mesmos dois nós. Pode não ser nenhum dos dois.'}},

{tipo:'ver',rot:'De onde vem · potência (1)',
 fala:'Cada coulomb entrega $v$ joules no resistor, e passam $i$ coulombs por segundo. <small>Mexa nos dois e veja quantos joules por segundo o resistor recebe.</small>',
 fig:{jan:J,asp:A,eixos:false,anima:true,
  controles:[{k:'v',rot:'v (J por C)',min:2,max:12,passo:2,v:6,un:' V'},{k:'i',rot:'i (C por s)',min:1,max:5,passo:1,v:2,un:' A'}],
  extra:function(g){var v=g.st.v.v,i=g.st.v.i;circSimples(g,i,v*i/60);
    ctr(g,.4,3.5,v+' V');ctr(g,5,3.9,'cada coulomb entrega '+v+' J','ink',17);ctr(g,5,3.2,'passam '+i+' coulombs por segundo','accent',17);
    ctr(g,5,2.2,v*i+' J por segundo','grad',20)},
  leitura:function(st){return[['joules por coulomb',st.v.v],['coulombs por segundo',st.v.i],['joules por segundo',st.v.v+' × '+st.v.i+' = '+st.v.v*st.v.i+' W']]}}},

{tipo:'deducao',rot:'De onde vem · potência (2)',
 dado:'$v=6\\,\\text{V}=6\\,\\text{J/C}\\qquad i=2\\,\\text{A}=2\\,\\text{C/s}$',
 fala:'A mesma multiplicação, em símbolos.',
 fig:{jan:J,asp:A,eixos:false,extra:function(g){circSimples(g,2,.2);ctr(g,.4,3.5,'6 V');ctr(g,5,3.9,'cada coulomb entrega 6 J','ink',17);ctr(g,5,3.2,'passam 2 coulombs por segundo','accent',17);ctr(g,5,2.2,'12 J por segundo','grad',20)}},
 linhas:[
  {eq:'$$\\underbrace{6}_{\\text{J/C}}\\times\\underbrace{2}_{\\text{C/s}}=12\\,\\text{J/s}$$',por:'A conta dos dois sliders. O coulomb cancela.'},
  {eq:'$$p=\\frac{dw}{dt}$$',por:'Definição de potência: energia por tempo. $1\\,\\text{W}=1\\,\\text{J/s}$.'},
  {eq:'$$p=\\underbrace{\\frac{dw}{dq}}_{v}\\cdot\\underbrace{\\frac{dq}{dt}}_{i}$$',por:'Regra da cadeia: energia por carga vezes carga por tempo.'},
  {eq:'$$p=v\\cdot i$$',por:'Vale para qualquer componente.'}],
 guarda:{nome:'Potência',tex:'$$p=\\frac{dw}{dt}=v\\cdot i$$',nota:'Energia por carga vezes carga por tempo. $\\text{V}\\cdot\\text{A}=\\text{W}$.'}},

{tipo:'escolha',rot:'Diagnóstico de ramo',
 dado:'Num ramo, $v=10\\,\\text{V}$ e uma corrente de $2\\,\\text{A}$ <b>sai</b> pelo terminal $+$.',
 fala:'O que esse ramo está fazendo?',g2:true,
 fig:{jan:J,asp:A,eixos:false,extra:figRamo},
 opcoes:['Fornece $20\\,\\text{W}$','Absorve $20\\,\\text{W}$','Fornece $5\\,\\text{W}$','Absorve $5\\,\\text{W}$'],certa:0,
 porque:'Corrente saindo pelo $+$: a carga sai com mais energia do que entrou, o ramo age como fonte. Entrando pelo $+$, ele absorveria.',
 conta:'$$p=v\\cdot i=10\\cdot 2=20\\,\\text{W}\\quad(\\text{fornecida})$$',
 guarda:{nome:'Absorve ou fornece',tex:'$$i \\text{ entra no } + :\\ \\text{absorve}$$',nota:'Corrente entra pelo $+$: o ramo absorve $p=vi$ (passivo). Corrente sai pelo $+$: o ramo fornece $p=vi$ (ativo).'}},

{tipo:'numero',rot:'Relação de potência',
 dado:'Fonte de $12\\,\\text{V}$ com $2\\,\\text{A}$: fornece $24\\,\\text{W}$.$\\quad R_1$ absorve $8\\,\\text{W}$.',
 fala:'Quanto $R_2$ absorve?',un:'W',
 fig:{jan:J,asp:A,eixos:false,extra:figSerie},
 resposta:16,porque:'Energia se conserva a cada segundo: potência fornecida = soma das potências absorvidas.',
 conta:'$$\\underbrace{24}_{\\text{fornecida}}=\\underbrace{8}_{R_1}+p_2\\ \\Rightarrow\\ p_2=16\\,\\text{W}$$$$\\text{conferindo: }\\ v_2=12-\\underbrace{2\\cdot 2}_{v_1=4}=8\\,\\text{V},\\quad p_2=8\\cdot 2=16\\,\\text{W}$$',
 guarda:{nome:'Balanço de potência',tex:'$$\\sum p_{\\text{fornecida}}=\\sum p_{\\text{absorvida}}$$',nota:'Num circuito inteiro, o que as fontes fornecem é o que os outros ramos absorvem.'}},

{tipo:'numero',rot:'Sem olhar o caderno',
 dado:'Num nó entram $7\\,\\text{A}$ e $1\\,\\text{A}$. Saem $3\\,\\text{A}$ e $i$.',
 fala:'Quanto vale $i$?',un:'A',
 resposta:5,porque:'LKC: o que entra é igual ao que sai.',
 conta:'$$\\underbrace{7+1}_{\\text{entra}}=\\underbrace{3+i}_{\\text{sai}}\\ \\Rightarrow\\ i=8-3=5\\,\\text{A}$$'},

{tipo:'numero',rot:'Sem olhar o caderno',
 dado:'Malha com uma fonte de $20\\,\\text{V}$ e três resistores. As quedas são $8\\,\\text{V}$, $5\\,\\text{V}$ e $v$.',
 fala:'Quanto vale $v$?',un:'V',
 resposta:7,porque:'LKT: a soma das tensões na volta completa é zero.',
 conta:'$$+20-8-5-v=0\\ \\Rightarrow\\ v=20-13=7\\,\\text{V}$$'},

{tipo:'escolha',rot:'Sem olhar o caderno',
 fala:'LKC e LKT vêm, nessa ordem, da conservação de quê?',g2:true,
 opcoes:['Carga e energia','Energia e carga','Corrente e tensão','Potência e carga'],certa:0,
 porque:'LKC: o nó não acumula carga. LKT: a carga que dá a volta retorna à mesma energia.'},

{tipo:'escolha',rot:'Sem olhar o caderno',
 fala:'Qual destas é a definição de <b>tensão</b>?',g2:true,
 opcoes:['$\\dfrac{dq}{dt}$','$\\dfrac{dw}{dq}$','$\\dfrac{dw}{dt}$','$\\dfrac{dq}{dw}$'],certa:1,
 porque:'Tensão: energia por carga (J/C). $dq/dt$ é corrente (C/s) e $dw/dt$ é potência (J/s).',
 conta:'$$i=\\frac{dq}{dt}\\qquad v=\\frac{dw}{dq}\\qquad p=\\frac{dw}{dt}=v\\cdot i$$'}
]});
})();

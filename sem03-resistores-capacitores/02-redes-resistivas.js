// Sem03 · Lição 2 · Redes resistivas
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
var J=[0,10,0,7],A=10/7;
function ret(g,x0,y0,x1,y1,k,al){var c=g.c;c.globalAlpha=al==null?1:al;c.fillStyle=cor(g,k);c.fillRect(g.X(x0),g.Y(y1),g.X(x1)-g.X(x0),g.Y(y0)-g.Y(y1));c.globalAlpha=1}
// fonte + um resistor
function figOhm(g,V,R,o){o=o||{};var i=V/R;
  fio(g,[[1.5,4.2],[1.5,6],[8.5,6]]);fio(g,[[8.5,1],[1.5,1],[1.5,2.8]]);
  cargas(g,LOOP,g.st.t*i*.5,16,'accent');
  resistor(g,8.5,6,8.5,1,'div',3);
  if(o.fonteI)fonteI(g,1.5,3.5,.7);else fonteV(g,1.5,3.5,.7);
  ctr(g,o.fonteI?.45:.4,3.5,o.Vt||(V+' V'));ctr(g,7.3,3.5,o.Rt||('R = '+R+' Ω'),'div');
  g.seta(4.3,6.45,5.7,6.45,'accent',3);ctr(g,5,6.82,o.it||('i = '+fmt(i,1)+' A'),'accent');
  (o.txt||[]).forEach(function(t){ctr(g,t[0],t[1],t[2],t[3]||'ink',t[4]||17)});
}
// série (divisor de tensão)
function figSer(g,V,R1,R2,o){o=o||{};var i=V/(R1+R2),v1=R1*i,v2=R2*i,d=1;
  fio(g,[[1.5,4.2],[1.5,6]]);fio(g,[[8.5,1],[1.5,1],[1.5,2.8]]);
  cargas(g,LOOP,g.st.t*i*.6,16,'accent');
  resistor(g,1.5,6,8.5,6,'div',3);resistor(g,8.5,6,8.5,1,'rot',3);fonteV(g,1.5,3.5,.7);
  ctr(g,.4,3.5,V+' V');
  ctr(g,5,6.62,'R₁ = '+R1+' Ω','div');ctr(g,5,5.3,'v₁ = '+fmt(v1,d)+' V','div');
  ctr(g,7.05,3.9,'R₂ = '+R2+' Ω','rot');ctr(g,7.05,3.3,(o.saida?'saída v₂ = ':'v₂ = ')+fmt(v2,d)+' V','rot');
  g.seta(2.2,6.45,3.4,6.45,'accent',3);ctr(g,2.8,6.82,'i = '+fmt(i,d)+' A','accent');
  var x0=2.6,x1=5.8,xm=x0+(x1-x0)*v1/V;
  ret(g,x0,1.9,xm,2.4,'div',.85);ret(g,xm,1.9,x1,2.4,'rot',.85);
  ctr(g,(x0+x1)/2,2.8,'os '+V+' V repartidos','muted',15);
  ctr(g,(x0+xm)/2,1.55,fmt(v1,d),'div',15);ctr(g,(xm+x1)/2,1.55,fmt(v2,d),'rot',15);
}
// paralelo
function figPar(g,V,R1,R2){var i1=V/R1,i2=V/R2,w=function(i){return Math.min(9,2+i*.6)};
  fio(g,[[1.5,4.2],[1.5,6],[8.5,6]]);fio(g,[[8.5,1],[1.5,1],[1.5,2.8]]);
  resistor(g,5.5,6,5.5,1,'div',3);resistor(g,8.5,6,8.5,1,'rot',3);fonteV(g,1.5,3.5,.7);no(g,5.5,6);no(g,5.5,1);
  ctr(g,.4,3.5,V+' V');
  ctr(g,4.1,4.6,'R₁ = '+R1+' Ω','div');ctr(g,4.1,2.3,'i₁ = '+fmt(i1,1)+' A','div');g.seta(5,4.1,5,2.9,'div',w(i1));
  ctr(g,7.15,4.6,'R₂ = '+R2+' Ω','rot');ctr(g,7.15,2.3,'i₂ = '+fmt(i2,1)+' A','rot');g.seta(8,4.1,8,2.9,'rot',w(i2));
  g.seta(2.4,6.45,3.8,6.45,'accent',w(i1+i2));ctr(g,3.1,6.85,'i = '+fmt(i1+i2,1)+' A','accent');
  ctr(g,7,5.45,'os dois ligados em '+V+' V','muted',15);
}
// R1 em série com (R2 paralelo R3)
function figMisto(g,txt){
  fio(g,[[1.5,4.2],[1.5,6]]);resistor(g,1.5,6,5.5,6,'accent',3);fio(g,[[5.5,6],[8.5,6]]);fio(g,[[8.5,1],[1.5,1],[1.5,2.8]]);
  resistor(g,5.5,6,5.5,1,'div',3);resistor(g,8.5,6,8.5,1,'rot',3);fonteV(g,1.5,3.5,.7);no(g,5.5,6);no(g,5.5,1);
  ctr(g,.4,3.5,'12 V');ctr(g,3.5,6.62,'R₁ = 2 Ω','accent');ctr(g,4.35,3.5,'R₂ = 6 Ω','div');ctr(g,7.35,3.5,'R₃ = 3 Ω','rot');
  (txt||[]).forEach(function(t){ctr(g,t[0],t[1],t[2],t[3]||'ok',t[4]||17)});
}
// Atividade 7 dos slides
function figA7(g,et){
  var fim=g.st.fim,k24=et===1?'div':'muted',k3=et===2?'rot':(et===3?'muted':'ink'),k15=et===3?'accent':'ink';
  resistor(g,1,5.5,4.5,5.5,k15,3);resistor(g,4.5,5.5,8.8,5.5,k24,3);resistor(g,8.8,5.5,8.8,1.5,k24,3);
  fio(g,[[8.8,1.5],[4.5,1.5]],k24);resistor(g,4.5,5.5,4.5,1.5,k3,3);resistor(g,4.5,1.5,1,1.5,k15,3);
  no(g,4.5,5.5);no(g,4.5,1.5);no(g,1,5.5,'bad',7);no(g,1,1.5,'bad',7);
  ctr(g,.45,5.5,'A','bad',19);ctr(g,.45,1.5,'B','bad',19);
  ctr(g,2.75,6.12,'R₁ = 100 Ω',k15);ctr(g,6.65,6.12,'R₂ = 30 Ω',k24);ctr(g,7.75,3.5,'R₄ = 30 Ω',k24);
  ctr(g,5.55,3.5,'R₃ = 50 Ω',k3);ctr(g,2.75,.88,'R₅ = 25 Ω',k15);
  if(et===1&&fim)ctr(g,6.65,4.6,'30 + 30 = 60 Ω','ok');
  if(et>=2)ctr(g,6.65,4.6,'R₂₄ = 60 Ω','div');
  if(et===2&&fim)ctr(g,6.65,2.4,'60 ∥ 50 ≈ 27,3 Ω','ok');
  if(et===3){ctr(g,6.65,2.4,'bloco ≈ 27,3 Ω','rot');if(fim)ctr(g,2.6,3.5,'Req ≈ 152,3 Ω','ok',19)}
}
// canos: em fila x lado a lado
function figCanos(g){
  var t=g.st.t,fim=g.st.fim,c=g.c;c.lineCap='butt';
  g.linha([[.8,5.2],[9.2,5.2]],'line',30);
  [[2.5,4.5],[5.5,7.5]].forEach(function(s){g.linha([[s[0],5.2],[s[1],5.2]],'surface',34);g.linha([[s[0],5.2],[s[1],5.2]],'div',10)});
  cargas(g,[[.8,5.2],[9.2,5.2]],t*.5,7,'accent',4);
  var up=[[.8,1.9],[3,1.9],[3.6,2.5],[6.4,2.5],[7,1.9],[9.2,1.9]],dn=[[.8,1.9],[3,1.9],[3.6,1.3],[6.4,1.3],[7,1.9],[9.2,1.9]];
  g.linha([[.8,1.9],[3,1.9]],'line',30);g.linha([[7,1.9],[9.2,1.9]],'line',30);
  g.linha(up.slice(1,5),'rot',10);g.linha(dn.slice(1,5),'rot',10);
  cargas(g,up,t*1,7,'accent',4);cargas(g,dn,t*1+.6,7,'accent',4);
  ctr(g,5,6.3,'em fila (série)','div',18);ctr(g,5,3.45,'lado a lado (paralelo)','rot',18);
  if(fim){ctr(g,5,4.25,'6 + 6 = 12 Ω, passa 1 A','div');ctr(g,5,.45,'dois caminhos de 6 Ω, passam 2 + 2 = 4 A','rot')}
}

Licao({
titulo:'Redes resistivas',cor:'div',proxima:'03-capacitores.html',
passos:[
{tipo:'ver',
 fala:'Mais tensão empurra mais corrente, mais resistência segura. <small>Mexa em $v$ e em $R$ e acompanhe a corrente.</small>',
 fig:{jan:J,asp:A,eixos:false,anima:true,
  controles:[{k:'V',rot:'tensão v',min:2,max:12,passo:2,v:6,un:' V'},{k:'R',rot:'resistência R',min:1,max:6,passo:1,v:3,un:' Ω'}],
  extra:function(g){figOhm(g,g.st.v.V,g.st.v.R)},
  leitura:function(st){var i=st.v.V/st.v.R;return[['i = v / R',st.v.V+' / '+st.v.R+' = '+fmt(i,2)+' A'],['conferindo: R · i',st.v.R+' × '+fmt(i,2)+' = '+st.v.V+' V']]}},
 guarda:{nome:'Lei de Ohm',tex:'$$v=R\\cdot i$$',nota:'Tensão no resistor = resistência vezes corrente. $\\Omega=\\text{V/A}$.'}},

{tipo:'escolha',
 dado:'Fonte de $12\\,\\text{V}$ ligada a um resistor $R$. A corrente é $i$.',
 fala:'Trocando o resistor por um de $2R$, a corrente vira...',g2:true,
 fig:{jan:J,asp:A,eixos:false,anima:true,extra:function(g){var f=g.st.fim;figOhm(g,12,f?12:6,{Rt:f?'2R':'R',it:f?'i / 2':'i'})}},
 opcoes:['$i/2$','$2i$','$i$, a fonte manda a mesma corrente','$i/4$'],certa:0,
 porque:'Fonte de tensão fixa a tensão, não a corrente. Com $v$ fixo, dobrar $R$ corta a corrente pela metade.',
 conta:'$$i_{\\text{nova}}=\\frac{v}{2R}=\\frac12\\cdot\\underbrace{\\frac{v}{R}}_{i}=\\frac{i}{2}$$'},

{tipo:'escolha',
 dado:'Dois resistores iguais de $6\\,\\Omega$ e uma fonte de $12\\,\\text{V}$. Resistor = cano estreito.',
 fala:'Em qual arranjo sai mais corrente da fonte?',
 fig:{jan:J,asp:A,eixos:false,anima:true,extra:figCanos},
 opcoes:['Lado a lado (paralelo)','Em fila (série)','Dá na mesma, são os mesmos resistores'],certa:0,
 porque:'Em fila, a corrente tem que vencer os dois estreitamentos. Lado a lado, ela ganha um caminho a mais.',
 conta:'$$\\text{série: }\\ i=\\frac{12}{6+6}=1\\,\\text{A}\\qquad\\text{paralelo: }\\ i=\\frac{12}{6}+\\frac{12}{6}=4\\,\\text{A}$$'},

{tipo:'ver',rot:'De onde vem · série (1)',
 dado:'Fonte de $12\\,\\text{V}$, $R_1$ e $R_2$ em fila: um caminho só.',
 fala:'A mesma corrente passa pelos dois, e cada um fica com um pedaço dos 12 V. <small>Mexa nas resistências e some as duas quedas.</small>',
 fig:{jan:J,asp:A,eixos:false,anima:true,
  controles:[{k:'R1',rot:'R₁',min:1,max:6,passo:1,v:2,un:' Ω'},{k:'R2',rot:'R₂',min:1,max:6,passo:1,v:4,un:' Ω'}],
  extra:function(g){figSer(g,12,g.st.v.R1,g.st.v.R2)},
  leitura:function(st){var a=st.v.R1,b=st.v.R2,i=12/(a+b);return[['i = 12 / ('+a+' + '+b+')',fmt(i,2)+' A'],['v₁ = R₁·i',fmt(a*i,2)+' V'],['v₂ = R₂·i',fmt(b*i,2)+' V'],['v₁ + v₂','12 V']]}}},

{tipo:'deducao',rot:'De onde vem · série (2)',
 dado:'Fonte de $12\\,\\text{V}$, $R_1=2\\,\\Omega$ e $R_2=4\\,\\Omega$ em série. Corrente: $2\\,\\text{A}$.',
 fala:'A soma das quedas, agora em símbolos.',
 fig:{jan:J,asp:A,eixos:false,extra:function(g){figSer(g,12,2,4)}},
 linhas:[
  {eq:'$$\\underbrace{2\\cdot 2}_{v_1=4}+\\underbrace{4\\cdot 2}_{v_2=8}=12\\,\\text{V}$$',por:'As duas quedas que você viu somarem a tensão da fonte.'},
  {eq:'$$v=v_1+v_2$$',por:'LKT na malha: a fonte sobe $v$, os resistores descem $v_1$ e $v_2$.'},
  {eq:'$$v=R_1\\,i+R_2\\,i$$',por:'Lei de Ohm em cada um, com a mesma corrente $i$ (só existe um caminho).'},
  {eq:'$$v=(R_1+R_2)\\,i$$',por:'Para a fonte, os dois juntos agem como um resistor só.'},
  {eq:'$$R_{eq}=R_1+R_2+\\dots+R_n$$',por:'Resistência equivalente em série: soma.'}],
 guarda:{nome:'Série',tex:'$$R_{eq}=R_1+R_2+\\dots+R_n$$',nota:'Mesma corrente em todos, tensões somam (LKT).'}},

{tipo:'meta',rot:'Divisor de tensão',
 dado:'Fonte de $12\\,\\text{V}$, $R_1=6\\,\\Omega$ fixo. A saída é a tensão em $R_2$.',
 fala:'Ajuste $R_2$ até a saída ser $3\\,\\text{V}$.',
 fig:{jan:J,asp:A,eixos:false,
  controles:[{k:'R2',rot:'R₂',min:1,max:12,passo:1,v:10,un:' Ω'}],
  extra:function(g){figSer(g,12,6,g.st.v.R2,{saida:true})},
  leitura:function(st){var b=st.v.R2,i=12/(6+b);return[['i = 12 / (6 + '+b+')',fmt(i,2)+' A'],['saída v₂ = R₂·i',fmt(b*i,2)+' V'],['fração R₂ / (R₁+R₂)',b+' / '+(6+b)]]}},
 meta:function(st){return st.v.R2===2},
 porque:'$R_2$ fica com a fração $R_2/(R_1+R_2)$ da tensão: aqui, 2 partes de 8.',
 conta:'$$v_2=R_2\\cdot i=R_2\\cdot\\frac{v}{R_1+R_2}=\\underbrace{2}_{R_2}\\cdot\\underbrace{\\frac{12}{6+2}}_{i=1{,}5\\,\\text{A}}=3\\,\\text{V}$$',
 guarda:{nome:'Divisor de tensão',tex:'$$v_2=v\\cdot\\frac{R_2}{R_1+R_2}$$',nota:'Em série, cada resistor fica com a fração da tensão igual à sua fração da resistência total. Vem de $v_2=R_2\\,i$ com $i=v/(R_1+R_2)$.'}},

{tipo:'ver',rot:'De onde vem · paralelo (1)',
 dado:'Fonte de $12\\,\\text{V}$, $R_1$ e $R_2$ ligados nos mesmos dois nós.',
 fala:'Cada resistor recebe os 12 V inteiros e puxa a sua própria corrente. <small>Mexa nas resistências e some as duas correntes.</small>',
 fig:{jan:J,asp:A,eixos:false,
  controles:[{k:'R1',rot:'R₁',min:1,max:6,passo:1,v:3,un:' Ω'},{k:'R2',rot:'R₂',min:1,max:6,passo:1,v:6,un:' Ω'}],
  extra:function(g){figPar(g,12,g.st.v.R1,g.st.v.R2)},
  leitura:function(st){var a=st.v.R1,b=st.v.R2,i=12/a+12/b;return[['i₁ = 12 / '+a,fmt(12/a,2)+' A'],['i₂ = 12 / '+b,fmt(12/b,2)+' A'],['i = i₁ + i₂',fmt(i,2)+' A'],['a fonte enxerga 12 / i',fmt(12/i,2)+' Ω']]}}},

{tipo:'deducao',rot:'De onde vem · paralelo (2)',
 dado:'Fonte de $12\\,\\text{V}$, $R_1=3\\,\\Omega$ e $R_2=6\\,\\Omega$ em paralelo.',
 fala:'A soma das correntes, agora em símbolos.',
 fig:{jan:J,asp:A,eixos:false,extra:function(g){figPar(g,12,3,6)}},
 linhas:[
  {eq:'$$\\underbrace{\\frac{12}{3}}_{i_1=4}+\\underbrace{\\frac{12}{6}}_{i_2=2}=6\\,\\text{A}$$',por:'As duas correntes que você viu somarem na fonte.'},
  {eq:'$$i=i_1+i_2$$',por:'LKC no nó de cima: o que chega da fonte se divide entre os dois ramos.'},
  {eq:'$$i=\\frac{v}{R_1}+\\frac{v}{R_2}$$',por:'Lei de Ohm em cada um, com a mesma tensão $v$ (mesmos dois nós).'},
  {eq:'$$\\frac{i}{v}=\\frac{1}{R_1}+\\frac{1}{R_2}$$',por:'Dividindo tudo por $v$. O lado esquerdo é $1/R_{eq}$, pois $v=R_{eq}\\,i$.'},
  {eq:'$$\\frac{1}{R_{eq}}=\\frac{1}{R_1}+\\frac{1}{R_2}+\\dots+\\frac{1}{R_n}$$',por:'Com 3 e 6: $\\frac13+\\frac16=\\frac12$, logo $R_{eq}=2\\,\\Omega$. Sempre menor que o menor resistor.'}],
 guarda:{nome:'Paralelo',tex:'$$\\frac{1}{R_{eq}}=\\frac{1}{R_1}+\\frac{1}{R_2}+\\dots+\\frac{1}{R_n}$$',nota:'Mesma tensão em todos, correntes somam (LKC). Resultado menor que o menor resistor. Não esqueça de inverter no final.'}},

{tipo:'escolha',rot:'De onde vem · potência no resistor',
 dado:'$p=v\\cdot i\\qquad v=R\\cdot i$',
 fala:'Juntando as duas, qual fórmula de potência vale para um resistor?',g2:true,
 fig:{jan:J,asp:A,eixos:false,anima:true,extra:function(g){figOhm(g,6,3,{Vt:'v',Rt:'R',it:'i',txt:[[4.6,3.9,'p = v · i','ink',19],[4.6,3.1,'v = R · i','div',19]]})}},
 opcoes:['$p=R\\,i^2$','$p=R^2\\,i$','$p=\\dfrac{R}{v^2}$','$p=\\dfrac{i^2}{R}$'],certa:0,
 porque:'Os slides pedem para não decorar: troque $v$ (ou $i$) usando a Lei de Ohm.',
 conta:'$$p=\\underbrace{v}_{R\\,i}\\cdot i=R\\,i^2\\qquad\\qquad p=v\\cdot\\underbrace{i}_{v/R}=\\frac{v^2}{R}$$',
 guarda:{nome:'Potência no resistor',tex:'$$p=R\\,i^2=\\frac{v^2}{R}$$',nota:'Só para resistores. Sai de $p=v\\,i$ trocando $v=R\\,i$ ou $i=v/R$.'}},

{tipo:'numero',rot:'Na prova · Atividade 6a dos slides',
 dado:'Fonte de $30\\,\\text{V}$ ligada a um resistor de $5\\,\\text{k}\\Omega$.',
 fala:'Qual a potência fornecida pela fonte, em mW?',un:'mW',
 fig:{jan:J,asp:A,eixos:false,extra:function(g){var f=g.st.fim;figOhm(g,30,5,{Rt:'5 kΩ',it:f?'i = 6 mA':'i = ?',txt:f?[[4.6,3.5,'p = 30 V · 6 mA = 180 mW','ok']]:[]})}},
 resposta:180,porque:'Pela LKT, o resistor fica com os 30 V da fonte. Tudo em unidade base: 30 V · 0,006 A = 0,18 W, que são 180 mW.',
 conta:'$$i=\\frac{30\\,\\text{V}}{5000\\,\\Omega}=0{,}006\\,\\text{A}=6\\,\\text{mA}$$$$p=v\\cdot i=30\\,\\text{V}\\cdot 0{,}006\\,\\text{A}=0{,}18\\,\\text{W}=180\\,\\text{mW}$$$$\\text{Atalho: }30\\,\\text{V}\\cdot 6\\,\\text{mA}=180\\,\\text{mW}$$',
 guarda:{nome:'Prefixos',tex:'$$\\frac{\\text{V}}{\\text{k}\\Omega}=\\text{mA}\\qquad\\text{V}\\cdot\\text{mA}=\\text{mW}$$',nota:'Também: $\\text{k}\\Omega\\cdot\\text{mA}=\\text{V}$. O quilo cancela o mili.'}},

{tipo:'numero',rot:'Na prova · Atividade 6b dos slides',
 dado:'Fonte de <b>corrente</b> de $3\\,\\text{mA}$ ligada a um resistor de $10\\,\\text{k}\\Omega$.',
 fala:'Qual a potência fornecida pela fonte, em mW?',un:'mW',
 fig:{jan:J,asp:A,eixos:false,extra:function(g){var f=g.st.fim;figOhm(g,6,3,{fonteI:true,Vt:'3 mA',Rt:'10 kΩ',it:'i = 3 mA',txt:f?[[4.6,3.9,'v = 10 kΩ · 3 mA = 30 V','div'],[4.6,3.1,'p = 30 V · 3 mA = 90 mW','ok']]:[[4.6,3.5,'v = ?','div',19]]})}},
 resposta:90,porque:'Fonte de corrente fixa a corrente. A tensão é a que o resistor impuser: ache $v$ primeiro.',
 conta:'$$v=R\\cdot i=10\\,\\text{k}\\Omega\\cdot 3\\,\\text{mA}=30\\,\\text{V}\\qquad p=v\\cdot i=30\\cdot 3=90\\,\\text{mW}$$'},

{tipo:'escolha',rot:'Na prova · Atividade 7 dos slides (1 de 3)',
 dado:'Queremos $R_{eq}$ entre os terminais A e B.',
 fala:'Por onde começar a simplificar?',
 fig:{jan:J,asp:A,eixos:false,extra:function(g){figA7(g,1)}},
 opcoes:['$R_2$ e $R_4$, em série','$R_2$ e $R_3$, em paralelo','$R_1$ e $R_3$, em série','$R_3$ e $R_4$, em paralelo'],certa:0,
 porque:'Comece longe dos terminais. Entre $R_2$ e $R_4$ não chega nenhum terceiro ramo: mesma corrente, série.',
 conta:'$$R_{2,4}=R_2+R_4=30+30=60\\,\\Omega$$'},

{tipo:'escolha',rot:'Na prova · Atividade 7 dos slides (2 de 3)',
 dado:'$R_{2,4}=60\\,\\Omega$ está ligado nos mesmos dois nós que $R_3=50\\,\\Omega$.',
 fala:'Quanto vale esse paralelo?',g2:true,
 fig:{jan:J,asp:A,eixos:false,extra:function(g){figA7(g,2)}},
 opcoes:['$\\dfrac{300}{11}\\approx27{,}3\\,\\Omega$','$110\\,\\Omega$','$55\\,\\Omega$','$\\dfrac{11}{300}\\,\\Omega$'],certa:0,
 porque:'Paralelo dá menos que o menor (50). $11/300$ é o erro clássico: esquecer de inverter no final.',
 conta:'$$\\frac{1}{R}=\\frac{1}{60}+\\frac{1}{50}=\\frac{5+6}{300}=\\frac{11}{300}\\ \\Rightarrow\\ R=\\frac{300}{11}\\approx27{,}3\\,\\Omega$$$$\\text{ou, produto sobre soma: }\\ \\frac{60\\cdot50}{60+50}=\\frac{3000}{110}\\approx27{,}3\\,\\Omega$$',
 guarda:{nome:'Dois em paralelo',tex:'$$R_1\\parallel R_2=\\frac{R_1R_2}{R_1+R_2}$$',nota:'Produto sobre soma. Atalho só para dois resistores.'}},

{tipo:'numero',rot:'Na prova · Atividade 7 dos slides (3 de 3)',
 dado:'Em fila entre A e B: $R_1=100\\,\\Omega$, o bloco de $27{,}3\\,\\Omega$ e $R_5=25\\,\\Omega$.',
 fala:'Quanto vale $R_{eq}$?',un:'Ω',d:1,tol:.15,
 fig:{jan:J,asp:A,eixos:false,extra:function(g){figA7(g,3)}},
 resposta:152.3,porque:'Tudo que entra por A passa por $R_1$, pelo bloco e por $R_5$: série, soma.',
 conta:'$$R_{eq}=R_1+R_{2,3,4}+R_5=100+27{,}3+25=152{,}3\\,\\Omega$$'},

{tipo:'numero',rot:'Na prova · circuito completo (1 de 3)',
 dado:'Fonte de $12\\,\\text{V}$. $R_1=2\\,\\Omega$ em série com o paralelo de $R_2=6\\,\\Omega$ e $R_3=3\\,\\Omega$.',
 fala:'Qual a resistência equivalente vista pela fonte?',un:'Ω',
 fig:{jan:J,asp:A,eixos:false,extra:function(g){figMisto(g,g.st.fim?[[7,5.3,'6 ∥ 3 = 2 Ω','ok']]:[])}},
 resposta:4,porque:'Primeiro o paralelo, depois a série com $R_1$.',
 conta:'$$R_2\\parallel R_3=\\frac{6\\cdot3}{6+3}=2\\,\\Omega\\qquad R_{eq}=\\underbrace{2}_{R_1}+\\underbrace{2}_{R_2\\parallel R_3}=4\\,\\Omega$$'},

{tipo:'numero',rot:'Na prova · circuito completo (2 de 3)',
 dado:'Fonte de $12\\,\\text{V}$. $R_1=2\\,\\Omega$ em série com o paralelo de $6\\,\\Omega$ e $3\\,\\Omega$.$\\quad R_{eq}=4\\,\\Omega$.',
 fala:'Qual a queda de tensão em $R_1$?',un:'V',
 fig:{jan:J,asp:A,eixos:false,extra:function(g){figMisto(g,g.st.fim?[[3.5,5.35,'3 A, cai 6 V','accent'],[7,5.3,'sobram 6 V aqui','ok']]:[[3.5,5.35,'v₁ = ?','accent']])}},
 resposta:6,porque:'A corrente total passa inteira por $R_1$. Sobram $12-6=6\\,\\text{V}$ para o paralelo.',
 conta:'$$i=\\frac{v}{R_{eq}}=\\frac{12}{4}=3\\,\\text{A}\\qquad v_1=R_1\\cdot i=2\\cdot3=6\\,\\text{V}$$'},

{tipo:'numero',rot:'Na prova · circuito completo (3 de 3)',
 dado:'Fonte de $12\\,\\text{V}$, $R_{eq}=4\\,\\Omega$, corrente total $3\\,\\text{A}$.',
 fala:'Qual a potência total fornecida pela fonte?',un:'W',
 fig:{jan:J,asp:A,eixos:false,extra:function(g){figMisto(g,g.st.fim?[[3.5,5.35,'18 W','accent'],[4.35,2.9,'6 W','div'],[7.35,2.9,'12 W','rot']]:[[3.1,3.5,'3 A','ink']])}},
 resposta:36,porque:'Potência total é a da fonte, $v\\cdot i$. Ela bate com a soma do que cada resistor dissipa.',
 conta:'$$p=v\\cdot i=12\\cdot3=36\\,\\text{W}$$$$\\text{conferindo: }\\ \\underbrace{2\\cdot3^2}_{R_1:\\ 18}+\\underbrace{\\frac{6^2}{6}}_{R_2:\\ 6}+\\underbrace{\\frac{6^2}{3}}_{R_3:\\ 12}=36\\,\\text{W}$$',
 guarda:{nome:'Roteiro de rede resistiva',tex:'$$R_{eq}\\ \\to\\ i=\\frac{v}{R_{eq}}\\ \\to\\ p=v\\,i$$',nota:'Reduza a rede a um resistor, ache a corrente total, depois volte abrindo: queda em cada série, corrente em cada paralelo.'}},

{tipo:'numero',rot:'Sem olhar o caderno',
 dado:'$4\\,\\Omega$ e $12\\,\\Omega$ em paralelo.',
 fala:'Qual a resistência equivalente?',un:'Ω',
 resposta:3,porque:'Paralelo: soma dos inversos, ou produto sobre soma. Tem que dar menos que 4.',
 conta:'$$\\frac{4\\cdot12}{4+12}=\\frac{48}{16}=3\\,\\Omega$$'},

{tipo:'numero',rot:'Sem olhar o caderno',
 dado:'Fonte de $10\\,\\text{V}$ com $R_1=3\\,\\text{k}\\Omega$ e $R_2=2\\,\\text{k}\\Omega$ em série.',
 fala:'Qual a tensão em $R_2$?',un:'V',
 resposta:4,porque:'Divisor de tensão: $R_2$ fica com 2 das 5 partes.',
 conta:'$$i=\\frac{10\\,\\text{V}}{3+2\\,\\text{k}\\Omega}=2\\,\\text{mA}\\qquad v_2=R_2\\cdot i=2\\,\\text{k}\\Omega\\cdot2\\,\\text{mA}=4\\,\\text{V}$$'},

{tipo:'escolha',rot:'Sem olhar o caderno',
 fala:'Em resistores ligados em paralelo, o que é igual para todos?',g2:true,
 opcoes:['A tensão','A corrente','A potência','Nada'],certa:0,
 porque:'Paralelo: mesmos dois nós, mesma tensão, correntes somam. Série: mesma corrente, tensões somam.'},

{tipo:'numero',rot:'Sem olhar o caderno',
 dado:'Um resistor de $5\\,\\Omega$ conduz $2\\,\\text{A}$.',
 fala:'Qual a potência dissipada?',un:'W',
 resposta:20,porque:'Ache a tensão por Ohm e use $p=v\\,i$, ou vá direto com $R\\,i^2$.',
 conta:'$$v=R\\cdot i=5\\cdot2=10\\,\\text{V}\\qquad p=v\\cdot i=10\\cdot2=20\\,\\text{W}$$'}
]});
})();

// Sem06 · banco de simulado
(function(){
// ---------- auxiliares de formatação ----------
function mdc(a,b){a=Math.abs(a);b=Math.abs(b);while(b){var t=a%b;a=b;b=t}return a}
function sg(n){return n<0?'('+n+')':''+n}                       // número dentro de produto
function vec(l){return '('+l.join(',\\,')+')'}                   // (a, b) sem os cifrões
// polinômio a partir de [[coef,'x^2'],[coef,'xy'],[coef,'']]: cuida de sinais, de zero e de coeficiente 1
function pol(ts){var o='';ts.forEach(function(t){var c=t[0],m=Math.abs(c);if(!c)return;
  o+=(c<0?'-':(o?'+':''))+((m===1&&t[1])?'':m)+t[1]});return o||'0'}
// fração reduzida n/d em TeX (cmd = \\dfrac ou \\tfrac)
function fr(n,d,cmd){var g=mdc(n,d)||1,s=(n<0)!==(d<0)?'-':'';n=Math.abs(n)/g;d=Math.abs(d)/g;
  return d===1?s+n:s+(cmd||'\\dfrac')+'{'+n+'}{'+d+'}'}
function versor(a,b,h){return '\\left('+fr(a,h,'\\tfrac')+',\\,'+fr(b,h,'\\tfrac')+'\\right)'}
// A + B√3 com A e B inteiros não nulos
function r3(A,B){var b=(Math.abs(B)===1?'':Math.abs(B))+'\\sqrt3';
  if(B>0)return b+(A>0?'+'+A:'-'+(-A));
  return (A>0?''+A:'-'+(-A))+'-'+b}
function num(x){return String(Math.round(x*100)/100).replace('.','{,}')}   // decimal com vírgula para TeX, sem zeros à direita
function divs(k){var l=[];for(var i=1;i<=3;i++)if(k%i===0)l.push(i);return l}

var T5=[[3,4,5],[4,3,5],[6,8,10],[8,6,10]];                                     // módulo 5 ou 10: resultado com 1 casa
var PT=[[3,4,5],[4,3,5],[5,12,13],[12,5,13],[8,15,17],[15,8,17]];               // ternos primitivos
var D2=[[6,8,10],[8,6,10],[10,24,26],[24,10,26],[16,30,34],[30,16,34],[12,16,20],[16,12,20]]; // componentes pares
var W3=[[1,2,2,3],[2,1,2,3],[2,2,1,3]];
var W7=[[2,3,6,7],[3,6,2,7],[6,2,3,7]];
var W9=[[1,2,2,3],[2,1,2,3],[2,3,6,7],[3,6,2,7],[6,2,3,7],[4,4,7,9],[1,4,8,9],[8,1,4,9],[2,6,9,11],[6,7,6,11]];

function dir5(R){var t=R.de(T5);return [t[0]*R.de([1,-1]),t[1]*R.de([1,-1]),t[2]]}
// f = m x^2 + n y^2 num ponto em que o gradiente é um terno pitagórico (com sinais)
function quad(R){var t=R.de(D2),x0=R.de(divs(t[0]/2)),y0=R.de(divs(t[1]/2)),m=t[0]/2/x0,n=t[1]/2/y0;
  x0*=R.de([1,-1]);y0*=R.de([1,-1]);
  return {m:m,n:n,x0:x0,y0:y0,g1:2*m*x0,g2:2*n*y0,N:t[2]}}
var REGRA='$H=f_{xx}\\,f_{yy}-(f_{xy})^2$<br>$H&lt;0$: sela.$\\quad H&gt;0$: mínimo se $f_{xx}&gt;0$, máximo se $f_{xx}&lt;0$.';
var CLASSES=['Máximo local','Mínimo local','Ponto de sela','Teste inconclusivo'];
function classe(R,c){return R.alt(c,CLASSES.filter(function(x){return x!==c}))}

Banco([
// =====================================================================
// LIÇÃO 0 · Gradiente e pontos estacionários
// =====================================================================
{lic:0, gera:function(R){
  var a=R.int(2,5), b=R.int(2,6), x0=R.de([1,3]), y0=R.int(1,4);
  var gx=2*a*x0*y0+b, gy=a*x0*x0;
  var o=R.alt('$'+vec([gx,gy])+'$',['$'+vec([gx-b,gy])+'$','$'+vec([gx,2*a*x0])+'$','$'+vec([gy,gx])+'$','$'+vec([gx,gy+b])+'$']);
  return {tipo:'escolha',
    dado:'$f(x,y)='+a+'x^2y+'+b+'x$, ponto $('+x0+',\\,'+y0+')$.',
    fala:'Quanto vale $\\nabla f$ nesse ponto?', opcoes:o.opcoes, certa:o.certa,
    porque:'Derive com letras e troque os números só no fim. O termo $'+b+'x$ só aparece na parcial em $x$.',
    conta:'$$\\frac{\\partial f}{\\partial x}='+(2*a)+'xy+'+b+'\\qquad\\frac{\\partial f}{\\partial y}='+a+'x^2$$$$\\nabla f('+x0+','+y0+')=('+(2*a)+'\\cdot'+x0+'\\cdot'+y0+'+'+b+',\\ '+a+'\\cdot'+x0+'^2)='+vec([gx,gy])+'$$'};
}},
{lic:0, gera:function(R){
  var a=R.int(2,4), b=R.int(2,5), x0=R.int(1,4), y0=R.int(1,4), z0=R.int(1,4), j=R.int(0,2);
  var L=['x','y','z'][j];
  var ex=[(2*a)+'xz','-'+b+'z+2y',a+'x^2-'+b+'y'][j];
  var su=[(2*a)+'\\cdot'+x0+'\\cdot'+z0,'-'+b+'\\cdot'+z0+'+2\\cdot'+y0,a+'\\cdot'+x0+'^2-'+b+'\\cdot'+y0][j];
  var val=[2*a*x0*z0,-b*z0+2*y0,a*x0*x0-b*y0][j];
  return {tipo:'numero',
    dado:'$f(x,y,z)='+a+'x^2z-'+b+'yz+y^2$, ponto $P='+vec([x0,y0,z0])+'$.',
    fala:'Quanto vale $\\dfrac{\\partial f}{\\partial '+L+'}$ em $P$?', un:' ', resposta:val, tol:.01,
    porque:'Derivando em $'+L+'$, as outras duas letras são números.',
    conta:'$$\\frac{\\partial f}{\\partial '+L+'}='+ex+'$$$$\\frac{\\partial f}{\\partial '+L+'}(P)='+su+'='+val+'$$'};
}},
{lic:0, gera:function(R){
  var a=R.int(1,3), b=R.int(1,3), p=R.int(1,5), q=R.int(1,5), j=R.int(0,1);
  return {tipo:'numero',
    dado:'$f(x,y)='+pol([[a,'x^2'],[-2*a*p,'x'],[b,'y^2'],[2*b*q,'y']])+'$',
    fala:'Qual é a coordenada $'+['x','y'][j]+'$ do ponto estacionário?', un:' ', resposta:[p,-q][j], tol:.01,
    porque:'Ponto estacionário é onde as duas parciais zeram ao mesmo tempo.',
    conta:'$$\\frac{\\partial f}{\\partial x}='+(2*a)+'x-'+(2*a*p)+'=0\\ \\Rightarrow\\ x='+p+'$$$$\\frac{\\partial f}{\\partial y}='+(2*b)+'y+'+(2*b*q)+'=0\\ \\Rightarrow\\ y='+(-q)+'$$$$\\text{ponto }'+vec([p,-q])+'$$'};
}},
{lic:0, gera:function(R){
  var p,q,c,d;
  do{p=R.int(-3,3);q=R.int(-3,3);c=-(2*p+q);d=-(p+2*q)}while(p===q||c===0||d===0);
  var o=R.alt('$'+vec([p,q])+'$',['$'+vec([q,p])+'$','$'+vec([p+1,q-2])+'$','$'+vec([p-2,q+1])+'$']);
  return {tipo:'escolha',
    dado:'$f(x,y)='+pol([[1,'x^2'],[1,'xy'],[1,'y^2'],[c,'x'],[d,'y']])+'$',
    fala:'Qual é o ponto estacionário de $f$?', opcoes:o.opcoes, certa:o.certa,
    porque:'O ponto precisa zerar as duas parciais juntas. Isole uma letra numa equação e substitua na outra.',
    conta:'$$\\frac{\\partial f}{\\partial x}='+pol([[2,'x'],[1,'y'],[c,'']])+'=0\\qquad\\frac{\\partial f}{\\partial y}='+pol([[1,'x'],[2,'y'],[d,'']])+'=0$$$$x='+pol([[-2,'y'],[-d,'']])+'\\ \\Rightarrow\\ 2('+pol([[-2,'y'],[-d,'']])+')+y'+(c<0?'-'+(-c):'+'+c)+'=0$$$$-3y='+(2*d-c)+'\\ \\Rightarrow\\ y='+q+',\\quad x='+p+'$$'};
}},
{lic:0, gera:function(R){
  var p=R.int(1,3), b=R.int(1,3), s=R.de([1,-1]), e=R.de([1,-1]);
  var fxx=6*e*p, fyy=2*s*b, H=fxx*fyy;
  var c=H<0?'Ponto de sela':(fxx>0?'Mínimo local':'Máximo local'), o=classe(R,c);
  return {tipo:'escolha',
    dado:REGRA+'<br>$f(x,y)='+pol([[1,'x^3'],[-3*p*p,'x'],[s*b,'y^2']])+'$, ponto estacionário $'+vec([e*p,0])+'$.',
    fala:'Esse ponto estacionário é o quê?', opcoes:o.opcoes, certa:o.certa,
    porque:H<0?'$H$ negativo: a função curva para cima num eixo e para baixo no outro.':'$H$ positivo decide entre máximo e mínimo, e o sinal de $f_{xx}$ desempata.',
    conta:'$$f_{xx}=6x='+fxx+'\\qquad f_{yy}='+fyy+'\\qquad f_{xy}=0$$$$H='+sg(fxx)+'\\cdot'+sg(fyy)+'-0^2='+H+(H<0?'&lt;0\\ \\Rightarrow\\ \\text{sela}':'&gt;0,\\quad f_{xx}'+(fxx>0?'&gt;0\\ \\Rightarrow\\ \\text{mínimo}':'&lt;0\\ \\Rightarrow\\ \\text{máximo}'))+'$$'};
}},
{lic:0, gera:function(R){
  var k=R.int(0,4), a, b, c, s=R.de([1,-1]);
  if(k===0){a=R.int(2,4);b=R.int(2,4);c=s*R.int(1,3)}             // mínimo
  else if(k===1){a=-R.int(2,4);b=-R.int(2,4);c=s*R.int(1,3)}      // máximo
  else if(k===2){a=R.int(1,2);b=R.int(1,2);c=s*R.int(5,7)}        // sela que parece mínimo
  else if(k===3){a=-R.int(1,2);b=-R.int(1,2);c=s*R.int(5,7)}      // sela que parece máximo
  else{a=s*R.int(1,4);b=-s*R.int(1,4);c=R.de([1,-1])*R.int(1,3)}  // sela de sinais opostos
  var fxx=2*a, fyy=2*b, H=fxx*fyy-c*c;
  var cl=H<0?'Ponto de sela':(fxx>0?'Mínimo local':'Máximo local'), o=classe(R,cl);
  return {tipo:'escolha',
    dado:REGRA+'<br>$f(x,y)='+pol([[a,'x^2'],[c,'xy'],[b,'y^2']])+'$, ponto estacionário $(0,\\,0)$.',
    fala:'Esse ponto estacionário é o quê?', opcoes:o.opcoes, certa:o.certa,
    porque:'O termo $xy$ entra no teste por $f_{xy}$. Olhar só o sinal de $f_{xx}$ pode esconder uma sela.',
    conta:'$$f_{xx}='+fxx+'\\qquad f_{yy}='+fyy+'\\qquad f_{xy}='+c+'$$$$H='+sg(fxx)+'\\cdot'+sg(fyy)+'-'+sg(c)+'^2='+(fxx*fyy)+'-'+(c*c)+'='+H+(H<0?'&lt;0\\ \\Rightarrow\\ \\text{sela}':'&gt;0,\\quad f_{xx}'+(fxx>0?'&gt;0\\ \\Rightarrow\\ \\text{mínimo}':'&lt;0\\ \\Rightarrow\\ \\text{máximo}'))+'$$'};
}},
{lic:0, gera:function(R){
  var k=R.int(1,4), noK=R.int(0,1), x0=noK?k:0, H=noK?27*k*k:-9*k*k;
  return {tipo:'numero',
    dado:'$f(x,y)=x^3+y^3-'+(3*k)+'xy$, ponto estacionário $'+vec([x0,x0])+'$.<br>$H=f_{xx}\\,f_{yy}-(f_{xy})^2$',
    fala:'Quanto vale $H$ nesse ponto?', un:' ', resposta:H, tol:.01,
    porque:'Calcule as três derivadas segundas, troque o ponto e monte $H$. '+(noK?'Deu positivo com $f_{xx}$ positivo: mínimo local.':'Deu negativo: ponto de sela.'),
    conta:'$$f_{xx}=6x='+(6*x0)+'\\qquad f_{yy}=6y='+(6*x0)+'\\qquad f_{xy}='+(-3*k)+'$$$$H='+(6*x0)+'\\cdot'+(6*x0)+'-('+(-3*k)+')^2='+(36*x0*x0)+'-'+(9*k*k)+'='+H+'$$'};
}},

// =====================================================================
// LIÇÃO 1 · Derivada direcional
// =====================================================================
{lic:1, gera:function(R){
  var b=R.int(2,5), x0=R.int(1,3), y0=R.int(1,3), v=dir5(R);
  var gx=2*x0*y0, gy=x0*x0+b, D=(gx*v[0]+gy*v[1])/v[2];
  return {tipo:'numero',
    dado:'$f(x,y)=x^2y+'+b+'y$, ponto $('+x0+',\\,'+y0+')$, direção do vetor $\\vec v='+vec([v[0],v[1]])+'$.',
    fala:'Quanto vale a derivada direcional de $f$ nesse ponto, nessa direção?', un:' ', resposta:D, tol:.01,
    porque:'Gradiente escalar o versor da direção. O vetor tem módulo '+v[2]+', então precisa ser normalizado antes.',
    conta:'$$\\nabla f=(2xy,\\ x^2+'+b+')='+vec([gx,gy])+'\\qquad\\hat u=\\frac{'+vec([v[0],v[1]])+'}{'+v[2]+'}$$$$D_{\\hat u}f=\\frac{'+gx+'\\cdot'+sg(v[0])+'+'+gy+'\\cdot'+sg(v[1])+'}{'+v[2]+'}='+num(D)+'$$'};
}},
{lic:1, gera:function(R){
  var a=R.int(2,4), x0=R.int(1,3), y0=R.int(1,3), v=dir5(R), q=[x0+v[0],y0+v[1]];
  var gx=2*x0+a*y0, gy=a*x0, D=(gx*v[0]+gy*v[1])/v[2];
  return {tipo:'numero',
    dado:'$f(x,y)=x^2+'+a+'xy$. Você está em $P='+vec([x0,y0])+'$ e anda em linha reta rumo a $Q='+vec(q)+'$.',
    fala:'Quanto vale a derivada direcional de $f$ em $P$ nessa direção?', un:' ', resposta:D, tol:.01,
    porque:'A direção é o vetor que vai de $P$ até $Q$, dividido pelo módulo dele.',
    conta:'$$\\vec{PQ}=Q-P='+vec([v[0],v[1]])+'\\qquad\\|\\vec{PQ}\\|='+v[2]+'$$$$\\nabla f=(2x+'+a+'y,\\ '+a+'x)='+vec([gx,gy])+'$$$$D_{\\hat u}f=\\frac{'+gx+'\\cdot'+sg(v[0])+'+'+gy+'\\cdot'+sg(v[1])+'}{'+v[2]+'}='+num(D)+'$$'};
}},
{lic:1, gera:function(R){
  var p,q,x0,P1;
  do{p=R.int(2,5);q=R.int(2,5);x0=R.int(1,2);P1=p*x0}while(P1===q);
  var y0=R.int(1,4), th=R.de([30,60,120,150]);
  var cs={30:['\\tfrac{\\sqrt3}{2}','\\tfrac12'],60:['\\tfrac12','\\tfrac{\\sqrt3}{2}'],120:['-\\tfrac12','\\tfrac{\\sqrt3}{2}'],150:['-\\tfrac{\\sqrt3}{2}','\\tfrac12']}[th];
  var AB={30:[q,P1],60:[P1,q],120:[-P1,q],150:[q,-P1]}[th], A=AB[0], B=AB[1];
  var o=R.alt('$'+r3(A,B)+'$',['$'+r3(B,A)+'$','$'+r3(2*A,2*B)+'$',th>90?'$'+r3(Math.abs(A),Math.abs(B))+'$':'$'+(P1+q)+'$']);
  return {tipo:'escolha',
    dado:'$f(x,y)='+p+'x^2+'+(2*q)+'y$, ponto $('+x0+',\\,'+y0+')$.<br>A direção $\\hat u$ faz um ângulo de $'+th+'^\\circ$ com o eixo $x$ positivo.',
    fala:'Quanto vale a derivada direcional de $f$ nesse ponto, na direção $\\hat u$?', opcoes:o.opcoes, certa:o.certa,
    porque:'Com o ângulo dado, o versor já vem pronto: $\\hat u=(\\cos\\theta,\\ \\text{sen}\\,\\theta)$.',
    conta:'$$\\hat u=(\\cos'+th+'^\\circ,\\ \\text{sen}\\,'+th+'^\\circ)=\\left('+cs[0]+',\\ '+cs[1]+'\\right)$$$$\\nabla f=('+(2*p)+'x,\\ '+(2*q)+')='+vec([2*P1,2*q])+'$$$$D_{\\hat u}f='+(2*P1)+'\\cdot\\left('+cs[0]+'\\right)+'+(2*q)+'\\cdot'+cs[1]+'='+r3(A,B)+'$$'};
}},
{lic:1, gera:function(R){
  var a,b,x0,y0,z0,w,k,v,g,dot;
  do{a=R.int(2,4);b=R.int(1,3);x0=R.int(1,3);y0=R.int(1,3);z0=R.int(1,3);
    w=R.de(W3.concat(W7));k=R.int(0,2);v=[w[0],w[1],w[2]];v[k]=-v[k];
    g=[a*y0,a*x0,2*b*z0];dot=g[0]*v[0]+g[1]*v[1]+g[2]*v[2]}while(dot===0);
  var n=w[3], dot2=g[0]*w[0]+g[1]*w[1]+g[2]*w[2];
  var o=R.alt('$'+fr(dot,n)+'$',['$'+dot+'$','$'+fr(dot,n*n)+'$','$'+fr(dot2,n)+'$']);
  return {tipo:'escolha',
    dado:'$f(x,y,z)='+pol([[a,'xy'],[b,'z^2']])+'$, ponto $P='+vec([x0,y0,z0])+'$, direção do vetor $\\vec v='+vec(v)+'$.',
    fala:'Quanto vale a derivada direcional de $f$ em $P$ na direção de $\\vec v$?', opcoes:o.opcoes, certa:o.certa,
    porque:'Em três variáveis a receita é a mesma: gradiente escalar o vetor, dividido pelo módulo do vetor.',
    conta:'$$\\nabla f=('+a+'y,\\ '+a+'x,\\ '+(2*b)+'z)='+vec(g)+'$$$$\\|\\vec v\\|=\\sqrt{'+(v[0]*v[0])+'+'+(v[1]*v[1])+'+'+(v[2]*v[2])+'}='+n+'$$$$D_{\\hat u}f=\\frac{'+g[0]+'\\cdot'+sg(v[0])+'+'+g[1]+'\\cdot'+sg(v[1])+'+'+g[2]+'\\cdot'+sg(v[2])+'}{'+n+'}='+fr(dot,n)+'$$'};
}},
{lic:1, gera:function(R){
  var T0=R.de([15,20,25]), a=R.int(2,5), x0=R.int(1,4), y0=R.int(1,4), v=dir5(R);
  var gx=a*y0, gy=a*x0, D=(gx*v[0]+gy*v[1])/v[2];
  return {tipo:'numero',
    dado:'A temperatura numa chapa é $T(x,y)='+T0+'+'+a+'xy$ (em °C, com $x$ e $y$ em metros).<br>Um sensor está em $P='+vec([x0,y0])+'$ e se move na direção do vetor $\\vec v='+vec([v[0],v[1]])+'$.',
    fala:'Qual é a taxa de variação da temperatura em $P$ nessa direção?', un:'°C/m', resposta:D, tol:.01,
    porque:'Taxa de variação numa direção é a derivada direcional. Sem dividir pelo módulo '+v[2]+' o número sai inflado.',
    conta:'$$\\nabla T=('+a+'y,\\ '+a+'x)='+vec([gx,gy])+'\\qquad\\|\\vec v\\|='+v[2]+'$$$$D_{\\hat u}T=\\frac{'+gx+'\\cdot'+sg(v[0])+'+'+gy+'\\cdot'+sg(v[1])+'}{'+v[2]+'}='+num(D)+'\\ ^\\circ\\text{C/m}$$'};
}},
{lic:1, gera:function(R){
  var a,b,x0,y0,v,gx,gy,dot;
  do{a=R.int(1,3);b=R.int(1,3);x0=R.int(1,3);y0=R.int(1,3);v=dir5(R);gx=-2*a*x0;gy=-2*b*y0;dot=gx*v[0]+gy*v[1]}while(dot===0);
  var H0=R.de([200,300,400]), D=dot/v[2], f=function(x){return num(Math.abs(x))};
  var sobe=D>0?'Sobe':'Desce', outro=D>0?'Desce':'Sobe';
  var o=R.alt(sobe+' $'+f(D)+'$ m a cada metro andado',[outro+' $'+f(D)+'$ m a cada metro andado',sobe+' $'+f(dot)+'$ m a cada metro andado',outro+' $'+f(dot)+'$ m a cada metro andado']);
  return {tipo:'escolha',
    dado:'A altitude de um morro é $h(x,y)='+pol([[H0,''],[-a,'x^2'],[-b,'y^2']])+'$ (tudo em metros).<br>Uma pessoa está em $P='+vec([x0,y0])+'$ e anda na direção do vetor $\\vec v='+vec([v[0],v[1]])+'$.',
    fala:'Nessa direção, o terreno sobe ou desce, e quanto?', opcoes:o.opcoes, certa:o.certa,
    porque:'O sinal da derivada direcional diz se sobe ou desce. O valor só está certo com o vetor normalizado.',
    conta:'$$\\nabla h=('+(-2*a)+'x,\\ '+(-2*b)+'y)='+vec([gx,gy])+'\\qquad\\|\\vec v\\|='+v[2]+'$$$$D_{\\hat u}h=\\frac{'+sg(gx)+'\\cdot'+sg(v[0])+'+'+sg(gy)+'\\cdot'+sg(v[1])+'}{'+v[2]+'}='+num(D)+'$$'};
}},
{lic:1, gera:function(R){
  var a,b,x0,y0,z0,w,v,g,dot;
  do{a=R.int(2,4);b=R.int(1,3);x0=R.int(1,3);y0=R.int(1,3);z0=R.int(1,3);
    w=R.de(W3);v=[w[0]*R.de([1,-1]),w[1]*R.de([1,-1]),w[2]*R.de([1,-1])];
    g=[a*z0,2*b*y0,a*x0];dot=g[0]*v[0]+g[1]*v[1]+g[2]*v[2]}while(dot===0||dot%3!==0);
  return {tipo:'numero',
    dado:'$f(x,y,z)='+pol([[a,'xz'],[b,'y^2']])+'$, ponto $P='+vec([x0,y0,z0])+'$, direção do vetor $\\vec v='+vec(v)+'$.',
    fala:'Quanto vale a derivada direcional de $f$ em $P$ na direção de $\\vec v$?', un:' ', resposta:dot/3, tol:.01,
    porque:'O vetor tem módulo 3, não 1. Divida o produto escalar por 3.',
    conta:'$$\\nabla f=('+a+'z,\\ '+(2*b)+'y,\\ '+a+'x)='+vec(g)+'$$$$\\|\\vec v\\|=\\sqrt{'+(v[0]*v[0])+'+'+(v[1]*v[1])+'+'+(v[2]*v[2])+'}=3$$$$D_{\\hat u}f=\\frac{'+g[0]+'\\cdot'+sg(v[0])+'+'+g[1]+'\\cdot'+sg(v[1])+'+'+g[2]+'\\cdot'+sg(v[2])+'}{3}=\\frac{'+dot+'}{3}='+(dot/3)+'$$'};
}},

// =====================================================================
// LIÇÃO 2 · Direções de taxas extremas
// =====================================================================
{lic:2, gera:function(R){
  var c=quad(R);
  return {tipo:'numero',
    dado:'$f(x,y)='+pol([[c.m,'x^2'],[c.n,'y^2']])+'$, ponto $P='+vec([c.x0,c.y0])+'$.',
    fala:'Qual é a taxa máxima de variação de $f$ em $P$?', un:' ', resposta:c.N, tol:.01,
    porque:'A maior derivada direcional possível é o módulo do gradiente. Ela acontece na direção do próprio gradiente.',
    conta:'$$\\nabla f=('+(2*c.m)+'x,\\ '+(2*c.n)+'y)='+vec([c.g1,c.g2])+'$$$$\\|\\nabla f\\|=\\sqrt{'+sg(c.g1)+'^2+'+sg(c.g2)+'^2}=\\sqrt{'+(c.N*c.N)+'}='+c.N+'$$'};
}},
{lic:2, gera:function(R){
  var w=R.de(W9), s=[R.de([1,-1]),R.de([1,-1]),R.de([1,-1])], g=[2*w[0]*s[0],2*w[1]*s[1],2*w[2]*s[2]], N=2*w[3];
  return {tipo:'numero',
    dado:'O potencial elétrico numa região é $V(x,y,z)='+pol([[w[0],'x^2'],[w[1],'y^2'],[w[2],'z^2']])+'$ (em volts, distâncias em metros).<br>Ponto $P='+vec(s)+'$.',
    fala:'Qual é a taxa <b>mínima</b> de variação de $V$ em $P$?', un:'V/m', resposta:-N, tol:.01,
    porque:'A taxa mínima é menos o módulo do gradiente. Ela acontece na direção oposta à do gradiente.',
    conta:'$$\\nabla V=('+(2*w[0])+'x,\\ '+(2*w[1])+'y,\\ '+(2*w[2])+'z)='+vec(g)+'$$$$\\|\\nabla V\\|=\\sqrt{'+(g[0]*g[0])+'+'+(g[1]*g[1])+'+'+(g[2]*g[2])+'}=\\sqrt{'+(N*N)+'}='+N+'$$$$\\text{taxa mínima}=-\\|\\nabla V\\|=-'+N+'\\ \\text{V/m}$$'};
}},
{lic:2, gera:function(R){
  var t=R.de(PT), k=R.int(1,3), sx=R.de([1,-1]), sy=R.de([1,-1]), x0=sx*t[1], y0=sy*t[0];
  var g1=k*y0, g2=k*x0, u1=sy*t[0], u2=sx*t[1], h=t[2];
  var o=R.alt('$'+versor(u1,u2,h)+'$',['$'+vec([g1,g2])+'$','$'+versor(-u1,-u2,h)+'$','$'+versor(-u2,u1,h)+'$']);
  return {tipo:'escolha',
    dado:'$f(x,y)='+pol([[k,'xy']])+'$, ponto $P='+vec([x0,y0])+'$.',
    fala:'Qual é o <b>versor</b> da direção em que $f$ cresce mais rápido em $P$?', opcoes:o.opcoes, certa:o.certa,
    porque:'$f$ cresce mais rápido na direção do gradiente. Versor é o gradiente dividido pelo módulo dele.',
    conta:'$$\\nabla f=('+pol([[k,'y']])+',\\ '+pol([[k,'x']])+')='+vec([g1,g2])+'$$$$\\|\\nabla f\\|=\\sqrt{'+(g1*g1)+'+'+(g2*g2)+'}='+(k*h)+'$$$$\\hat u=\\frac{'+vec([g1,g2])+'}{'+(k*h)+'}='+versor(u1,u2,h)+'$$'};
}},
{lic:2, gera:function(R){
  var c=quad(R), T0=R.de([100,120,150]), g1=-c.g1, g2=-c.g2, d=mdc(g1,g2), u1=g1/d, u2=g2/d, N=c.N;
  var op=function(v,tx){return 'Direção $'+vec(v)+'$, taxa $'+tx+'$ °C/m'};
  var o=R.alt(op([-u1,-u2],-N),[op([u1,u2],-N),op([-u1,-u2],N),op([-u2,u1],0)]);
  return {tipo:'escolha',
    dado:'A temperatura numa placa é $T(x,y)='+pol([[T0,''],[-c.m,'x^2'],[-c.n,'y^2']])+'$ (em °C, com $x$ e $y$ em metros).<br>Ponto $P='+vec([c.x0,c.y0])+'$.',
    fala:'Em que direção a temperatura cai mais rápido em $P$, e qual é a taxa nessa direção?', opcoes:o.opcoes, certa:o.certa,
    porque:'A queda mais rápida é na direção oposta à do gradiente, e a taxa vale menos o módulo dele.',
    conta:'$$\\nabla T=('+(-2*c.m)+'x,\\ '+(-2*c.n)+'y)='+vec([g1,g2])+'$$$$-\\nabla T='+vec([-g1,-g2])+'\\ \\text{, mesma direção de }'+vec([-u1,-u2])+'$$$$\\text{taxa}=-\\|\\nabla T\\|=-\\sqrt{'+(g1*g1)+'+'+(g2*g2)+'}=-'+N+'\\ ^\\circ\\text{C/m}$$'};
}},
{lic:2, gera:function(R){
  var a,b,x0,y0,g1,g2;
  do{a=R.int(1,4);b=R.int(1,4);x0=R.int(1,3)*R.de([1,-1]);y0=R.int(1,3)*R.de([1,-1]);g1=2*a*x0;g2=2*b*y0}while(Math.abs(g1)===Math.abs(g2));
  var d=mdc(g1,g2), u1=g1/d, u2=g2/d, s=R.de([1,-1]), ok=[-s*u2,s*u1];
  var o=R.alt('$'+vec(ok)+'$',['$'+vec([u1,u2])+'$','$'+vec([-u1,-u2])+'$','$'+vec([u2,u1])+'$']);
  return {tipo:'escolha',
    dado:'$f(x,y)='+pol([[a,'x^2'],[b,'y^2']])+'$, ponto $P='+vec([x0,y0])+'$.',
    fala:'Na direção de qual destes vetores a derivada direcional de $f$ em $P$ é zero?', opcoes:o.opcoes, certa:o.certa,
    porque:'A taxa é zero na direção perpendicular ao gradiente, que é a tangente à curva de nível. Troque as componentes e inverta um sinal.',
    conta:'$$\\nabla f=('+(2*a)+'x,\\ '+(2*b)+'y)='+vec([g1,g2])+'$$$$'+vec([g1,g2])+'\\cdot'+vec(ok)+'='+sg(g1)+'\\cdot'+sg(ok[0])+'+'+sg(g2)+'\\cdot'+sg(ok[1])+'=0$$'};
}},
{lic:2, gera:function(R){
  var t=R.de(PT), k=R.de([2,4]), x0=t[1]*R.de([1,-1]), y0=t[0]*R.de([1,-1]), g1=k*y0, g2=k*x0, N=k*t[2];
  var th=R.de([60,120,180,90]), cs={60:'\\tfrac12',120:'\\left(-\\tfrac12\\right)',180:'(-1)',90:'0'}[th], D={60:N/2,120:-N/2,180:-N,90:0}[th];
  return {tipo:'numero',
    dado:'$f(x,y)='+k+'xy$, ponto $P='+vec([x0,y0])+'$.<br>A direção $\\hat u$ faz um ângulo de $'+th+'^\\circ$ com $\\nabla f(P)$.',
    fala:'Quanto vale $D_{\\hat u}f$ em $P$?', un:' ', resposta:D, tol:.01,
    porque:'A derivada direcional é o módulo do gradiente vezes o cosseno do ângulo entre ele e a direção.',
    conta:'$$\\nabla f=('+k+'y,\\ '+k+'x)='+vec([g1,g2])+'$$$$\\|\\nabla f\\|=\\sqrt{'+(g1*g1)+'+'+(g2*g2)+'}='+N+'$$$$D_{\\hat u}f=\\|\\nabla f\\|\\cos'+th+'^\\circ='+N+'\\cdot'+cs+'='+D+'$$'};
}},
{lic:2, gera:function(R){
  var t=R.de(D2), A=t[0]*R.de([1,-1]), y0=R.de(divs(t[1]/2)), n=t[1]/2/y0; y0*=R.de([1,-1]);
  var x0=R.int(-3,3), g1=A, g2=2*n*y0, N=t[2], d=mdc(g1,g2), u1=g1/d, u2=g2/d, c=R.de([1,2]), k=R.int(0,2);
  var v=k===0?[-c*u2,c*u1]:(k===1?[c*u1,c*u2]:[-c*u1,-c*u2]), nv=c*N/d, dot=g1*v[0]+g2*v[1], D=dot/nv;
  return {tipo:'numero',
    dado:'$f(x,y)='+pol([[A,'x'],[n,'y^2']])+'$, ponto $P='+vec([x0,y0])+'$, direção do vetor $\\vec v='+vec(v)+'$.',
    fala:'Quanto vale a derivada direcional de $f$ em $P$ na direção de $\\vec v$?', un:' ', resposta:D, tol:.01,
    porque:k===0?'Esse $\\vec v$ é perpendicular ao gradiente: é a direção da curva de nível, onde a taxa é zero.':(k===1?'Esse $\\vec v$ aponta como o gradiente: a taxa é a máxima, igual ao módulo do gradiente.':'Esse $\\vec v$ é oposto ao gradiente: a taxa é a mínima, menos o módulo do gradiente.'),
    conta:'$$\\nabla f=('+A+',\\ '+(2*n)+'y)='+vec([g1,g2])+'\\qquad\\|\\vec v\\|=\\sqrt{'+(v[0]*v[0])+'+'+(v[1]*v[1])+'}='+nv+'$$$$D_{\\hat u}f=\\frac{'+sg(g1)+'\\cdot'+sg(v[0])+'+'+sg(g2)+'\\cdot'+sg(v[1])+'}{'+nv+'}=\\frac{'+dot+'}{'+nv+'}='+D+'$$'};
}}
]);
})();

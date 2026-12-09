// Sem04 · banco de simulado
(function(){
// k(n): coeficiente positivo sem o "1" solto. par(n): parênteses em número negativo. v(...): vetor ou ponto em TeX.
function k(n){return n===1?'':String(n)}
function par(n){return n<0?'('+n+')':String(n)}
function v(){return '('+Array.prototype.slice.call(arguments).join(',\\ ')+')'}

Banco([

 // ───────── lição 0 · gradiente ─────────
 {lic:0, gera:function(R){
   var a=R.int(2,4), b=R.int(2,5), x0=R.int(1,3), y0=R.int(1,3), c=R.de(['x','y']);
   var fx=2*a*x0*y0, fy=a*x0*x0+2*b*y0;
   return {tipo:'numero',
     dado:'$f(x,y)='+a+'x^2y+'+b+'y^2$, ponto $P='+v(x0,y0)+'$.',
     fala:'Quanto vale a componente $'+c+'$ de $\\nabla f$ em $P$?', un:' ', resposta:c==='x'?fx:fy, tol:.01,
     porque:'A componente $'+c+'$ do gradiente é a derivada parcial em $'+c+'$, com a outra variável parada.',
     conta:c==='x'
       ?'$$\\frac{\\partial f}{\\partial x}='+(2*a)+'xy$$$$'+(2*a)+'\\cdot '+x0+'\\cdot '+y0+'='+fx+'$$'
       :'$$\\frac{\\partial f}{\\partial y}='+a+'x^2+'+(2*b)+'y$$$$'+a+'\\cdot '+x0+'^2+'+(2*b)+'\\cdot '+y0+'='+fy+'$$'};
 }},
 {lic:0, gera:function(R){
   var a=R.int(1,3), b=R.int(2,4), x0=R.int(1,3), y0=R.int(1,3);
   var t=3*a*x0*x0, A=t-b*y0*y0, B=-2*b*x0*y0;
   var o=R.alt('$'+v(A,B)+'$',['$'+v(A,-B)+'$','$'+v(t,B)+'$','$'+v(A,-b*x0*y0)+'$']);
   return {tipo:'escolha',
     dado:'$f(x,y)='+k(a)+'x^3-'+b+'xy^2$, ponto $P='+v(x0,y0)+'$.',
     fala:'Qual é $\\nabla f$ em $P$?', opcoes:o.opcoes, certa:o.certa,
     porque:'Deriva em $x$, deriva em $y$, monta o vetor e só então troca os números.',
     conta:'$$\\nabla f=\\left(\\frac{\\partial f}{\\partial x},\\ \\frac{\\partial f}{\\partial y}\\right)=('+(3*a)+'x^2-'+b+'y^2,\\ -'+(2*b)+'xy)$$$$('+(3*a)+'\\cdot '+x0+'^2-'+b+'\\cdot '+y0+'^2,\\ -'+(2*b)+'\\cdot '+x0+'\\cdot '+y0+')='+v(A,B)+'$$'};
 }},
 {lic:0, gera:function(R){
   var a=R.int(2,4), c=R.int(1,9), p=R.de([[3,4],[4,3],[6,8],[8,6],[5,12],[12,5]]), x0=p[0], y0=p[1];
   var gx=a*y0, gy=a*x0, m=a*Math.round(Math.sqrt(x0*x0+y0*y0));
   return {tipo:'numero',
     dado:'$f(x,y)='+a+'xy+'+c+'$, ponto $P='+v(x0,y0)+'$.',
     fala:'Qual é a maior taxa de crescimento de $f$ em $P$?', un:' ', resposta:m, tol:.01,
     porque:'A maior taxa de crescimento é o módulo do gradiente no ponto.',
     conta:'$$\\nabla f=('+a+'y,\\ '+a+'x)\\quad\\Rightarrow\\quad\\nabla f(P)='+v(gx,gy)+'$$$$|\\nabla f|=\\sqrt{'+gx+'^2+'+gy+'^2}=\\sqrt{'+(gx*gx+gy*gy)+'}='+m+'$$'};
 }},
 {lic:0, gera:function(R){
   var a=R.int(2,3), b=R.int(2,4), x0=R.int(1,3), y0=R.int(1,3), c=R.de([50,80,100,120]), sobe=R.de([true,false]);
   if(a*x0===b*y0)y0+=1;
   var gx=-2*a*x0, gy=-2*b*y0, g='$'+v(gx,gy)+'$', ng='$'+v(-gx,-gy)+'$';
   var o=R.alt(sobe?g:ng,[sobe?ng:g,'$'+v(-gy,gx)+'$','$'+v(gy,gx)+'$']);
   return {tipo:'escolha',
     dado:'Altura de um terreno: $f(x,y)='+c+'-'+a+'x^2-'+b+'y^2$. Você está em $P='+v(x0,y0)+'$.',
     fala:sobe?'Qual vetor aponta para onde o terreno sobe mais rápido?':'Uma bola solta em $P$ rola na direção de qual vetor?',
     opcoes:o.opcoes, certa:o.certa,
     porque:sobe?'O gradiente aponta para a subida mais rápida.':'O gradiente aponta para a subida mais rápida. A descida mais rápida é o oposto dele.',
     conta:'$$\\nabla f=(-'+(2*a)+'x,\\ -'+(2*b)+'y)\\quad\\Rightarrow\\quad\\nabla f(P)='+v(gx,gy)+'$$'+(sobe?'':'$$-\\nabla f(P)='+v(-gx,-gy)+'$$')};
 }},
 {lic:0, gera:function(R){
   var a=R.int(2,4), b=R.int(2,3), x0=R.int(1,3), y0=R.int(1,3), z0=R.de([-2,-1,1,2]);
   var r=a*x0*x0+2*b*y0*z0;
   return {tipo:'numero',
     dado:'$f(x,y,z)='+a+'x^2z+'+b+'yz^2$, ponto $P='+v(x0,y0,z0)+'$.',
     fala:'Quanto vale a componente $z$ de $\\nabla f$ em $P$?', un:' ', resposta:r, tol:.01,
     porque:'Em 3 variáveis o gradiente ganha uma terceira componente: a derivada parcial em $z$.',
     conta:'$$\\frac{\\partial f}{\\partial z}='+a+'x^2+'+(2*b)+'yz$$$$'+a+'\\cdot '+x0+'^2+'+(2*b)+'\\cdot '+y0+'\\cdot '+par(z0)+'='+r+'$$'};
 }},
 {lic:0, gera:function(R){
   var a=R.int(1,3), b=R.int(1,3), xs=R.int(1,4), ys=R.int(1,4), c=R.de(['x','y']);
   var p=2*a*xs, q=2*b*ys;
   return {tipo:'numero',
     dado:'$f(x,y)='+k(a)+'x^2-'+p+'x+'+k(b)+'y^2-'+q+'y$. Existe um único ponto onde $\\nabla f=\\vec 0$.',
     fala:'Qual é a coordenada $'+c+'$ desse ponto?', un:' ', resposta:c==='x'?xs:ys, tol:.01,
     porque:'Gradiente nulo exige as duas derivadas parciais iguais a zero ao mesmo tempo.',
     conta:'$$\\nabla f=('+(2*a)+'x-'+p+',\\ '+(2*b)+'y-'+q+')$$'+(c==='x'
       ?'$$'+(2*a)+'x-'+p+'=0\\quad\\Rightarrow\\quad x='+xs+'$$'
       :'$$'+(2*b)+'y-'+q+'=0\\quad\\Rightarrow\\quad y='+ys+'$$')};
 }},

 // ───────── lição 1 · divergente ─────────
 {lic:1, gera:function(R){
   var a=R.int(2,4), b=R.int(2,4), c=R.int(2,6), x0=R.int(1,3), y0=R.int(1,3);
   var d=2*a*x0*y0+2*b*y0;
   return {tipo:'numero',
     dado:'$\\vec F=('+a+'x^2y,\\ '+b+'y^2-'+c+'x)$, ponto $'+v(x0,y0)+'$.',
     fala:'Quanto vale o divergente nesse ponto?', un:' ', resposta:d, tol:.01,
     porque:'Deriva cada componente na própria variável e soma. O termo $-'+c+'x$ some na derivada em $y$.',
     conta:'$$\\nabla\\cdot\\vec F=\\frac{\\partial}{\\partial x}('+a+'x^2y)+\\frac{\\partial}{\\partial y}('+b+'y^2-'+c+'x)='+(2*a)+'xy+'+(2*b)+'y$$$$'+(2*a)+'\\cdot '+x0+'\\cdot '+y0+'+'+(2*b)+'\\cdot '+y0+'='+d+'$$'};
 }},
 {lic:1, gera:function(R){
   var a=R.int(2,5), b=R.int(2,5), c=R.int(2,4);
   var o=R.alt('$'+a+'y^2+'+b+'z+'+(2*c)+'xz$',['$('+a+'y^2,\\ '+b+'z,\\ '+(2*c)+'xz)$','$'+(2*a)+'xy+'+b+'y+'+c+'z^2$','$'+a+'y^2+'+b+'z+'+c+'xz$']);
   return {tipo:'escolha',
     dado:'$\\vec F='+a+'xy^2\\,\\vec i+'+b+'yz\\,\\vec j+'+c+'xz^2\\,\\vec k$',
     fala:'Qual é $\\nabla\\cdot\\vec F$?', opcoes:o.opcoes, certa:o.certa,
     porque:'Cada componente é derivada na sua própria variável. O resultado é um escalar, não um vetor.',
     conta:'$$\\nabla\\cdot\\vec F=\\underbrace{\\frac{\\partial('+a+'xy^2)}{\\partial x}}_{'+a+'y^2}+\\underbrace{\\frac{\\partial('+b+'yz)}{\\partial y}}_{'+b+'z}+\\underbrace{\\frac{\\partial('+c+'xz^2)}{\\partial z}}_{'+(2*c)+'xz}$$'};
 }},
 {lic:1, gera:function(R){
   var a=R.int(2,3), b=R.int(2,5), c=R.int(2,3), x0=R.int(1,3), y0=R.int(1,3), z0=R.de([-2,-1,1,2]);
   var d=2*a*x0*z0-b*z0+2*c*z0;
   return {tipo:'numero',
     dado:'$\\vec F=('+a+'x^2z,\\ -'+b+'yz,\\ '+c+'z^2)$, ponto $'+v(x0,y0,z0)+'$.',
     fala:'Quanto vale o divergente nesse ponto?', un:' ', resposta:d, tol:.01,
     porque:'Em 3D são três parcelas. Deriva com letras e troca os números só no fim.',
     conta:'$$\\nabla\\cdot\\vec F='+(2*a)+'xz-'+b+'z+'+(2*c)+'z$$$$'+(2*a)+'\\cdot '+x0+'\\cdot '+par(z0)+'-'+b+'\\cdot '+par(z0)+'+'+(2*c)+'\\cdot '+par(z0)+'='+d+'$$'};
 }},
 {lic:1, gera:function(R){
   var a=R.int(1,3), b=R.de([3,5]), sA=R.de([1,-1]), sB=R.de([1,-1]);
   var xA=sA>0?R.int(3,4):R.int(-2,0), xB=sB>0?R.int(3,4):R.int(-2,0), yA=R.int(1,3), yB=R.int(-3,-1);
   var dA=2*a*xA-b, dB=2*a*xB-b;
   function n(s){return s>0?'fonte':'sumidouro'}
   var certa='$A$ é '+n(sA)+', $B$ é '+n(sB);
   var o=R.alt(certa,['$A$ é '+n(-sA)+', $B$ é '+n(sB),'$A$ é '+n(sA)+', $B$ é '+n(-sB),'$A$ é '+n(-sA)+', $B$ é '+n(-sB)]);
   return {tipo:'escolha',
     dado:'$\\vec F=('+k(a)+'x^2,\\ -'+b+'y)$, pontos $A='+v(xA,yA)+'$ e $B='+v(xB,yB)+'$.',
     fala:'Classifique os pontos $A$ e $B$.', opcoes:o.opcoes, certa:o.certa,
     porque:'Divergente positivo é fonte (sai mais do que entra). Negativo é sumidouro.',
     conta:'$$\\nabla\\cdot\\vec F='+(2*a)+'x-'+b+'$$$$A:\\ '+(2*a)+'\\cdot '+par(xA)+'-'+b+'='+dA+(dA>0?'&gt;0':'&lt;0')+'\\qquad B:\\ '+(2*a)+'\\cdot '+par(xB)+'-'+b+'='+dB+(dB>0?'&gt;0':'&lt;0')+'$$'};
 }},
 {lic:1, gera:function(R){
   var a=R.de([2,4,6,8,10,12]), d=R.int(2,5);
   return {tipo:'numero',
     dado:'$\\vec F=('+a+'xy,\\ k\\,y^2+'+d+'x)$, com $k$ constante.',
     fala:'Para qual valor de $k$ o divergente é zero em todo ponto?', un:' ', resposta:-a/2, tol:.01,
     porque:'Divergente zero em todo ponto exige que as duas parcelas se cancelem para qualquer $y$.',
     conta:'$$\\nabla\\cdot\\vec F=\\frac{\\partial('+a+'xy)}{\\partial x}+\\frac{\\partial(k\\,y^2+'+d+'x)}{\\partial y}='+a+'y+2k\\,y$$$$'+a+'+2k=0\\quad\\Rightarrow\\quad k='+(-a/2)+'$$'};
 }},
 {lic:1, gera:function(R){
   var a=R.int(1,2), b=R.int(1,2), c=R.de([5,7,9,11,13]), x0=R.int(1,2), y0=R.int(1,2), z0=R.int(1,3);
   var D=2*a*x0+2*b*y0-c, E=2*a*x0+2*b*y0+c;
   function n(s){return s>0?'Expande (fonte)':'Comprime (sumidouro)'}
   var o=R.alt(n(D)+', $\\nabla\\cdot\\vec F='+D+'$',[n(-D)+', $\\nabla\\cdot\\vec F='+D+'$',n(E)+', $\\nabla\\cdot\\vec F='+E+'$','Mantém o volume, $\\nabla\\cdot\\vec F=0$']);
   return {tipo:'escolha',
     dado:'Velocidade de um fluido: $\\vec F=('+k(a)+'x^2,\\ '+k(b)+'y^2,\\ -'+c+'z)$. Ponto $P='+v(x0,y0,z0)+'$.',
     fala:'O que acontece com o fluido em volta de $P$?', opcoes:o.opcoes, certa:o.certa,
     porque:'O sinal do divergente diz se uma mancha pequena de fluido cresce (positivo) ou encolhe (negativo).',
     conta:'$$\\nabla\\cdot\\vec F='+(2*a)+'x+'+(2*b)+'y-'+c+'$$$$'+(2*a)+'\\cdot '+x0+'+'+(2*b)+'\\cdot '+y0+'-'+c+'='+D+(D>0?'&gt;0':'&lt;0')+'$$'};
 }},

 // ───────── lição 2 · rotacional ─────────
 {lic:2, gera:function(R){
   var a=R.int(2,4), b=R.int(2,4), x0=R.int(1,4), y0=R.int(1,4);
   var r=2*b*x0-2*a*y0;
   return {tipo:'numero',
     dado:'$\\vec F=(P,\\ Q,\\ 0)=('+a+'y^2,\\ '+b+'x^2,\\ 0)$, ponto $'+v(x0,y0)+'$.',
     fala:'Quanto vale a componente $\\vec k$ do rotacional nesse ponto?', un:' ', resposta:r, tol:.01,
     porque:'No plano o giro é $\\partial Q/\\partial x$ menos $\\partial P/\\partial y$, nessa ordem.',
     conta:'$$\\underbrace{\\frac{\\partial('+b+'x^2)}{\\partial x}}_{'+(2*b)+'x}-\\underbrace{\\frac{\\partial('+a+'y^2)}{\\partial y}}_{'+(2*a)+'y}='+(2*b)+'x-'+(2*a)+'y$$$$'+(2*b)+'\\cdot '+x0+'-'+(2*a)+'\\cdot '+y0+'='+r+'$$'};
 }},
 {lic:2, gera:function(R){
   var p=R.emb([2,3,4,5,6]), a=p[0], b=p[1], c=R.int(2,6), s=R.de([1,-1]);
   var r=b-s*a, w=b+s*a;
   var o=R.alt('$'+v(0,0,r)+'$',['$'+r+'$','$'+v(0,0,w)+'$','$'+v(r,0,0)+'$']);
   return {tipo:'escolha',
     dado:'$\\vec F(x,y)=('+c+'x'+(s>0?'+':'-')+a+'y)\\,\\vec i+'+b+'x\\,\\vec j$',
     fala:'Complete o campo com componente $z$ igual a zero. Qual é $\\nabla\\times\\vec F$?', opcoes:o.opcoes, certa:o.certa,
     porque:'Campo no plano só gira em torno de $z$. O rotacional é um vetor com apenas a componente $\\vec k$.',
     conta:'$$\\vec k:\\quad\\underbrace{\\frac{\\partial('+b+'x)}{\\partial x}}_{'+b+'}-\\underbrace{\\frac{\\partial('+c+'x'+(s>0?'+':'-')+a+'y)}{\\partial y}}_{'+(s*a)+'}='+r+'$$$$\\nabla\\times\\vec F='+v(0,0,r)+'$$'};
 }},
 {lic:2, gera:function(R){
   var a=R.de([3,5,7]), b=R.int(1,3), x0=R.int(-2,3), y0=R.int(1,3);
   var r=2*b*x0-a, w=2*b*x0+a;
   function n(s){return s>0?'Anti-horário':'Horário'}
   var o=R.alt(n(r)+', com componente $\\vec k='+r+'$',[n(-r)+', com componente $\\vec k='+r+'$',n(w)+', com componente $\\vec k='+w+'$','Não gira, com componente $\\vec k=0$']);
   return {tipo:'escolha',
     dado:'$\\vec F=('+a+'y,\\ '+k(b)+'x^2,\\ 0)$. Uma rodinha de pás é solta no ponto $'+v(x0,y0)+'$, vista de cima (eixo $z$ apontando para você).',
     fala:'Como a rodinha gira?', opcoes:o.opcoes, certa:o.certa,
     porque:'Componente $\\vec k$ positiva gira no anti-horário. Negativa gira no horário (regra da mão direita).',
     conta:'$$\\underbrace{\\frac{\\partial('+k(b)+'x^2)}{\\partial x}}_{'+(2*b)+'x}-\\underbrace{\\frac{\\partial('+a+'y)}{\\partial y}}_{'+a+'}='+(2*b)+'x-'+a+'$$$$'+(2*b)+'\\cdot '+par(x0)+'-'+a+'='+r+(r>0?'&gt;0':'&lt;0')+'$$'};
 }},
 {lic:2, gera:function(R){
   var a=R.int(2,3), b=R.int(2,5), c=R.int(2,4), x0=R.int(1,3), y0=R.int(1,3), z0=R.int(1,3), q=R.de(['i','j','k']);
   var F='$\\vec F=(F_x,\\ F_y,\\ F_z)=('+a+'y^2z,\\ '+b+'xz,\\ '+c+'xy^2)$, ponto $'+v(x0,y0,z0)+'$.', r, conta, pq;
   if(q==='i'){r=2*c*x0*y0-b*x0;pq='Componente $\\vec i$: $\\partial F_z/\\partial y$ menos $\\partial F_y/\\partial z$.';
     conta='$$\\vec i:\\quad\\underbrace{\\frac{\\partial('+c+'xy^2)}{\\partial y}}_{'+(2*c)+'xy}-\\underbrace{\\frac{\\partial('+b+'xz)}{\\partial z}}_{'+b+'x}='+(2*c)+'xy-'+b+'x$$$$'+(2*c)+'\\cdot '+x0+'\\cdot '+y0+'-'+b+'\\cdot '+x0+'='+r+'$$'}
   else if(q==='j'){r=a*y0*y0-c*y0*y0;pq='A componente $\\vec j$ é a do sinal trocado: $\\partial F_x/\\partial z$ vem primeiro.';
     conta='$$\\vec j:\\quad\\underbrace{\\frac{\\partial('+a+'y^2z)}{\\partial z}}_{'+a+'y^2}-\\underbrace{\\frac{\\partial('+c+'xy^2)}{\\partial x}}_{'+c+'y^2}='+a+'y^2-'+c+'y^2$$$$'+a+'\\cdot '+y0+'^2-'+c+'\\cdot '+y0+'^2='+r+'$$'}
   else{r=b*z0-2*a*y0*z0;pq='Componente $\\vec k$: $\\partial F_y/\\partial x$ menos $\\partial F_x/\\partial y$.';
     conta='$$\\vec k:\\quad\\underbrace{\\frac{\\partial('+b+'xz)}{\\partial x}}_{'+b+'z}-\\underbrace{\\frac{\\partial('+a+'y^2z)}{\\partial y}}_{'+(2*a)+'yz}='+b+'z-'+(2*a)+'yz$$$$'+b+'\\cdot '+z0+'-'+(2*a)+'\\cdot '+y0+'\\cdot '+z0+'='+r+'$$'}
   return {tipo:'numero', dado:F,
     fala:'Quanto vale a componente $\\vec '+q+'$ do rotacional nesse ponto?', un:' ', resposta:r, tol:.01, porque:pq, conta:conta};
 }},
 {lic:2, gera:function(R){
   var p=R.emb([2,3,4,5,6,7]), a=p[0], b=p[1], c=p[2];
   var o=R.alt('$'+v(c,a,b)+'$',['$'+v(-c,-a,-b)+'$','$'+v(c,-a,b)+'$','$'+v(a,b,c)+'$']);
   return {tipo:'escolha',
     dado:'$\\vec F=(F_x,\\ F_y,\\ F_z)=('+a+'z,\\ '+b+'x,\\ '+c+'y)$',
     fala:'Qual é $\\nabla\\times\\vec F$?', opcoes:o.opcoes, certa:o.certa,
     porque:'Cada componente do rotacional é uma subtração de derivadas cruzadas. Aqui uma das duas sempre zera.',
     conta:'$$\\vec i:\\ \\underbrace{\\frac{\\partial('+c+'y)}{\\partial y}}_{'+c+'}-\\underbrace{\\frac{\\partial('+b+'x)}{\\partial z}}_{0}='+c+'\\qquad\\vec j:\\ \\underbrace{\\frac{\\partial('+a+'z)}{\\partial z}}_{'+a+'}-\\underbrace{\\frac{\\partial('+c+'y)}{\\partial x}}_{0}='+a+'$$$$\\vec k:\\ \\underbrace{\\frac{\\partial('+b+'x)}{\\partial x}}_{'+b+'}-\\underbrace{\\frac{\\partial('+a+'z)}{\\partial y}}_{0}='+b+'$$$$\\nabla\\times\\vec F='+v(c,a,b)+'$$'};
 }},
 {lic:2, gera:function(R){
   var a=R.int(1,3), ys=R.int(1,4), c=R.int(2,5), b=2*a*ys;
   return {tipo:'numero',
     dado:'$\\vec F=(P,\\ Q,\\ 0)=('+k(a)+'y^2+'+c+'x,\\ '+b+'x,\\ 0)$. Uma rodinha de pás é solta nesse campo.',
     fala:'Em qual valor de $y$ a rodinha não gira?', un:' ', resposta:ys, tol:.01,
     porque:'A rodinha para onde $\\partial Q/\\partial x$ e $\\partial P/\\partial y$ empatam.',
     conta:'$$\\underbrace{\\frac{\\partial('+b+'x)}{\\partial x}}_{'+b+'}-\\underbrace{\\frac{\\partial('+k(a)+'y^2+'+c+'x)}{\\partial y}}_{'+(2*a)+'y}='+b+'-'+(2*a)+'y$$$$'+b+'-'+(2*a)+'y=0\\quad\\Rightarrow\\quad y='+ys+'$$'};
 }},

 // ───────── lição 3 · campos conservativos ─────────
 {lic:3, gera:function(R){
   var a=R.int(2,5), c=R.int(2,6);
   return {tipo:'numero',
     dado:'$\\vec F=(P,\\ Q)=('+a+'y^3+'+c+'x,\\ k\\,xy^2)$, com $k$ constante.',
     fala:'Para qual valor de $k$ o campo é conservativo?', un:' ', resposta:3*a, tol:.01,
     porque:'Campo conservativo no plano exige $\\partial Q/\\partial x=\\partial P/\\partial y$ em todo ponto.',
     conta:'$$\\frac{\\partial P}{\\partial y}='+(3*a)+'y^2\\qquad\\frac{\\partial Q}{\\partial x}=k\\,y^2$$$$k\\,y^2='+(3*a)+'y^2\\quad\\Rightarrow\\quad k='+(3*a)+'$$'};
 }},
 {lic:3, gera:function(R){
   var a=R.int(2,5), b=R.int(2,6);
   var ok='('+(2*a)+'xy,\\ '+a+'x^2+'+b+'y)';
   var l=R.emb([ok,'('+(2*a)+'xy,\\ -'+a+'x^2+'+b+'y)','('+a+'x^2+'+b+'y,\\ '+(2*a)+'xy)','('+a+'xy,\\ '+a+'x^2+'+b+'y)']);
   var L=['A','B','C','D'];
   return {tipo:'escolha',
     dado:'Quatro campos $\\vec F=(P,\\ Q)$ no plano: '+l.map(function(f,i){return L[i]+': $'+f+'$'}).join(' &nbsp; ')+'. Só um deles tem rotacional nulo.',
     fala:'Qual destes campos é conservativo?', opcoes:L, certa:l.indexOf(ok),
     porque:'Em cada campo compare $\\partial Q/\\partial x$ com $\\partial P/\\partial y$. Só serve o que empata em todo ponto.',
     conta:'$$\\text{Campo '+L[l.indexOf(ok)]+':}\\quad P='+(2*a)+'xy,\\quad Q='+a+'x^2+'+b+'y$$$$\\frac{\\partial Q}{\\partial x}='+(2*a)+'x\\qquad\\frac{\\partial P}{\\partial y}='+(2*a)+'x\\qquad\\Rightarrow\\quad\\nabla\\times\\vec F=\\vec 0$$'};
 }},
 {lic:3, gera:function(R){
   var a=R.int(2,4), b=R.int(2,5), c=R.int(2,6);
   var o=R.alt('$'+a+'xy^2+'+b+'x^2+'+c+'y+C$',['$'+a+'xy^2+'+b+'x^2+C$','$'+(2*a)+'xy^2+'+b+'x^2+'+c+'y+C$','$'+a+'xy^2+'+(2*b)+'x^2+'+c+'y+C$']);
   return {tipo:'escolha',
     dado:'$\\vec F=(P,\\ Q)=('+a+'y^2+'+(2*b)+'x,\\ '+(2*a)+'xy+'+c+')$, com $\\nabla\\times\\vec F=\\vec 0$.',
     fala:'Qual é a função potencial $g$?', opcoes:o.opcoes, certa:o.certa,
     porque:'Integra $P$ em $x$, sobra um $h(y)$. Deriva em $y$, iguala a $Q$ e descobre $h$.',
     conta:'$$g=\\int('+a+'y^2+'+(2*b)+'x)\\,dx='+a+'xy^2+'+b+'x^2+h(y)$$$$\\frac{\\partial g}{\\partial y}='+(2*a)+'xy+h\'(y)='+(2*a)+'xy+'+c+'\\quad\\Rightarrow\\quad h(y)='+c+'y+C$$$$g='+a+'xy^2+'+b+'x^2+'+c+'y+C$$'};
 }},
 {lic:3, gera:function(R){
   var a=R.int(1,3), b=R.int(1,3), x0=R.int(1,3), y0=R.int(1,3);
   var r=a*x0*x0*y0+b*y0*y0;
   return {tipo:'numero',
     dado:'$\\vec F=('+(2*a)+'xy,\\ '+k(a)+'x^2+'+(2*b)+'y)$ é conservativo. O potencial $g$ tem $g(0,0)=0$.',
     fala:'Quanto vale $g'+v(x0,y0)+'$?', un:' ', resposta:r, tol:.01,
     porque:'Primeiro acha $g$ desfazendo as derivadas. A condição $g(0,0)=0$ fixa a constante em zero.',
     conta:'$$g=\\int '+(2*a)+'xy\\,dx='+k(a)+'x^2y+h(y)$$$$\\frac{\\partial g}{\\partial y}='+k(a)+'x^2+h\'(y)='+k(a)+'x^2+'+(2*b)+'y\\quad\\Rightarrow\\quad h(y)='+k(b)+'y^2$$$$g'+v(x0,y0)+'='+k(a)+(a===1?'':'\\cdot ')+x0+'^2\\cdot '+y0+'+'+k(b)+(b===1?'':'\\cdot ')+y0+'^2='+r+'$$'};
 }},
 {lic:3, gera:function(R){
   var a=R.int(2,4), b=R.int(2,5), c=R.int(2,6);
   var o=R.alt('$'+a+'xyz+'+b+'x^2+'+c+'z+C$',['$'+a+'xyz+'+b+'x^2+C$','$'+(3*a)+'xyz+'+b+'x^2+'+c+'z+C$','$'+a+'xyz+'+(2*b)+'x^2+'+c+'z+C$']);
   return {tipo:'escolha',
     dado:'$\\vec F=('+a+'yz+'+(2*b)+'x,\\ '+a+'xz,\\ '+a+'xy+'+c+')$, com $\\nabla\\times\\vec F=\\vec 0$.',
     fala:'Qual é a função potencial $g$?', opcoes:o.opcoes, certa:o.certa,
     porque:'O termo $'+a+'xyz$ aparece nas três integrais, mas é o mesmo termo: entra uma vez só.',
     conta:'$$g=\\int('+a+'yz+'+(2*b)+'x)\\,dx='+a+'xyz+'+b+'x^2+h(y,z)$$$$\\frac{\\partial g}{\\partial y}='+a+'xz+\\frac{\\partial h}{\\partial y}='+a+'xz\\quad\\Rightarrow\\quad h=h(z)$$$$\\frac{\\partial g}{\\partial z}='+a+'xy+h\'(z)='+a+'xy+'+c+'\\quad\\Rightarrow\\quad h(z)='+c+'z+C$$'};
 }},
 {lic:3, gera:function(R){
   var a=R.int(2,4), b=R.int(1,3), c=R.int(2,6), y0=R.int(1,3);
   var r=b*y0*y0*y0;
   return {tipo:'numero',
     dado:'$\\vec F=(P,\\ Q)=('+(2*a)+'xy+'+c+',\\ '+a+'x^2+'+(3*b)+'y^2)$. Integrando $P$ em $x$: $g='+a+'x^2y+'+c+'x+h(y)$, com $h(0)=0$.',
     fala:'Quanto vale $h('+y0+')$?', un:' ', resposta:r, tol:.01,
     porque:'A sobra $h(y)$ sai de derivar $g$ em $y$ e igualar a $Q$.',
     conta:'$$\\frac{\\partial g}{\\partial y}='+a+'x^2+h\'(y)='+a+'x^2+'+(3*b)+'y^2\\quad\\Rightarrow\\quad h\'(y)='+(3*b)+'y^2$$$$h(y)='+k(b)+'y^3\\quad\\Rightarrow\\quad h('+y0+')='+k(b)+(b===1?'':'\\cdot ')+y0+'^3='+r+'$$'};
 }},

]);
})();

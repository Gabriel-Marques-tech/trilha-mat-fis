// Sem08 · banco de simulado
(function(){
/* ---- ajudantes de texto (sem sorteio) ---- */
function gcd(a,b){a=Math.abs(a);b=Math.abs(b);while(b){var t=a%b;a=b;b=t}return a||1}
// fração reduzida em TeX (forma canônica: textos iguais se e só se valores iguais)
function fr(n,d,D){if(d<0){n=-n;d=-d}var g=gcd(n,d);n/=g;d/=g;if(d===1)return String(n);
  return (n<0?'-':'')+'\\'+(D?'dfrac':'frac')+'{'+Math.abs(n)+'}{'+d+'}'}
function par(s){return s.charAt(0)==='-'?'\\left('+s+'\\right)':s}
// decimal com vírgula para dentro de fórmula
function dc(v){return String(Math.round(v*1000)/1000).replace('.','{,}')}
// polinômio: lista de [numerador, denominador, variável em TeX]
function pol(ts){var s='';ts.forEach(function(t){var n=t[0],d=t[1]||1,v=t[2]||'',g=gcd(n,d);n/=g;d/=g;if(!n)return;
  var an=Math.abs(n),c=d===1?((an===1&&v)?'':String(an)):'\\dfrac{'+an+'}{'+d+'}';
  s+=(n<0?'-':(s?'+':''))+c+v});return s}
// (x - a) em TeX
function xm(a,v){v=v||'x';return a===0?v:(a>0?'('+v+'-'+a+')':'('+v+'+'+(-a)+')')}
// soma com sinais: lista de textos já com sinal
function soma(l){var s='';l.forEach(function(t,i){s+=(i&&t.charAt(0)!=='-'?'+':'')+t});return s}
function iv(e,lo,hi,d,sep){return (e?'[':']')+'\\,'+lo+(sep||',')+'\\ '+hi+'\\,'+(d?']':'[')}
function fat(n){var f=1;while(n>1)f*=n--;return f}

/* listas pré-filtradas para a resposta sair inteira */
var GEO=[],GEOK=[];
(function(){var as=[2,3,4,6,8,9,10,12,15],qs=[[1,3],[2,3],[1,4],[3,4],[-1,2],[-1,3],[1,5],[2,5],[-2,3],[-1,4],[3,5]];
  as.forEach(function(a){qs.forEach(function(q){if((a*q[1])%(q[1]-q[0])===0&&!(a===6&&q[0]===1&&q[1]===3))GEO.push([a,q[0],q[1]])})});
  [2,3,4,6,8,9,12,16,18,24,27,36,54].forEach(function(a){[[1,2],[1,3],[2,3],[3,4]].forEach(function(q){[1,2,3].forEach(function(k){
    var n=a*Math.pow(q[0],k),d=Math.pow(q[1],k-1)*(q[1]-q[0]);if(n%d===0)GEOK.push([a,q[0],q[1],k])})})});
})();

Banco([
/* ================= lição 0 · somas parciais e testes ================= */
{lic:0, gera:function(R){
  var quad=R.int(0,2)===0,p=R.int(2,5),c=R.de([-3,-2,-1,1,2,3,4]),N=quad?R.de([3,4]):R.de([4,5,6]);
  var f=function(n){return quad?n*n+c:p*n+c},ts=[],S=0,n;
  for(n=1;n<=N;n++){ts.push(par(String(f(n))));S+=f(n)}
  var an=(quad?'n^2':p+'n')+(c<0?c:'+'+c);
  return {tipo:'numero',
    dado:'$a_n='+an+'\\qquad s_{'+N+'}=\\displaystyle\\sum_{n=1}^{'+N+'}a_n$',
    fala:'Quanto vale a soma parcial $s_{'+N+'}$?',un:' ',resposta:S,tol:.01,
    porque:'Soma parcial é a soma só dos primeiros termos. Calcule cada termo e some.',
    conta:'$$s_{'+N+'}=a_1+a_2+\\dots+a_{'+N+'}='+ts.join('+')+'='+S+'$$'};
}},
{lic:0, gera:function(R){
  var C=R.int(2,5),k=R.int(2,7),A=k*C,B=R.int(1,9),D=R.int(1,9);
  return {tipo:'numero',
    dado:'As somas parciais da série $\\displaystyle\\sum_{n=1}^{\\infty}a_n$ são $\\ s_n=\\dfrac{'+A+'n+'+B+'}{'+C+'n+'+D+'}$',
    fala:'Quanto vale a soma da série?',un:' ',resposta:k,tol:.01,
    porque:'A série é o limite das somas parciais. Divida em cima e embaixo por $n$.',
    conta:'$$\\sum_{n=1}^{\\infty}a_n=\\lim_{n\\to\\infty}s_n=\\lim_{n\\to\\infty}\\frac{'+A+'+'+B+'/n}{'+C+'+'+D+'/n}=\\frac{'+A+'}{'+C+'}='+k+'$$'};
}},
{lic:0, gera:function(R){
  var c=R.int(1,3),b=R.int(1,5),N=R.int(3,6),s=function(n){return c*n*n+b*n},r=s(N)-s(N-1);
  var cc=c===1?'':c+'\\cdot',cn=(c===1?'':c)+'n^2+'+(b===1?'':b)+'n';
  return {tipo:'numero',
    dado:'A soma dos $n$ primeiros termos de uma sequência é $\\ s_n=a_1+a_2+\\dots+a_n='+cn+'$',
    fala:'Quanto vale o termo $a_{'+N+'}$?',un:' ',resposta:r,tol:.01,
    porque:'A soma até $'+N+'$ menos a soma até $'+(N-1)+'$ deixa só o termo $a_{'+N+'}$.',
    conta:'$$s_{'+N+'}='+cc+N+'^2+'+b+'\\cdot'+N+'='+s(N)+'\\qquad s_{'+(N-1)+'}='+cc+(N-1)+'^2+'+b+'\\cdot'+(N-1)+'='+s(N-1)+'$$'+
      '$$a_{'+N+'}=s_{'+N+'}-s_{'+(N-1)+'}='+s(N)+'-'+s(N-1)+'='+r+'$$'};
}},
{lic:0, gera:function(R){
  var a=R.de([2,3,4,7]),c=R.de([5,11,13]),d=R.de([2,3,4,6]),g=R.int(1,3),ng=g===1?'n':'n^'+g;
  var o=R.alt('Diverge, pois $\\lim a_n='+fr(a,c,1)+'\\neq0$',
    ['Converge para $'+fr(a,c,1)+'$','Converge, pois $\\lim a_n=0$','Diverge, pois $\\lim a_n='+fr(1,d,1)+'\\neq0$']);
  return {tipo:'escolha',
    dado:'$$\\sum_{n=1}^{\\infty}\\frac{'+a+ng+'+1}{'+c+ng+'+'+d+'}$$',
    fala:'A série converge ou diverge?',opcoes:o.opcoes,certa:o.certa,
    porque:'Teste da divergência. O limite do termo não é zero, então a série diverge. Esse limite não é a soma.',
    conta:'$$\\lim_{n\\to\\infty}\\frac{'+a+ng+'+1}{'+c+ng+'+'+d+'}=\\lim_{n\\to\\infty}\\frac{'+a+'+1/'+ng+'}{'+c+'+'+d+'/'+ng+'}=\\frac{'+a+'}{'+c+'}\\neq0\\ \\Rightarrow\\ \\text{diverge}$$'};
}},
{lic:0, gera:function(R){
  var q=R.de([[1,5],[3,4],[2,5],[3,5],[1,8],[3,2],[5,4],[5,2],[1,4]]),p=R.int(1,4),alt=R.int(0,1),a=q[0],b=q[1],L=a/b;
  if(a===1&&b===4&&p===2)p=3;
  var np=p===1?'n':'n^'+p,num=(alt?'(-1)^n\\,':'')+np+(a===1?'':'\\cdot'+a+'^n'),e=p===1?'':'^'+p;
  return {tipo:'numero',
    dado:'$$\\sum_{n=1}^{\\infty}\\frac{'+num+'}{'+b+'^n}$$',
    fala:'Quanto vale $L$ no teste da razão?',un:' ',resposta:L,tol:.005,
    porque:L<1?'$L$ menor que 1: a série converge. $L$ é a razão limite, não a soma.':'$L$ maior que 1: a série diverge.',
    conta:'$$\\left|\\frac{a_{n+1}}{a_n}\\right|=\\frac{(n+1)'+e+'}{'+np+'}'+(a===1?'':'\\cdot\\frac{'+a+'^{n+1}}{'+a+'^n}')+'\\cdot\\frac{'+b+'^n}{'+b+'^{n+1}}=\\frac{'+a+'}{'+b+'}\\left(1+\\frac1n\\right)'+e+'$$'+
      '$$L=\\lim_{n\\to\\infty}\\frac{'+a+'}{'+b+'}\\left(1+\\frac1n\\right)'+e+'=\\frac{'+a+'}{'+b+'}='+dc(L)+'$$'};
}},
{lic:0, gera:function(R){
  var a=R.int(2,9),A=R.int(0,1)===0,o;
  if(A){o=R.alt('$L=0$, converge',['$L='+a+'$, diverge','$L=1$, inconclusivo','$L=\\infty$, diverge']);
    return {tipo:'escolha',dado:'$$\\sum_{n=0}^{\\infty}\\frac{'+a+'^n}{n!}$$',
      fala:'Aplique o teste da razão. Quanto vale $L$ e o que se conclui?',opcoes:o.opcoes,certa:o.certa,
      porque:'O fatorial embaixo cresce mais rápido que qualquer potência. A razão vai a zero.',
      conta:'$$\\left|\\frac{a_{n+1}}{a_n}\\right|=\\frac{'+a+'^{n+1}}{(n+1)!}\\cdot\\frac{n!}{'+a+'^n}=\\frac{'+a+'}{n+1}$$$$L=\\lim_{n\\to\\infty}\\frac{'+a+'}{n+1}=0&lt;1\\ \\Rightarrow\\ \\text{converge}$$'}}
  o=R.alt('$L=\\infty$, diverge',['$L=0$, converge','$L=\\dfrac{1}{'+a+'}$, converge','$L=1$, inconclusivo']);
  return {tipo:'escolha',dado:'$$\\sum_{n=1}^{\\infty}\\frac{n!}{'+a+'^n}$$',
    fala:'Aplique o teste da razão. Quanto vale $L$ e o que se conclui?',opcoes:o.opcoes,certa:o.certa,
    porque:'O fatorial em cima vence a potência. A razão cresce sem parar e a série diverge.',
    conta:'$$\\left|\\frac{a_{n+1}}{a_n}\\right|=\\frac{(n+1)!}{'+a+'^{n+1}}\\cdot\\frac{'+a+'^n}{n!}=\\frac{n+1}{'+a+'}$$$$L=\\lim_{n\\to\\infty}\\frac{n+1}{'+a+'}=\\infty\\ \\Rightarrow\\ \\text{diverge}$$'};
}},

/* ================= lição 1 · série geométrica ================= */
{lic:1, gera:function(R){
  var t=R.de(GEO),a=t[0],p=t[1],d=t[2],S=a*d/(d-p),ts=[],k;
  for(k=0;k<4;k++)ts.push(fr(a*Math.pow(p,k),Math.pow(d,k),1));
  return {tipo:'numero',
    dado:'$$'+soma(ts)+'+\\dots$$',
    fala:'Quanto vale a soma infinita?',un:' ',resposta:S,tol:.01,
    porque:'Razão é um termo dividido pelo anterior. Como $|q|&lt;1$, a soma é $a_1/(1-q)$.',
    conta:'$$q=\\frac{a_2}{a_1}='+fr(p,d)+'\\qquad S_\\infty=\\frac{a_1}{1-q}=\\frac{'+a+'}{1-'+par(fr(p,d))+'}=\\frac{'+a+'}{\\,'+(d-p)+'/'+d+'\\,}='+a+'\\cdot\\frac{'+d+'}{'+(d-p)+'}='+S+'$$'};
}},
{lic:1, gera:function(R){
  var t=R.de(GEOK),a=t[0],p=t[1],d=t[2],k=t[3],pn=a*Math.pow(p,k),pd=Math.pow(d,k),S=pn/(Math.pow(d,k-1)*(d-p));
  return {tipo:'numero',
    dado:'$$\\sum_{n='+k+'}^{\\infty}'+a+'\\left(\\frac{'+p+'}{'+d+'}\\right)^{n}$$',
    fala:'Quanto vale a soma? Atenção ao índice inicial.',un:' ',resposta:S,tol:.01,
    porque:'Na fórmula entra o primeiro termo que aparece de fato, aqui o de $n='+k+'$.',
    conta:'$$a_1='+a+'\\left(\\frac{'+p+'}{'+d+'}\\right)^{'+k+'}='+fr(pn,pd)+'\\qquad q=\\frac{'+p+'}{'+d+'}$$'+
      '$$S_\\infty=\\frac{a_1}{1-q}=\\frac{'+fr(pn,pd)+'}{\\,'+(d-p)+'/'+d+'\\,}='+fr(pn,pd)+'\\cdot\\frac{'+d+'}{'+(d-p)+'}='+S+'$$'};
}},
{lic:1, gera:function(R){
  var div=R.int(0,1)===0,q=div?R.de([[3,2],[4,3],[5,4],[5,3],[-3,2],[-4,3]]):R.de([[2,5],[3,5],[1,6],[-1,4],[-2,5],[1,5],[-3,5]]);
  var a=R.de([2,3,5,6,10]),p=q[0],d=q[1],F=fr(a*d,d-p,1),o,C=function(s){return 'Converge para $'+s+'$'};
  var dado='$$\\sum_{n=0}^{\\infty}'+a+'\\left('+fr(p,d)+'\\right)^{n}$$';
  if(div){o=R.alt('Diverge',[C(F),C(fr(a*d,p-d,1)),C(fr(d,d-p,1))]);
    return {tipo:'escolha',dado:dado,fala:'O que acontece com essa série?',opcoes:o.opcoes,certa:o.certa,
      porque:'Com $|q|\\ge1$ os termos não vão a zero. A fórmula $a_1/(1-q)$ não vale.',
      conta:'$$|q|=\\frac{'+Math.abs(p)+'}{'+d+'}\\ge1\\ \\Rightarrow\\ \\text{diverge}\\qquad\\left(\\frac{'+a+'}{1-'+par(fr(p,d))+'}='+fr(a*d,d-p)+'\\ \\text{não vale}\\right)$$'}}
  o=R.alt(C(F),['Diverge',C(fr(a*d,d+p,1)),C(fr(a*p,d-p,1))]);
  return {tipo:'escolha',dado:dado,fala:'O que acontece com essa série?',opcoes:o.opcoes,certa:o.certa,
    porque:'$|q|&lt;1$, então converge. Começa em $n=0$: o primeiro termo é $'+a+'$. Cuidado com o sinal em $1-q$.',
    conta:'$$|q|=\\frac{'+Math.abs(p)+'}{'+d+'}&lt;1\\qquad S_\\infty=\\frac{a_1}{1-q}=\\frac{'+a+'}{1-'+par(fr(p,d))+'}=\\frac{'+a+'}{\\,'+(d-p)+'/'+d+'\\,}='+fr(a*d,d-p)+'$$'};
}},
{lic:1, gera:function(R){
  var t=R.de([['3',10,1,3],['6',10,2,3],['18',100,2,11],['27',100,3,11],['36',100,4,11],['45',100,5,11],['54',100,6,11],['63',100,7,11],['72',100,8,11],['81',100,9,11],['12',100,4,33],['15',100,5,33],['24',100,8,33]]);
  var per=t[0],b=t[1],dz='0{,}'+(b===10?per+per+per+per:per+per+per)+'\\dots';
  return {tipo:'numero',
    dado:'$$'+dz+'=\\frac{'+per+'}{'+b+'}+\\frac{'+per+'}{'+b+'^2}+\\frac{'+per+'}{'+b+'^3}+\\dots$$',
    fala:'A soma é uma fração irredutível de denominador $'+t[3]+'$. Qual é o numerador?',un:' ',resposta:t[2],tol:.01,
    porque:'Dízima periódica é uma série geométrica de razão $1/'+b+'$.',
    conta:'$$a_1=\\frac{'+per+'}{'+b+'}\\qquad q=\\frac{1}{'+b+'}$$$$S_\\infty=\\frac{a_1}{1-q}=\\frac{'+per+'/'+b+'}{'+(b-1)+'/'+b+'}=\\frac{'+per+'}{'+(b-1)+'}=\\frac{'+t[2]+'}{'+t[3]+'}$$'};
}},
{lic:1, gera:function(R){
  var C=R.de([20,30,40,50,60]),pct=R.de([50,60,75,80,90]),S=C*100/(100-pct),r=dc(pct/100);
  return {tipo:'numero',
    dado:'Um rastreador consome '+C+' mAh no primeiro dia. Em cada dia seguinte consome '+pct+'% do consumo do dia anterior.'+
      '$$\\text{total}='+C+'+'+C+'\\cdot'+r+'+'+C+'\\cdot'+r+'^2+'+C+'\\cdot'+r+'^3+\\dots$$',
    fala:'Qual é o consumo total acumulado se ele funcionar para sempre?',un:'mAh',resposta:S,tol:.01,
    porque:'Os consumos diários formam uma PG de razão $'+r+'$. Como $|q|&lt;1$, o total tem teto.',
    conta:'$$a_1='+C+'\\qquad q='+r+'\\qquad S_\\infty=\\frac{a_1}{1-q}=\\frac{'+C+'}{1-'+r+'}=\\frac{'+C+'}{'+dc(1-pct/100)+'}='+S+'$$'};
}},
{lic:1, gera:function(R){
  var a=R.de([2,3,4,5,7]),q=R.de([2,3,-2]),n=R.de([4,5,6]);if(a===3&&q===2&&n===4)n=5;
  var S=0,k,ts=[],Q=Math.pow(q,n);for(k=0;k<n;k++){S+=a*Math.pow(q,k);ts.push(String(a*Math.pow(q,k)))}
  var ult=ts[n-1],qs=par(String(q));
  return {tipo:'numero',
    dado:'$$\\sum_{k=1}^{'+n+'}'+a+'\\cdot'+qs+'^{k-1}='+soma(ts.slice(0,3))+'+\\dots'+(ult.charAt(0)==='-'?'':'+')+ult+'$$',
    fala:'Quanto vale essa soma finita, de '+n+' termos?',un:' ',resposta:S,tol:.01,
    porque:'Soma parcial da PG: $S_n=a_1\\,(1-q^n)/(1-q)$. Vale para qualquer razão diferente de 1.',
    conta:'$$S_{'+n+'}=a_1\\,\\frac{1-q^{'+n+'}}{1-q}='+a+'\\cdot\\frac{1-'+qs+'^{'+n+'}}{1-'+qs+'}='+a+'\\cdot\\frac{'+(1-Q)+'}{'+(1-q)+'}='+S+'$$'};
}},

/* ================= lição 2 · séries de potências ================= */
{lic:2, gera:function(R){
  var c=R.de([2,4,5,10]),a=R.de([-3,-2,-1,0,1,2,4,5]),p=R.int(1,2),F=R.int(1,4),inv=F===2||F===4,Rr=inv?1/c:c;
  var X=xm(a),xn=X+'^n',np=p===1?'n':'n^2',e=p===1?'':'^2',t,rz;
  if(F===1)t='\\frac{'+xn+'}{'+np+'\\cdot'+c+'^n}';
  if(F===2)t='\\frac{'+c+'^n\\,'+xn+'}{'+np+'}';
  if(F===3)t='\\frac{'+np+'\\,'+xn+'}{'+c+'^n}';
  if(F===4)t=np+'\\cdot'+c+'^n\\,'+xn;
  rz=F<=2?'\\left(\\frac{n}{n+1}\\right)'+e:'\\left(\\frac{n+1}{n}\\right)'+e;
  var ab='|'+(a===0?'x':X.slice(1,-1))+'|',k=inv?c+'\\,'+ab:'\\dfrac{'+ab+'}{'+c+'}';
  return {tipo:'numero',
    dado:'$$\\sum_{n=1}^{\\infty}'+t+'$$',
    fala:'Qual é o raio de convergência $R$?',un:' ',resposta:Rr,tol:.005,
    porque:'Teste da razão com $x$ como letra. Depois resolva $L&lt;1$ e deixe $|x-a|$ sozinho.',
    conta:'$$\\left|\\frac{a_{n+1}}{a_n}\\right|='+k+'\\cdot\\underbrace{'+rz+'}_{\\to\\,1}\\quad\\Rightarrow\\quad L='+k+'$$'+
      '$$L&lt;1\\ \\Rightarrow\\ '+ab+'&lt;'+(inv?'\\frac{1}{'+c+'}':c)+'\\ \\Rightarrow\\ R='+dc(Rr)+'$$'};
}},
{lic:2, gera:function(R){
  var a=R.de([-2,-1,1,2,3,5]),c=R.de([2,3,4]),alt=R.int(0,1),lo=a-c,hi=a+c,X=xm(a),ab='|'+X.slice(1,-1)+'|';
  var t='\\frac{'+(alt?'(-1)^n\\,':'')+X+'^n}{n\\cdot'+c+'^n}';
  var certa=alt?iv(0,lo,hi,1):iv(1,lo,hi,0),outra=alt?iv(1,lo,hi,0):iv(0,lo,hi,1);
  var o=R.alt('$'+certa+'$',['$'+outra+'$','$'+iv(0,lo,hi,0)+'$','$'+iv(1,lo,hi,1)+'$']);
  var H='\\sum_{n=1}^{\\infty}\\frac{1}{n}\\ \\text{(harmônica, diverge)}',Al='\\sum_{n=1}^{\\infty}\\frac{(-1)^n}{n}\\ \\text{(harmônica alternada, converge)}';
  return {tipo:'escolha',
    dado:'$$\\sum_{n=1}^{\\infty}'+t+'$$',
    fala:'Qual é o intervalo de convergência?',opcoes:o.opcoes,certa:o.certa,
    porque:'A razão dá o raio. Nas pontas $L=1$, então troque $x$ e reconheça a série. Colchete fechado só onde converge.',
    conta:'$$L=\\frac{'+ab+'}{'+c+'}&lt;1\\ \\Rightarrow\\ '+ab+'&lt;'+c+'\\ \\Rightarrow\\ '+lo+'&lt;x&lt;'+hi+'$$'+
      '$$x='+hi+':\\quad '+(alt?Al:H)+'$$$$x='+lo+':\\quad '+(alt?H:Al)+'$$$$\\text{intervalo: }'+certa+'$$'};
}},
{lic:2, gera:function(R){
  var k=R.int(3,7),s=R.de([1,-1]),k2=k*k,k3=k2*k,o,P=function(l){return '$'+pol(l)+'+\\dots$'};
  var cer=[[1],[s*k,1,'x'],[k2,1,'x^2'],[s*k3,1,'x^3']];
  if(s>0)o=R.alt(P(cer),[P([[1],[-k,1,'x'],[k2,1,'x^2'],[-k3,1,'x^3']]),P([[1],[k,1,'x'],[k,1,'x^2'],[k,1,'x^3']]),P([[1],[k,1,'x'],[k2,2,'x^2'],[k3,6,'x^3']])]);
  else o=R.alt(P(cer),[P([[1],[k,1,'x'],[k2,1,'x^2'],[k3,1,'x^3']]),P([[1],[-k,1,'x'],[k,1,'x^2'],[-k,1,'x^3']]),P([[1],[-k,1,'x'],[-k2,1,'x^2'],[-k3,1,'x^3']])]);
  var q=(s>0?'':'-')+k+'x';
  return {tipo:'escolha',
    dado:'$$f(x)=\\frac{1}{1'+(s>0?'-':'+')+k+'x}$$',
    fala:'Qual é a série de potências de $f$ em torno de $x=0$?',opcoes:o.opcoes,certa:o.certa,
    porque:'Molde da geométrica $\\dfrac{1}{1-q}$ com $q='+q+'$. O $'+k+'$ também é elevado a $n$. Aqui não entra fatorial.',
    conta:'$$\\frac{1}{1-q}=\\sum_{n=0}^{\\infty}q^n\\qquad q='+q+'$$$$\\sum_{n=0}^{\\infty}('+q+')^n=1'+(s>0?'+':'-')+k+'x+'+k+'^2x^2'+(s>0?'+':'-')+k+'^3x^3+\\dots='+pol(cer)+'+\\dots$$'};
}},
{lic:2, gera:function(R){
  var t=R.de([['0{,}2',5],['0{,}25',4],['0{,}5',2],['0{,}05',20],['0{,}04',25],['0{,}1',10]]),d0=R.de([30,40,50,60,80]),V0=R.de([120,150,200,250]);
  var Rr=t[1],lo=d0-Rr,hi=d0+Rr,qual=R.int(0,2);
  return {tipo:'numero',
    dado:'Leitura de um sensor ultrassônico em função da distância $d$:$$V(d)=V_0\\sum_{n=0}^{\\infty}\\big[k\\,(d-d_0)\\big]^n$$$V_0='+V0+'$ mV, $\\ d_0='+d0+'$ cm, $\\ k='+t[0]+'\\ \\text{cm}^{-1}$',
    fala:['Qual é o raio de convergência $R$?','Qual é o extremo inferior do intervalo de convergência?','Qual é o extremo superior do intervalo de convergência?'][qual],
    un:'cm',resposta:[Rr,lo,hi][qual],tol:.01,
    porque:'É geométrica de razão $q=k\\,(d-d_0)$. Converge se $|q|&lt;1$. O centro é $d_0$ e o raio é $1/k$.',
    conta:'$$|'+t[0]+'\\,(d-'+d0+')|&lt;1\\ \\Rightarrow\\ |d-'+d0+'|&lt;\\frac{1}{'+t[0]+'}='+Rr+'$$$$'+d0+'-'+Rr+'&lt;d&lt;'+d0+'+'+Rr+'\\ \\Rightarrow\\ '+lo+'&lt;d&lt;'+hi+'\\qquad R='+Rr+'$$'};
}},
{lic:2, gera:function(R){
  var c=R.de([2,4,5]),m=R.int(1,c-1)*R.de([1,-1]),tt=R.int(1,3),A=(c-m)*tt,S=c*tt,a=R.de([-2,-1,1,2,3]),x0=a+m,X=xm(a);
  return {tipo:'numero',
    dado:'$$f(x)=\\sum_{n=0}^{\\infty}'+A+'\\left(\\frac{'+X.slice(1,-1)+'}{'+c+'}\\right)^{n}\\qquad x='+x0+'$$',
    fala:'Quanto vale $f('+x0+')$?',un:' ',resposta:S,tol:.01,
    porque:'Para cada $x$ a série vira uma geométrica numérica. Ache a razão, confira $|q|&lt;1$ e use $a_1/(1-q)$.',
    conta:'$$q=\\frac{'+par(String(x0))+'-'+par(String(a))+'}{'+c+'}='+fr(m,c)+'\\qquad|q|&lt;1$$'+
      '$$f('+x0+')=\\frac{a_1}{1-q}=\\frac{'+A+'}{1-'+par(fr(m,c))+'}=\\frac{'+A+'}{\\,'+(c-m)+'/'+c+'\\,}='+A+'\\cdot\\frac{'+c+'}{'+(c-m)+'}='+S+'$$'};
}},
{lic:2, gera:function(R){
  var c=R.de([2,4,5]),a=R.de([-4,-3,-2,-1,1,2,3,4]),r=1/c,X=xm(a),ab='|'+X.slice(1,-1)+'|',S=';';
  var cer=iv(0,dc(a-r),dc(a+r),0,S);
  var o=R.alt('$'+cer+'$',['$'+iv(0,a-c,a+c,0,S)+'$','$'+iv(0,dc(-r),dc(r),0,S)+'$','$'+iv(1,dc(a-r),dc(a+r),1,S)+'$']);
  return {tipo:'escolha',
    dado:'$$\\sum_{n=0}^{\\infty}'+c+'^n\\,'+X+'^n$$',
    fala:'Qual é o intervalo de convergência?',opcoes:o.opcoes,certa:o.certa,
    porque:'É geométrica de razão $q='+c+X+'$. O raio é $1/'+c+'$ em volta do centro $'+a+'$. Nas pontas $|q|=1$ e ela diverge.',
    conta:'$$|q|=|'+c+X+'|&lt;1\\ \\Rightarrow\\ '+ab+'&lt;\\frac{1}{'+c+'}='+dc(r)+'$$$$'+a+'-'+dc(r)+'&lt;x&lt;'+a+'+'+dc(r)+'\\ \\Rightarrow\\ '+cer+'$$'};
}},

/* ================= lição 3 · Taylor e Maclaurin ================= */
{lic:3, gera:function(R){
  var n=R.int(2,4),a=R.de([0,0,1,2,-1]),t=R.int(1,8)*R.de([1,-1]),v=[R.int(1,6),R.int(1,5)*R.de([1,-1]),R.int(1,9)*R.de([1,-1]),R.int(1,9)*R.de([1,-1]),R.int(5,30)];
  v[n]=n===2?t:(n===3?3*t:12*t);
  var nomes=["f","f\\,'","f\\,''","f\\,'''","f^{(4)}"],l=[],i,top=Math.max(n,3);
  for(i=0;i<=top;i++)l.push(nomes[i]+'('+a+')='+v[i]);
  var X=xm(a)+(n>1?'^'+n:''),r=v[n]/fat(n);
  return {tipo:'numero',
    dado:'$'+l.join(',\\quad ')+'$',
    fala:'Qual é o coeficiente de $'+X+'$ na série de '+(a===0?'Maclaurin de $f$':'Taylor de $f$ centrada em $'+a+'$')+'?',un:' ',resposta:r,tol:.01,
    porque:'O coeficiente é a derivada de ordem $'+n+'$ no centro dividida por $'+n+'!$. Não esqueça o fatorial.',
    conta:'$$c_{'+n+'}=\\frac{'+nomes[n]+'('+a+')}{'+n+'!}=\\frac{'+v[n]+'}{'+fat(n)+'}='+dc(r)+'$$'};
}},
{lic:3, gera:function(R){
  var k=R.de([2,3,4,-1,-2,-3]),k2=k*k,k3=k2*k,kx=(k===-1?'-':k)+'x';
  var cer=[[1],[k,1,'x'],[k2,2,'x^2'],[k3,6,'x^3']];
  var o=R.alt('$'+pol(cer)+'$',['$'+pol([[1],[k,1,'x'],[k2,1,'x^2'],[k3,1,'x^3']])+'$','$'+pol([[1],[k,1,'x'],[k,2,'x^2'],[k,6,'x^3']])+'$',
    '$'+pol([[1],[-k,1,'x'],[k2,2,'x^2'],[-k3,6,'x^3']])+'$']);
  return {tipo:'escolha',
    dado:'$$f(x)=e^{'+kx+'}$$',
    fala:'Qual é o polinômio de Maclaurin de grau 3 de $f$?',opcoes:o.opcoes,certa:o.certa,
    porque:'Troque $x$ por $'+kx+'$ na série de $e^x$. O número é elevado junto com o $x$ e o fatorial continua embaixo.',
    conta:'$$e^u=1+u+\\frac{u^2}{2!}+\\frac{u^3}{3!}+\\dots\\qquad u='+kx+'$$$$1+('+kx+')+\\frac{('+kx+')^2}{2}+\\frac{('+kx+')^3}{6}='+pol(cer)+'$$'};
}},
{lic:3, gera:function(R){
  var t=R.de([['e',1],['e',2],['e',3],['e',4],['e',5],['e',-1],['e',-2],['c',1],['c',3],['c',4],['c',5],['c',6],['s',6],['s',12]]),m=t[1],x=m/10,xs=dc(x),r,d,f,c,p;
  if(t[0]==='e'){r=(1000+100*m+5*m*m)/1000;f='e^{x}';d='três primeiros termos';p='$e^x\\approx1+x+\\dfrac{x^2}{2!}$. Perto de zero poucos termos já bastam.';
    c='$$e^{'+xs+'}\\approx1+'+par(xs)+'+\\frac{'+par(xs)+'^2}{2}=1'+(m<0?'-':'+')+dc(Math.abs(x))+'+'+dc(x*x/2)+'='+dc(r)+'$$'}
  else if(t[0]==='c'){r=(1000-5*m*m)/1000;f='\\cos x';d='dois primeiros termos não nulos';p='$\\cos x\\approx1-\\dfrac{x^2}{2!}$. Só potências pares, com sinal alternado.';
    c='$$\\cos('+xs+')\\approx1-\\frac{'+xs+'^2}{2}=1-\\frac{'+dc(x*x)+'}{2}=1-'+dc(x*x/2)+'='+dc(r)+'$$'}
  else{r=Math.round(1000*(x-x*x*x/6))/1000;f='\\operatorname{sen}x';d='dois primeiros termos não nulos';p='$\\operatorname{sen}x\\approx x-\\dfrac{x^3}{3!}$. Só potências ímpares, com fatorial embaixo.';
    c='$$\\operatorname{sen}('+xs+')\\approx'+xs+'-\\frac{'+xs+'^3}{6}='+xs+'-\\frac{'+dc(x*x*x)+'}{6}='+xs+'-'+dc(x*x*x/6)+'='+dc(r)+'$$'}
  return {tipo:'numero',
    dado:'$f(x)='+f+'\\qquad x='+xs+'\\quad$ Use só os '+d+' da série de Maclaurin de $f$.',
    fala:'Quanto vale a aproximação de $f('+xs+')$? Responda com 3 casas.',un:' ',resposta:r,tol:.002,porque:p,conta:c};
}},
{lic:3, gera:function(R){
  var t=R.de([['c',2,2],['c',3,2],['c',4,2],['c',6,2],['s',3,3],['s',6,3],['e',3,2],['e',4,2],['e',-3,2],['e',5,2],['e',3,3],['e',-3,3],['e',6,3]]);
  var k=t[1],n=t[2],kx=k+'x',sg=t[0]==='e'?1:-1,r=sg*Math.pow(k,n)/fat(n),f,base;
  if(t[0]==='c'){f='\\cos('+kx+')';base='\\cos u=1-\\frac{u^2}{2!}+\\frac{u^4}{4!}-\\dots'}
  else if(t[0]==='s'){f='\\operatorname{sen}('+kx+')';base='\\operatorname{sen}u=u-\\frac{u^3}{3!}+\\frac{u^5}{5!}-\\dots'}
  else{f='e^{'+kx+'}';base='e^u=1+u+\\frac{u^2}{2!}+\\frac{u^3}{3!}+\\dots'}
  return {tipo:'numero',
    dado:'$$f(x)='+f+'$$',
    fala:'Qual é o coeficiente de $x^'+n+'$ na série de Maclaurin de $f$?',un:' ',resposta:r,tol:.01,
    porque:'Troque $u$ por $'+kx+'$ na série conhecida. O $'+k+'$ é elevado junto, o fatorial fica embaixo e o sinal do termo se mantém.',
    conta:'$$'+base+'\\qquad u='+kx+'$$$$'+(sg<0?'-':'')+'\\frac{('+kx+')^'+n+'}{'+n+'!}='+(sg<0?'-':'')+'\\frac{'+par(String(k))+'^'+n+'}{'+fat(n)+'}\\,x^'+n+'='+dc(r)+'\\,x^'+n+'$$'};
}},
{lic:3, gera:function(R){
  var a=R.de([1,2,3,-1]),b=R.de([0,2,3,5]),f0=a*a*a+b*a,f1=3*a*a+b,f2=6*a,X=xm(a),Y=xm(-a);
  var cer=[[f0],[f1,1,X],[f2,2,X+'^2']];
  var o=R.alt('$'+pol(cer)+'$',['$'+pol([[f0],[f1,1,X],[f2,1,X+'^2']])+'$','$'+pol([[f0],[f1,1,'x'],[f2,2,'x^2']])+'$','$'+pol([[f0],[f1,1,Y],[f2,2,Y+'^2']])+'$']);
  var fx='x^3'+(b?'+'+b+'x':''),d1='3x^2'+(b?'+'+b:''),A=par(String(a));
  return {tipo:'escolha',
    dado:'$$f(x)='+fx+'\\qquad\\text{centro } a='+a+'$$',
    fala:'Qual é o polinômio de Taylor de grau 2 de $f$ em torno de $a='+a+'$?',opcoes:o.opcoes,certa:o.certa,
    porque:'Derivadas avaliadas no centro, cada uma dividida pelo fatorial, multiplicando potências de $'+X+'$.',
    conta:'$$f('+a+')='+f0+'\\qquad f\\,\'(x)='+d1+'\\ \\Rightarrow\\ f\\,\'('+a+')='+f1+'\\qquad f\\,\'\'(x)=6x\\ \\Rightarrow\\ f\\,\'\'('+a+')='+f2+'$$'+
      '$$f(a)+f\\,\'(a)(x-a)+\\frac{f\\,\'\'(a)}{2!}(x-a)^2='+f0+(f1<0?'':'+')+f1+X+(f2<0?'-':'+')+'\\frac{'+Math.abs(f2)+'}{2}'+X+'^2='+pol(cer)+'$$'};
}},
{lic:3, gera:function(R){
  var k=R.int(2,4),cs=R.int(0,1)===0,kx=k+'x',K=function(e){return Math.pow(k,e)},cer,o,W;
  var D=function(l){return '$'+pol(l)+'$'};
  if(cs){cer=[[1],[-K(2),2,'x^2'],[K(4),24,'x^4']];
    W=[[[1],[-K(2),2,'x^2'],[K(4),4,'x^4']],[[1],[-k,2,'x^2'],[k,24,'x^4']],[[1],[K(2),2,'x^2'],[K(4),24,'x^4']]]}
  else{cer=[[k,1,'x'],[-K(3),6,'x^3'],[K(5),120,'x^5']];
    W=[[[k,1,'x'],[-K(3),3,'x^3'],[K(5),5,'x^5']],[[k,1,'x'],[-k,6,'x^3'],[k,120,'x^5']],[[k,1,'x'],[K(3),6,'x^3'],[K(5),120,'x^5']]]}
  o=R.alt(D(cer),W.map(D));
  return {tipo:'escolha',
    dado:'$$f(x)='+(cs?'\\cos':'\\operatorname{sen}')+'('+kx+')$$',
    fala:'Quais são os três primeiros termos não nulos da série de Maclaurin de $f$?',opcoes:o.opcoes,certa:o.certa,
    porque:(cs?'Cosseno: só potências pares.':'Seno: só potências ímpares.')+' Sinal alterna, fatorial embaixo e o $'+k+'$ elevado junto com o $x$.',
    conta:cs?'$$\\cos u=1-\\frac{u^2}{2!}+\\frac{u^4}{4!}-\\dots\\qquad u='+kx+'$$$$1-\\frac{('+kx+')^2}{2}+\\frac{('+kx+')^4}{24}=1-\\frac{'+K(2)+'}{2}x^2+\\frac{'+K(4)+'}{24}x^4='+pol(cer)+'$$'
      :'$$\\operatorname{sen}u=u-\\frac{u^3}{3!}+\\frac{u^5}{5!}-\\dots\\qquad u='+kx+'$$$$'+kx+'-\\frac{('+kx+')^3}{6}+\\frac{('+kx+')^5}{120}='+kx+'-\\frac{'+K(3)+'}{6}x^3+\\frac{'+K(5)+'}{120}x^5='+pol(cer)+'$$'};
}}
]);
})();

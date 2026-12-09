// Sem05 · banco de simulado
// Convenções das lições: K = 9·10⁹ N·m²/C², W = q (V_A − V_B) é o trabalho da força elétrica de A até B, ΔU = −W, E = −∇V.
(function(){
var KD='Use $K=9\\cdot10^{9}\\,\\text{N}\\,\\text{m}^2/\\text{C}^2$.';
var K9='9\\cdot10^{9}';
function ar(x){return Math.round(x*1e6)/1e6}
// número em TeX: vírgula decimal, sem zeros sobrando
function n(v,d){var s=String(+ar(v).toFixed(d==null?3:d));return s.replace('.','{,}')}
function sg(v,d){return (v>0?'+':'')+n(v,d)}          // com sinal explícito
function pa(v,d){return v<0?'('+n(v,d)+')':n(v,d)}    // negativo entre parênteses
function sinal(R){return R.de([1,-1])}
function vec(a,b){return '('+n(a)+'\\,;\\,'+n(b)+')'}
// polinômio em TeX a partir de [[coef,'monômio'],...]
function poli(ts){var s='';ts.forEach(function(t){var c=t[0],m=t[1];if(!c)return;
  var a=Math.abs(c),corpo=(a===1&&m?'':n(a))+m;
  s+=(s?(c<0?'-':'+'):(c<0?'-':''))+corpo});return s||'0'}
// coeficiente 9/r para r em cm (r em m no denominador)
var CR=[[10,90],[20,45],[30,30],[50,18],[60,15],[90,10]];
function m(rcm){return n(rcm/100)}
var MULT={1:1,2:4,3:9};

Banco([
/* ───────── Lição 0 · Lei de Coulomb ───────── */
{lic:0, gera:function(R){
  var k=R.de([1,2,3]),q1,q2;
  if(k===2){q1=R.de([2,4,6]);q2=R.de([2,4,8])}else{q1=R.int(1,6);q2=R.int(2,8)}
  var s1=sinal(R),s2=sinal(R),p=q1*q2,r=k/10,F=ar(.9*p/(k*k));
  return {tipo:'numero',
    dado:'Duas cargas pontuais, $q_1='+sg(s1*q1)+'\\,\\mu\\text{C}$ e $q_2='+sg(s2*q2)+'\\,\\mu\\text{C}$, estão separadas por $'+k*10+'\\,\\text{cm}$. '+KD,
    fala:'Qual é o módulo da força entre elas, em N?',un:'N',resposta:F,tol:.02,
    porque:'Lei de Coulomb com os módulos das cargas em coulomb e a distância em metro, elevada ao quadrado.',
    conta:'$$r='+k*10+'\\,\\text{cm}='+n(r)+'\\,\\text{m}\\qquad|q_1|='+q1+'\\cdot10^{-6}\\,\\text{C}\\qquad|q_2|='+q2+'\\cdot10^{-6}\\,\\text{C}$$'+
      '$$F=\\frac{K\\,|q_1|\\,|q_2|}{r^2}=\\frac{'+K9+'\\cdot'+q1+'\\cdot10^{-6}\\cdot'+q2+'\\cdot10^{-6}}{('+n(r)+')^2}$$'+
      '$$F=\\frac{'+9*p+'\\cdot10^{-3}}{'+n(r*r)+'}='+n(F)+'\\,\\text{N}$$'};
}},
{lic:0, gera:function(R){
  var q1=R.de([2,4]),q2=R.de([1,2,3,5]),rc=R.de([20,30,50,60]),r=rc/100,p=q1*q2;
  var F=Math.round(9*p/(r*r));                       // mN
  var tipo=R.de(['se repelem','se atraem']);
  return {tipo:'numero',
    dado:'Duas cargas pontuais de módulos $'+q1+'\\,\\mu\\text{C}$ e $'+q2+'\\,\\mu\\text{C}$ '+tipo+' com força de $'+F+'\\,\\text{mN}$. '+KD,
    fala:'Qual é a distância entre elas, em cm?',un:'cm',resposta:rc,tol:.5,
    porque:'Isole $r^2$ na Lei de Coulomb, com a força em newton, e tire a raiz só no fim.',
    conta:'$$F='+F+'\\,\\text{mN}='+F+'\\cdot10^{-3}\\,\\text{N}$$'+
      '$$r^2=\\frac{K\\,|q_1|\\,|q_2|}{F}=\\frac{'+K9+'\\cdot'+q1+'\\cdot10^{-6}\\cdot'+q2+'\\cdot10^{-6}}{'+F+'\\cdot10^{-3}}=\\frac{'+9*p+'\\cdot10^{-3}}{'+F+'\\cdot10^{-3}}='+n(r*r)+'\\,\\text{m}^2$$'+
      '$$r=\\sqrt{'+n(r*r)+'}='+n(r)+'\\,\\text{m}='+rc+'\\,\\text{cm}$$'};
}},
{lic:0, gera:function(R){
  var q1=R.de([1,2,4,5]),s1=sinal(R),q2=R.de([20,40,60,80]),r=R.de([1,2,3]);
  var F=Math.round(9*q1*q2/(r*r));                   // µN
  var rep=R.de([true,false]),s2=rep?s1:-s1;
  return {tipo:'numero',
    dado:'Uma carga $q_1='+sg(s1*q1)+'\\,\\mu\\text{C}$ está a $'+r+'\\,\\text{m}$ de uma carga desconhecida $q_2$. A força entre elas é <b>'+(rep?'repulsiva':'atrativa')+'</b> e tem módulo $'+F+'\\,\\mu\\text{N}$. '+KD,
    fala:'Quanto vale $q_2$, em nC? Responda com sinal.',un:'nC',resposta:s2*q2,tol:.5,
    porque:'Isole $|q_2|$ na Lei de Coulomb. '+(rep?'Repulsão pede sinais iguais':'Atração pede sinais opostos')+', então $q_2$ é '+(s2>0?'positiva':'negativa')+'.',
    conta:'$$|q_2|=\\frac{F\\,r^2}{K\\,|q_1|}=\\frac{'+F+'\\cdot10^{-6}\\cdot'+r+'^2}{'+K9+'\\cdot'+q1+'\\cdot10^{-6}}=\\frac{'+F*r*r+'\\cdot10^{-6}}{'+9*q1+'\\cdot10^{3}}$$'+
      '$$|q_2|='+q2+'\\cdot10^{-9}\\,\\text{C}='+q2+'\\,\\text{nC}\\quad\\Rightarrow\\quad q_2='+sg(s2*q2)+'\\,\\text{nC}$$'};
}},
{lic:0, gera:function(R){
  var f=R.de([2,3,4]),aum=R.de([true,false]),mc=R.de([1,2,3]),a=R.de([2,3,5]);
  var F0=aum?a*f*f:a,F1=aum?a*mc:a*f*f*mc;
  var tipo=R.de(['se repelem','se atraem']);
  var mud='A distância entre elas é '+(aum?'multiplicada':'dividida')+' por $'+f+'$'+(mc>1?' e uma das cargas é multiplicada por $'+mc+'$':'')+'.';
  return {tipo:'numero',
    dado:'Duas cargas pontuais '+tipo+' com força de módulo $'+F0+'\\,\\text{N}$. '+mud,
    fala:'Qual é o novo módulo da força, em N?',un:'N',resposta:F1,tol:.05,
    porque:'A força é proporcional ao produto das cargas e ao inverso do quadrado da distância.',
    conta:'$$F\\propto\\frac{|q_1|\\,|q_2|}{r^2}$$'+
      '$$F\'=F\\cdot\\frac{'+mc+'}{'+(aum?f+'^2':'(1/'+f+')^2')+'}='+F0+'\\cdot'+(aum?'\\frac{'+mc+'}{'+f*f+'}':mc*f*f)+'='+F1+'\\,\\text{N}$$'};
}},
{lic:0, gera:function(R){
  var qB=sinal(R)*R.de([4,8]),qA=sinal(R)*R.de([1,2,3,5]),qC=sinal(R)*R.de([1,2,3,5]),d1=R.de([1,2,3]),d2=R.de([1,2,3]);
  var fa=9*qA*qB/(d1*d1),fc=-9*qC*qB/(d2*d2);
  if(fa+fc===0){qC=-qC;fc=-fc}
  var tot=fa+fc;
  function lado(v){return v>0?'+x':'-x'}
  return {tipo:'numero',
    dado:'Três cargas fixas sobre o eixo $x$: $q_A='+sg(qA)+'\\,\\mu\\text{C}$ em $x=0$, $q_B='+sg(qB)+'\\,\\mu\\text{C}$ em $x='+d1+'\\,\\text{m}$ e $q_C='+sg(qC)+'\\,\\mu\\text{C}$ em $x='+(d1+d2)+'\\,\\text{m}$. '+KD,
    fala:'Qual é a componente $F_x$ da força resultante sobre $q_B$, em mN? Responda com sinal.',un:'mN',resposta:tot,tol:.1,
    porque:'Superposição: calcule a força de cada carga sobre $q_B$ pela Lei de Coulomb, decida o sentido por atração ou repulsão e some com sinal.',
    conta:'$$F_{A}=\\frac{'+K9+'\\cdot'+Math.abs(qA)+'\\cdot10^{-6}\\cdot'+Math.abs(qB)+'\\cdot10^{-6}}{'+d1+'^2}='+n(Math.abs(fa))+'\\cdot10^{-3}\\,\\text{N}\\quad(\\text{'+(qA*qB>0?'repulsão':'atração')+'},\\ \\text{sentido }'+lado(fa)+')$$'+
      '$$F_{C}=\\frac{'+K9+'\\cdot'+Math.abs(qC)+'\\cdot10^{-6}\\cdot'+Math.abs(qB)+'\\cdot10^{-6}}{'+d2+'^2}='+n(Math.abs(fc))+'\\cdot10^{-3}\\,\\text{N}\\quad(\\text{'+(qC*qB>0?'repulsão':'atração')+'},\\ \\text{sentido }'+lado(fc)+')$$'+
      '$$F_x='+sg(fa)+sg(fc)+'='+n(tot)+'\\,\\text{mN}$$'};
}},
{lic:0, gera:function(R){
  var N=R.de([1,2,3,5,6]),s=sinal(R),q=ar(1.6*N);
  var pal=s<0?'em excesso':'em falta',cont=s<0?'em falta':'em excesso';
  var o=R.alt('$'+N+'\\cdot10^{10}$ elétrons '+pal,['$'+N+'\\cdot10^{10}$ elétrons '+cont,'$'+N+'\\cdot10^{13}$ elétrons '+pal,'$'+N+'\\cdot10^{19}$ elétrons '+pal]);
  return {tipo:'escolha',
    dado:'Um corpo isolado tem carga $q='+sg(s*q)+'\\,\\text{nC}$. Carga elementar: $e=1{,}6\\cdot10^{-19}\\,\\text{C}$.',
    fala:'Quantos elétrons esse corpo tem em falta ou em excesso?',opcoes:o.opcoes,certa:o.certa,
    porque:'Divida o módulo da carga, em coulomb, pela carga elementar. Carga '+(s<0?'negativa é excesso':'positiva é falta')+' de elétrons.',
    conta:'$$|q|='+n(q)+'\\,\\text{nC}='+n(q)+'\\cdot10^{-9}\\,\\text{C}$$'+
      '$$n=\\frac{|q|}{e}=\\frac{'+n(q)+'\\cdot10^{-9}}{1{,}6\\cdot10^{-19}}='+N+'\\cdot10^{10}$$'};
}},

/* ───────── Lição 1 · Campo elétrico e superposição ───────── */
{lic:1, gera:function(R){
  var Q=R.de([2,3,4,5,6,8]),s=sinal(R);
  if(R.de([0,1])){
    var rc=R.de([10,20,30,50]),r=rc/100,E=Math.round(9*Q/(r*r));
    return {tipo:'numero',
      dado:'Uma carga pontual $Q='+sg(s*Q)+'\\,\\text{nC}$ está fixa. O ponto $P$ fica a $'+rc+'\\,\\text{cm}$ dela. '+KD,
      fala:'Qual é o módulo do campo elétrico em $P$, em N/C?',un:'N/C',resposta:E,tol:.5,
      porque:'Campo de carga pontual: $K|Q|$ dividido pelo quadrado da distância em metro.',
      conta:'$$r='+rc+'\\,\\text{cm}='+n(r)+'\\,\\text{m}$$'+
        '$$E=\\frac{K\\,|Q|}{r^2}=\\frac{'+K9+'\\cdot'+Q+'\\cdot10^{-9}}{('+n(r)+')^2}=\\frac{'+9*Q+'}{'+n(r*r)+'}='+E+'\\,\\text{N/C}$$'};
  }
  var rc2=R.de([20,30,60]),r2=rc2/100,E2=Math.round(9*Q/(r2*r2));
  return {tipo:'numero',
    dado:'O campo elétrico de uma carga pontual tem módulo $'+E2+'\\,\\text{N/C}$ a $'+rc2+'\\,\\text{cm}$ dela. '+KD,
    fala:'Qual é o módulo dessa carga, em nC?',un:'nC',resposta:Q,tol:.05,
    porque:'Isole $|Q|$ em $E=K|Q|/r^2$, com a distância em metro.',
    conta:'$$r='+rc2+'\\,\\text{cm}='+n(r2)+'\\,\\text{m}$$'+
      '$$|Q|=\\frac{E\\,r^2}{K}=\\frac{'+E2+'\\cdot('+n(r2)+')^2}{'+K9+'}=\\frac{'+9*Q+'}{'+K9+'}='+Q+'\\cdot10^{-9}\\,\\text{C}='+Q+'\\,\\text{nC}$$'};
}},
{lic:1, gera:function(R){
  var entre=R.de([true,false]),d1,d2;
  if(entre){d1=R.de([1,2,3]);d2=R.de([1,2,3])}else{var pr=R.de([[2,1],[3,1],[3,2]]);d1=pr[0];d2=pr[1]}
  var m1=R.de([1,2,3]),m2=R.de([1,2,3]),Q1=sinal(R)*m1*MULT[d1],Q2=sinal(R)*m2*MULT[d2];
  var e1=9*Q1/(d1*d1),e2=(entre?-1:1)*9*Q2/(d2*d2);
  if(e1+e2===0){Q2=-Q2;e2=-e2}
  var x2=entre?d1+d2:d1-d2,tot=e1+e2;
  function lado(v){return v>0?'+x':'-x'}
  return {tipo:'numero',
    dado:'Duas cargas fixas sobre o eixo $x$: $Q_1='+sg(Q1)+'\\,\\text{nC}$ em $x=0$ e $Q_2='+sg(Q2)+'\\,\\text{nC}$ em $x='+x2+'\\,\\text{m}$. O ponto $P$ fica em $x='+d1+'\\,\\text{m}$. '+KD,
    fala:'Qual é a componente $E_x$ do campo total em $P$, em N/C? Responda com sinal.',un:'N/C',resposta:tot,tol:.1,
    porque:'Superposição: o campo de cada carga sai da positiva e vai para a negativa. Na mesma reta, some com sinal.',
    conta:'$$E_1=\\frac{'+K9+'\\cdot'+Math.abs(Q1)+'\\cdot10^{-9}}{'+d1+'^2}='+n(Math.abs(e1))+'\\,\\text{N/C}\\quad(\\text{sentido }'+lado(e1)+')$$'+
      '$$E_2=\\frac{'+K9+'\\cdot'+Math.abs(Q2)+'\\cdot10^{-9}}{'+d2+'^2}='+n(Math.abs(e2))+'\\,\\text{N/C}\\quad(\\text{sentido }'+lado(e2)+')$$'+
      '$$E_x='+sg(e1)+sg(e2)+'='+n(tot)+'\\,\\text{N/C}$$'};
}},
{lic:1, gera:function(R){
  var t=R.de([[3,4,5],[4,3,5],[6,8,10],[8,6,10],[5,12,13],[12,5,13]]),a=R.de([1,2,3]),b=R.de([1,2,3]);
  var Q1=sinal(R)*t[0]*MULT[a],Q2=sinal(R)*t[1]*MULT[b],xa=sinal(R)*a,yb=sinal(R)*b,e1=9*t[0],e2=9*t[1],E=9*t[2];
  return {tipo:'numero',
    dado:'Carga $Q_1='+sg(Q1)+'\\,\\text{nC}$ no ponto $('+xa+'\\,;\\,0)$ e carga $Q_2='+sg(Q2)+'\\,\\text{nC}$ no ponto $(0\\,;\\,'+yb+')$, coordenadas em metro. O ponto $P$ é a origem. '+KD,
    fala:'Qual é o módulo do campo elétrico total em $P$, em N/C?',un:'N/C',resposta:E,tol:.5,
    porque:'$\\vec E_1$ fica sobre o eixo $x$ e $\\vec E_2$ sobre o eixo $y$. São perpendiculares: o módulo da soma sai por Pitágoras, não pela soma dos módulos.',
    conta:'$$E_1=\\frac{'+K9+'\\cdot'+Math.abs(Q1)+'\\cdot10^{-9}}{'+a+'^2}='+e1+'\\,\\text{N/C}\\qquad E_2=\\frac{'+K9+'\\cdot'+Math.abs(Q2)+'\\cdot10^{-9}}{'+b+'^2}='+e2+'\\,\\text{N/C}$$'+
      '$$|\\vec E|=\\sqrt{E_1^2+E_2^2}=\\sqrt{'+e1+'^2+'+e2+'^2}=\\sqrt{'+E*E+'}='+E+'\\,\\text{N/C}$$'};
}},
{lic:1, gera:function(R){
  var a=R.de([1,2,3]),b=R.de([1,2,3]),t1=R.int(1,5),t2=R.int(1,5);
  var Q1=sinal(R)*t1*MULT[a],Q2=sinal(R)*t2*MULT[b],xa=sinal(R)*a,yb=sinal(R)*b;
  var ex=-(Q1>0?1:-1)*(xa>0?1:-1)*9*t1,ey=-(Q2>0?1:-1)*(yb>0?1:-1)*9*t2;
  function op(x,y){return '$'+vec(x,y)+'\\,\\text{N/C}$'}
  var o=R.alt(op(ex,ey),[op(-ex,-ey),op(-ex,ey),op(ex,-ey)]);
  return {tipo:'escolha',
    dado:'Carga $Q_1='+sg(Q1)+'\\,\\text{nC}$ no ponto $('+xa+'\\,;\\,0)$ e carga $Q_2='+sg(Q2)+'\\,\\text{nC}$ no ponto $(0\\,;\\,'+yb+')$, coordenadas em metro. O ponto $P$ é a origem. '+KD,
    fala:'Qual é o vetor campo elétrico total em $P$?',opcoes:o.opcoes,certa:o.certa,
    porque:'O campo de carga positiva aponta para longe dela e o de carga negativa aponta para ela. $Q_1$ só dá componente $x$ e $Q_2$ só dá componente $y$.',
    conta:'$$E_1=\\frac{'+K9+'\\cdot'+Math.abs(Q1)+'\\cdot10^{-9}}{'+a+'^2}='+9*t1+'\\,\\text{N/C}\\quad(\\text{sentido }'+(ex>0?'+x':'-x')+',\\ '+(Q1>0?'\\text{afasta de }Q_1':'\\text{vai para }Q_1')+')$$'+
      '$$E_2=\\frac{'+K9+'\\cdot'+Math.abs(Q2)+'\\cdot10^{-9}}{'+b+'^2}='+9*t2+'\\,\\text{N/C}\\quad(\\text{sentido }'+(ey>0?'+y':'-y')+',\\ '+(Q2>0?'\\text{afasta de }Q_2':'\\text{vai para }Q_2')+')$$'+
      '$$\\vec E=\\vec E_1+\\vec E_2='+vec(ex,ey)+'\\,\\text{N/C}$$'};
}},
{lic:1, gera:function(R){
  var E=R.de([200,400,500,1500,2500]),se=sinal(R),q=sinal(R)*R.de([2,3,4,6]),F=ar(q*se*E/1000);
  return {tipo:'numero',
    dado:'Num ponto $P$ o campo elétrico tem módulo $'+E+'\\,\\text{N/C}$ e aponta no sentido $'+(se>0?'+x':'-x')+'$. Coloca-se em $P$ uma carga de teste $q='+sg(q)+'\\,\\mu\\text{C}$.',
    fala:'Qual é a componente $F_x$ da força sobre a carga, em mN? Responda com sinal.',un:'mN',resposta:F,tol:.02,
    porque:'$\\vec F=q\\,\\vec E$. Carga '+(q>0?'positiva sente força no sentido do campo':'negativa sente força contra o campo')+'.',
    conta:'$$E_x='+sg(se*E)+'\\,\\text{N/C}\\qquad q='+n(q)+'\\cdot10^{-6}\\,\\text{C}$$'+
      '$$F_x=q\\,E_x='+pa(q)+'\\cdot10^{-6}\\cdot'+pa(se*E)+'='+n(q*se*E)+'\\cdot10^{-6}\\,\\text{N}='+n(F)+'\\,\\text{mN}$$'};
}},
{lic:1, gera:function(R){
  var k=R.de([2,3]),mesmo=R.de([true,false]),x0=R.de([0,10,20]),q=R.de([2,3,5]),s=sinal(R),L,d,x;
  if(mesmo){L=(k+1)*R.de([10,20,30]);d=L/(k+1);x=x0+d}
  else{L=(k-1)*R.de([10,20,30]);d=L/(k-1);x=x0-d}
  if(x===0){x0+=10;x+=10}
  var Q1=s*q,Q2=(mesmo?1:-1)*s*q*k*k;
  return {tipo:'numero',
    dado:'Duas cargas fixas sobre o eixo $x$: $Q_1='+sg(Q1)+'\\,\\text{nC}$ em $x='+x0+'\\,\\text{cm}$ e $Q_2='+sg(Q2)+'\\,\\text{nC}$ em $x='+(x0+L)+'\\,\\text{cm}$.',
    fala:'Em que posição $x$ do eixo o campo elétrico total é zero, em cm? Responda com sinal.',un:'cm',resposta:x,tol:.5,
    porque:mesmo?'Cargas de mesmo sinal: os campos só são opostos entre elas. O ponto fica mais perto da carga menor, a uma distância $d$ de $Q_1$ e $'+L+'-d$ de $Q_2$.'
      :'Cargas de sinais opostos: entre elas os campos se somam. O zero fica fora, do lado da carga menor, a uma distância $d$ de $Q_1$ e $d+'+L+'$ de $Q_2$.',
    conta:'$$\\frac{K\\,|Q_1|}{d^2}=\\frac{K\\,|Q_2|}{('+(mesmo?L+'-d':'d+'+L)+')^2}\\quad\\Rightarrow\\quad('+(mesmo?L+'-d':'d+'+L)+')^2=\\frac{'+q*k*k+'}{'+q+'}\\,d^2='+k*k+'\\,d^2$$'+
      '$$'+(mesmo?L+'-d':'d+'+L)+'='+k+'\\,d\\quad\\Rightarrow\\quad d=\\frac{'+L+'}{'+(mesmo?k+1:k-1)+'}='+d+'\\,\\text{cm}$$'+
      '$$x='+x0+(mesmo?'+':'-')+d+'='+n(x)+'\\,\\text{cm}$$'};
}},

/* ───────── Lição 2 · Potencial elétrico e gradiente ───────── */
{lic:2, gera:function(R){
  var c=R.de(CR),Q=sinal(R)*R.de([2,3,4,5,6,8]),V=c[1]*Q;
  return {tipo:'numero',
    dado:'Uma carga pontual $Q='+sg(Q)+'\\,\\text{nC}$ está fixa. O ponto $P$ fica a $'+c[0]+'\\,\\text{cm}$ dela. Adote $V=0$ no infinito. '+KD,
    fala:'Qual é o potencial elétrico em $P$, em V? Responda com sinal.',un:'V',resposta:V,tol:.5,
    porque:'Potencial de carga pontual: $KQ/r$, com o sinal da carga e sem elevar a distância ao quadrado.',
    conta:'$$r='+c[0]+'\\,\\text{cm}='+m(c[0])+'\\,\\text{m}$$'+
      '$$V=\\frac{K\\,Q}{r}=\\frac{'+K9+'\\cdot'+pa(Q)+'\\cdot10^{-9}}{'+m(c[0])+'}=\\frac{'+9*Q+'}{'+m(c[0])+'}='+V+'\\,\\text{V}$$'};
}},
{lic:2, gera:function(R){
  var d1=R.de([2,3]),d2=R.de([1,2,3]),s=sinal(R),Q1=s*R.de([2,4,6,8]),Q2=-s*R.de([2,4,6,8]);
  var V=ar(9*Q1/d1+9*Q2/d2);
  function op(v){return '$'+n(v,2)+'\\,\\text{V}$'}
  var o=R.alt(op(V),[op(9*Math.abs(Q1)/d1+9*Math.abs(Q2)/d2),op(9*Q1/(d1*d1)+9*Q2/(d2*d2)),op(-V),op(9*(Q1+Q2)/(d1+d2)),op(9*(Math.abs(Q1)+Math.abs(Q2))/(d1+d2)),op(V+9),op(V-9)]);
  return {tipo:'escolha',
    dado:'Duas cargas fixas sobre o eixo $x$: $Q_1='+sg(Q1)+'\\,\\text{nC}$ em $x=0$ e $Q_2='+sg(Q2)+'\\,\\text{nC}$ em $x='+(d1+d2)+'\\,\\text{m}$. O ponto $P$ fica em $x='+d1+'\\,\\text{m}$. Adote $V=0$ no infinito. '+KD,
    fala:'Qual é o potencial elétrico em $P$?',opcoes:o.opcoes,certa:o.certa,
    porque:'Potencial é escalar: soma algébrica de $KQ/r$, cada carga com o seu sinal. Sem módulos, sem componentes e sem $r^2$.',
    conta:'$$V_1=\\frac{'+K9+'\\cdot'+pa(Q1)+'\\cdot10^{-9}}{'+d1+'}='+n(9*Q1/d1)+'\\,\\text{V}\\qquad V_2=\\frac{'+K9+'\\cdot'+pa(Q2)+'\\cdot10^{-9}}{'+d2+'}='+n(9*Q2/d2)+'\\,\\text{V}$$'+
      '$$V=V_1+V_2='+n(9*Q1/d1)+sg(9*Q2/d2)+'='+n(V)+'\\,\\text{V}$$'};
}},
{lic:2, gera:function(R){
  var g=R.de([[6,8,5,180],[12,16,10,90],[30,40,25,36]]),q=[],i,S=0;
  for(i=0;i<4;i++){q.push(sinal(R)*R.de([2,3,4,5,6,8,10,12]));S+=q[i]}
  if(S===0){S-=2*q[3];q[3]=-q[3]}
  var V=g[3]*S;
  return {tipo:'numero',
    dado:'Quatro cargas ocupam os vértices de um retângulo de lados $'+g[0]+'\\,\\text{cm}$ e $'+g[1]+'\\,\\text{cm}$: $q_1='+sg(q[0])+'\\,\\text{nC}$, $q_2='+sg(q[1])+'\\,\\text{nC}$, $q_3='+sg(q[2])+'\\,\\text{nC}$ e $q_4='+sg(q[3])+'\\,\\text{nC}$. Adote $V=0$ no infinito. '+KD,
    fala:'Qual é o potencial elétrico no centro do retângulo, em V? Responda com sinal.',un:'V',resposta:V,tol:1,
    porque:'O centro fica a meia diagonal de cada vértice. Como potencial é escalar, basta somar as cargas com sinal e usar $V=K\\,q_{total}/r$.',
    conta:'$$r=\\frac{\\sqrt{'+g[0]+'^2+'+g[1]+'^2}}{2}=\\frac{'+2*g[2]+'}{2}='+g[2]+'\\,\\text{cm}='+m(g[2])+'\\,\\text{m}$$'+
      '$$q_{total}='+n(q[0])+sg(q[1])+sg(q[2])+sg(q[3])+'='+n(S)+'\\,\\text{nC}$$'+
      '$$V=\\frac{K\\,q_{total}}{r}=\\frac{'+K9+'\\cdot'+pa(S)+'\\cdot10^{-9}}{'+m(g[2])+'}=\\frac{'+9*S+'}{'+m(g[2])+'}='+V+'\\,\\text{V}$$'};
}},
{lic:2, gera:function(R){
  var a,b,c,x,y,gx,gy,t=0;
  do{a=R.de([1,2,3]);b=R.de([1,2,3]);c=sinal(R)*R.int(1,5);x=sinal(R)*R.de([1,2]);y=R.de([1,2,3]);
    gx=2*a*x*y+c;gy=a*x*x-2*b*y;t++}while((gx===0||gy===0)&&t<30);
  if(gx===0||gy===0){a=2;b=1;c=3;x=1;y=2;gx=11;gy=-2}
  function op(u,v){return '$'+vec(u,v)+'\\,\\text{V/m}$'}
  var o=R.alt(op(-gx,-gy),[op(gx,gy),op(-gy,-gx),op(-gx,gy),op(gx,-gy)]);
  return {tipo:'escolha',
    dado:'Numa região, o potencial elétrico é $V(x,y)='+poli([[a,'x^2y'],[-b,'y^2'],[c,'x']])+'$, com $V$ em volt e $x$, $y$ em metro.',
    fala:'Qual é o campo elétrico no ponto $('+x+'\\,;\\,'+y+')$?',opcoes:o.opcoes,certa:o.certa,
    porque:'$\\vec E=-\\nabla V$: derive em $x$ e em $y$, troque o sinal das duas componentes e só então ponha os números.',
    conta:'$$\\frac{\\partial V}{\\partial x}='+poli([[2*a,'xy'],[c,'']])+'\\qquad\\frac{\\partial V}{\\partial y}='+poli([[a,'x^2'],[-2*b,'y']])+'$$'+
      '$$\\vec E=-\\nabla V=\\big('+poli([[-2*a,'xy'],[-c,'']])+'\\,;\\,'+poli([[-a,'x^2'],[2*b,'y']])+'\\big)$$'+
      '$$\\vec E('+x+'\\,;\\,'+y+')=\\big(-('+poli([[2*a,'\\cdot'+pa(x)+'\\cdot'+y]])+sg(c)+')\\,;\\,-('+a+'\\cdot'+pa(x)+'^2-'+2*b+'\\cdot'+y+')\\big)='+vec(-gx,-gy)+'\\,\\text{V/m}$$'};
}},
{lic:2, gera:function(R){
  var a,b,c,x,y,z,k,E,t=0;
  do{a=R.de([2,3,4,5]);b=R.de([1,2,3]);c=R.int(1,9);x=sinal(R)*R.de([1,2,3]);y=sinal(R)*R.de([1,2,3]);z=sinal(R)*R.de([1,2,3]);k=R.de([0,1,2]);
    E=k===0?-2*a*x*y:(k===1?-(a*x*x-b*z*z):2*b*y*z-c);t++}while(E===0&&t<30);
  var nome=['x','y','z'][k];
  var der=k===0?poli([[2*a,'xy']]):(k===1?poli([[a,'x^2'],[-b,'z^2']]):poli([[-2*b,'yz'],[c,'']]));
  var sub=k===0?2*a+'\\cdot'+pa(x)+'\\cdot'+pa(y):(k===1?a+'\\cdot'+pa(x)+'^2-'+(b===1?'':b+'\\cdot')+pa(z)+'^2':'-'+2*b+'\\cdot'+pa(y)+'\\cdot'+pa(z)+'+'+c);
  return {tipo:'numero',
    dado:'Numa região, o potencial elétrico é $V(x,y,z)='+poli([[a,'x^2y'],[-b,'yz^2'],[c,'z']])+'$, com $V$ em volt e as coordenadas em metro.',
    fala:'Quanto vale a componente $E_'+nome+'$ do campo elétrico no ponto $('+x+'\\,;\\,'+y+'\\,;\\,'+z+')$, em V/m? Responda com sinal.',un:'V/m',resposta:E,tol:.05,
    porque:'$E_'+nome+'=-\\partial V/\\partial '+nome+'$: derive só em $'+nome+'$, com as outras variáveis paradas, e troque o sinal.',
    conta:'$$\\frac{\\partial V}{\\partial '+nome+'}='+der+'$$'+
      '$$E_'+nome+'=-\\frac{\\partial V}{\\partial '+nome+'}=-\\big('+sub+'\\big)=-('+n(-E)+')='+n(E)+'\\,\\text{V/m}$$'};
}},
{lic:2, gera:function(R){
  var x1=R.de([0,2,5,10]),dx=R.de([2,4,5,10,20]),E=sinal(R)*R.de([100,200,500,1000,2000]),V1=R.de([20,50,80,100,150]);
  var dV=ar(-E*dx/100),V2=ar(V1+dV),x2=x1+dx;
  return {tipo:'numero',
    dado:'Numa região o campo elétrico é uniforme e paralelo ao eixo $x$. O potencial vale $'+n(V1)+'\\,\\text{V}$ em $x='+x1+'\\,\\text{cm}$ e $'+n(V2)+'\\,\\text{V}$ em $x='+x2+'\\,\\text{cm}$.',
    fala:'Qual é a componente $E_x$ do campo, em V/m? Responda com sinal.',un:'V/m',resposta:E,tol:.5,
    porque:'Em campo uniforme, $E_x=-\\Delta V/\\Delta x$ com a distância em metro. O campo aponta para o lado em que o potencial cai.',
    conta:'$$\\Delta V='+n(V2)+'-'+pa(V1)+'='+n(dV)+'\\,\\text{V}\\qquad\\Delta x='+x2+'-'+x1+'='+dx+'\\,\\text{cm}='+dx+'\\cdot10^{-2}\\,\\text{m}$$'+
      '$$E_x=-\\frac{\\Delta V}{\\Delta x}=-\\frac{'+n(dV)+'}{'+dx+'\\cdot10^{-2}}='+n(E)+'\\,\\text{V/m}$$'};
}},

/* ───────── Lição 3 · Energia potencial e trabalho ───────── */
{lic:3, gera:function(R){
  var q=sinal(R)*R.de([2,3,4,5,6]),Vs=R.emb([-40,-20,10,20,30,50,60,80,100,120]),VA=Vs[0],VB=Vs[1],W=q*(VA-VB);
  return {tipo:'numero',
    dado:'Uma carga $q='+sg(q)+'\\,\\mu\\text{C}$ é levada do ponto $A$, onde $V_A='+n(VA)+'\\,\\text{V}$, até o ponto $B$, onde $V_B='+n(VB)+'\\,\\text{V}$.',
    fala:'Qual é o trabalho da força elétrica nesse deslocamento, em µJ? Responda com sinal.',un:'µJ',resposta:W,tol:.5,
    porque:'Trabalho da força elétrica de $A$ até $B$: carga, com sinal, vezes potencial inicial menos potencial final. A energia potencial varia $\\Delta U=-W$.',
    conta:'$$W=q\\,(V_A-V_B)='+pa(q)+'\\cdot10^{-6}\\cdot\\big('+n(VA)+'-'+pa(VB)+'\\big)='+pa(q)+'\\cdot10^{-6}\\cdot'+pa(VA-VB)+'$$'+
      '$$W='+n(W)+'\\cdot10^{-6}\\,\\text{J}='+n(W)+'\\,\\mu\\text{J}$$'};
}},
{lic:3, gera:function(R){
  var c=R.de(CR),q1=sinal(R)*R.int(1,5),q2=sinal(R)*R.int(2,5),U=c[1]*q1*q2;
  return {tipo:'numero',
    dado:'Duas cargas pontuais, $q_1='+sg(q1)+'\\,\\mu\\text{C}$ e $q_2='+sg(q2)+'\\,\\mu\\text{C}$, estão separadas por $'+c[0]+'\\,\\text{cm}$. Adote energia zero no infinito. '+KD,
    fala:'Qual é a energia potencial elétrica do par, em mJ? Responda com sinal.',un:'mJ',resposta:U,tol:.5,
    porque:'Energia do par: $Kq_1q_2/r$, com os sinais das cargas e sem o quadrado na distância. '+(U>0?'Positiva porque as cargas se repelem.':'Negativa porque as cargas se atraem.'),
    conta:'$$r='+c[0]+'\\,\\text{cm}='+m(c[0])+'\\,\\text{m}$$'+
      '$$U=\\frac{K\\,q_1\\,q_2}{r}=\\frac{'+K9+'\\cdot'+pa(q1)+'\\cdot10^{-6}\\cdot'+pa(q2)+'\\cdot10^{-6}}{'+m(c[0])+'}=\\frac{'+9*q1*q2+'\\cdot10^{-3}}{'+m(c[0])+'}$$'+
      '$$U='+n(U)+'\\cdot10^{-3}\\,\\text{J}='+n(U)+'\\,\\text{mJ}$$'};
}},
{lic:3, gera:function(R){
  var cs=R.emb(CR),cA=cs[0],cB=cs[1],Q=sinal(R)*R.de([2,4,5]),q=sinal(R)*R.de([1,2,3]);
  var VA=cA[1]*Q,VB=cB[1]*Q,W=q*(VA-VB);
  return {tipo:'numero',
    dado:'Uma carga $Q='+sg(Q)+'\\,\\text{nC}$ está fixa. Uma carga de teste $q='+sg(q)+'\\,\\text{nC}$ vai do ponto $A$, a $'+cA[0]+'\\,\\text{cm}$ de $Q$, até o ponto $B$, a $'+cB[0]+'\\,\\text{cm}$ de $Q$. '+KD,
    fala:'Qual é o trabalho da força elétrica sobre $q$ nesse trajeto, em nJ? Responda com sinal.',un:'nJ',resposta:W,tol:.5,
    porque:'Calcule o potencial de $Q$ nos dois pontos e use $W=q\\,(V_A-V_B)$. O caminho entre $A$ e $B$ não importa.',
    conta:'$$V_A=\\frac{K\\,Q}{r_A}=\\frac{'+K9+'\\cdot'+pa(Q)+'\\cdot10^{-9}}{'+m(cA[0])+'}='+n(VA)+'\\,\\text{V}\\qquad V_B=\\frac{'+K9+'\\cdot'+pa(Q)+'\\cdot10^{-9}}{'+m(cB[0])+'}='+n(VB)+'\\,\\text{V}$$'+
      '$$W=q\\,(V_A-V_B)='+pa(q)+'\\cdot10^{-9}\\cdot\\big('+n(VA)+'-'+pa(VB)+'\\big)='+n(W)+'\\cdot10^{-9}\\,\\text{J}='+n(W)+'\\,\\text{nJ}$$'};
}},
{lic:3, gera:function(R){
  var c=R.de([[1,.9],[2,.45],[3,.3],[5,.18],[6,.15],[9,.1]]),s=sinal(R),q1=R.de([2,4,5,10]),q2=R.de([10,20,40,50]),Ki=ar(c[1]*q1*q2);
  return {tipo:'numero',
    dado:'Uma partícula com carga $q_1='+sg(s*q1)+'\\,\\text{nC}$ é lançada de muito longe na direção de uma carga fixa $q_2='+sg(s*q2)+'\\,\\text{nC}$. Ela para por um instante a $'+c[0]+'\\,\\text{cm}$ da carga fixa. Só a força elétrica atua. '+KD,
    fala:'Qual era a energia cinética inicial da partícula, em µJ?',un:'µJ',resposta:Ki,tol:.05,
    porque:'Conservação de energia: longe a energia potencial é zero, e no ponto de parada toda a energia cinética inicial virou $U=Kq_1q_2/r$.',
    conta:'$$K_i+\\underbrace{U_i}_{0}=\\underbrace{K_f}_{0}+U_f\\quad\\Rightarrow\\quad K_i=\\frac{K\\,q_1\\,q_2}{r}\\qquad r='+c[0]+'\\,\\text{cm}='+m(c[0])+'\\,\\text{m}$$'+
      '$$K_i=\\frac{'+K9+'\\cdot'+q1+'\\cdot10^{-9}\\cdot'+q2+'\\cdot10^{-9}}{'+m(c[0])+'}=\\frac{'+9*q1*q2+'\\cdot10^{-9}}{'+m(c[0])+'}='+n(Ki*1000)+'\\cdot10^{-9}\\,\\text{J}='+n(Ki)+'\\,\\mu\\text{J}$$'};
}},
{lic:3, gera:function(R){
  var q=sinal(R)*R.de([1,2,3,5]),Vs=R.emb([10,20,30,40,60,80,90]),VA=Vs[0],VB=Vs[1],W=q*(VA-VB);
  var T=['Positivo, e a energia potencial da carga diminui','Negativo, e a energia potencial da carga aumenta','Positivo, e a energia potencial da carga aumenta','Negativo, e a energia potencial da carga diminui'];
  var certa=W>0?T[0]:T[1];
  var o=R.alt(certa,T.filter(function(x){return x!==certa}));
  return {tipo:'escolha',
    dado:'Uma carga $q='+sg(q)+'\\,\\text{nC}$ vai do ponto $A$, onde $V_A='+VA+'\\,\\text{V}$, até o ponto $B$, onde $V_B='+VB+'\\,\\text{V}$.',
    fala:'Qual é o sinal do trabalho da força elétrica, e o que acontece com a energia potencial?',opcoes:o.opcoes,certa:o.certa,
    porque:'$W=q\\,(V_A-V_B)$ e $\\Delta U=-W$. Carga '+(q>0?'positiva':'negativa')+' indo para potencial '+(VB>VA?'maior':'menor')+': a força elétrica '+(W>0?'ajuda o movimento':'se opõe ao movimento')+'.',
    conta:'$$W=q\\,(V_A-V_B)='+pa(q)+'\\cdot10^{-9}\\cdot('+VA+'-'+VB+')='+n(W)+'\\cdot10^{-9}\\,\\text{J}$$'+
      '$$\\Delta U=-W='+n(-W)+'\\cdot10^{-9}\\,\\text{J}$$'};
}},
{lic:3, gera:function(R){
  var E=R.de([200,500,1000,2000]),se=sinal(R),q=sinal(R)*R.de([2,4,5]),xs=R.emb([0,5,10,20,30,50]),xA=xs[0],xB=xs[1],dx=xB-xA;
  var W=Math.round(q*se*E*dx/100);
  return {tipo:'numero',
    dado:'Numa região há um campo elétrico uniforme de módulo $'+E+'\\,\\text{N/C}$, no sentido $'+(se>0?'+x':'-x')+'$. Uma carga $q='+sg(q)+'\\,\\mu\\text{C}$ se desloca de $x='+xA+'\\,\\text{cm}$ até $x='+xB+'\\,\\text{cm}$.',
    fala:'Qual é o trabalho da força elétrica nesse deslocamento, em µJ? Responda com sinal.',un:'µJ',resposta:W,tol:.5,
    porque:'Em campo uniforme a força $q\\vec E$ é constante: o trabalho é $q\\,E_x\\,\\Delta x$, com os três sinais. É o mesmo que $q\\,(V_A-V_B)$, pois $V_A-V_B=E_x\\,\\Delta x$.',
    conta:'$$\\Delta x='+xB+'-'+xA+'='+n(dx)+'\\,\\text{cm}='+n(dx)+'\\cdot10^{-2}\\,\\text{m}\\qquad E_x='+sg(se*E)+'\\,\\text{N/C}$$'+
      '$$W=q\\,E_x\\,\\Delta x='+pa(q)+'\\cdot10^{-6}\\cdot'+pa(se*E)+'\\cdot'+pa(dx)+'\\cdot10^{-2}='+n(W)+'\\cdot10^{-6}\\,\\text{J}='+n(W)+'\\,\\mu\\text{J}$$'};
}}
]);
})();

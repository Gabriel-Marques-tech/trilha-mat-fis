// Sem03 · banco de simulado
(function(){
// número com até d casas (padrão 2), sem zeros à direita, vírgula decimal pronta para TeX
function n(v,d){return String(+v.toFixed(d==null?2:d)).replace('.','{,}')}
Banco([

/* ================= Lição 0 · Leis de Kirchhoff ================= */

// LKC em um nó, incógnita com sinal
{lic:0, gera:function(R){
  var e1=R.int(1,6), e2=R.int(1,6), s1=R.int(2,14);
  if(e1+e2===s1)s1+=1;
  var i=e1+e2-s1;
  return {tipo:'numero',
    dado:'Quatro trilhas de uma placa se encontram num nó. Entram $i_1='+e1+'\\,\\text{A}$ e $i_2='+e2+'\\,\\text{A}$. Saem $i_3='+s1+'\\,\\text{A}$ e $i_4$ (a seta de $i_4$ foi desenhada saindo do nó).',
    fala:'Quanto vale $i_4$, com sinal?', un:'A', resposta:i,
    porque:i<0?'LKC: o que entra é igual ao que sai. Deu negativo, então a corrente real vai contra a seta desenhada.':'LKC: o que entra é igual ao que sai. Deu positivo, então a seta desenhada está no sentido real.',
    conta:'$$\\underbrace{'+e1+'\\,\\text{A}+'+e2+'\\,\\text{A}}_{\\text{entra}}=\\underbrace{'+s1+'\\,\\text{A}+i_4}_{\\text{sai}}$$$$i_4='+(e1+e2)+'\\,\\text{A}-'+s1+'\\,\\text{A}='+i+'\\,\\text{A}$$'};
}},

// LKC encadeada em dois nós (tipo Atividade 3)
{lic:0, gera:function(R){
  var a=R.int(1,5), b=R.int(1,5), d=R.int(1,6), e=R.int(1,6);
  if(d+e===a+b)e+=1;
  var iA=a+b, ix=d+e-iA;
  return {tipo:'numero',
    dado:'Nó P: entram $i_1='+a+'\\,\\text{A}$ e $i_2='+b+'\\,\\text{A}$. A única saída é $i_A$, que segue por um fio até o nó Q.<br>Nó Q: entram $i_A$ e $i_x$ (seta de $i_x$ desenhada entrando). Saem $i_3='+d+'\\,\\text{A}$ e $i_4='+e+'\\,\\text{A}$.',
    fala:'Quanto vale $i_x$, com sinal?', un:'A', resposta:ix,
    porque:'Comece pelo nó em que só falta uma corrente (P). Leve o resultado para o nó Q, mantendo o sinal.'+(ix<0?' O negativo diz que $i_x$ na verdade sai de Q.':''),
    conta:'$$\\text{Nó P: }\\ i_A=i_1+i_2='+a+'\\,\\text{A}+'+b+'\\,\\text{A}='+iA+'\\,\\text{A}$$$$\\text{Nó Q: }\\ \\underbrace{'+iA+'\\,\\text{A}+i_x}_{\\text{entra}}=\\underbrace{'+d+'\\,\\text{A}+'+e+'\\,\\text{A}}_{\\text{sai}}$$$$i_x='+(d+e)+'\\,\\text{A}-'+iA+'\\,\\text{A}='+ix+'\\,\\text{A}$$'};
}},

// LKT numérica com duas fontes
{lic:0, gera:function(R){
  var V1=R.de([18,20,24,30]), V2=R.de([3,5,6,9]), a=R.de([2,4,7,8]);
  var v=V1-V2-a;
  return {tipo:'numero',
    dado:'Malha única, percorrida no sentido horário. Na ordem do percurso: uma bateria de $'+V1+'\\,\\text{V}$ atravessada do $-$ para o $+$, um resistor com queda de $'+a+'\\,\\text{V}$, uma bateria de $'+V2+'\\,\\text{V}$ atravessada do $+$ para o $-$ e um segundo resistor com queda $v$.',
    fala:'Quanto vale a queda $v$?', un:'V', resposta:v,
    porque:'LKT: a soma das tensões na volta completa é zero. De $-$ para $+$ sobe, de $+$ para $-$ desce. A segunda bateria está ao contrário, então ela desce.',
    conta:'$$+'+V1+'\\,\\text{V}-'+a+'\\,\\text{V}-'+V2+'\\,\\text{V}-v=0$$$$v='+V1+'\\,\\text{V}-'+a+'\\,\\text{V}-'+V2+'\\,\\text{V}='+v+'\\,\\text{V}$$'};
}},

// LKT: escolher a equação (tipo Atividade 4)
{lic:0, gera:function(R){
  var s=R.emb(R.de([[1,1,-1,-1],[1,-1,-1,-1],[1,1,1,-1]]));
  function eq(z){var t='',k;for(k=0;k<4;k++)t+=(z[k]>0?'+':'-')+'v_'+(k+1);return '$'+t+'=0$'}
  function troca(k){var z=s.slice();z[k]=-z[k];return eq(z)}
  var desc=[],sub=[],k;
  for(k=0;k<4;k++){desc.push('$v_'+(k+1)+'$ do '+(s[k]>0?'$-$ para o $+$':'$+$ para o $-$'));sub.push('\\underbrace{'+(s[k]>0?'+':'-')+'v_'+(k+1)+'}_{\\text{'+(s[k]>0?'sobe':'desce')+'}}')}
  var a=R.alt(eq(s),[troca(1),troca(2),troca(3)]);
  return {tipo:'escolha',
    dado:'Malha com quatro elementos, percorrida no sentido horário. Cada elemento tem a polaridade marcada. No percurso você atravessa, nesta ordem: '+desc.join(', ')+'.',
    fala:'Qual é a equação da LKT dessa malha?', opcoes:a.opcoes, certa:a.certa,
    porque:'Atravessou do $-$ para o $+$: subiu, sinal $+$. Atravessou do $+$ para o $-$: caiu, sinal $-$.',
    conta:'$$'+sub.join('\\ ')+'=0$$'};
}},

// Balanço de potência com prefixos
{lic:0, gera:function(R){
  var V=R.de([10,12,20,24]), I=R.de([2,3,5]), a=R.int(2,4), b=R.int(1,3);
  var pf=V*I, p1=a*I, p2=b*I, p3=pf-p1-p2;
  return {tipo:'numero',
    dado:'Uma fonte de $'+V+'\\,\\text{V}$ alimenta três componentes. A corrente que sai pelo terminal $+$ da fonte é $'+I+'\\,\\text{mA}$. Um resistor absorve $'+p1+'\\,\\text{mW}$ e um LED absorve $'+p2+'\\,\\text{mW}$. O terceiro componente é um motor.',
    fala:'Quanto o motor absorve, em mW?', un:'mW', resposta:p3,
    porque:'Potência fornecida pela fonte é igual à soma das potências absorvidas. A fonte fornece $p=v\\,i$.',
    conta:'$$p_{\\text{fonte}}=v\\cdot i='+V+'\\,\\text{V}\\cdot '+I+'\\,\\text{mA}='+pf+'\\,\\text{mW}\\quad(\\text{V}\\cdot\\text{mA}=\\text{mW})$$$$'+pf+'\\,\\text{mW}='+p1+'\\,\\text{mW}+'+p2+'\\,\\text{mW}+p_{\\text{motor}}$$$$p_{\\text{motor}}='+pf+'\\,\\text{mW}-'+(p1+p2)+'\\,\\text{mW}='+p3+'\\,\\text{mW}$$'};
}},

// Ramo absorve ou fornece
{lic:0, gera:function(R){
  var v=R.de([6,8,12,20,24]), i=R.de([2,3,4]), sai=R.de([true,false]);
  var p=v*i, q=n(v/i);
  var F='Fornece $', A='Absorve $', u='\\,\\text{W}$';
  var a=R.alt((sai?F:A)+p+u,[(sai?A:F)+p+u,(sai?F:A)+q+u,(sai?A:F)+q+u]);
  return {tipo:'escolha',
    dado:'Num ramo de um circuito a tensão entre os terminais é $'+v+'\\,\\text{V}$. Uma corrente de $'+i+'\\,\\text{A}$ <b>'+(sai?'sai':'entra')+'</b> pelo terminal $+$ desse ramo.',
    fala:'O que esse ramo está fazendo?', opcoes:a.opcoes, certa:a.certa,
    porque:sai?'Corrente saindo pelo $+$: a carga sai com mais energia do que entrou. O ramo age como fonte e fornece $p=v\\,i$.':'Corrente entrando pelo $+$: é a convenção passiva. O ramo absorve $p=v\\,i$.',
    conta:'$$p=v\\cdot i='+v+'\\,\\text{V}\\cdot '+i+'\\,\\text{A}='+p+'\\,\\text{W}\\quad(\\text{'+(sai?'fornecida':'absorvida')+'})$$'};
}},

/* ================= Lição 1 · Redes resistivas ================= */

// Potência da fonte (tipo Atividade 6, fonte de tensão ou de corrente)
{lic:1, gera:function(R){
  if(R.de([0,1])){
    var V=R.de([12,18,24,36]), Rk=R.de([2,3,4,6]), i=V/Rk, p=V*i;
    return {tipo:'numero',
      dado:'Uma fonte de tensão de $'+V+'\\,\\text{V}$ está ligada sozinha a um resistor de $'+Rk+'\\,\\text{k}\\Omega$.',
      fala:'Qual a potência fornecida pela fonte, em mW?', un:'mW', resposta:p, tol:.05,
      porque:'Pela LKT o resistor fica com toda a tensão da fonte. Lei de Ohm dá a corrente, depois $p=v\\,i$.',
      conta:'$$i=\\frac{v}{R}=\\frac{'+V+'\\,\\text{V}}{'+Rk+'\\,\\text{k}\\Omega}='+n(i)+'\\,\\text{mA}\\quad(\\text{V}/\\text{k}\\Omega=\\text{mA})$$$$p=v\\cdot i='+V+'\\,\\text{V}\\cdot '+n(i)+'\\,\\text{mA}='+n(p)+'\\,\\text{mW}$$'};
  }
  var I=R.de([2,3,4,5]), Rc=R.de([2,4,5,8]), v=Rc*I, pc=v*I;
  return {tipo:'numero',
    dado:'Uma fonte de <b>corrente</b> de $'+I+'\\,\\text{mA}$ está ligada sozinha a um resistor de $'+Rc+'\\,\\text{k}\\Omega$.',
    fala:'Qual a potência fornecida pela fonte, em mW?', un:'mW', resposta:pc, tol:.05,
    porque:'Fonte de corrente fixa a corrente. A tensão é a que o resistor impuser: ache $v$ por Ohm, depois $p=v\\,i$.',
    conta:'$$v=R\\cdot i='+Rc+'\\,\\text{k}\\Omega\\cdot '+I+'\\,\\text{mA}='+v+'\\,\\text{V}\\quad(\\text{k}\\Omega\\cdot\\text{mA}=\\text{V})$$$$p=v\\cdot i='+v+'\\,\\text{V}\\cdot '+I+'\\,\\text{mA}='+pc+'\\,\\text{mW}$$'};
}},

// Resistência equivalente mista (tipo Atividade 7)
{lic:1, gera:function(R){
  var t=R.de([[60,30,20],[60,40,24],[30,60,20],[120,40,30],[90,45,30],[60,20,15],[120,60,40],[30,15,10]]);
  var S=t[0], R3=t[1], Rp=t[2], R2=S*R.de([1,2])/3, R4=S-R2, R1=R.de([10,15,25,50]), R5=R.de([5,20,35]);
  var Req=R1+Rp+R5;
  return {tipo:'numero',
    dado:'Entre os terminais A e B há três trechos em série: $R_1='+R1+'\\,\\Omega$, um bloco e $R_5='+R5+'\\,\\Omega$. O bloco é o paralelo de $R_3='+R3+'\\,\\Omega$ com um ramo formado por $R_2='+R2+'\\,\\Omega$ e $R_4='+R4+'\\,\\Omega$ em série.',
    fala:'Quanto vale $R_{eq}$ entre A e B, em Ω?', un:'Ω', resposta:Req,
    porque:'Comece longe dos terminais: a série $R_2$ com $R_4$, depois o paralelo com $R_3$, por fim a série com $R_1$ e $R_5$.',
    conta:'$$R_{2,4}=R_2+R_4='+R2+'\\,\\Omega+'+R4+'\\,\\Omega='+S+'\\,\\Omega$$$$R_{2,3,4}=\\frac{R_{2,4}\\cdot R_3}{R_{2,4}+R_3}=\\frac{'+S+'\\,\\Omega\\cdot '+R3+'\\,\\Omega}{'+S+'\\,\\Omega+'+R3+'\\,\\Omega}=\\frac{'+(S*R3)+'}{'+(S+R3)+'}\\,\\Omega='+Rp+'\\,\\Omega$$$$R_{eq}=R_1+R_{2,3,4}+R_5='+R1+'\\,\\Omega+'+Rp+'\\,\\Omega+'+R5+'\\,\\Omega='+Req+'\\,\\Omega$$'};
}},

// Divisor de tensão em kΩ
{lic:1, gera:function(R){
  var par=R.de([[1,3],[2,3],[4,2],[5,1],[3,6],[7,3]]), i=R.de([1,2,3]);
  var R1=par[0], R2=par[1], V=i*(R1+R2), v2=R2*i;
  return {tipo:'numero',
    dado:'Para medir uma bateria de $'+V+'\\,\\text{V}$ com um microcontrolador, ligam-se em série $R_1='+R1+'\\,\\text{k}\\Omega$ e $R_2='+R2+'\\,\\text{k}\\Omega$ entre os terminais da bateria. O pino de leitura mede a tensão sobre $R_2$ e não puxa corrente.',
    fala:'Qual a tensão sobre $R_2$, em V?', un:'V', resposta:v2,
    porque:'Em série a corrente é a mesma. Ache a corrente com a resistência total, depois Ohm em $R_2$ (divisor de tensão).',
    conta:'$$i=\\frac{v}{R_1+R_2}=\\frac{'+V+'\\,\\text{V}}{'+R1+'\\,\\text{k}\\Omega+'+R2+'\\,\\text{k}\\Omega}=\\frac{'+V+'\\,\\text{V}}{'+(R1+R2)+'\\,\\text{k}\\Omega}='+i+'\\,\\text{mA}$$$$v_2=R_2\\cdot i='+R2+'\\,\\text{k}\\Omega\\cdot '+i+'\\,\\text{mA}='+v2+'\\,\\text{V}$$'};
}},

// Circuito completo: corrente em um ramo do paralelo
{lic:1, gera:function(R){
  var t=R.de([[6,3,2,3],[12,4,3,4],[12,6,4,3],[20,5,4,5],[10,15,6,5]]);
  var R2=t[0], R3=t[1], Rp=t[2], I=t[3]*R.de([1,2]), R1=R.de([1,2,4,6]);
  var Req=R1+Rp, V=I*Req, vp=I*Rp, i3=vp/R3;
  return {tipo:'numero',
    dado:'Fonte de $'+V+'\\,\\text{V}$. $R_1='+R1+'\\,\\Omega$ está em série com o paralelo de $R_2='+R2+'\\,\\Omega$ e $R_3='+R3+'\\,\\Omega$.',
    fala:'Qual a corrente que passa em $R_3$, em A?', un:'A', resposta:i3,
    porque:'Reduza a um resistor, ache a corrente total, depois volte abrindo: a tensão do paralelo é a mesma em $R_2$ e $R_3$.',
    conta:'$$R_2\\parallel R_3=\\frac{'+R2+'\\,\\Omega\\cdot '+R3+'\\,\\Omega}{'+R2+'\\,\\Omega+'+R3+'\\,\\Omega}='+Rp+'\\,\\Omega\\qquad R_{eq}='+R1+'\\,\\Omega+'+Rp+'\\,\\Omega='+Req+'\\,\\Omega$$$$i=\\frac{v}{R_{eq}}=\\frac{'+V+'\\,\\text{V}}{'+Req+'\\,\\Omega}='+I+'\\,\\text{A}$$$$v_{\\parallel}=(R_2\\parallel R_3)\\cdot i='+Rp+'\\,\\Omega\\cdot '+I+'\\,\\text{A}='+vp+'\\,\\text{V}$$$$i_3=\\frac{v_{\\parallel}}{R_3}=\\frac{'+vp+'\\,\\text{V}}{'+R3+'\\,\\Omega}='+i3+'\\,\\text{A}$$'};
}},

// Potência total com dois resistores em paralelo
{lic:1, gera:function(R){
  var V=R.de([6,12]), rs=R.emb([2,3,4,6,12]), R1=rs[0], R2=rs[1];
  var p1=V*V/R1, p2=V*V/R2, p=p1+p2;
  return {tipo:'numero',
    dado:'Duas resistências de aquecimento, $R_1='+R1+'\\,\\Omega$ e $R_2='+R2+'\\,\\Omega$, estão ligadas em paralelo a uma fonte de $'+V+'\\,\\text{V}$.',
    fala:'Qual a potência total fornecida pela fonte, em W?', un:'W', resposta:p,
    porque:'Em paralelo cada resistor recebe a tensão inteira da fonte. Ache a corrente de cada um por Ohm, some (LKC) e use $p=v\\,i$.',
    conta:'$$i_1=\\frac{'+V+'\\,\\text{V}}{'+R1+'\\,\\Omega}='+n(V/R1)+'\\,\\text{A}\\qquad i_2=\\frac{'+V+'\\,\\text{V}}{'+R2+'\\,\\Omega}='+n(V/R2)+'\\,\\text{A}$$$$i=i_1+i_2='+n(V/R1+V/R2)+'\\,\\text{A}$$$$p=v\\cdot i='+V+'\\,\\text{V}\\cdot '+n(V/R1+V/R2)+'\\,\\text{A}='+p+'\\,\\text{W}$$$$\\text{conferindo: }\\ \\frac{('+V+'\\,\\text{V})^2}{'+R1+'\\,\\Omega}+\\frac{('+V+'\\,\\text{V})^2}{'+R2+'\\,\\Omega}='+p1+'\\,\\text{W}+'+p2+'\\,\\text{W}='+p+'\\,\\text{W}$$'};
}},

// Como a potência escala com v ou com R
{lic:1, gera:function(R){
  var P=R.de([36,72,108,180]), k=R.de([2,3]), tens=R.de([true,false]);
  var certo=tens?P*k*k:P/k, u='\\,\\text{mW}$';
  var todas=[P/k,P*k,P*k*k,P/(k*k)].filter(function(x){return x!==certo}).map(function(x){return '$'+x+u});
  var a=R.alt('$'+certo+u,todas);
  var vz=k===2?'dobro':'triplo';
  return {tipo:'escolha',
    dado:'Um resistor ligado a uma fonte de tensão ideal dissipa $'+P+'\\,\\text{mW}$. '+(tens?'A tensão da fonte passa a ser o '+vz+' da original. O resistor é o mesmo.':'O resistor é trocado por outro com o '+vz+' da resistência. A fonte é a mesma.'),
    fala:'Qual a nova potência dissipada?', opcoes:a.opcoes, certa:a.certa,
    porque:tens?'Com $R$ fixo, a corrente cresce junto com a tensão. Em $p=v\\,i$ os dois fatores são multiplicados por '+k+'.':'Fonte de tensão fixa $v$. Com '+k+' vezes mais resistência, a corrente cai para $1/'+k+'$ e a potência $p=v\\,i$ também.',
    conta:tens?'$$p=v\\cdot i=v\\cdot\\frac{v}{R}=\\frac{v^2}{R}$$$$p_{\\text{nova}}=\\frac{('+k+'v)^2}{R}='+(k*k)+'\\cdot '+P+'\\,\\text{mW}='+certo+'\\,\\text{mW}$$':'$$p=v\\cdot i=v\\cdot\\frac{v}{R}=\\frac{v^2}{R}$$$$p_{\\text{nova}}=\\frac{v^2}{'+k+'R}=\\frac{'+P+'\\,\\text{mW}}{'+k+'}='+certo+'\\,\\text{mW}$$'};
}},

/* ================= Lição 2 · Capacitores ================= */

// q = C v com conversão de prefixo
{lic:2, gera:function(R){
  var C=R.de([50,150,250,400]), v=R.de([4,6,8,12]);
  var qn=C*v, q=qn/1000;
  return {tipo:'numero',
    dado:'Um capacitor de desacoplamento de $'+C+'\\,\\text{nF}$ está ligado a uma linha de $'+v+'\\,\\text{V}$.',
    fala:'Qual a carga armazenada, em μC?', un:'μC', resposta:q,
    porque:'Relação entre carga e tensão: $q=C\\,v$. Cuidado com o prefixo: $1000\\,\\text{nC}=1\\,\\mu\\text{C}$.',
    conta:'$$q=C\\cdot v='+C+'\\,\\text{nF}\\cdot '+v+'\\,\\text{V}='+qn+'\\,\\text{nC}$$$$'+qn+'\\,\\text{nC}='+qn+'\\times10^{-3}\\,\\mu\\text{C}='+n(q)+'\\,\\mu\\text{C}$$'};
}},

// i = C dv/dt com rampa de tensão
{lic:2, gera:function(R){
  var C=R.de([2,5,10,20]), v1=R.int(1,3), dv=R.de([3,4,6]), dt=R.de([2,4,5,10]);
  var v2=v1+dv, i=C*dv/dt;
  return {tipo:'numero',
    dado:'A tensão num capacitor de $'+C+'\\,\\mu\\text{F}$ sobe em linha reta de $'+v1+'\\,\\text{V}$ até $'+v2+'\\,\\text{V}$ em $'+dt+'\\,\\text{ms}$.',
    fala:'Qual a corrente no capacitor durante a subida, em mA?', un:'mA', resposta:i,
    porque:'A corrente depende da inclinação da tensão, não do valor dela: $i=C\\,dv/dt$. Use a variação $\\Delta v$, não a tensão final.',
    conta:'$$\\frac{dv}{dt}=\\frac{'+v2+'\\,\\text{V}-'+v1+'\\,\\text{V}}{'+dt+'\\,\\text{ms}}=\\frac{'+dv+'\\,\\text{V}}{'+dt+'\\times10^{-3}\\,\\text{s}}='+n(dv/dt*1000,0)+'\\,\\text{V/s}$$$$i=C\\,\\frac{dv}{dt}='+C+'\\times10^{-6}\\,\\text{F}\\cdot '+n(dv/dt*1000,0)+'\\,\\text{V/s}='+n(i/1000,5)+'\\,\\text{A}='+n(i)+'\\,\\text{mA}$$$$\\text{Atalho: }\\ \\frac{\\mu\\text{F}\\cdot\\text{V}}{\\text{ms}}=\\text{mA}:\\quad\\frac{'+C+'\\cdot '+dv+'}{'+dt+'}='+n(i)+'\\,\\text{mA}$$'};
}},

// Sustentação de barramento: capacitância mínima
{lic:2, gera:function(R){
  var I=R.de([1,2,3,4,6]), dt=R.de([1,2,5]), q=R.de([['0{,}2',5],['0{,}25',4],['0{,}5',2]]);
  var C=I*dt*q[1];
  return {tipo:'numero',
    dado:'Um módulo de rádio puxa um pulso de $'+I+'\\,\\text{A}$ durante $'+dt+'\\,\\text{ms}$. Nesse intervalo só o capacitor do barramento fornece a corrente. A tensão do barramento pode cair no máximo $'+q[0]+'\\,\\text{V}$.',
    fala:'Qual a capacitância mínima necessária, em mF?', un:'mF', resposta:C,
    porque:'De $i=C\\,dv/dt$ com corrente constante sai $\\Delta v=i\\,\\Delta t/C$. Isole $C$.',
    conta:'$$i=C\\,\\frac{\\Delta v}{\\Delta t}\\ \\Rightarrow\\ C=\\frac{i\\,\\Delta t}{\\Delta v}$$$$C=\\frac{'+I+'\\,\\text{A}\\cdot '+dt+'\\,\\text{ms}}{'+q[0]+'\\,\\text{V}}=\\frac{'+(I*dt)+'\\,\\text{mC}}{'+q[0]+'\\,\\text{V}}='+C+'\\,\\text{mF}\\quad(\\text{A}\\cdot\\text{ms}=\\text{mC},\\ \\text{mC}/\\text{V}=\\text{mF})$$'};
}},

// Energia disponibilizada entre duas tensões
{lic:2, gera:function(R){
  var C=R.de([2,4,6,10]), par=R.de([[5,3],[6,4],[10,6],[12,8],[9,7],[5,1]]);
  var v1=par[0], v2=par[1], U1=C*v1*v1/2, U2=C*v2*v2/2, dU=U1-U2;
  return {tipo:'numero',
    dado:'Um capacitor de $'+C+'\\,\\text{mF}$ alimenta um circuito durante uma queda de energia. Sua tensão cai de $'+v1+'\\,\\text{V}$ para $'+v2+'\\,\\text{V}$.',
    fala:'Quanta energia ele entregou, em mJ?', un:'mJ', resposta:dU,
    porque:'Entregou a diferença entre as duas energias $\\tfrac12Cv^2$. Não é a energia da diferença de tensão.',
    conta:'$$U_1=\\tfrac12\\,C\\,v_1^2=\\tfrac12\\cdot '+C+'\\,\\text{mF}\\cdot('+v1+'\\,\\text{V})^2='+U1+'\\,\\text{mJ}\\quad(\\text{mF}\\cdot\\text{V}^2=\\text{mJ})$$$$U_2=\\tfrac12\\,C\\,v_2^2=\\tfrac12\\cdot '+C+'\\,\\text{mF}\\cdot('+v2+'\\,\\text{V})^2='+U2+'\\,\\text{mJ}$$$$\\Delta U=U_1-U_2='+U1+'\\,\\text{mJ}-'+U2+'\\,\\text{mJ}='+dU+'\\,\\text{mJ}$$'};
}},

// Energia em Wh, capacitância ou carga (tipo Atividade 8)
{lic:2, gera:function(R){
  var E=R.de([1,2,5]), V=R.de([10,20,30,60]), pedeQ=R.de([false,false,true]);
  var J=E*3600, C=2*J/(V*V), q=C*V;
  var c1='$$U_E='+E+'\\,\\text{Wh}='+E+'\\,\\text{W}\\cdot3600\\,\\text{s}='+J+'\\,\\text{J}$$$$U_E=\\tfrac12\\,C\\,v^2\\ \\Rightarrow\\ C=\\frac{2\\,U_E}{v^2}=\\frac{2\\cdot '+J+'\\,\\text{J}}{('+V+'\\,\\text{V})^2}=\\frac{'+(2*J)+'}{'+(V*V)+'}\\,\\text{F}='+C+'\\,\\text{F}$$';
  var dado='Um banco de supercapacitores deve armazenar $'+E+'\\,\\text{Wh}$ de energia quando carregado a $'+V+'\\,\\text{V}$.';
  if(pedeQ)return {tipo:'numero', dado:dado,
    fala:'Qual a carga armazenada nas placas, em C?', un:'C', resposta:q,
    porque:'Converta Wh para joules, isole $C$ em $U_E=\\tfrac12Cv^2$ e depois use $q=C\\,v$.',
    conta:c1+'$$q=C\\cdot v='+C+'\\,\\text{F}\\cdot '+V+'\\,\\text{V}='+q+'\\,\\text{C}$$'};
  return {tipo:'numero', dado:dado,
    fala:'Qual a capacitância necessária, em F?', un:'F', resposta:C,
    porque:'Wh é potência vezes tempo, ou seja, energia. Converta para joules e isole $C$ em $U_E=\\tfrac12Cv^2$.',
    conta:c1};
}},

// Capacitância equivalente mista
{lic:2, gera:function(R){
  var t=R.de([[3,6,2],[6,3,2],[4,12,3],[12,4,3],[6,12,4],[12,6,4],[10,15,6],[20,5,4],[5,20,4],[30,20,12],[8,8,4]]);
  var C1=t[0], S=t[1], Ce=t[2], C2=R.int(1,S-1), C3=S-C2;
  return {tipo:'numero',
    dado:'$C_1='+C1+'\\,\\mu\\text{F}$ está em série com o paralelo de $C_2='+C2+'\\,\\mu\\text{F}$ e $C_3='+C3+'\\,\\mu\\text{F}$.',
    fala:'Qual a capacitância equivalente do conjunto, em μF?', un:'μF', resposta:Ce,
    porque:'Regra trocada em relação aos resistores: capacitores em paralelo somam, em série somam os inversos.',
    conta:'$$C_{2,3}=C_2+C_3='+C2+'\\,\\mu\\text{F}+'+C3+'\\,\\mu\\text{F}='+S+'\\,\\mu\\text{F}\\quad(\\text{paralelo})$$$$\\frac{1}{C_{eq}}=\\frac{1}{C_1}+\\frac{1}{C_{2,3}}=\\frac{1}{'+C1+'\\,\\mu\\text{F}}+\\frac{1}{'+S+'\\,\\mu\\text{F}}\\quad(\\text{série})$$$$C_{eq}=\\frac{C_1\\cdot C_{2,3}}{C_1+C_{2,3}}=\\frac{'+C1+'\\cdot '+S+'}{'+C1+'+'+S+'}\\,\\mu\\text{F}=\\frac{'+(C1*S)+'}{'+(C1+S)+'}\\,\\mu\\text{F}='+Ce+'\\,\\mu\\text{F}$$'};
}}

]);
})();

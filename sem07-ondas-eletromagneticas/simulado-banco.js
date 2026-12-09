// Sem07 · banco de simulado
// Convenção das lições: y(x,t)=y_m sen(kx ∓ ωt). Sinal de menos: onda para +x. Sinal de mais: onda para -x.
// k=2π/λ, ω=2πf, v=λf=ω/k, c=3×10^8 m/s, E_m=c·B_m, propagação no sentido de E×B.
(function(){
function arr(x){return Math.round(x*1e6)/1e6}
function tolDe(r){return Math.max(.005,Math.abs(r)*.005)}
// número com vírgula decimal para dentro de fórmula TeX
function N(R,v,d){return R.fmt(arr(v),d==null?3:d).replace(',','{,}')}
// coeficiente vezes pi: 1 -> \pi, 0,5 -> 0{,}5\pi
function cpi(R,a){return (a===1?'':N(R,a))+'\\pi'}
var C='$c=3\\times10^{8}$ m/s';
var EIXO=['x','y','z'];
function rot(v){return (v[1]>0?'+':'-')+EIXO[v[0]]}
function uni(v){return (v[1]>0?'+':'-')+['\\hat\\imath','\\hat\\jmath','\\hat k'][v[0]]}
// produto vetorial de vetores unitários [eixo, sinal], eixos diferentes
function cruz(a,b){return [3-a[0]-b[0],a[1]*b[1]*(((b[0]-a[0]+3)%3)===1?1:-1)]}

Banco([
 // ===================== Lição 0 · natureza e propagação =====================
 {lic:0, gera:function(R){
   var v=R.de([2,3,4,5,8]), dt=R.de([2,3,4,5]), modo=R.de(['v','t']);
   if(modo==='v'){
     var x1=R.de([1,2,3]), t1=R.de([1,2,3]), x2=x1+v*dt, t2=t1+dt;
     return {tipo:'numero',
       dado:'Um pulso percorre uma mola esticada. Ele passa pela marca $x='+x1+'$ m no instante $t='+t1+'$ s e pela marca $x='+x2+'$ m no instante $t='+t2+'$ s.',
       fala:'Qual a velocidade de propagação do pulso, em m/s?', un:'m/s', resposta:v, tol:tolDe(v),
       porque:'A onda se propaga com velocidade definida: distância percorrida dividida pelo tempo gasto.',
       conta:'$$v=\\frac{\\Delta x}{\\Delta t}=\\frac{'+x2+'-'+x1+'}{'+t2+'-'+t1+'}=\\frac{'+(v*dt)+'\\,\\text{m}}{'+dt+'\\,\\text{s}}='+v+'\\,\\text{m/s}$$'};
   }
   var L=v*dt;
   return {tipo:'numero',
     dado:'Um pulso se propaga a $'+v+'$ m/s ao longo de um cabo esticado de $'+L+'$ m de comprimento.',
     fala:'Quanto tempo o pulso leva para ir de uma ponta à outra, em s?', un:'s', resposta:dt, tol:tolDe(dt),
     porque:'A velocidade da onda é constante no meio: tempo é distância dividida pela velocidade.',
     conta:'$$\\Delta t=\\frac{\\Delta x}{v}=\\frac{'+L+'\\,\\text{m}}{'+v+'\\,\\text{m/s}}='+dt+'\\,\\text{s}$$'};
 }},
 {lic:0, gera:function(R){
   var s=R.de([
     ['O ultrassom emitido por um sensor de estacionamento é uma vibração do ar que vai do sensor até o carro.','M','É o ar que vibra. Sem ar não haveria ultrassom.'],
     ['O sinal de Wi-Fi sai do roteador e chega ao celular.','E','Wi-Fi é onda de rádio: campos elétricos e magnéticos oscilando.'],
     ['Num terremoto, um tremor percorre o solo por centenas de quilômetros.','M','O tremor é o próprio solo vibrando. Precisa do meio material.'],
     ['O feixe de laser de um leitor de código de barras vai do leitor até a etiqueta.','E','Laser é luz: onda eletromagnética.'],
     ['O controle remoto envia um sinal infravermelho para a televisão.','E','Infravermelho faz parte do espectro eletromagnético.'],
     ['Uma martelada na ponta de uma viga de aço produz uma vibração que corre pela viga.','M','Quem vibra é o aço. É matéria puxando matéria vizinha, regida pelas leis de Newton.'],
     ['Um aparelho de radiografia emite raios X que atravessam o braço do paciente.','E','Raios X são ondas eletromagnéticas de frequência muito alta.'],
     ['Uma pedra cai numa piscina e círculos se espalham pela superfície da água.','M','A onda só existe porque a água se mexe. Precisa do meio.'],
     ['Um satélite de GPS envia seu sinal de rádio do espaço até um celular na Terra.','E','O sinal cruza o vácuo do espaço: só uma onda eletromagnética faz isso.'],
     ['A corda de um violão é tocada e a perturbação corre ao longo da corda.','M','Quem vibra é a corda, um meio material.']]);
   var m='Mecânica: precisa de um meio material', e='Eletromagnética: campos elétricos e magnéticos oscilantes, não precisa de meio', p='De matéria: associada a elétrons e outras partículas elementares';
   var o=R.alt(s[1]==='M'?m:e,[s[1]==='M'?e:m,p]);
   return {tipo:'escolha', dado:s[0], fala:'Essa onda é de que tipo?', opcoes:o.opcoes, certa:o.certa, porque:s[2]};
 }},
 {lic:0, gera:function(R){
   var s=R.de([
     ['Na onda sísmica do tipo P, o solo é comprimido e esticado na mesma direção em que a onda avança.','L'],
     ['Na onda sísmica do tipo S, o solo balança de um lado para o outro, em ângulo reto com a direção em que a onda avança.','T'],
     ['Na "ola" de um estádio, cada torcedor levanta e senta no seu lugar enquanto a onda corre ao longo da arquibancada.','T'],
     ['No ultrassom dentro da água, as moléculas vão e voltam ao longo da mesma linha em que o ultrassom avança.','L'],
     ['Um feixe de laser avança na horizontal, para o norte. O campo elétrico da luz oscila na vertical.','T'],
     ['Uma mola comprida está sobre a mesa. Você empurra e puxa a ponta ao longo do comprimento da mola e as compressões correm por ela.','L'],
     ['Um cabo de aço esticado na horizontal leva uma pancada de cima para baixo. O pulso corre ao longo do cabo.','T'],
     ['Um trilho de trem recebe uma martelada na ponta, no sentido do comprimento. Uma compressão viaja ao longo do trilho.','L']]);
   var T1='Transversal: vibração perpendicular à propagação', L1='Longitudinal: vibração na mesma direção da propagação',
       T2='Transversal: vibração na mesma direção da propagação', L2='Longitudinal: vibração perpendicular à propagação';
   var o=R.alt(s[1]==='T'?T1:L1,[s[1]==='T'?L1:T1,T2,L2]);
   return {tipo:'escolha', dado:s[0], fala:'Como se classifica essa onda?', opcoes:o.opcoes, certa:o.certa,
     porque:s[1]==='T'?'A vibração faz ângulo reto com a direção em que a onda anda: transversal.':'A vibração acontece na mesma direção em que a onda anda: longitudinal.'};
 }},
 {lic:0, gera:function(R){
   var ob=R.de([['uma folha','um lago','a folha','pela folha'],['uma boia','o mar','a boia','pela boia'],['um pato de borracha','uma piscina','o pato','pelo pato'],['uma garrafa vazia','uma represa','a garrafa','pela garrafa']]);
   var v=R.de([0.5,1,1.5,2,3]), t=R.de([4,6,8,10]), d=v*t;
   var o=R.alt('Praticamente $0$ m: só sobe e desce',['$'+N(R,d)+'$ m','$'+N(R,d/2)+'$ m','$'+N(R,2*d)+'$ m']);
   return {tipo:'escolha',
     dado:ob[0].charAt(0).toUpperCase()+ob[0].slice(1)+' flutua em '+ob[1]+', sem vento e sem correnteza. Ondas com velocidade de $'+N(R,v)+'$ m/s passam '+ob[3]+' durante $'+t+'$ s, indo em direção à margem.',
     fala:'Quanto '+ob[2]+' se desloca em direção à margem nesse tempo?', opcoes:o.opcoes, certa:o.certa,
     porque:'A onda transporta energia sem transportar matéria. Quem anda $'+N(R,d)+'$ m é a crista, não o objeto.',
     conta:'$$\\underbrace{'+N(R,v)+'\\cdot'+t+'='+N(R,d)+'\\,\\text{m}}_{\\text{caminho da crista}}\\qquad\\underbrace{0\\,\\text{m}}_{\\text{caminho do objeto}}$$'};
 }},
 {lic:0, gera:function(R){
   var s=R.de([['Você vê o clarão de um relâmpago e ouve o trovão','da queda do raio'],['Você vê um fogo de artifício estourar e ouve o estouro','do estouro'],
     ['Do outro lado de um vale, você vê um operário bater a marreta e ouve a batida','do operário'],['Num navio, você vê o clarão de um sinalizador e ouve o disparo','do sinalizador']]);
   var t=R.de([0.5,1,1.5,2,3,4,5]), d=arr(340*t);
   return {tipo:'numero',
     dado:s[0]+' $'+N(R,t)+'$ s depois. O som anda a $340$ m/s no ar. A luz anda a '+C+' e chega praticamente no mesmo instante em que é emitida.',
     fala:'A que distância você está '+s[1]+', em m?', un:'m', resposta:d, tol:tolDe(d),
     porque:'Cada onda tem sua velocidade. O atraso é o tempo de viagem do som, que é uma onda mecânica muito mais lenta que a luz.',
     conta:'$$d=v_{\\text{som}}\\,\\Delta t=340\\,\\text{m/s}\\cdot'+N(R,t)+'\\,\\text{s}='+N(R,d)+'\\,\\text{m}$$'};
 }},
 {lic:0, gera:function(R){
   var cen=R.de(['Entre uma estação espacial e a Terra existe um longo trecho de vácuo.','Entre o Sol e a Terra há $150$ milhões de quilômetros de vácuo.',
     'Duas naves estão paradas no espaço, separadas por $1$ km de vácuo.','Um laboratório tem uma câmara da qual todo o ar foi retirado.']);
   var em=R.emb(['Ondas de rádio','Luz visível','Micro-ondas','Raios X','Infravermelho','Ultravioleta']),
       me=R.emb(['Som','Ultrassom','Onda sísmica','Onda numa corda','Onda na superfície da água','Compressão numa mola']);
   if(R.de([0,1])){
     var o=R.alt(em[0],me.slice(0,3));
     return {tipo:'escolha', dado:cen, fala:'Qual destas ondas consegue atravessar esse vácuo?', opcoes:o.opcoes, certa:o.certa,
       porque:'Só a onda eletromagnética se propaga sem meio material. As outras três são mecânicas.'};
   }
   var o2=R.alt(me[0],em.slice(0,3));
   return {tipo:'escolha', dado:cen, fala:'Qual destas ondas NÃO consegue atravessar esse vácuo?', opcoes:o2.opcoes, certa:o2.certa,
     porque:'Onda mecânica só existe em meio material. As outras três são eletromagnéticas e não precisam de meio.'};
 }},

 // ===================== Lição 1 · fenômenos ondulatórios =====================
 {lic:1, gera:function(R){
   var f=R.de([2,5,10]), l1=R.de([6,12,18]), fa=R.de([['a metade','\\dfrac{1}{2}',.5],['um terço','\\dfrac{1}{3}',1/3],['o dobro','2',2],['o triplo','3',3]]);
   var v1=f*l1, v2=arr(v1*fa[2]), l2=arr(l1*fa[2]);
   var dado='Uma onda com frequência $f='+f+'$ Hz e comprimento de onda $\\lambda_1='+l1+'$ m passa para um segundo meio. Nele a velocidade de propagação é '+fa[0]+' da velocidade no primeiro meio. Vale $v=\\lambda f$.';
   if(R.de([0,0,1])) return {tipo:'numero', dado:dado, fala:'Qual a frequência da onda no segundo meio, em Hz?', un:'Hz', resposta:f, tol:tolDe(f),
     porque:'Na refração mudam a velocidade e o comprimento de onda. A frequência permanece constante.',
     conta:'$$f_2=f_1='+f+'\\,\\text{Hz}$$$$v_2='+fa[1]+'\\cdot'+v1+'='+N(R,v2)+'\\,\\text{m/s}\\qquad\\lambda_2=\\frac{v_2}{f}=\\frac{'+N(R,v2)+'}{'+f+'}='+N(R,l2)+'\\,\\text{m}\\quad(\\text{só }v\\text{ e }\\lambda\\text{ mudam})$$'};
   return {tipo:'numero', dado:dado, fala:'Qual o comprimento de onda no segundo meio, em m?', un:'m', resposta:l2, tol:tolDe(l2),
     porque:'A frequência não muda na refração, então o comprimento de onda muda na mesma proporção que a velocidade.',
     conta:'$$v_1=\\lambda_1 f='+l1+'\\,\\text{m}\\cdot'+f+'\\,\\text{Hz}='+v1+'\\,\\text{m/s}$$$$v_2='+fa[1]+'\\cdot'+v1+'='+N(R,v2)+'\\,\\text{m/s}$$$$\\lambda_2=\\frac{v_2}{f}=\\frac{'+N(R,v2)+'\\,\\text{m/s}}{'+f+'\\,\\text{Hz}}='+N(R,l2)+'\\,\\text{m}$$'};
 }},
 {lic:1, gera:function(R){
   var cima=R.de([true,false]), fixa=R.de([true,false]), v=R.de([3,4,5,6,8]);
   var ida=cima?'para cima':'para baixo', volta=(cima!==fixa)?'Para cima':'Para baixo', outra=(cima!==fixa)?'Para baixo':'Para cima';
   var o=R.alt(volta+', a $'+v+'$ m/s',[outra+', a $'+v+'$ m/s',volta+', a $'+(2*v)+'$ m/s','Não volta: a extremidade absorve o pulso']);
   return {tipo:'escolha',
     dado:'Um pulso '+ida+' anda a $'+v+'$ m/s numa corda e chega a uma extremidade '+(fixa?'fixa (presa a um gancho na parede)':'livre (um anel leve que desliza sem atrito numa haste)')+'.',
     fala:'Como é o pulso refletido?', opcoes:o.opcoes, certa:o.certa,
     porque:(fixa?'Extremidade fixa: o pulso reflete e inverte.':'Extremidade livre: o pulso reflete sem inverter.')+' Ele volta ao mesmo meio, então mantém a velocidade.'};
 }},
 {lic:1, gera:function(R){
   var s=R.de([
     {txt:'Um sensor de estacionamento emite um pulso de ultrassom, que anda a $340$ m/s no ar. O eco refletido pelo pilar volta ao sensor $',lista:[10,20,30,40,50],ut:'ms',conv:1e-3,v:340,vt:'340',alvo:'o pilar',extra:' $1$ ms $=10^{-3}$ s.'},
     {txt:'O sonar de um navio emite um pulso de som, que anda a $1500$ m/s na água. O eco refletido pelo fundo do mar volta ao navio $',lista:[0.2,0.4,0.6,0.8,1.2],ut:'s',conv:1,v:1500,vt:'1500',alvo:'o fundo',extra:''},
     {txt:'Um radar emite um pulso de micro-ondas, que anda a $3\\times10^{8}$ m/s no ar. O eco refletido por um contêiner volta ao radar $',lista:[2,4,6,10,20],ut:'\\mu\\text{s}',conv:1e-6,v:3e8,vt:'3\\times10^{8}',alvo:'o contêiner',extra:' $1\\ \\mu$s $=10^{-6}$ s.'}]);
   var t=R.de(s.lista), d=arr(s.v*t*s.conv/2);
   var tt=s.ut==='s'?N(R,t)+'\\,\\text{s}':N(R,t)+'\\,'+(s.ut==='ms'?'\\text{ms}':s.ut);
   return {tipo:'numero',
     dado:s.txt+tt+'$ depois da emissão.'+s.extra,
     fala:'A que distância está '+s.alvo+', em m?', un:'m', resposta:d, tol:tolDe(d),
     porque:'Na reflexão a onda volta pelo mesmo meio com a mesma velocidade. O tempo medido é de ida e volta, por isso divide por 2.',
     conta:'$$2d=v\\,\\Delta t='+s.vt+'\\,\\text{m/s}\\cdot'+(s.conv===1?N(R,t):N(R,t)+'\\times10^{'+(s.conv===1e-3?'-3':'-6')+'}')+'\\,\\text{s}='+N(R,2*d)+'\\,\\text{m}$$$$d=\\frac{'+N(R,2*d)+'}{2}='+N(R,d)+'\\,\\text{m}$$'};
 }},
 {lic:1, gera:function(R){
   var lam=R.de([2,4,6]), d1=R.int(5,12), m=R.int(1,6), del=m*lam/2, d2=d1+del, A=R.de([2,3,5]), cons=m%2===0;
   var o=R.alt(cons?'Construtiva, amplitude $'+(2*A)+'$ cm':'Destrutiva, amplitude $0$',
     [cons?'Destrutiva, amplitude $0$':'Construtiva, amplitude $'+(2*A)+'$ cm','Construtiva, amplitude $'+A+'$ cm','Destrutiva, amplitude $'+A+'$ cm']);
   return {tipo:'escolha',
     dado:'Dois alto-falantes vibram em fase e emitem ondas com $\\lambda='+lam+'$ m. Um ponto $P$ fica a $'+d1+'$ m de um e a $'+d2+'$ m do outro. Cada onda chega a $P$ com amplitude de $'+A+'$ cm.',
     fala:'Qual a interferência em $P$ e a amplitude resultante?', opcoes:o.opcoes, certa:o.certa,
     porque:cons?'A diferença de caminho é um número inteiro de comprimentos de onda: crista com crista, as amplitudes se somam.':'A diferença de caminho é um número ímpar de meios comprimentos de onda: crista com vale, as amplitudes se cancelam.',
     conta:'$$\\Delta='+d2+'-'+d1+'='+del+'\\,\\text{m}\\qquad\\frac{\\Delta}{\\lambda}=\\frac{'+del+'}{'+lam+'}='+N(R,del/lam)+'$$$$'+(cons?A+'+'+A+'='+(2*A)+'\\,\\text{cm}':A+'-'+A+'=0')+'$$'};
 }},
 {lic:1, gera:function(R){
   var lam=R.de([0.4,0.8,1.2,2,3,4]), d1=R.de([3,5,6,8]), des=R.de([true,false]), d2=arr(d1+(des?lam/2:lam));
   return {tipo:'numero',
     dado:'Duas antenas emitem em fase ondas com $\\lambda='+N(R,lam)+'$ m. Um receptor está a $d_1='+d1+'$ m da primeira antena e a uma distância $d_2$ da segunda, com $d_2&gt;d_1$.',
     fala:'Qual o menor $d_2$ que dá interferência '+(des?'destrutiva':'construtiva')+' no receptor, em m?', un:'m', resposta:d2, tol:tolDe(d2),
     porque:des?'Destrutiva: uma onda chega meio ciclo atrasada. A menor diferença de caminho é meio comprimento de onda.':'Construtiva: as ondas chegam em fase. Com $d_2&gt;d_1$, a menor diferença de caminho é um comprimento de onda inteiro.',
     conta:des?'$$\\Delta=d_2-d_1=\\frac{\\lambda}{2}=\\frac{'+N(R,lam)+'}{2}='+N(R,lam/2)+'\\,\\text{m}$$$$d_2='+d1+'+'+N(R,lam/2)+'='+N(R,d2)+'\\,\\text{m}$$'
       :'$$\\Delta=d_2-d_1=\\lambda='+N(R,lam)+'\\,\\text{m}$$$$d_2='+d1+'+'+N(R,lam)+'='+N(R,d2)+'\\,\\text{m}$$'};
 }},
 {lic:1, gera:function(R){
   var s=R.de([
     ['O sinal de Wi-Fi do roteador passa pelo vão de uma porta e se espalha por todos os cantos do quarto ao lado.','Difração','A onda se espalha ao passar por uma abertura: difração.'],
     ['Ondas do mar passam pela entrada estreita de um porto e se abrem em leque do lado de dentro.','Difração','Espalhamento da onda depois de uma abertura: difração.'],
     ['Você grita diante de um paredão de pedra e ouve sua voz voltar dois segundos depois.','Reflexão','A onda rebate no obstáculo e retorna ao meio original: reflexão.'],
     ['O sinal de rádio de uma empilhadeira rebate numa pilha de contêineres metálicos e volta na direção de onde veio.','Reflexão','A onda rebate no obstáculo e retorna ao meio original: reflexão.'],
     ['Um feixe de laser entra na água de um aquário. Dentro da água ele fica mais lento e segue em outra direção.','Refração','A onda troca de meio e muda de velocidade: refração.'],
     ['Ondas do mar chegam à parte rasa da praia. Ali ficam mais lentas e as cristas ficam mais juntas, com a mesma frequência.','Refração','Mudou de meio, mudaram a velocidade e o comprimento de onda, a frequência ficou igual: refração.'],
     ['Dois alto-falantes tocam a mesma nota. Andando pela sala, você acha pontos de som forte e pontos de quase silêncio.','Interferência','Duas ondas se sobrepõem e se somam (forte) ou se cancelam (silêncio): interferência.'],
     ['Um fone com cancelamento de ruído emite uma onda igual ao ruído, mas invertida. As duas se somam e o ruído some.','Interferência','Superposição de duas ondas que se cancelam: interferência destrutiva.']]);
   var o=R.alt(s[1],['Reflexão','Refração','Difração','Interferência']);
   return {tipo:'escolha', dado:s[0], fala:'Qual fenômeno ondulatório explica isso?', opcoes:o.opcoes, certa:o.certa, porque:s[2]};
 }},

 // ===================== Lição 2 · descrição matemática =====================
 {lic:2, gera:function(R){
   var kc=R.de([0.2,0.25,0.4,0.5,1,2,4,5]), wc=R.de([2,4,6,10]), A=R.de([0.5,2,3,4]), sn=R.de(['-','+']), u=R.de(['m','cm']), lam=arr(2/kc);
   return {tipo:'numero',
     dado:'Uma onda numa corda é descrita por $$y(x,t)='+N(R,A)+'\\operatorname{sen}('+cpi(R,kc)+'\\,x'+sn+cpi(R,wc)+'\\,t)$$ com $x$ e $y$ em '+(u==='m'?'metros':'centímetros')+' e $t$ em segundos. Forma geral: $y=y_m\\operatorname{sen}(kx\\pm\\omega t)$.',
     fala:'Qual o comprimento de onda, em '+u+'?', un:u, resposta:lam, tol:tolDe(lam),
     porque:'O número que multiplica $x$ é $k$, e andar um $\\lambda$ soma $2\\pi$ na fase.',
     conta:'$$k='+cpi(R,kc)+'\\ \\text{rad/'+u+'}$$$$\\lambda=\\frac{2\\pi}{k}=\\frac{2\\pi}{'+cpi(R,kc)+'}=\\frac{2}{'+N(R,kc)+'}='+N(R,lam)+'\\,\\text{'+u+'}$$'};
 }},
 {lic:2, gera:function(R){
   var wc=R.de([0.5,1,2,4,5,8,10,20]), kc=R.de([0.5,2,3]), A=R.de([0.2,1.5,3,5]), sn=R.de(['-','+']), f=arr(wc/2), T=arr(2/wc);
   var dado='Uma onda transversal é descrita por $$y(x,t)='+N(R,A)+'\\operatorname{sen}('+cpi(R,kc)+'\\,x'+sn+cpi(R,wc)+'\\,t)$$ com $x$ e $y$ em metros e $t$ em segundos. Forma geral: $y=y_m\\operatorname{sen}(kx\\pm\\omega t)$.';
   if(R.de([0,1])) return {tipo:'numero', dado:dado, fala:'Qual a frequência da onda, em Hz?', un:'Hz', resposta:f, tol:tolDe(f),
     porque:'O número que multiplica $t$ é $\\omega$, e $\\omega=2\\pi f$.',
     conta:'$$\\omega='+cpi(R,wc)+'\\ \\text{rad/s}$$$$f=\\frac{\\omega}{2\\pi}=\\frac{'+cpi(R,wc)+'}{2\\pi}='+N(R,f)+'\\,\\text{Hz}$$'};
   return {tipo:'numero', dado:dado, fala:'Qual o período da onda, em s?', un:'s', resposta:T, tol:tolDe(T),
     porque:'O número que multiplica $t$ é $\\omega$, e uma oscilação completa soma $2\\pi$ na fase: $\\omega T=2\\pi$.',
     conta:'$$\\omega='+cpi(R,wc)+'\\ \\text{rad/s}$$$$T=\\frac{2\\pi}{\\omega}=\\frac{2\\pi}{'+cpi(R,wc)+'}=\\frac{2}{'+N(R,wc)+'}='+N(R,T)+'\\,\\text{s}$$'};
 }},
 {lic:2, gera:function(R){
   var kc=R.de([0.5,1,2,4]), v=R.de([2,3,5,8,10,20]), wc=arr(kc*v), A=R.de([0.3,2,4,6]), sn=R.de(['-','+']), u=R.de(['m','cm']);
   var lam=arr(2/kc), f=arr(wc/2);
   return {tipo:'numero',
     dado:'A equação de uma onda numa corda longa é $$y(x,t)='+N(R,A)+'\\operatorname{sen}('+cpi(R,kc)+'\\,x'+sn+cpi(R,wc)+'\\,t)$$ com $x$ e $y$ em '+(u==='m'?'metros':'centímetros')+' e $t$ em segundos. Forma geral: $y=y_m\\operatorname{sen}(kx\\pm\\omega t)$.',
     fala:'Qual o módulo da velocidade de propagação, em '+u+'/s?', un:u+'/s', resposta:v, tol:tolDe(v),
     porque:'A onda anda um comprimento de onda por período: $v=\\lambda f=\\omega/k$. O sinal dentro do seno só diz o sentido.',
     conta:'$$k='+cpi(R,kc)+'\\ \\text{rad/'+u+'}\\qquad\\omega='+cpi(R,wc)+'\\ \\text{rad/s}$$$$v=\\frac{\\omega}{k}=\\frac{'+cpi(R,wc)+'}{'+cpi(R,kc)+'}='+v+'\\,\\text{'+u+'/s}$$$$\\text{ou}\\quad v=\\lambda f=\\frac{2\\pi}{k}\\cdot\\frac{\\omega}{2\\pi}='+N(R,lam)+'\\cdot'+N(R,f)+'='+v+'\\,\\text{'+u+'/s}$$'};
 }},
 {lic:2, gera:function(R){
   var lam=R.de([0.5,1,2,4]), f=R.de([1.5,3,5,10]), A=R.de([0.1,0.2,0.5]), pos=R.de([true,false]);
   var kc=arr(2/lam), wc=arr(2*f), s=pos?'-':'+', so=pos?'+':'-';
   function eq(a,b,sg){return '$y='+N(R,A)+'\\operatorname{sen}('+a+'\\,x'+sg+b+'\\,t)$'}
   var o=R.alt(eq(cpi(R,kc),cpi(R,wc),s),[eq(cpi(R,kc),cpi(R,wc),so),eq(cpi(R,wc),cpi(R,kc),s),eq(N(R,lam),N(R,f),s)]);
   return {tipo:'escolha',
     dado:'Uma onda senoidal numa corda tem amplitude $'+N(R,A)+'$ m, comprimento de onda $\\lambda='+N(R,lam)+'$ m e frequência $f='+N(R,f)+'$ Hz. Ela se propaga no sentido $'+(pos?'+x':'-x')+'$. Forma geral: $y=y_m\\operatorname{sen}(kx\\pm\\omega t)$, com $x$ e $y$ em metros e $t$ em segundos.',
     fala:'Qual equação descreve essa onda?', opcoes:o.opcoes, certa:o.certa,
     porque:'$k$ vem de $\\lambda$ e multiplica $x$. $\\omega$ vem de $f$ e multiplica $t$. Sinal de menos: onda para $+x$. Sinal de mais: onda para $-x$.',
     conta:'$$k=\\frac{2\\pi}{\\lambda}=\\frac{2\\pi}{'+N(R,lam)+'}='+cpi(R,kc)+'\\ \\text{rad/m}$$$$\\omega=2\\pi f=2\\pi\\cdot'+N(R,f)+'='+cpi(R,wc)+'\\ \\text{rad/s}$$$$\\text{sentido }'+(pos?'+x':'-x')+'\\ \\Rightarrow\\ kx'+s+'\\omega t$$'};
 }},
 {lic:2, gera:function(R){
   var A=R.de([0.02,0.05,0.1,0.2]), w=R.de([10,20,30,40,50]), k=R.de([2,4,5]), sn=R.de(['-','+']), um=arr(A*w);
   return {tipo:'numero',
     dado:'Uma onda numa corda é descrita por $$y(x,t)='+N(R,A)+'\\operatorname{sen}('+k+'\\,x'+sn+w+'\\,t)$$ com $x$ e $y$ em metros e $t$ em segundos. Forma geral: $y=y_m\\operatorname{sen}(kx\\pm\\omega t)$.',
     fala:'Qual a velocidade transversal máxima de uma partícula da corda, em m/s?', un:'m/s', resposta:um, tol:tolDe(um),
     porque:'A partícula só sobe e desce. Sua velocidade é a derivada de $y$ em $t$, que faz descer o $\\omega$. Não confunda com a velocidade da onda, $\\omega/k='+N(R,w/k)+'$ m/s.',
     conta:'$$u=\\frac{\\partial y}{\\partial t}='+(sn==='-'?'-':'')+w+'\\cdot'+N(R,A)+'\\cos('+k+'\\,x'+sn+w+'\\,t)$$$$u_m=\\omega\\,y_m='+w+'\\,\\text{rad/s}\\cdot'+N(R,A)+'\\,\\text{m}='+N(R,um)+'\\,\\text{m/s}$$'};
 }},
 {lic:2, gera:function(R){
   // fase em unidades de pi/6: n = ka*x ∓ wb*t, sempre ímpar para o seno valer ±0,5 ou ±1
   var A=R.de([2,4,6,8]), sn=R.de([-1,1]), ka, wb, x, t;
   if(R.de([0,1])){ka=1;wb=2;x=R.de([1,3,5,7]);t=R.int(1,4)}
   else{ka=2;wb=R.de([1,3]);x=R.int(1,5);t=R.de([1,3,5])}
   function fr(m){return m===1?'\\dfrac{\\pi}{6}':m===2?'\\dfrac{\\pi}{3}':'\\dfrac{\\pi}{2}'}
   function ms(n){return (n<0?'-':'')+'\\dfrac{'+(Math.abs(n)===1?'':Math.abs(n))+'\\pi}{6}'}
   var n=ka*x+sn*wb*t, r=((n%12)+12)%12, sv={1:.5,3:1,5:.5,7:-.5,9:-1,11:-.5}[r], y=arr(A*sv), sg=sn<0?'-':'+';
   return {tipo:'numero',
     dado:'Uma onda numa corda é descrita por $$y(x,t)='+A+'\\operatorname{sen}\\left('+fr(ka)+'\\,x'+sg+fr(wb)+'\\,t\\right)$$ com $x$ e $y$ em centímetros e $t$ em segundos. Forma geral: $y=y_m\\operatorname{sen}(kx\\pm\\omega t)$. Lembre: $\\pi$ rad $=180^\\circ$, $\\operatorname{sen}30^\\circ=0{,}5$ e $\\operatorname{sen}90^\\circ=1$.',
     fala:'Qual o deslocamento $y$ em $x='+x+'$ cm e $t='+t+'$ s, em cm (com sinal)?', un:'cm', resposta:y, tol:tolDe(y),
     porque:'Basta trocar $x$ e $t$ na fase, achar o ângulo e olhar o sinal do seno.',
     conta:'$$\\text{fase}='+fr(ka)+'\\cdot'+x+sg+fr(wb)+'\\cdot'+t+'='+ms(ka*x)+sg+ms(wb*t)+'='+ms(n)+'\\ \\text{rad}='+(n*30)+'^\\circ$$$$\\operatorname{sen}('+(n*30)+'^\\circ)='+(n*30!==r*30?'\\operatorname{sen}('+(r*30)+'^\\circ)=':'')+N(R,sv)+'$$$$y='+A+'\\cdot('+N(R,sv)+')='+N(R,y)+'\\,\\text{cm}$$'};
 }},

 // ===================== Lição 3 · ondas eletromagnéticas =====================
 {lic:3, gera:function(R){
   var s=R.de([['120','MHz','1{,}2\\times10^{8}',2.5,'m'],['150','MHz','1{,}5\\times10^{8}',2,'m'],['200','MHz','2\\times10^{8}',1.5,'m'],['300','MHz','3\\times10^{8}',1,'m'],
     ['600','MHz','6\\times10^{8}',50,'cm'],['750','MHz','7{,}5\\times10^{8}',40,'cm'],['1{,}5','GHz','1{,}5\\times10^{9}',20,'cm'],['2{,}5','GHz','2{,}5\\times10^{9}',12,'cm'],
     ['5','GHz','5\\times10^{9}',6,'cm'],['6','GHz','6\\times10^{9}',5,'cm']]);
   var quem=R.de(['Um transmissor de telemetria','A antena de um sensor sem fio','Um rádio de comunicação','Um roteador']);
   var lm=s[4]==='m'?s[3]:s[3]/100;
   return {tipo:'numero',
     dado:quem+' emite ondas eletromagnéticas com $f='+s[0]+'$ '+s[1]+'. Trate o ar como vácuo: '+C+'. $1$ MHz $=10^{6}$ Hz e $1$ GHz $=10^{9}$ Hz.',
     fala:'Qual o comprimento de onda, em '+s[4]+'?', un:s[4], resposta:s[3], tol:tolDe(s[3]),
     porque:'Toda onda eletromagnética no vácuo obedece $c=\\lambda f$. O prefixo da frequência entra na conta como potência de 10.',
     conta:'$$f='+s[0]+'\\,\\text{'+s[1]+'}='+s[2]+'\\,\\text{Hz}$$$$\\lambda=\\frac{c}{f}=\\frac{3\\times10^{8}\\,\\text{m/s}}{'+s[2]+'\\,\\text{Hz}}='+N(R,lm)+'\\,\\text{m}'+(s[4]==='cm'?'='+N(R,s[3])+'\\,\\text{cm}':'')+'$$'};
 }},
 {lic:3, gera:function(R){
   var s=R.de([[400,7.5,'violeta'],[480,6.25,'azul'],[500,6,'verde'],[625,4.8,'laranja'],[750,4,'vermelha'],[800,3.75,'infravermelha, logo depois do vermelho']]);
   var quem=R.de(['Um LED','Um laser','Uma lâmpada especial','Um diodo de sensor óptico']);
   return {tipo:'numero',
     dado:quem+' emite radiação '+s[2]+' com comprimento de onda $\\lambda='+s[0]+'$ nm no vácuo. Use '+C+' e $1$ nm $=10^{-9}$ m.',
     fala:'Qual a frequência, em unidades de $10^{14}$ Hz?', un:'×10¹⁴ Hz', resposta:s[1], tol:tolDe(s[1]),
     porque:'No vácuo $c=\\lambda f$. O comprimento de onda tem que entrar em metros.',
     conta:'$$\\lambda='+s[0]+'\\,\\text{nm}='+N(R,s[0]/100)+'\\times10^{-7}\\,\\text{m}$$$$f=\\frac{c}{\\lambda}=\\frac{3\\times10^{8}\\,\\text{m/s}}{'+N(R,s[0]/100)+'\\times10^{-7}\\,\\text{m}}='+N(R,s[1]/10,4)+'\\times10^{15}\\,\\text{Hz}='+N(R,s[1])+'\\times10^{14}\\,\\text{Hz}$$'};
 }},
 {lic:3, gera:function(R){
   var E=R.de([3,6,9,12,15,30,60,150]), B=arr(E/0.3);
   if(R.de([0,1])) return {tipo:'numero',
     dado:'Uma onda eletromagnética plana se propaga no vácuo. A amplitude do campo elétrico é $E_m='+E+'$ V/m. Use '+C+' e $1$ nT $=10^{-9}$ T.',
     fala:'Qual a amplitude do campo magnético, em nT?', un:'nT', resposta:B, tol:tolDe(B),
     porque:'As amplitudes dos dois campos estão ligadas pela velocidade da luz: $c=E_m/B_m$.',
     conta:'$$B_m=\\frac{E_m}{c}=\\frac{'+E+'\\,\\text{V/m}}{3\\times10^{8}\\,\\text{m/s}}='+N(R,E/3)+'\\times10^{-8}\\,\\text{T}='+N(R,B)+'\\times10^{-9}\\,\\text{T}='+N(R,B)+'\\,\\text{nT}$$'};
   return {tipo:'numero',
     dado:'Uma onda eletromagnética plana se propaga no vácuo. A amplitude do campo magnético é $B_m='+N(R,B)+'$ nT. Use '+C+' e $1$ nT $=10^{-9}$ T.',
     fala:'Qual a amplitude do campo elétrico, em V/m?', un:'V/m', resposta:E, tol:tolDe(E),
     porque:'As amplitudes dos dois campos estão ligadas pela velocidade da luz: $E_m=c\\,B_m$.',
     conta:'$$B_m='+N(R,B)+'\\,\\text{nT}='+N(R,B)+'\\times10^{-9}\\,\\text{T}$$$$E_m=c\\,B_m=3\\times10^{8}\\,\\text{m/s}\\cdot'+N(R,B)+'\\times10^{-9}\\,\\text{T}='+N(R,3*B)+'\\times10^{-1}='+E+'\\,\\text{V/m}$$'};
 }},
 {lic:3, gera:function(R){
   var ax=R.emb([0,1,2]), S=[ax[0],R.de([1,-1])], E=[ax[1],R.de([1,-1])], B=cruz(S,E), Bo=[B[0],-B[1]];
   var o=R.alt('$'+rot(B)+'$',['$'+rot(Bo)+'$','$'+rot(S)+'$','$'+rot(E)+'$']);
   return {tipo:'escolha',
     dado:'Uma onda eletromagnética plana se propaga no vácuo no sentido $'+rot(S)+'$. Num certo ponto e instante, o campo elétrico $\\vec E$ aponta para $'+rot(E)+'$. O sentido de propagação é o de $\\vec E\\times\\vec B$. Ciclo dos eixos: $\\hat\\imath\\times\\hat\\jmath=\\hat k$, $\\hat\\jmath\\times\\hat k=\\hat\\imath$, $\\hat k\\times\\hat\\imath=\\hat\\jmath$.',
     fala:'Para onde aponta o campo magnético $\\vec B$ nesse ponto e instante?', opcoes:o.opcoes, certa:o.certa,
     porque:'$\\vec E$, $\\vec B$ e a propagação são perpendiculares entre si, então $\\vec B$ fica no eixo $'+EIXO[B[0]]+'$. O sinal é o que faz $\\vec E\\times\\vec B$ dar $'+rot(S)+'$.',
     conta:'$$('+uni(E)+')\\times('+uni(B)+')='+uni(S)+'\\quad(\\text{certo})$$$$('+uni(E)+')\\times('+uni(Bo)+')='+uni([S[0],-S[1]])+'\\quad(\\text{errado})$$'};
 }},
 {lic:3, gera:function(R){
   var s=R.de([[0.8,4,750],[0.96,4.8,625],[1,5,600],[1.2,6,500],[1.25,6.25,480],[1.5,7.5,400]]), Em=R.de([2,5,10,20]);
   return {tipo:'numero',
     dado:'Uma onda eletromagnética plana se propaga no vácuo no sentido $+x$. O campo elétrico é $$E_y=('+Em+'\\,\\text{V/m})\\operatorname{sen}(kx-\\omega t)\\qquad\\text{com}\\quad\\omega='+cpi(R,s[0])+'\\times10^{15}\\ \\text{rad/s}$$ Use '+C+' e $1$ nm $=10^{-9}$ m.',
     fala:'Qual o comprimento de onda, em nm?', un:'nm', resposta:s[2], tol:tolDe(s[2]),
     porque:'O número que multiplica $t$ é $\\omega=2\\pi f$. Com a frequência, $c=\\lambda f$ dá o comprimento de onda.',
     conta:'$$f=\\frac{\\omega}{2\\pi}=\\frac{'+cpi(R,s[0])+'\\times10^{15}}{2\\pi}='+N(R,s[0]/2,4)+'\\times10^{15}='+N(R,s[1])+'\\times10^{14}\\,\\text{Hz}$$$$\\lambda=\\frac{c}{f}=\\frac{3\\times10^{8}\\,\\text{m/s}}{'+N(R,s[1])+'\\times10^{14}\\,\\text{Hz}}='+N(R,s[2]/100)+'\\times10^{-7}\\,\\text{m}='+s[2]+'\\,\\text{nm}$$'};
 }},
 {lic:3, gera:function(R){
   var esp=['ondas de rádio','micro-ondas','infravermelho','luz visível','ultravioleta','raios X','raios gama'];
   var idx=R.emb([0,1,2,3,4,5,6]).slice(0,3), ord=idx.slice().sort(function(a,b){return a-b});
   var q=R.de([['a maior frequência',2],['a menor frequência',0],['o maior comprimento de onda',0],['o menor comprimento de onda',2]]);
   function cap(t){return t.charAt(0).toUpperCase()+t.slice(1)}
   var certa=esp[ord[q[1]]], er=ord.filter(function(_,i){return i!==q[1]}).map(function(i){return cap(esp[i])});
   var o=R.alt(cap(certa),er.concat(['As três empatam, pois todas andam a $c$']));
   return {tipo:'escolha',
     dado:'Três ondas eletromagnéticas se propagam no vácuo, todas a '+C+': '+esp[idx[0]]+', '+esp[idx[1]]+' e '+esp[idx[2]]+'. No vácuo vale $c=\\lambda f$.',
     fala:'Qual delas tem '+q[0]+'?', opcoes:o.opcoes, certa:o.certa,
     porque:'Frequência crescente: rádio, micro-ondas, infravermelho, visível, ultravioleta, raios X, raios gama. Com $c$ fixo, maior frequência significa menor comprimento de onda.',
     conta:'$$f:\\quad\\text{'+esp[ord[0]]+'}&lt;\\text{'+esp[ord[1]]+'}&lt;\\text{'+esp[ord[2]]+'}$$$$\\lambda=\\frac{c}{f}:\\quad\\text{'+esp[ord[0]]+'}&gt;\\text{'+esp[ord[1]]+'}&gt;\\text{'+esp[ord[2]]+'}$$'};
 }},
]);
})();

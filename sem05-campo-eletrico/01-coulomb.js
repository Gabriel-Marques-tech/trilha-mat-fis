// Sem05 · Lição 1 · Lei de Coulomb
(function(){
function sg(q){return (q>0?'+':(q<0?'−':''))+Math.abs(q)}
// carga pontual: vermelho = positiva, azul = negativa
function carga(g,x,y,q,rot){var c=g.c,cor=q>0?'bad':(q<0?'accent':'muted');
  g.circ(x,y,13,cor,null,cor);
  c.fillStyle=g.T.surface;c.font='700 18px "Space Grotesk",system-ui,sans-serif';c.textAlign='center';c.textBaseline='middle';
  c.fillText(q>0?'+':(q<0?'−':'?'),g.X(x),g.Y(y)+1);c.textAlign='start';c.textBaseline='alphabetic';
  if(rot)g.texto(x,y,rot,cor,14,-rot.length*3.8,-22)}
// duas cargas num eixo. o.F: comprimento da seta de força (>0 repulsão, <0 atração, 0 nenhuma)
function par(g,o){
  var y=o.y||0,off=15/(g.X(1)-g.X(0));
  g.linha([[o.x1,y-.5],[o.x2,y-.5]],'muted',1.5,[5,5]);
  if(o.dist)g.texto((o.x1+o.x2)/2,y-.5,o.dist,'muted',14,-o.dist.length*3.8,20);
  if(o.F){var L=Math.abs(o.F),s=o.F>0?-1:1,cor=o.cor||'ink';
    g.seta(o.x1+s*off,y,o.x1+s*(off+L),y,cor,4);g.seta(o.x2-s*off,y,o.x2-s*(off+L),y,cor,4);
    if(o.rf){g.texto(o.x1+s*(off+L/2),y,o.rf,cor,14,-o.rf.length*3.8,34);g.texto(o.x2-s*(off+L/2),y,o.rf,cor,14,-o.rf.length*3.8,34)}}
  carga(g,o.x1,y,o.q1,o.r1);carga(g,o.x2,y,o.q2,o.r2);
}
var J2=[-3,3,-1.5,1.5];
// tela 1 e 3: r = 0,3 m fixo, cargas em µC, F = 0,1·q1·q2 N
function livre(g){var a=g.st.v.q1,b=g.st.v.q2,F=.1*a*b;
  par(g,{x1:-1.5,x2:1.5,q1:a,q2:b,r1:'q₁ = '+sg(a)+' µC',r2:'q₂ = '+sg(b)+' µC',dist:'r = 0,3 m',F:.13*a*b,cor:F>0?'grad':'div'})}
function leLivre(st){var a=st.v.q1,b=st.v.q2,p=a*b,F=Math.abs(.1*p);
  if(!p)return[['força em 1','0 N'],['força em 2','0 N'],['tipo','sem força']];
  return[['força em 1',fmt(F,1)+' N '+(p>0?'←':'→')],['força em 2',fmt(F,1)+' N '+(p>0?'→':'←')],['tipo',p>0?'repulsão':'atração']]}
function ctlQ(a,b){return[{k:'q1',rot:'q₁',min:-3,max:3,passo:1,v:a,un:' µC'},{k:'q2',rot:'q₂',min:-3,max:3,passo:1,v:b,un:' µC'}]}
// pirâmide do inverso do quadrado: a mesma influência cobre r × r quadrados
function pir(g,r){
  var c=g.c,k,i,j,O=[.4,0];
  function quad(n,cor,w,gr){var x=2*n,h=.55*n,wx=.2*n,wy=.13*n;
    var P=function(u,v){return[x+wx*u,h*v+wy*u]}; // u,v em [-1,1]
    if(gr){c.globalAlpha=.3;c.fillStyle=g.T.accent;c.beginPath();
      [[-1,1],[-1+2/n,1],[-1+2/n,1-2/n],[-1,1-2/n]].forEach(function(q,m){var p=P(q[0],q[1]);m?c.lineTo(g.X(p[0]),g.Y(p[1])):c.moveTo(g.X(p[0]),g.Y(p[1]))});
      c.closePath();c.fill();c.globalAlpha=1}
    g.linha([P(-1,-1),P(1,-1),P(1,1),P(-1,1),P(-1,-1)],cor,w);
    if(gr)for(i=1;i<n;i++){var t=-1+2*i/n;g.linha([P(t,-1),P(t,1)],cor,1.2);g.linha([P(-1,t),P(1,t)],cor,1.2)}
    return P}
  var Pf=quad(r,'accent',2.5,true);
  [[-1,-1],[1,-1],[1,1],[-1,1]].forEach(function(q){var p=Pf(q[0],q[1]);g.linha([O,p],'muted',1.2,[5,5])});
  for(k=1;k<r;k++)quad(k,'muted',1.5,false);
  carga(g,O[0],O[1],1,null);
  g.texto(2*r,-.55*r-.13*r,'r = '+r+' m','accent',15,-24,22);
  g.texto(2*r,.55*r+.13*r,r*r+(r>1?' quadrados':' quadrado'),'accent',15,-40,-10);
}
// tela do slider de distância: duas cargas de 2 µC, F = 36/r² mN
function afasta(g){var r=g.st.v.r,F=36/(r*r);
  g.linha([[0,-.5],[r,-.5]],'muted',1.5,[5,5]);g.texto(r/2,-.5,'r = '+fmt(r,1)+' m','muted',14,-30,20);
  var off=15/(g.X(1)-g.X(0)),L=.75*F/36;
  g.seta(-off,0,-off-L,0,'grad',4);g.seta(r+off,0,r+off+L,0,'grad',4);
  g.texto(r,0,fmt(F,1)+' mN','grad',15,-22,-24);
  carga(g,0,0,1,null);carga(g,r,0,1,null);
  g.texto(0,0,'2 µC','bad',14,-16,34);g.texto(r,0,'2 µC','bad',14,-16,34);
}

Licao({
titulo:'Lei de Coulomb',cor:'accent',proxima:'02-campo-superposicao.html',
passos:[
{tipo:'ver',
 fala:'Duas cargas paradas. Troque os sinais e os valores. <small>Vermelho é positiva, azul é negativa. As setas são as forças.</small>',
 fig:{jan:J2,asp:2,eixos:false,controles:ctlQ(2,1),extra:livre,leitura:leLivre}},

{tipo:'escolha',
 dado:'$q_1=+3\\ \\mu\\text{C}\\qquad q_2=+1\\ \\mu\\text{C}\\qquad r=0{,}3\\ \\text{m}$',
 fala:'Qual das duas sente a força maior?',
 fig:{jan:J2,asp:2,eixos:false,extra:function(g){
   par(g,{x1:-1.5,x2:1.5,q1:3,q2:1,r1:'q₁ = +3 µC',r2:'q₂ = +1 µC',dist:'r = 0,3 m',F:g.st.fim?.39:0,cor:'grad',rf:'0,3 N'})}},
 opcoes:['A de 1 µC, que é mais fraca','A de 3 µC, que é mais forte','As duas sentem a mesma força'],certa:2,
 porque:'É ação e reação: a força que 1 faz em 2 tem o mesmo tamanho da que 2 faz em 1, com sentido oposto. O engano é achar que a carga maior "empurra mais".',
 guarda:{nome:'Ação e reação',tex:'$$\\vec F_{21}=-\\vec F_{12}$$',nota:'Módulos iguais, $|\\vec F_{21}|=|\\vec F_{12}|$, mesmo com cargas diferentes.'}},

{tipo:'meta',
 dado:'$r=0{,}3\\ \\text{m}$ (fixo), cargas em $\\mu\\text{C}$',
 fala:'Faça as cargas se <b>atraírem</b> com força de 0,6 N.',
 fig:{jan:J2,asp:2,eixos:false,controles:ctlQ(1,1),extra:livre,leitura:leLivre},
 meta:function(st){return st.v.q1*st.v.q2===-6},
 porque:'Sinais opostos se atraem, sinais iguais se repelem. E a força seguiu o produto das cargas: $2\\times3=6$ deu 0,6 N.',
 guarda:{nome:'Atração e repulsão',tex:'$$(+)(+)\\ \\text{ou}\\ (-)(-)\\ \\Rightarrow\\ \\text{repele}$$$$(+)(-)\\ \\Rightarrow\\ \\text{atrai}$$',nota:'A força fica sempre na reta que liga as duas cargas.'}},

{tipo:'ver',rot:'De onde vem · 1',
 fala:'A influência da carga se espalha como a luz de uma lâmpada. <small>Aumente a distância: a mesma influência cobre mais quadrados, e cada quadrado recebe menos.</small>',
 fig:{jan:[0,9.6,-3.2,3.2],asp:1.5,eixos:false,controles:[{k:'r',rot:'distância',min:1,max:4,passo:1,v:1,un:' m'}],
  extra:function(g){pir(g,g.st.v.r)},
  leitura:function(st){var r=st.v.r;return[['quadrados cobertos',r+' × '+r+' = '+r*r],['cada quadrado recebe','1/'+r*r+' do total'],['área da esfera 4πr²',fmt(4*Math.PI*r*r,1)+' m²']]}}},

{tipo:'meta',rot:'De onde vem · 2',
 dado:'Duas cargas de $2\\ \\mu\\text{C}$. A $1$ m a força vale $36$ mN.',
 fala:'Afaste as cargas até a força cair para 4 mN.',
 fig:{jan:[-1,7,-1.4,1.4],asp:2.4,eixos:false,controles:[{k:'r',rot:'distância',min:1,max:6,passo:.5,v:1,d:1,un:' m'}],extra:afasta,
  leitura:function(st){var r=st.v.r,F=36/(r*r);return[['força',fmt(F,1)+' mN'],['distância multiplicada por',fmt(r,1)],['força dividida por',fmt(r*r,2)]]}},
 meta:function(st){return st.v.r===3},
 porque:'Distância vezes 3, força dividida por 9. O divisor é sempre o quadrado do fator da distância.',
 conta:'$$F(3\\ \\text{m})=\\frac{F(1\\ \\text{m})}{3^2}=\\frac{36}{9}=4\\ \\text{mN}$$'},

{tipo:'deducao',rot:'De onde vem · 3',
 dado:'Duas cargas de $2\\ \\mu\\text{C}$. A $1$ m a força vale $36$ mN.',
 fala:'O que você fez com o slider, agora em símbolos.',
 fig:{jan:[0,9.6,-3.2,3.2],asp:1.5,eixos:false,extra:function(g){pir(g,Math.min(4,g.st.n+1))}},
 linhas:[
  {eq:'$$F(2\\ \\text{m})=\\frac{36}{2^2}=9\\ \\text{mN}\\qquad F(3\\ \\text{m})=\\frac{36}{3^2}=4\\ \\text{mN}$$',por:'São os números do slider: dobrar a distância divide por 4, triplicar divide por 9.'},
  {eq:'$$F\\ \\propto\\ \\frac{1}{4\\pi r^2}\\quad\\Rightarrow\\quad F\\ \\propto\\ \\frac{1}{r^2}$$',por:'A influência se reparte sobre a esfera de raio $r$, de área $4\\pi r^2$. Área cresce com $r^2$, então cada pedaço recebe $1/r^2$.'},
  {eq:'$$F\\ \\propto\\ |q_1|\\cdot|q_2|$$',por:'Na primeira tela a força seguiu o produto: dobrar qualquer uma das cargas dobra a força.'},
  {eq:'$$F=\\frac{K\\,|q_1|\\,|q_2|}{r^2}\\qquad K=9\\cdot10^{9}\\ \\frac{\\text{N}\\cdot\\text{m}^2}{\\text{C}^2}$$',por:'Juntando os dois. A constante eletrostática $K$ acerta as unidades para a força sair em newtons.'},
  {eq:'$$F=\\frac{9\\cdot10^{9}\\cdot2\\cdot10^{-6}\\cdot2\\cdot10^{-6}}{1^2}=36\\cdot10^{-3}\\ \\text{N}$$',por:'Conferindo com o dado: duas cargas de $2\\ \\mu$C a 1 m dão mesmo 36 mN.'}],
 guarda:{nome:'Lei de Coulomb',tex:'$$F=\\frac{K\\,|q_1|\\,|q_2|}{r^2}$$',nota:'$K=9\\cdot10^{9}$ N·m²/C². Cargas em C, distância em m, força em N. O $r^2$ vem da área da esfera, $4\\pi r^2$.'}},

{tipo:'escolha',rot:'Dependência com a distância',
 dado:'$F=\\dfrac{K\\,|q_1|\\,|q_2|}{r^2}$',
 fala:'A distância cai pela <b>metade</b>. A força...',g2:true,
 fig:{jan:J2,asp:2,eixos:false,extra:function(g){var f=g.st.fim;
   par(g,{x1:-2,x2:2,y:.6,q1:1,q2:1,dist:'r',F:.2,cor:'grad',rf:'F'});
   par(g,{x1:-1,x2:1,y:-.75,q1:1,q2:1,dist:'r/2',F:f?.8:0,cor:'grad',rf:'4F'})}},
 opcoes:['dobra','quadruplica','cai à metade','cai a um quarto'],certa:1,
 porque:'O $r$ está ao quadrado e embaixo: metade da distância, quatro vezes a força. "Dobra" é o engano de quem esquece o quadrado.',
 conta:'$$F\'=\\frac{K|q_1||q_2|}{(r/2)^2}=\\frac{K|q_1||q_2|}{r^2/4}=4F$$'},

{tipo:'escolha',rot:'Critério de dimensionamento',
 dado:'$F=\\dfrac{K\\,|q_1|\\,|q_2|}{r^2}$',
 fala:'Dobrei a distância. Para a força voltar ao valor original, multiplico $q_1$ por...',g2:true,
 fig:{jan:J2,asp:2,eixos:false,extra:function(g){var f=g.st.fim;
   par(g,{x1:-1,x2:1,y:.6,q1:1,q2:1,r1:'q₁',r2:'q₂',dist:'r',F:.5,cor:'grad',rf:'F'});
   par(g,{x1:-2,x2:2,y:-.75,q1:1,q2:1,r1:f?'4q₁':'? · q₁',r2:'q₂',dist:'2r',F:f?.5:0,cor:'grad',rf:'F'})}},
 opcoes:['2','4','8','16'],certa:1,
 porque:'Dobrar $r$ divide a força por 4. Como a força é proporcional à carga, basta multiplicar uma carga por 4 para compensar.',
 conta:'$$F\'=\\frac{K\\,(4|q_1|)\\,|q_2|}{(2r)^2}=\\frac{4}{4}\\cdot\\frac{K|q_1||q_2|}{r^2}=F$$',
 guarda:{nome:'Escala da força',tex:'$$F\\propto\\frac{|q_1|\\,|q_2|}{r^2}$$',nota:'Carga $\\times n$: força $\\times n$. Distância $\\times n$: força $\\div n^2$.'}},

{tipo:'numero',rot:'Critério de dimensionamento',
 dado:'Duas cargas iguais, $q_1=q_2=1\\ \\mu\\text{C}$.$\\quad K=9\\cdot10^{9}$ N·m²/C²',
 fala:'A que distância elas devem ficar para a força ser de 0,9 N? <small>Responda em centímetros.</small>',
 fig:{jan:J2,asp:2,eixos:false,extra:function(g){par(g,{x1:-1.5,x2:1.5,q1:1,q2:1,r1:'1 µC',r2:'1 µC',dist:g.st.fim?'r = 10 cm':'r = ?',F:.5,cor:'grad',rf:'0,9 N'})}},
 resposta:10,un:'cm',tol:.05,
 porque:'Isole $r^2$ na Lei de Coulomb e tire a raiz só no fim.',
 conta:'$$r^2=\\frac{K|q_1||q_2|}{F}=\\frac{9\\cdot10^{9}\\cdot10^{-6}\\cdot10^{-6}}{0{,}9}=\\frac{9\\cdot10^{-3}}{9\\cdot10^{-1}}=10^{-2}\\ \\text{m}^2$$$$r=\\sqrt{10^{-2}}=10^{-1}\\ \\text{m}=10\\ \\text{cm}$$'},

{tipo:'escolha',rot:'Na prova · Atividade 1 dos slides',
 dado:'Carga de $+3{,}0\\ \\mu\\text{C}$ a $12$ cm de uma carga de $-1{,}5\\ \\mu\\text{C}$.',
 fala:'A força eletrostática é atrativa ou repulsiva?',g2:true,
 fig:{jan:J2,asp:2,eixos:false,extra:function(g){par(g,{x1:-1.5,x2:1.5,q1:3,q2:-1.5,r1:'+3,0 µC',r2:'−1,5 µC',dist:'12 cm',F:g.st.fim?-.6:0,cor:'div'})}},
 opcoes:['Atrativa','Repulsiva'],certa:0,
 porque:'Sinais opostos (+ e −): as cargas se atraem.'},

{tipo:'escolha',rot:'Na prova · Atividade 1 dos slides',
 dado:'Carga de $+3{,}0\\ \\mu\\text{C}$ a $12$ cm de uma carga de $-1{,}5\\ \\mu\\text{C}$.',
 fala:'Antes da conta, converta para o SI. Qual linha está certa?',
 opcoes:['$r=0{,}12$ m e $|q_1|=3{,}0\\cdot10^{-6}$ C','$r=12$ m e $|q_1|=3{,}0\\cdot10^{-6}$ C','$r=0{,}12$ m e $|q_1|=3{,}0\\cdot10^{-9}$ C','$r=1{,}2$ m e $|q_1|=3{,}0\\cdot10^{-3}$ C'],certa:0,
 porque:'Centi é $10^{-2}$ e micro é $10^{-6}$. Na fórmula entram os módulos, sem sinal.',
 conta:'$$12\\ \\text{cm}=12\\cdot10^{-2}\\ \\text{m}=0{,}12\\ \\text{m}\\qquad 3{,}0\\ \\mu\\text{C}=3{,}0\\cdot10^{-6}\\ \\text{C}$$',
 guarda:{nome:'Prefixos',tex:'$$\\mu=10^{-6}\\quad n=10^{-9}\\quad p=10^{-12}$$',nota:'Também: cm $=10^{-2}$ m e fm $=10^{-15}$ m. Converta tudo para o SI antes de usar $K$.'}},

{tipo:'escolha',rot:'Na prova · Atividade 1 dos slides',
 dado:'$|q_1|=3{,}0\\cdot10^{-6}$ C$\\quad|q_2|=1{,}5\\cdot10^{-6}$ C$\\quad r=0{,}12$ m$\\quad K=9\\cdot10^{9}$ N·m²/C²',
 fala:'Qual é o módulo da força?',g2:true,
 fig:{jan:J2,asp:2,eixos:false,extra:function(g){par(g,{x1:-1.5,x2:1.5,q1:3,q2:-1.5,r1:'+3,0 µC',r2:'−1,5 µC',dist:'0,12 m',F:-.6,cor:'div',rf:g.st.fim?'2,8 N':'F = ?'})}},
 opcoes:['$2{,}8$ N','$0{,}34$ N','$2{,}8\\cdot10^{-4}$ N','$-2{,}8$ N'],certa:0,
 porque:'$0{,}34$ N esquece de elevar $r$ ao quadrado, $2{,}8\\cdot10^{-4}$ N usa $r$ em cm, e módulo nunca é negativo.',
 conta:'$$F=\\frac{\\overbrace{9\\cdot10^{9}}^{K}\\cdot\\overbrace{3{,}0\\cdot10^{-6}}^{|q_1|}\\cdot\\overbrace{1{,}5\\cdot10^{-6}}^{|q_2|}}{\\underbrace{(0{,}12)^2}_{0{,}0144}}$$$$F=\\frac{40{,}5\\cdot10^{-3}}{1{,}44\\cdot10^{-2}}\\approx2{,}8\\ \\text{N}$$'},

{tipo:'escolha',rot:'Na prova · Atividade 2 dos slides',
 dado:'Carga de $2$ nC e carga desconhecida a $0{,}5$ m. Força de $0{,}8$ N.$\\quad K=9\\cdot10^{9}$ N·m²/C²',
 fala:'Qual é o módulo da carga desconhecida?',g2:true,
 fig:{jan:J2,asp:2,eixos:false,extra:function(g){par(g,{x1:-1.5,x2:1.5,q1:1,q2:0,r1:'2 nC',r2:g.st.fim?'0,011 C':'|q₂| = ?',dist:'0,5 m',F:.5,cor:'ink',rf:'0,8 N'})}},
 opcoes:['$0{,}011$ C','$0{,}022$ C','$90$ C','$1{,}1\\cdot10^{-11}$ C'],certa:0,
 porque:'Isole $|q_2|$ antes de pôr números. $0{,}022$ C aparece quando o $r$ fica sem o quadrado. <small>O slide arredonda para $0{,}01$ C.</small>',
 conta:'$$|q_2|=\\frac{F\\,r^2}{K\\,|q_1|}=\\frac{0{,}8\\cdot\\overbrace{(0{,}5)^2}^{0{,}25}}{\\underbrace{9\\cdot10^{9}\\cdot2\\cdot10^{-9}}_{18}}=\\frac{0{,}2}{18}\\approx0{,}011\\ \\text{C}$$'},

{tipo:'escolha',rot:'Na prova · Atividade 2 dos slides',
 dado:'A carga conhecida vale $+2$ nC e a força entre as duas é <b>repulsiva</b>.',
 fala:'Qual é o sinal da carga desconhecida?',g2:true,
 fig:{jan:J2,asp:2,eixos:false,extra:function(g){par(g,{x1:-1.5,x2:1.5,q1:1,q2:g.st.fim?1:0,r1:'+2 nC',r2:g.st.fim?'positiva':'sinal?',dist:'0,5 m',F:.5,cor:'grad'})}},
 opcoes:['Positiva','Negativa','Não dá para saber'],certa:0,
 porque:'Repulsão exige sinais iguais. Como a carga conhecida é positiva, a outra também é.'},

{tipo:'escolha',rot:'Na prova · Atividade 2 dos slides',
 dado:'$q_2=+0{,}0111$ C$\\qquad$carga elementar: $e=1{,}602\\cdot10^{-19}$ C',
 fala:'Quantos elétrons essa carga tem em falta ou em excesso?',
 opcoes:['$7\\cdot10^{16}$ elétrons em falta','$7\\cdot10^{16}$ elétrons em excesso','$1{,}8\\cdot10^{-21}$ elétrons em falta'],certa:0,
 porque:'Carga positiva é falta de elétrons. Divida a carga total pela carga de um elétron (multiplicar dá o $1{,}8\\cdot10^{-21}$, que nem faz sentido como contagem).',
 conta:'$$n=\\frac{|q_2|}{e}=\\frac{1{,}11\\cdot10^{-2}}{1{,}602\\cdot10^{-19}}\\approx0{,}69\\cdot10^{17}\\approx7\\cdot10^{16}$$',
 guarda:{nome:'Carga elementar',tex:'$$e=1{,}602\\cdot10^{-19}\\ \\text{C}$$',nota:'Próton $+e$, elétron $-e$, nêutron sem carga. Toda carga é um múltiplo inteiro: $q=n\\,e$ (quantizada).'}},

{tipo:'escolha',rot:'Autoestudo · carga quantizada e conservada',
 dado:'$e=1{,}6\\cdot10^{-19}$ C',
 fala:'Um bastão neutro é atritado e fica com carga de $+3{,}2\\cdot10^{-19}$ C. O que aconteceu?',
 opcoes:['Perdeu 2 elétrons','Ganhou 2 prótons','Ganhou 2 elétrons','Criou carga positiva do nada'],certa:0,
 porque:'Carga não é criada (é conservada): no atrito são elétrons que passam de um corpo para o outro. Perder elétrons deixa o corpo positivo.',
 conta:'$$n=\\frac{q}{e}=\\frac{3{,}2\\cdot10^{-19}}{1{,}6\\cdot10^{-19}}=2\\ \\text{elétrons a menos}$$',
 guarda:{nome:'Carga elétrica',tex:'$$q=\\pm\\,n\\,e$$',nota:'Quantizada e conservada. Corpo neutro tem o mesmo número de + e −. Ganha carga líquida por atrito, contato ou indução.'}},

{tipo:'numero',rot:'Sem olhar o caderno',
 dado:'$q_1=2\\ \\mu\\text{C}\\qquad q_2=5\\ \\mu\\text{C}\\qquad r=3\\ \\text{m}$',
 fala:'Qual é o módulo da força entre elas? <small>Responda em milinewtons.</small>',
 resposta:10,un:'mN',tol:.05,
 porque:'Lei de Coulomb com tudo no SI, depois $10^{-3}$ N vira mN.',
 conta:'$$F=\\frac{K|q_1||q_2|}{r^2}=\\frac{9\\cdot10^{9}\\cdot2\\cdot10^{-6}\\cdot5\\cdot10^{-6}}{3^2}$$$$F=\\frac{90\\cdot10^{-3}}{9}=10\\cdot10^{-3}\\ \\text{N}=10\\ \\text{mN}$$'},

{tipo:'numero',rot:'Sem olhar o caderno',
 dado:'Duas cargas se repelem com força de $18$ N.',
 fala:'A distância entre elas triplica. Qual é a nova força?',
 resposta:2,un:'N',tol:.01,
 porque:'Distância vezes 3, força dividida por $3^2$.',
 conta:'$$F\'=\\frac{F}{3^2}=\\frac{18}{9}=2\\ \\text{N}$$'},

{tipo:'escolha',rot:'Sem olhar o caderno',
 dado:'$q_1=-2\\ \\mu\\text{C}\\qquad q_2=-4\\ \\mu\\text{C}$',
 fala:'Como são as forças entre as duas?',
 opcoes:['Repulsão, com módulos iguais','Atração, com módulos iguais','Repulsão, e a de $-4\\ \\mu$C sente o dobro','Repulsão, e a de $-2\\ \\mu$C sente o dobro'],certa:0,
 porque:'Sinais iguais (dois negativos) se repelem. E ação e reação têm sempre o mesmo módulo: $\\vec F_{21}=-\\vec F_{12}$.'},

{tipo:'escolha',rot:'Sem olhar o caderno',
 fala:'Qual destas é a Lei de Coulomb?',g2:true,
 opcoes:['$F=\\dfrac{K\\,|q_1|\\,|q_2|}{r}$','$F=\\dfrac{K\\,|q_1|\\,|q_2|}{r^2}$','$F=\\dfrac{K\\,(|q_1|+|q_2|)}{r^2}$','$F=\\dfrac{|q_1|\\,|q_2|}{K\\,r^2}$'],certa:1,
 porque:'Produto das cargas em cima, distância ao quadrado embaixo, $K=9\\cdot10^{9}$ N·m²/C² multiplicando.'}
]});
})();

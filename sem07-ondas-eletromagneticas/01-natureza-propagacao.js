// Sem07 · Lição 1 · Natureza e propagação das ondas
(function(){
var PI=Math.PI,K=2*PI/4,W=2*PI/2; // lambda = 4 m, T = 2 s

// corda com onda transversal e um ponto destacado em x = 6
function corda(g,trilho){
  var t=g.st.t,f=function(x){return 1.2*Math.sin(K*x-W*t)};
  g.linha([[0,0],[12,0]],'line',1,[4,5]);
  if(trilho){g.linha([[6,-1.2],[6,1.2]],'grad',2,[4,4]);g.seta(6.9,-.9,6.9,.9,'grad',2.5);g.seta(6.9,.9,6.9,-.9,'grad',2.5);
    g.texto(7.1,0,'só sobe e desce','grad',15,6,5)}
  g.curva(f,'ink',3);
  g.ponto(6,f(6),'grad');
  g.seta(1,2.3,3.4,2.3,'accent',3);g.texto(3.4,2.3,'onda','accent',15,10,5);
}
// pulso viajando numa corda com régua
function pul(x,c){return 1.4*Math.exp(-(x-c)*(x-c)/.5)}
function figPulso(g,tfix){
  var t=tfix==null?g.st.v.t:tfix,c=1+2*t,f=function(x){return pul(x,c)},i;
  g.curva(f,'ink',3,0,11);
  for(i=0;i<=11;i++){g.linha([[i,-1.05],[i,-1.3]],'muted',1.5);if(i%2===1)g.texto(i,-1.3,i+' m','muted',12,-10,17)}
  g.linha([[0,-1.05],[11,-1.05]],'muted',1.5);
  g.ponto(5,f(5),'grad');g.texto(5,f(5),'P','grad',15,-5,-14);
  g.ponto(11,f(11),'div');g.texto(11,f(11),'boia','div',14,-16,-15);
  if(c>1.6&&c<10.2)g.texto(c,1.4,'energia','accent',14,-27,-12);
  if(tfix!=null){g.linha([[1,-.6],[1,2]],'accent',1.5,[4,4]);g.texto(1,2,'saiu daqui em t = 0','accent',13,6,4);
    g.texto(11,2.5,'chegou em t = 5 s','div',13,-118,0)}
}
// comparação transversal (em cima) e longitudinal (embaixo)
function figLT(g,qual){
  var t=g.st.t,i,x,d,h=15,cor;
  g.seta(4.2,3.7,7.2,3.7,'accent',3);g.texto(7.2,3.7,'propagação','accent',14,10,5);
  if(qual!=='L'){
    g.linha([[6,1.1],[6,2.9]],'grad',1.5,[3,4]);
    for(i=0;i<=30;i++){x=i*.4;d=.75*Math.sin(K*x-W*t);cor=i===h?'grad':'ink';g.circ(x,2+d,i===h?6:3.5,cor,null,cor)}
    g.texto(.1,.55,'corda: cada ponto vibra para cima e para baixo','ink',14);
  }
  if(qual!=='T'){
    var yb=qual==='L'?0:-2;
    for(i=0;i<=30;i++){x=i*.4;d=.36*Math.sin(K*x-W*t);cor=i===h?'grad':'ink';g.linha([[x+d,yb-.6],[x+d,yb+.6]],cor,i===h?5:2)}
    g.linha([[5.55,yb+.95],[6.45,yb+.95]],'grad',1.5,[3,4]);
    g.texto(.1,yb-1.25,'mola: cada espira vibra para frente e para trás','ink',14);
  }
}
// fonte dentro de um pote, luz e som saindo
function figPote(g){
  var a=g.st.v.ar/100,t=g.st.t,c=g.c,x,xb;
  c.fillStyle=g.T.accent;c.globalAlpha=.16*a;c.fillRect(g.X(.5),g.Y(2.5),g.X(8.2)-g.X(.5),g.Y(-2.5)-g.Y(2.5));c.globalAlpha=1;
  g.linha([[.5,-2.5],[.5,2.5],[8.2,2.5],[8.2,-2.5],[.5,-2.5]],'muted',2.5);
  g.texto(.7,2.5,'pote: ar '+fmt(g.st.v.ar,0)+'%','muted',14,4,20);
  g.curva(function(x){return 1.1+.38*Math.sin(2*PI*x/.9-2*PI*1.4*t)},'grad',2.5,2.3,10.8);
  g.texto(8.5,1.9,'luz','grad',15,4,0);
  for(x=2.4;x<=10.81;x+=.2){
    xb=x+.11*a*Math.sin(2*PI*x/2.4-2*PI*t);
    c.globalAlpha=x<8.2?a:1;g.linha([[xb,-1.7],[xb,-.6]],x<8.2?'ink':'muted',2);c.globalAlpha=1}
  g.texto(8.5,-2.1,a>0?'som':'silêncio',a>0?'ink':'bad',15,4,0);
  g.circ(1.5,0,13,'ink',null,'surface');g.texto(1.5,0,'fonte','ink',13,-17,34);
  g.circ(11.4,0,9,'div',null,'div');g.texto(11.4,0,'você','div',13,-15,30);
}
// campo E oscilando perpendicular à propagação
function figE(g){
  var t=g.st.t,x,v,f=function(x){return 1.5*Math.sin(K*x-W*t)};
  g.linha([[0,0],[12,0]],'muted',1.5);
  g.curva(f,'grad',1.5);
  for(x=.5;x<12;x+=.5){v=f(x);if(Math.abs(v)>.2)g.seta(x,0,x,v,'grad',2)}
  g.seta(4.5,2.5,7.5,2.5,'accent',3);g.texto(7.5,2.5,'propagação','accent',14,10,5);
  g.texto(.3,-2.4,'campo elétrico E','grad',15);
}
var J1=[0,12,-3,3];

Licao({
titulo:'Natureza e propagação das ondas',cor:'accent',proxima:'02-fenomenos.html',
passos:[
{tipo:'ver',
 fala:'Uma onda passa por uma corda. <small>Siga só o ponto laranja com os olhos.</small>',
 fig:{jan:J1,asp:1.6,eixos:false,anima:true,extra:function(g){corda(g,false)}}},

{tipo:'escolha',
 fala:'Depois de a onda passar por 10 s, onde está o ponto laranja?',
 fig:{jan:J1,asp:1.6,eixos:false,anima:true,extra:function(g){corda(g,g.st.fim)}},
 opcoes:['Foi embora para a direita, junto com a onda','No mesmo lugar da corda, só subiu e desceu','Foi um pouco para a esquerda'],certa:1,
 porque:'O desenho da onda anda para a direita, mas cada pedaço de corda fica onde está. Quem viaja é a energia, não a corda.'},

{tipo:'meta',
 fala:'Avance o tempo até a boia do fim da corda subir.',
 fig:{jan:[0,12,-2,3],asp:1.6,eixos:false,
  controles:[{k:'t',rot:'tempo',min:0,max:5,passo:.5,v:0,d:1,un:' s'}],
  extra:function(g){figPulso(g)},
  leitura:function(st){return[['pulso em x',fmt(1+2*st.v.t,1)+' m'],['P andou para o lado',fmt(0,1)+' m'],['altura da boia',fmt(pul(11,1+2*st.v.t),2)]]}},
 meta:function(st){return st.v.t>=5},
 porque:'A boia subiu: chegou energia lá no fim. O ponto P deslocou 0 m para o lado: nenhuma matéria viajou.',
 guarda:{nome:'O que é onda',tex:'$$\\text{energia: sim}\\qquad\\text{matéria: não}$$',nota:'Distúrbio que se propaga transportando energia de um ponto a outro sem transportar matéria.'}},

{tipo:'numero',
 dado:'O pulso sai de $x=1$ m em $t=0$ e chega em $x=11$ m em $t=5$ s.',
 fala:'Qual a velocidade do pulso?',
 fig:{jan:[0,12,-2,3],asp:1.6,eixos:false,extra:function(g){figPulso(g,5)}},
 resposta:2,un:'m/s',
 porque:'A onda se propaga com velocidade definida: distância percorrida dividida pelo tempo.',
 conta:'$$v=\\frac{\\Delta x}{\\Delta t}=\\frac{\\overbrace{11-1}^{10\\ \\text{m}}}{5\\ \\text{s}}=2\\ \\text{m/s}$$'},

{tipo:'escolha',
 fala:'Complete: uma onda transporta...',g2:true,
 fig:{jan:J1,asp:1.6,eixos:false,anima:true,extra:function(g){corda(g,true)}},
 opcoes:['matéria sem energia','energia e matéria','energia sem matéria','nem energia nem matéria'],certa:2,
 porque:'É a definição dos slides: distúrbio que transporta energia de um ponto a outro sem transportar matéria.'},

{tipo:'ver',
 fala:'Duas ondas indo para a direita. <small>Compare como vibra o pedaço laranja em cada uma.</small>',
 fig:{jan:[0,12,-4,4.3],asp:1.45,eixos:false,anima:true,extra:function(g){figLT(g)}}},

{tipo:'escolha',
 fala:'Na mola, a espira laranja vibra em que direção?',
 fig:{jan:[0,12,-4,4.3],asp:1.45,eixos:false,anima:true,extra:function(g){figLT(g,'L');
   if(g.st.fim){g.seta(5.5,1.5,6.5,1.5,'grad',2.5);g.seta(6.5,1.5,5.5,1.5,'grad',2.5);g.texto(6.5,1.5,'vibração','grad',14,10,5)}}},
 opcoes:['Na mesma direção em que a onda anda','Perpendicular à direção em que a onda anda','Ela não vibra, só a onda se move'],certa:0,
 porque:'Vibração na mesma direção da propagação: onda longitudinal. Na corda a vibração é perpendicular: onda transversal.',
 guarda:{nome:'Transversal e longitudinal',tex:'$$\\text{transversal: }\\perp\\qquad\\text{longitudinal: }\\parallel$$',nota:'Transversal: vibração perpendicular à propagação (corda). Longitudinal: vibração na mesma direção da propagação (som, mola).'}},

{tipo:'escolha',
 dado:'O alto-falante empurra e puxa o ar para frente e para trás. O som viaja para frente.',
 fala:'O som no ar é uma onda...',g2:true,
 fig:{jan:[0,12,-4,4.3],asp:1.45,eixos:false,anima:true,extra:function(g){figLT(g,'L')}},
 opcoes:['transversal','longitudinal'],certa:1,
 porque:'O ar comprime e expande na mesma direção em que o som anda, como as espiras da mola.'},

{tipo:'escolha',
 dado:'Você balança a ponta de uma corda esticada para cima e para baixo. A onda corre ao longo da corda.',
 fala:'A onda na corda é...',g2:true,
 fig:{jan:[0,12,-4,4.3],asp:1.45,eixos:false,anima:true,extra:function(g){figLT(g,'T')}},
 opcoes:['transversal','longitudinal'],certa:0,
 porque:'A vibração (vertical) é perpendicular à propagação (horizontal).'},

{tipo:'meta',
 fala:'Uma fonte emite luz e som dentro de um pote. Tire todo o ar do pote.',
 fig:{jan:J1,asp:1.6,eixos:false,anima:true,
  controles:[{k:'ar',rot:'ar no pote',min:0,max:100,passo:10,v:100,un:'%'}],
  extra:figPote,
  leitura:function(st){return[['som que chega',fmt(st.v.ar,0)+'%'],['luz que chega','100%']]}},
 meta:function(st){return st.v.ar<=0},
 porque:'Sem ar o som não tem em que se apoiar e some. A luz continua chegando: ela não precisa de meio.',
 guarda:{nome:'Mecânica e eletromagnética',tex:'$$\\text{mecânica: precisa de meio}$$$$\\text{EM: propaga no vácuo}$$',nota:'Mecânicas (Leis de Newton): corda, mar, som. Eletromagnéticas (campos $\\vec E$ e $\\vec B$ oscilantes): luz, micro-ondas, rádio, raios X.'}},

{tipo:'escolha',
 fala:'Qual destas é uma onda mecânica?',g2:true,
 fig:{jan:J1,asp:1.6,eixos:false,anima:true,controles:[{k:'ar',rot:'ar no pote',min:0,max:100,passo:10,v:60,un:'%'}],extra:figPote},
 opcoes:['Luz visível','Micro-ondas','Raios X','Ondas do mar'],certa:3,
 porque:'Ondas do mar precisam da água para existir. As outras três são eletromagnéticas e atravessam o vácuo.'},

{tipo:'escolha',
 fala:'Ondas mecânicas são governadas por quais leis?',
 fig:{jan:[0,12,-2,3],asp:1.6,eixos:false,controles:[{k:'t',rot:'tempo',min:0,max:5,passo:.5,v:2,d:1,un:' s'}],extra:function(g){figPulso(g)}},
 opcoes:['Leis de Newton, e só existem em meios materiais','Campos elétricos e magnéticos oscilantes','Leis de Newton, e também existem no vácuo'],certa:0,
 porque:'Cada pedaço do meio puxa o vizinho (força e aceleração, Newton). Sem meio não há quem puxar.'},

{tipo:'escolha',
 fala:'De que é feita uma onda eletromagnética?',
 fig:{jan:J1,asp:1.6,eixos:false,anima:true,extra:figE},
 opcoes:['De partículas do ar vibrando','Da combinação de campos elétricos e magnéticos oscilantes','De elétrons viajando de um ponto a outro'],certa:1,
 porque:'Campos não precisam de matéria para existir, por isso a onda eletromagnética não precisa de meio.'},

{tipo:'escolha',
 dado:'Os slides listam três tipos: mecânicas, eletromagnéticas e ondas de matéria.',
 fala:'As ondas de matéria estão associadas a quê?',
 opcoes:['A cordas e molas','À luz e ao rádio','A elétrons, prótons e outras partículas elementares'],certa:2,
 porque:'É o terceiro tipo da lista dos slides. Basta reconhecer o nome e a associação com partículas elementares.',
 guarda:{nome:'Três tipos de onda',tex:'$$\\text{mecânicas}\\quad\\text{EM}\\quad\\text{de matéria}$$',nota:'Ondas de matéria: associadas a elétrons, prótons e outras partículas elementares.'}},

{tipo:'escolha',
 dado:'Numa onda eletromagnética o campo $\\vec E$ oscila para cima e para baixo enquanto a onda avança para a direita.',
 fala:'A onda eletromagnética é...',g2:true,
 fig:{jan:J1,asp:1.6,eixos:false,anima:true,extra:figE},
 opcoes:['longitudinal','transversal'],certa:1,
 porque:'A oscilação dos campos é perpendicular à direção de propagação.'},

{tipo:'escolha',rot:'Na prova · aplicação aos projetos (slides)',
 dado:'Uma máquina vibra e faz o chão tremer. Um sensor mede a vibração e envia o dado por rádio para a nuvem.',
 fala:'Classifique a vibração do chão e o sinal de rádio.',
 opcoes:['As duas são mecânicas','Vibração: mecânica. Rádio: eletromagnética','Vibração: eletromagnética. Rádio: mecânica','As duas são eletromagnéticas'],certa:1,
 porque:'A vibração precisa do chão (meio material). O rádio é campo elétrico e magnético oscilando e não precisa de meio.'},

{tipo:'escolha',rot:'Na prova',
 dado:'Uma rolha boia num lago. Ondas passam por ela em direção à margem.',
 fala:'O que acontece com a rolha?',
 fig:{jan:J1,asp:1.6,eixos:false,anima:true,extra:function(g){corda(g,g.st.fim)}},
 opcoes:['É levada até a margem pela onda','Sobe e desce quase no mesmo lugar','Afunda, porque a onda tira energia dela'],certa:1,
 porque:'A onda entrega energia (a rolha se mexe) mas não carrega matéria (a rolha não viaja).'},

{tipo:'escolha',rot:'Sem olhar o caderno',
 fala:'Numa onda transversal, a vibração é...',
 opcoes:['na mesma direção da propagação','perpendicular à direção da propagação','sempre na vertical'],certa:1,
 porque:'Transversal: perpendicular. Longitudinal: mesma direção. "Vertical" só vale para a corda do desenho.'},

{tipo:'escolha',rot:'Sem olhar o caderno',
 fala:'Qual destas ondas chega até nós vinda do Sol, atravessando o vácuo do espaço?',g2:true,
 opcoes:['Som','Onda sísmica','Luz','Onda em uma corda'],certa:2,
 porque:'Só a onda eletromagnética se propaga sem meio. Som, sísmica e corda são mecânicas.'},

{tipo:'escolha',rot:'Sem olhar o caderno',
 fala:'Qual par está correto?',
 opcoes:['Som: mecânica e longitudinal','Som: eletromagnética e transversal','Luz: mecânica e transversal','Luz: eletromagnética e longitudinal'],certa:0,
 porque:'Som precisa de meio e comprime o ar na direção em que anda. Luz é eletromagnética e transversal.'},

{tipo:'escolha',rot:'Sem olhar o caderno',
 fala:'Uma onda sonora vai de um alto-falante até o seu ouvido. O que viajou de lá até aqui?',
 opcoes:['O ar que estava perto do alto-falante','Energia','Energia e o ar junto'],certa:1,
 porque:'O ar só vibra em torno da posição de equilíbrio. O que atravessa a sala é a energia.'}
]});
})();

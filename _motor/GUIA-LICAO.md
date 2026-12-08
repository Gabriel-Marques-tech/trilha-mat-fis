# Como escrever uma lição para o motor

Aluno: prova no papel em 3 dias (45 min, sem consulta, sem calculadora, cerca de 8 questões). Ele rejeitou páginas de leitura ("texto sobre texto"). Quer formato tipo Duolingo/Brilliant: uma tela, uma ideia, uma ação. Quer saber DE ONDE VEM cada fórmula, não só decorar.

## Arquivos

- Motor (NÃO edite, é compartilhado): `_motor/player.js`, `_motor/player.css`. A API completa está no comentário do topo de `player.js`. Leia inteiro.
- Exemplo aprovado pelo aluno: `sem04-campos-vetoriais/01-gradiente.js`. Leia inteiro e copie o estilo.
- Cada lição é um arquivo `NN-nome.js` na pasta da semana, embrulhado em IIFE, chamando `Licao({titulo, cor, proxima, passos})`.
- Gerar HTML: `_motor/build.sh <pasta>/NN-nome.js` (sem `--open`). Sai `NN-nome.html` ao lado.
- `proxima:'NN-seguinte.html'` encadeia as lições da semana. A última da semana não tem `proxima`.
- `cor`: um de `grad` (âmbar), `div` (ciano), `rot` (violeta), `accent` (azul). Varie entre as lições da semana.

## Formato de uma lição

15 a 20 telas, cerca de 8 minutos. Sequência que funcionou:

1. **Concreto primeiro** (`ver`, `meta`): o aluno mexe numa figura e vê números mudarem. Sem fórmula ainda.
2. **Preveja** (`escolha`): pergunta antes de ensinar. Coloque como alternativa errada o engano que todo mundo comete, e explique no `porque` por que ele engana.
3. **De onde vem**: SEMPRE em duas telas. Primeiro uma tela interativa com NÚMEROS (sliders, leitura ao vivo) que faz o aluno executar a ideia. Depois uma `deducao` que escreve em símbolos o que ele acabou de fazer, linha a linha, cada linha com o motivo. A primeira linha da dedução deve usar os mesmos números da tela anterior.
4. **Teste a dedução** (`meta`): o aluno confirma a fórmula mexendo na figura (achar o máximo, o zero, o ponto de equilíbrio).
5. **Na prova**: atividades resolvidas dos slides, quebradas em passos, uma decisão por tela. Coloque o número da atividade em `rot` (ex.: `rot:'Na prova · Atividade 3 dos slides'`). Crie questões próprias para cobrir o que os slides não resolvem.
6. **Sem olhar o caderno**: 3 ou 4 telas finais de pura recuperação (`numero` e `escolha`), sem figura de apoio que entregue a resposta.

## Regras duras (cada uma veio de reclamação do aluno)

- **Toda tela é autossuficiente.** Se a tela usa uma função, valores ou um circuito, eles aparecem em `dado` NAQUELA tela. Nunca dependa da tela anterior.
- **Toda questão de cálculo tem `conta`**: a conta completa, termo a termo, em `$$...$$`. Use `\underbrace{termo}_{resultado}` para mostrar o que cada pedaço virou. `porque` fica com uma frase curta de motivo, a conta vai em `conta`.
- **Nada de frase vaga.** "Um passo qualquer mistura os dois" foi rejeitada. Diga com números: "Passo torto = um pedaço em x + um pedaço em y".
- **`fala` é UMA frase curta.** Complemento curto opcional em `<small>`. Se precisar de mais texto, divida em duas telas.
- **Figura em quase toda tela**, inclusive nas questões de prova quando houver algo para desenhar. Rótulos dentro da figura (`g.texto`), não em legenda separada.
- **`guarda.tex` é só a fórmula, curta.** Palavras vão em `guarda.nota`. Fórmula longa estoura o cartão do caderno.
- **TeX**: não use `\;` (renderiza como ponto e vírgula). Use `\,`, `\quad` ou `\qquad`. Dentro de string JS toda barra é dupla (`'\\frac{a}{b}'`). Em HTML escreva `&lt;` e `&gt;`.
- **Contas viáveis à mão.** Números redondos. Decimal com vírgula no texto.
- **Prosa**: português do Brasil, sem ponto e vírgula, sem travessão (use vírgula, parênteses ou dois-pontos). Nenhuma menção a IA ou autoria automática.
- Achou erro de digitação nos slides? Use o valor correto e relate.

## Figuras fora do plano xy (circuitos, ondas, gráficos, séries)

Use `fig:{jan:[x0,x1,y0,y1], asp:1.4, eixos:false, extra:function(g){...}}` e desenhe com `g.linha`, `g.seta`, `g.curva`, `g.ponto`, `g.texto`, `g.circ`. Para algo que esses não cobrem, use `g.c` (contexto 2D cru) com `g.X(x)`, `g.Y(y)` para converter coordenadas e `g.T.<token>` para cores. Animação: `anima:true` e leia `g.st.t` (segundos). Sliders: `controles`, valor em `g.st.v.<k>`. Revele a resposta na figura com `g.st.fim` (passo resolvido) e `g.st.ok` (acertou). Em `deducao`, `g.st.n` é o número de linhas já mostradas: faça a figura acompanhar a dedução.

Coloque funções de desenho reutilizáveis (resistor, fonte, capacitor, eixo de gráfico) no topo do arquivo da lição.

## Verificação obrigatória

1. `node --check` em cada `.js`.
2. Confira TODOS os números (respostas, `conta`, limiares de `meta`) com um script node ou python. Para cada `meta`, confirme que o objetivo é atingível com o passo do slider.
3. Gere o HTML e tire screenshots no Firefox (o aluno usa navegador baseado em Firefox, e já houve bug que só aparecia nele):
   ```bash
   P=$(mktemp -d); firefox --headless --no-remote --profile "$P" --window-size=1920,1080 --screenshot /caminho/saida.png "file:///caminho/NN-nome.html#7"
   ```
   `#N` abre direto na tela N, `#fim` abre a tela final com o caderno. Abra as imagens com a ferramenta Read e OLHE: texto estourando, fórmula que não renderizou, rótulo em cima de rótulo, figura vazia. Confira pelo menos 6 telas por lição (incluindo toda `deducao`, toda figura customizada e o `#fim`). Salve screenshots no diretório temporário, não na pasta de estudo.
4. Não deixe outros arquivos na pasta da semana além dos `.js` e `.html` das lições.

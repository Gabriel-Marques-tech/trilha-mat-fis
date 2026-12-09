# Trilha de Matemática e Física

Trilha de estudo no estilo passo a passo: uma ideia por tela, figura interativa, pergunta antes da resposta e de onde vem cada fórmula.

**Abrir: https://trilha-mat-fis.vercel.app**

Se te ajudou, deixa uma ⭐ no repositório. É o que faz ele chegar em mais gente.

## O que tem

22 lições, 444 telas, na ordem do módulo:

| Semana | Tema |
|---|---|
| 3 | Resistores e capacitores (Kirchhoff, redes resistivas, capacitores) |
| 4 | Campos vetoriais (gradiente, divergente, rotacional, campos conservativos) |
| 5 | Campo elétrico (Coulomb, superposição, potencial, energia e trabalho) |
| 6 | Derivada direcional (gradiente, pontos estacionários, taxas extremas) |
| 7 | Ondas eletromagnéticas (propagação, fenômenos, descrição matemática) |
| 8 | Séries (somas parciais, geométrica, potências, Taylor e Maclaurin) |

## Como usar

- Não precisa de conta. O progresso fica salvo no próprio navegador, cada pessoa tem o seu.
- **Pontos fracos**: as telas que você errou ficam listadas na lateral, com um botão para treinar só elas.
- **Simulados**: um por semana (10 questões) e um geral (12 questões, 2 de cada semana, misturadas). As questões são inéditas (não repetem as das lições) e os números são sorteados a cada tentativa. No fim mostram qual matéria rever.
- **Caderno geral**: todas as fórmulas coletadas, por semana, para revisar na véspera.

## Rodar local

Site estático, sem dependências. As lições são os arquivos `semNN-*/NN-*.js`.

```bash
node _motor/build-indice.js   # gera os HTML das lições e o index.html
```

Depois é só abrir `index.html`. Para escrever uma lição nova, veja `_motor/GUIA-LICAO.md`.

## Aviso

Material de estudo feito por aluno, não oficial. Achou erro? Abre uma issue.

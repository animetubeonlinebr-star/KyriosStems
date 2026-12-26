# EVT-0006 — Rotina de testes e processo de equipe

- Data: 2026-12-26
- Responsável: responsável do projeto + agente OpenHands
- Tarefa relacionada: `TASK-0005`
- Componentes afetados: `teste/teste.md` (novo, em `main`); `MEMORIA-PROJETO/`
  (requisitos de processo, `PROC-0006`, `PROC-0007`, `ADR-0010`)
- Estado: RESOLVIDO

## Contexto

O responsável definiu requisitos gerais de processo: memória atualizada a cada
etapa e a cada push, branch `memoria` exclusiva para memória, onboarding sempre
pela memória, rotina completa de testes em `teste/teste.md` com atualização a
cada erro ou resultado inesperado, e uma rotina de processos que simule uma
equipe de desenvolvimento completa (a partir de um `equipe.md` citado na ordem).

## Acontecimento

1. O arquivo `equipe.md` **não foi encontrado** no repositório nem no ambiente
   (`PEND-09`); a rotina de equipe foi derivada do SMPP e registrada em
   `PROC-0007`.
2. `teste/teste.md` foi criado em `main` (commit `c5a19e5`) com pré-condições,
   testes automatizados, 16 cenários funcionais, 6 não funcionais, protocolo de
   atualização e critérios de saída.
3. O **ciclo 1** foi executado de verdade no navegador (não apenas lido no
   código): catálogo, busca com e sem acento, filtros, estado sem resultado,
   página da música, agrupamento por DAW, recusa de download em modo demo,
   música inexistente e biblioteca vazia (por fixture).
4. Três defeitos novos foram encontrados e registrados: `BUG-0007`, `BUG-0008`,
   `BUG-0009`; `BUG-0001` deixou de ser "por inspeção" e passou a "reproduzido".

## Resultado observado

- `npm run check` verde (21 módulos, 134 classes, 2 páginas).
- Sintaxe dos 21 módulos: nenhum erro.
- 13 cenários PASSOU (1 com ressalva), 1 FALHOU (`TM-08`), 2 BLOQUEADO
  (dependem de `PEND-01`).
- Resultado inesperado: o toast de erro do download não é capturável por leitura
  de DOM (é transitório) — o cenário foi ajustado para exigir captura de tela
  (`TST-P01`).

## Impacto

- `REQ-0301`…`REQ-0306` (processo), `ADR-0010` (separação `main` × `memoria`),
  `PROC-0006` (ciclo de teste), `PROC-0007` (equipe), `TEST-0002` (evidência).
- `PROJECT_STATE.md` passa a citar `main @ c5a19e5`.

## Evidências

`teste/teste.md` (seções 5, 8, 9, 10) no commit `c5a19e5`; `TEST-0002`;
`09_EVIDENCIAS/conversas/` (contexto da etapa anterior).

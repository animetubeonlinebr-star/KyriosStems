# EVT-0007 — README passa a informar memória e testes

- Data: 2026-12-26
- Responsável: responsável do projeto + agente OpenHands
- Tarefa relacionada: `TASK-0006`
- Componentes afetados: `README.md` e `AGENTS.md` (branch `main`), `teste/teste.md`
- Estado: RESOLVIDO

## Contexto

A memória e a rotina de testes existiam, mas quem abria o repositório em `main`
não tinha como saber: o `README.md` falava só de produto e configuração do Drive.
Na prática, o conhecimento continuava dependendo de conversa — exatamente o que a
memória deveria eliminar.

## Acontecimento

1. O `README.md` ganhou a seção "Memória e testes", com tabela de artefato ×
   local × utilidade e instruções de consulta.
2. O `AGENTS.md` de `main` recebeu o mesmo mapa em versão curta.
3. A rotina de testes ganhou `TA-05` (portão de documentação, automatizado) e
   `TM-17` (cenário de descoberta), e o **ciclo 2** foi registrado.
4. Resultado inesperado: `git fetch origin memoria` não cria `origin/memoria`
   neste clone raso (o refspec mapeia só `main`). O comando do portão e a
   instrução do README passaram a usar refspec explícito.

## Resultado observado

- `TA-05` PASSOU (README e AGENTS citam memória e testes; arquivos citados
  existem em `origin/memoria`).
- `TM-17` PASSOU.
- `npm run check` verde; código de aplicação inalterado.

## Impacto

`README.md`, `AGENTS.md` e `teste/teste.md` em `main @ 419ef3d`; `REQ-0307`,
`TEST-0003` e `TASK-0006` na memória.

## Evidências

`TEST-0003`; `teste/teste.md` v4, seção 8 (ciclo 2).

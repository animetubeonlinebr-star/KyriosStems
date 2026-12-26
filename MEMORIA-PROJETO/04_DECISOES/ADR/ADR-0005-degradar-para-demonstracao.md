# ADR-0005 — Degradar para biblioteca de demonstração, com aviso obrigatório

- Status: ACEITA
- Data: anterior a 2026-12-07
- Responsável: responsável do projeto (`PEND-06`)
- Substitui: —
- Substituída por: —

## Contexto

Sem configuração ou com rede instável, o catálogo ficaria vazio ou travado. Uma
tela vazia não distingue "biblioteca vazia" de "falha".

## Alternativas

1. Tela de erro bloqueante.
2. Catálogo vazio.
3. Dados de exemplo acompanhados de aviso explícito.

## Decisão

O repositório devolve a biblioteca de demonstração **junto com o erro ou a marca
de não configurado**, e a interface é obrigada a avisar (`renderNotices`). Dois
avisos distintos: "não configurada" e "falhou".

## Justificativa

Permite explorar a interface sem Drive configurado, desde que ninguém confunda
exemplo com biblioteca real.

## Consequências

- Positivas: primeira execução útil; modo de demonstração para avaliar o layout.
- Negativas: risco real de o aviso ser removido em uma refatoração — por isso
  está registrado como requisito (`REQ-0007`).

## Evidência

`js/repositories/drive-repository.js` (`fetchLibrary`), `js/pages/catalog.js:111`,
`js/pages/song.js:68`, `AGENTS.md` (armadilhas conhecidas).

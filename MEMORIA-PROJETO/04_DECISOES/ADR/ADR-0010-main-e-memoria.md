# ADR-0010 — `main` guarda produto e testes; `memoria` guarda a memória

- Status: ACEITA
- Data: 2026-12-26
- Responsável: responsável do projeto (ordem direta)
- Substitui: memória vivendo só em conversa e em `AGENTS.md`/`README.md`
- Substituída por: —

## Contexto

A memória estava sendo construída na branch `memoria`, mas o projeto passou a ter
também uma rotina de testes que precisa acompanhar o código — e teste de produto
não é memória.

## Alternativas

1. Tudo em `main` (memória junto do produto).
2. Memória em `memoria`, produto e testes em `main` (escolhida).
3. Memória em repositório separado.

## Decisão

Opção 2. A branch `memoria` carrega `MEMORIA-PROJETO/`, `memoria.md` e o
verificador `tests/check-memoria.js` (+ script `check:memoria` e o ponteiro em
`AGENTS.md`). Todo o resto — aplicação, testes de produto e `teste/teste.md` —
vive em `main`.

## Justificativa

- O teste de produto precisa rodar no CI de publicação, que observa `main`.
- A memória precisa de histórico próprio, sem poluir o diff do produto.
- Separação permite ler a memória sem baixar o produto e vice-versa.

## Consequências

- Positivas: CI de `main` não é afetado por documento de memória; histórico de
  memória fica linear e legível.
- Negativas: dois ramos para manter em sincronia; um push em `main` exige um push
  em `memoria` (`REQ-0304`).
- Risco: memória atrasada em relação ao produto — mitigado por
  `PROJECT_STATE.md` citar o commit verificado e por `REQ-0301`.

## Evidência

`git log` das duas branches; `teste/teste.md` (main) × `MEMORIA-PROJETO/`
(memoria); ordem do responsável registrada em `EVT-0006`.

# REQ-0302 — A branch `memoria` é exclusiva para memória

- Status: APROVADO (ordem direta do responsável, 2026-12-26)
- Prioridade: essencial
- Origem: instrução do responsável em 2026-12-26
- Relacionados: `ADR-0010`, `REQ-0305`

## Descrição

Nenhum arquivo de produto (HTML, CSS, JS, testes de produto) é commitado na
branch `memoria`; nenhum documento de memória é commitado em `main`. A branch
`memoria` carrega `MEMORIA-PROJETO/`, `memoria.md` e o verificador
`tests/check-memoria.js` com o script `check:memoria`.

## Critérios de aceitação

1. `git diff --name-only main...memoria` contém apenas memória, a norma e o
   verificador (mais o ponteiro em `AGENTS.md` e o script em `package.json`).
2. Nenhuma alteração de comportamento do produto nasce na branch `memoria`.

## Evidência

`git diff --stat main...memoria` em 2026-12-26.

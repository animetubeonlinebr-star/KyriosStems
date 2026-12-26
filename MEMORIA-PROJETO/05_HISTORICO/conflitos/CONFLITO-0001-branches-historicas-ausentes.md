# CONFLITO-0001 — Branches históricas citadas não aparecem no remoto

- Status: ABERTO
- Registrado em: 2026-12-26
- Fontes: `AGENTS.md` × remoto git
- Relacionados: `EVT-0001`, `EVT-0002`, `PEND-03`

## Fonte A

`AGENTS.md`, seção "Histórico": existem duas arquiteturas preservadas nas
branches `backend-aiven-drive-legacy` (backend Node + Aiven) e
`arquitetura-estatica-drive` (PR #2, Firebase + OAuth).

## Fonte B

`git branch -r` em 2026-12-26: apenas `origin/main`. O clone é raso
(`git rev-parse --is-shallow-repository` = `true`), com um único commit visível
(`4625831`).

## Divergência

A documentação afirma que as branches existem; a observação não as encontra.

## Impacto

- Não é possível consultar a arquitetura anterior nem o PR #2 a partir deste
  clone.
- `EVT-0001`/`EVT-0002` e `ADR-0001` ficam sem verificação direta.

## Situação

ABERTO. Duas explicações possíveis: (a) as branches foram apagadas; (b) o clone
raso não as trouxe. Nenhuma foi confirmada.

## Como resolver

No repositório real: `git ls-remote --heads origin` (não depende de clone raso).
Se existirem, trocar o clone por completo; se não, corrigir `AGENTS.md`.

## Evidência

`git branch -r` e `git rev-parse --is-shallow-repository`, 2026-12-26.

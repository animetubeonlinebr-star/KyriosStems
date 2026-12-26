# REQ-0304 — A memória é atualizada a cada push

- Status: APROVADO (ordem direta do responsável, 2026-12-26)
- Prioridade: essencial
- Origem: instrução do responsável em 2026-12-26
- Relacionados: `REQ-0301`, `REQ-0305`

## Descrição

Todo push em `main` (produto/testes) tem push correspondente na branch `memoria`
descrevendo o que mudou: commit de referência, arquivos afetados, requisitos e
testes tocados, e pendências abertas ou fechadas.

## Critérios de aceitação

1. `PROJECT_STATE.md` cita o commit de `main` verificado.
2. `CHANGELOG.md` registra a alteração com data e motivo.
3. Nenhum push em `main` fica sem registro na memória.

## Evidência

`CHANGELOG.md` (2026-12-26: ciclo de testes, commit `c5a19e5`).

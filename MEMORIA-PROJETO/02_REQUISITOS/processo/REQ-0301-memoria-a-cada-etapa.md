# REQ-0301 — A memória é atualizada a cada etapa

- Status: APROVADO (ordem direta do responsável, 2026-12-26)
- Prioridade: essencial
- Origem: instrução do responsável em 2026-12-26; `memoria.md` (SMPP, Fase 5)
- Relacionados: `ADR-0010`, `PROC-0007`

## Descrição

Ao concluir cada etapa de trabalho, a memória na branch `memoria` é atualizada
conforme o SMPP: estado, eventos, problemas, decisões, pendências e
`CHANGELOG.md`.

## Critérios de aceitação

1. Toda etapa termina com commit na branch `memoria`.
2. `PROJECT_STATE.md` reflete o commit real do produto.
3. `npm run check:memoria` verde antes do push.
4. Se a etapa tocou requisito/decisão, existe registro novo — não se reescreve o
   antigo.

## Evidência

`CHANGELOG.md` (entradas datadas) e histórico da branch `memoria`.

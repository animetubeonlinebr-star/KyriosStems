# REQ-0303 — Agente novo e usuário novo partem da memória

- Status: APROVADO (ordem direta do responsável, 2026-12-26)
- Prioridade: essencial
- Origem: instrução do responsável em 2026-12-26; `memoria.md` (Fase 7)
- Relacionados: `REQ-0304`, `08_TRANSMISSAO/`

## Descrição

Antes de executar tarefa, todo agente lê `MEMORIA-PROJETO/AI_HANDOFF.md` na
branch `memoria`; todo usuário novo é orientado pelos documentos de
`08_TRANSMISSAO/`. O contexto não vem de conversa anterior.

## Critérios de aceitação

1. O primeiro passo de qualquer sessão é buscar os dados na branch `memoria`.
2. O diagnóstico de entrada (SMPP, Passo 2.6) cita os documentos lidos.
3. Divergência entre memória e código é registrada, não silenciada.

## Evidência

`AI_HANDOFF.md`, `08_TRANSMISSAO/onboarding-ia.md`.

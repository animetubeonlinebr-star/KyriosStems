# EVT-0005 — Criação da memória persistente do projeto (SMPP)

- Data: 2026-12-26
- Responsável: agente OpenHands (a pedido do responsável do projeto)
- Tarefa relacionada: `TASK-0001`
- Componentes afetados: `MEMORIA-PROJETO/`, `memoria.md`, `package.json`,
  `AGENTS.md`, `tests/check-memoria.js`
- Estado: RESOLVIDO

## Contexto

O projeto dependia de conversas e de dois documentos (`README.md`, `AGENTS.md`)
para transmitir contexto. A conversa de 2026-12-07 foi recuperada e não havia
memória estruturada.

## Acontecimento

Criou-se a branch `memoria` com a especificação SMPP (`memoria.md`) e a memória
inicial: identidade, requisitos, arquitetura, ADRs, histórico, procedimentos,
estado, transmissão, evidências e metadados. Adicionou-se um verificador de
consistência (`npm run check:memoria`).

## Resultado observado

Ver `09_EVIDENCIAS/validacoes/VALIDACAO-0001-memoria-inicial.md` (Passo 1.10) e
`09_EVIDENCIAS/testes/TEST-0001-verificacao-integridade.md`.

## Impacto

Toda IA que entrar no projeto deve começar por `AI_HANDOFF.md`.

## Evidências

Commit da branch `memoria`; `CHANGELOG.md`.

# CHANGELOG da memória

Registra alterações **desta memória** (não do produto; para o produto, o
histórico é o Git do repositório).

## 2026-12-26 — versão 2 (rotina de testes e processo de equipe)

- **Arquivos afetados:** `teste/teste.md` (novo, em `main`, commit `c5a19e5`);
  `MEMORIA-PROJETO/02_REQUISITOS/processo/*`; `ADR-0010`;
  `06_PROCEDIMENTOS/{rotina-de-testes,equipe}.md`; `EVT-0006`; `BUG-0007`…`0009`;
  `TASK-0005`; `TEST-0002`; `07_ESTADO/*`; `PROJECT_STATE.md`; `AI_HANDOFF.md`;
  `INDEX.md`; `08_TRANSMISSAO/*`; `10_METADADOS/*`.
- **Resumo:** requisitos de processo (`REQ-0301`…`REQ-0306`), separação
  `main` × `memoria` (`ADR-0010`), rotina de testes viva com ciclo 1 executado no
  navegador e processo de equipe simulado (`PROC-0007`).
- **Motivo:** ordem do responsável em 2026-12-26 (memória a cada etapa e push,
  testes sempre atualizados, equipe de desenvolvimento simulada).
- **Responsável:** agente OpenHands, a pedido do responsável do projeto.
- **Tarefa:** `TASK-0005`.
- **Validação:** `TEST-0002` (ciclo 1) e `VALIDACAO-0001` (atualizada).
- **Descobertas:** `BUG-0007` (comentário cita `docs/storage.md` inexistente),
  `BUG-0008` (biblioteca de exemplo sem tamanho de pacote), `BUG-0009` (título
  "Sessões" no erro de música inexistente). `BUG-0001` reproduzido em fixture.
- **Pendências novas:** `PEND-09` (`equipe.md` não fornecido), `PEND-10`
  (automação de navegador).
- **Não alterado:** nenhuma linha de produto; a etapa foi de processo e teste.
- **Fechamento:** o push de `main` disparou o workflow "Deploy to GitHub Pages";
  `verify` e deploy passaram (run `52009465155`, 31 s), registrado como `TA-04`
  PASSOU em `teste/teste.md` v3 (commit `2a9c373`).

## 2026-12-26 — versão 1 (criação)

- **Arquivos afetados:** `memoria.md`; `MEMORIA-PROJETO/**`; `tests/check-memoria.js`;
  `package.json` (script `check:memoria`); `AGENTS.md` (ponteiro).
- **Resumo:** memória inicial completa (identidade, requisitos, arquitetura,
  9 ADRs, histórico, procedimentos, estado, transmissão, evidências, metadados).
- **Motivo:** o projeto dependia de conversas; a conversa de 2026-12-07 foi
  recuperada e precisava virar fonte externa, versionada e independente de modelo
  (SMPP).
- **Responsável:** agente OpenHands, a pedido do responsável do projeto.
- **Tarefa:** `TASK-0001`.
- **Validação:** `VALIDACAO-0001` (Passo 1.10) e `TEST-0001`.
- **Descobertas registradas nesta versão:** `BUG-0001`…`BUG-0006`,
  `CONFLITO-0001`…`CONFLITO-0003`, `PEND-01`…`PEND-08`.
- **Decisões:** nenhuma nova. `ADR-0007` entrou como **PROPOSTA**; `ADR-0008`
  registra as alternativas rejeitadas em 2026-12-07.
- **Estrutura:** acrescentado `05_HISTORICO/conflitos/` (modelo 8.3 do SMPP) à
  estrutura da seção 4, por necessidade de preservar contradições.
- **Exportabilidade (MEM-008):** verificada por clone raso da branch em
  2026-12-26; `npm run check` e `npm run check:memoria` verdes fora do ambiente
  original.
- **Nota operacional:** durante a validação, um `.zip` de evidência dentro de
  `.agent_tmp/` reprovou `npm run check` (origem de `BUG-0005`); o artefato foi
  movido para fora do repositório.

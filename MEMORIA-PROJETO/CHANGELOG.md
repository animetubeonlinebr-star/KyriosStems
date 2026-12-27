# CHANGELOG da memória

Registra alterações **desta memória** (não do produto; para o produto, o
histórico é o Git do repositório).

## 2026-12-26 — versão 3 (README informa memória e testes)

- **Arquivos afetados:** `README.md`, `AGENTS.md` e `teste/teste.md` v4 (`main`,
  commit `419ef3d`); `REQ-0307`; `EVT-0007`; `TASK-0006`; `TEST-0003`; estado,
  índice, changelog e metadados (memoria).
- **Resumo:** seção "Memória e testes" no md principal do projeto, com existência,
  local e utilidade de cada artefato; mapa curto no `AGENTS.md` de `main`; portão
  `TA-05` e cenário `TM-17` na rotina de testes; ciclo 2 registrado.
- **Motivo:** ordem do responsável em 2026-12-26 — quem chega ao projeto precisa
  descobrir a memória e os testes pela documentação, não por conversa.
- **Responsável:** agente OpenHands, a pedido do responsável do projeto.
- **Tarefa:** `TASK-0006`.
- **Validação:** `TEST-0003` (ciclo 2) e `VALIDACAO-0001`.
- **Resultados inesperados:** `git fetch origin memoria` não cria `origin/memoria`
  em clone raso (refspec só mapeia `main`) — comando do portão e instrução do
  README corrigidos; rascunho duplicado da seção do README descartado antes do
  commit.
- **Fechamento:** run `52034797323` ("Deploy to GitHub Pages", 34 s, verify +
  deploy) passou; `TA-04` registrado como PASSOU em `teste/teste.md` v5
  (`main @ 684ecec`), com a hora do run (27/12 00:57 UTC) porque o ciclo começou
  em 26/12.
- **Não alterado:** nenhuma linha de produto; mecanismo de leitura do Drive e
  interface intactos.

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

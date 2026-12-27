# INDEX — mapa da memória

- Memória versão 3 · atualizada em 2026-12-26 · norma: `memoria.md`
- Produto e testes em `main`; memória aqui (`ADR-0010`)
- Fora daqui: `README.md` (produto), `AGENTS.md` (convenções), `js/`, `css/`,
  `tests/`, `exemplo/song.json`

## Comece por

| Documento | Conteúdo |
|---|---|
| `AI_HANDOFF.md` | regras, leitura mínima, verdade atual |
| `PROJECT_STATE.md` | estado real, pendências, próxima atividade |
| `CHANGELOG.md` | o que mudou nesta memória e quando |

## Camadas

### 1. Contexto operacional — `11_CONTEXTO_DE_SESSAO/`

| Arquivo | Conteúdo |
|---|---|
| `tarefa-atual.md` | tarefa em execução, restrições, referências |
| `encerramentos/TASK-0001-encerramento.md` | encerramento da criação da memória |
| `encerramentos/TASK-0005-encerramento.md` | encerramento da rotina de testes e do processo |
| `encerramentos/TASK-0006-encerramento.md` | encerramento do README informando memória e testes |

### 2. Conhecimento consolidado

| Pasta | Conteúdo | Índice próprio |
|---|---|---|
| `01_IDENTIDADE/` | objetivo, escopo, público-alvo, glossário | — |
| `02_REQUISITOS/` | 26 requisitos: funcionais, não funcionais, restrições e processo (`REQ-03xx`) | `02_REQUISITOS/README.md` |
| `03_ARQUITETURA/` | visão geral, componentes, dados/integrações, diagrama e **proposta** de envio | — |
| `04_DECISOES/ADR/` | 10 ADRs (`ADR-0001`…`ADR-0010`) | — |

### 3. Memória histórica — `05_HISTORICO/`

| Pasta | Conteúdo |
|---|---|
| `eventos/` | `EVT-0001`…`EVT-0007` (arquiteturas anteriores, remoção do Firebase, conversa de 2026-12-07, criação da memória, rotina de testes, README informando memória) |
| `problemas/` | `BUG-0001`…`BUG-0009` |
| `solucoes/` | `SOL-0001` (contrato de repositório), `SOL-0002` (verificação estática) |
| `tentativas/` | `TENT-0001` (escrita anônima no Drive: rejeitada) |
| `conflitos/` | `CONFLITO-0001`…`CONFLITO-0003` |

### 4. Memória procedimental — `06_PROCEDIMENTOS/`

`desenvolvimento.md` · `instalacao.md` · `compilacao.md` · `testes.md` ·
`publicacao.md` · `rotina-de-testes.md` · `equipe.md` (`PROC-0001`…`PROC-0007`)

### 5. Integridade e evidências

| Onde | Conteúdo |
|---|---|
| `07_ESTADO/` | `modulos.md`, `tarefas.md` (`TASK-*`), `bugs.md`, `pendencias.md` (`PEND-*`) |
| `09_EVIDENCIAS/testes/` | `TEST-0001` (integridade), `TEST-0002` (ciclo 1) e `TEST-0003` (ciclo 2, documentação) |
| `09_EVIDENCIAS/validacoes/` | `VALIDACAO-0001` (Passo 1.10 do SMPP) |
| `09_EVIDENCIAS/conversas/` | conversa recuperada de 2026-12-07 (histórico, não normativo) |
| `tests/check-memoria.js` | verificador (`npm run check:memoria`) |
| `teste/teste.md` (branch `main`) | rotina completa de testes (`REQ-0305`) |

### 6. Transmissão de conhecimento — `08_TRANSMISSAO/`

`onboarding-ia.md` · `onboarding-usuario.md` · `onboarding-desenvolvedor.md` ·
`visao-gerencial.md`

## Metadados — `10_METADADOS/`

| Arquivo | Conteúdo |
|---|---|
| `manifest.json` | versão da memória, camadas, contagens |
| `schema.json` | campos mínimos de um registro |
| `fontes.json` | inventário e classificação das fontes (`SRC-*`) |

## Identificadores

`REQ` requisito · `ADR` decisão · `EVT` evento · `BUG` problema · `SOL` solução ·
`TENT` tentativa · `CONFLITO` conflito · `PROC` procedimento · `TASK` tarefa ·
`PEND` pendência · `TEST` teste · `VALIDACAO` validação · `EVD` evidência ·
`SRC` fonte · `IDT` identidade · `ARQ` arquitetura · `EST` estado · `TRN`
transmissão.

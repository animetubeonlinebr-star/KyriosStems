# VALIDACAO-0001 — Validação da memória inicial (SMPP, Passo 1.10)

- **Registro:** VALIDACAO-0001
- Status: PASSOU (com lacunas registradas)
- Data: 2026-12-26
- Responsável: agente OpenHands
- Comando: `npm run check:memoria` (`tests/check-memoria.js`)
- Escopo: `MEMORIA-PROJETO/` e `memoria.md`

## Checklist do Passo 1.10

| Item exigido | Como foi verificado | Resultado |
|---|---|---|
| Links e caminhos | verificador de links relativos em 97 documentos | OK |
| Identificadores duplicados | 99 registros declarados, mapa de IDs | OK |
| Registros sem estado | todo registro precisa de `Status:`/`Estado:` ou coluna de status | OK |
| Contradições | 3 conflitos documentados (`CONFLITO-0001`…`0003`) | REGISTRADAS, não resolvidas |
| Requisitos sem origem | todo `REQ` cita `Origem:` (documento, código ou conversa) | OK |
| Afirmações sem evidência | o que não pôde ser verificado está marcado `NÃO VERIFICADO` / `INFORMAÇÃO NÃO ENCONTRADA` | OK |
| Documentação × arquivos reais | inspeção de `js/`, `css/`, HTML e workflow em 2026-12-26 | DIVERGÊNCIAS → `BUG-0001`…`0006` |
| Credenciais na memória | verificação por padrões (API key, chave privada, client secret) | OK |

## Lacunas conhecidas (não resolvidas nesta versão)

1. **Aprovação formal** de identidade/requisitos/ADR: existe apenas aprovação
   documental (`README.md`, `AGENTS.md` versionados) — `PEND-06`.
2. **Histórico anterior a 2026-12-07**: clone raso, um commit; branches
   históricas não localizadas — `CONFLITO-0001`/`PEND-03`.
3. **Configuração real do Google Cloud** (restrição por sites da API key):
   não verificável daqui — `PEND-01`.
4. **Interface visual**: não comparada com `Designe/*.jpg` — `PEND-08`.
5. **Responsável nomeado**: a memória registra "responsável do projeto" sem nome.

## Critérios de aceitação do SMPP (seção 11) — situação

| ID | Critério | Situação | Como foi conferido |
|---|---|---|---|
| MEM-001 | Nova IA identifica o projeto | ATENDIDO | `AI_HANDOFF.md` + `01_IDENTIDADE/` |
| MEM-002 | IA recupera requisitos vigentes | ATENDIDO | `02_REQUISITOS/README.md` |
| MEM-003 | IA diferencia proposta de aprovação | ATENDIDO | `REQ-0010` PROPOSTO × demais IMPLEMENTADO |
| MEM-004 | IA recupera decisões e justificativa | ATENDIDO | `04_DECISOES/ADR/` |
| MEM-005 | IA identifica contradições | ATENDIDO | `05_HISTORICO/conflitos/` |
| MEM-006 | IA não declara teste não executado como aprovado | ATENDIDO | `PROC-0004` + `TEST-0001` ("o que não prova") |
| MEM-007 | Memória preserva histórico | ATENDIDO | `EVT-*`, `ADR-0008` mantido como REJEITADA |
| MEM-008 | Memória pode ser exportada | ATENDIDO e VERIFICADO | Markdown + JSON; clone raso da branch `memoria` em 2026-12-26 rodou `npm run check` e `npm run check:memoria` verdes (82 arquivos, 492 KB) |
| MEM-009 | Novo usuário recebe orientação coerente | ATENDIDO | `08_TRANSMISSAO/` |
| MEM-010 | Estado documentado corresponde ao real | PARCIAL | conferido em 2026-12-26; sem teste automático contra o código |
| MEM-011 | Alterações têm rastreabilidade | ATENDIDO | Git + `CHANGELOG.md` |
| MEM-012 | Memória pode ser restaurada | NÃO TESTADO | sem backup/restauração executados |

## Revalidação de 2026-12-26 (v2 — rotina de testes e processo)

`npm run check:memoria` → OK (4 grupos, 0 problemas), 97 documentos e 99
registros. O verificador passou a ignorar, como IDs de registro, os prefixos
`MEM-` (critérios do SMPP), `TA-`/`TM-`/`TNF-` (casos da rotina de testes, em
`teste/teste.md`) e `TST-P` — são identificadores de outras fontes, não registros
desta memória.

Lacunas que continuam abertas: `MEM-010` (estado documentado × real depende de
nova inspeção a cada etapa), `MEM-012` (sem backup testado) e a ausência de
`equipe.md` (`PEND-09`), que impede validar `REQ-0306` contra a norma original.

## Conclusão

Memória inicial **operacional**, com 8 pendências abertas (`PEND-01`…`PEND-08`)
e nenhuma contradição silenciosa. `MEM-010` e `MEM-012` só podem melhorar com
verificação periódica e um backup testado.

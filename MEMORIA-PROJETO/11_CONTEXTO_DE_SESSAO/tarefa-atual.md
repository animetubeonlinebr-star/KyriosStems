# Contexto da sessão atual

- **Tarefa atual:** nenhuma em execução
- **Última concluída:** `TASK-0006` — README informa memória e testes
- **Próxima sugerida:** `TASK-0003` (corrigir `BUG-0001`, `BUG-0007`, `BUG-0008`,
  `BUG-0009` e reexecutar `TM-08`/`TM-15`)
- **Data:** 2026-12-26
- **Responsável:** agente OpenHands, a pedido do responsável do projeto
- **Branches:** `main` (produto e testes) · `memoria` (esta memória, `ADR-0010`)

## Histórico desta sessão

| Tarefa | Entrega | Estado |
|---|---|---|
| `TASK-0001` | memória inicial (SMPP fases 1 a 5) | CONCLUIDA_E_VALIDADA |
| `TASK-0005` | `teste/teste.md` + ciclo 1 + `PROC-0006`/`PROC-0007` + `REQ-0301`…`0306` | CONCLUIDA_E_VALIDADA |
| `TASK-0006` | seção "Memória e testes" no README + mapa no AGENTS + `TA-05`/`TM-17` + ciclo 2 | CONCLUIDA_E_VALIDADA |

## Contexto de `TASK-0001` (histórico)

## Objetivo

Criar, a partir do estado real do repositório e da conversa recuperada de
2026-12-07, a memória externa do KyriosStems conforme `memoria.md`, sem alterar
o código do produto.

## Contexto mínimo

- Repositório: `animetubeonlinebr-star/KyriosStems`, `main @ 4625831`.
- Aplicação estática; Drive só leitura; sem login, sem banco.
- Conversa de origem: `81d336b4d5374108ae87269fbc9e7681` (recuperada pela API,
  ver `09_EVIDENCIAS/conversas/`).
- `js/core/config.js` com placeholders ⇒ modo demonstração.

## Restrições

- Não alterar `js/`, `css/` nem as páginas.
- Não aprovar a proposta de envio (`ADR-0007`).
- Não registrar credencial alguma.
- Não inventar dado ausente: marcar como não verificado.

## Referências usadas

`README.md`, `AGENTS.md`, `js/**`, `css/**`, `tests/check-project.js`,
`.github/workflows/pages.yml`, `exemplo/song.json`, `package.json`,
`git log`/`git branch -r`, trajetória da conversa `81d336b4...`, `memoria.md`.

## Critérios de aceitação

Ver `07_ESTADO/TASK-0001-criar-memoria.md`.

## Estado inicial (antes da tarefa)

Nenhuma memória estruturada; contexto apenas em `README.md`, `AGENTS.md` e em
conversas (uma delas perdida com a sandbox desligada).

# TASK-0006 — README informa memória e testes

- Status: CONCLUIDA_E_VALIDADA
- Responsável: agente OpenHands (a pedido do responsável do projeto)
- Prioridade: alta
- Data: 2026-12-26

## Objetivo

Informar no md principal do projeto a existência, o local e a utilidade dos
arquivos de teste e de memória, e cobrir isso com teste.

## Requisitos relacionados

`REQ-0307`, `REQ-0303`, `REQ-0305`.

## Critérios de aceitação

1. Seção no `README.md` com artefato × local × utilidade.
2. Instruções de consulta, incluindo clone raso.
3. Regras de convivência no próprio README.
4. Portão automatizado (`TA-05`) e cenário de descoberta (`TM-17`).
5. Memória atualizada e `npm run check:memoria` verde.

## Restrições

- Não alterar comportamento do produto.
- Não duplicar o conteúdo da memória dentro do README — apontar, não copiar.

## Arquivos envolvidos

`README.md`, `AGENTS.md`, `teste/teste.md` (main); `REQ-0307`, `EVT-0007`,
`TEST-0003`, estado e changelog (memoria).

## Resultado

`main @ 419ef3d` com a seção no README e o mapa no AGENTS; ciclo 2 registrado;
`TA-05` e `TM-17` verdes.

## Evidências

`TEST-0003`, `EVT-0007`, `teste/teste.md` v4.

## Pendências

Nenhuma nova. `PEND-09` (`equipe.md`) continua aberta.

# TASK-0005 — Rotina de testes viva e processo de equipe

- Status: CONCLUIDA_E_VALIDADA
- Responsável: agente OpenHands (a pedido do responsável do projeto)
- Prioridade: alta
- Data: 2026-12-26

## Objetivo

Criar a rotina completa de testes em `teste/teste.md` (branch `main`), executar o
primeiro ciclo com resultados reais e estruturar o processo de equipe de
desenvolvimento simulada — atualizando a memória conforme o SMPP.

## Requisitos relacionados

`REQ-0301`…`REQ-0306`, `REQ-0106`, `REQ-0203`.

## Critérios de aceitação

1. `teste/teste.md` em `main`, com pré-condições, automatizados, manuais,
   não funcionais, protocolo de atualização e critérios de saída.
2. Ciclo 1 executado e registrado com ambiente, commit e resultado por cenário.
3. Todo erro novo registrado no arquivo **e** na memória.
4. Processo de equipe documentado com papéis, artefatos e portões.
5. Memória atualizada e `npm run check:memoria` verde.

## Restrições

- Não alterar comportamento do produto nesta etapa.
- Não comitar fixture de teste.
- Não aprovar a proposta de envio (`ADR-0007`).

## Arquivos envolvidos

`teste/teste.md` (main) · `MEMORIA-PROJETO/02_REQUISITOS/processo/*` ·
`04_DECISOES/ADR/ADR-0010-*` · `06_PROCEDIMENTOS/{rotina-de-testes,equipe}.md` ·
`05_HISTORICO/{eventos,problemas}/*` · `07_ESTADO/*` · `PROJECT_STATE.md` ·
`CHANGELOG.md`

## Plano

1. Ler a ordem e transformar em requisitos de processo.
2. Escrever a rotina de testes antes de testar.
3. Executar o ciclo 1 no navegador (demo + fixture vazia).
4. Registrar resultados e erros no arquivo.
5. Documentar o processo de equipe.
6. Sincronizar a memória e validar.

## Testes

Ver `TEST-0002` (ciclo 1). Resumo: 13 PASSOU (1 com ressalva), 1 FALHOU, 2
BLOQUEADO; `npm run check` e sintaxe verdes.

## Resultado

Rotina criada e exercitada; 3 defeitos novos encontrados (`BUG-0007`…`0009`) e
`BUG-0001` reproduzido em fixture. Nenhuma correção de produto foi feita — a
etapa era de processo e teste.

## Evidências

`TEST-0002`, `EVT-0006`, `teste/teste.md` v2 (commit `c5a19e5`).

## Pendências

`PEND-09` (`equipe.md` não fornecido), `TST-P01`…`TST-P07` no arquivo de teste.

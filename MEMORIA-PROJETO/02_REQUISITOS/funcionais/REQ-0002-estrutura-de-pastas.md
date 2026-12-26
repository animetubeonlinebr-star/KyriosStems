# REQ-0002 — Estrutura de pastas do Drive é a fonte da verdade

- Status: IMPLEMENTADO (decisão correspondente: `ADR-0002`)
- Prioridade: essencial
- Origem: `README.md`, `AGENTS.md`
- Relacionados: `ADR-0002`, `REQ-0003`, `SOL-0001`

## Descrição

A árvore de pastas é o modelo de dados: pasta de primeiro nível = música,
subpasta = sessão, nome da pasta = rótulo. Não há banco nem índice a manter em
sincronia.

## Critérios de aceitação

1. Criar, renomear ou mover uma pasta no Drive reflete no catálogo na próxima
   carga, sem passo de publicação.
2. Nenhum estado do catálogo é persistido pelo navegador.

## Evidência

- `js/repositories/drive-repository.js` (`listChildren` com
  `'<id>' in parents and trashed = false`).
- Verificado em 2026-12-26: nenhum uso de `localStorage`, `sessionStorage` ou
  `indexedDB` em `js/` (busca por texto no diretório).

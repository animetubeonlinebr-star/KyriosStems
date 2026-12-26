# REQ-0103 — Custo zero de operação

- Status: IMPLEMENTADO (enquanto o Drive couber na cota gratuita)
- Prioridade: essencial
- Origem: `README.md`
- Relacionados: `REQ-0101`, `ADR-0001`

## Descrição

Nenhum serviço pago: GitHub Pages hospeda o site, Google Drive guarda os
arquivos, a Drive API é usada dentro da cota gratuita.

## Critérios de aceitação

1. Nenhum serviço com cobrança no fluxo atual.
2. Limite conhecido declarado: 15 GB de Drive citados na interface
   (`STORAGE_QUOTA_BYTES`) — valor de referência, não medido.

## Evidência

- `README.md` (tabela "Dependências externas").
- `js/core/constants.js` (`STORAGE_QUOTA_BYTES`) — constante sem uso no código
  atual (ver `BUG-0003`).

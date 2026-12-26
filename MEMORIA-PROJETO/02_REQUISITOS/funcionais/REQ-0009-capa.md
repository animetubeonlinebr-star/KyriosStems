# REQ-0009 — Capa da música

- Status: IMPLEMENTADO
- Prioridade: desejável
- Origem: `README.md`, `js/core/config.js`
- Relacionados: `REQ-0001`

## Descrição

A capa é um arquivo na pasta da música, com nomes aceitos `capa.jpg`, `capa.png`,
`cover.jpg`, `cover.png` (`COVER_FILE_NAMES`). Sem capa, o cartão usa um ícone.

## Critérios de aceitação

1. Nomes aceitos são comparados sem diferenciar maiúsculas.
2. Ausência de capa não quebra o cartão.

## Evidência

- `COVER_FILE_NAMES` em `js/core/config.js`,
  `js/repositories/drive-repository.js:167`.

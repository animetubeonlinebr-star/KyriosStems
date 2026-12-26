# REQ-0007 — Modo demonstração com aviso obrigatório

- Status: IMPLEMENTADO
- Prioridade: essencial (proteção contra dado falso apresentado como real)
- Origem: `README.md`, `AGENTS.md`
- Relacionados: `ADR-0005`, `REQ-0008`

## Descrição

Quando `js/core/config.js` não está preenchido — ou quando a leitura do Drive
falha — o catálogo exibe a biblioteca de demonstração **junto com um aviso** de
que os dados não são reais. São dois avisos distintos: "não configurada" (pede
preencher `config.js`) e "falhou" (pede tentar de novo).

## Critérios de aceitação

1. `source: 'demo'` sempre vem acompanhado de `error` ou `notConfigured`.
2. `renderNotices` é chamado nas duas páginas.
3. Remover o aviso é proibido: sem ele o usuário acredita ver a biblioteca real.

## Evidência

- `js/repositories/drive-repository.js` (`fetchLibrary`, `fetchSongDetail`),
  `js/pages/catalog.js:111`, `js/pages/song.js:68`.
- Verificado em 2026-12-26 que `config.js` está com placeholders
  (`COLE_AQUI_SUA_API_KEY`, `driveRootFolderId = ''`).

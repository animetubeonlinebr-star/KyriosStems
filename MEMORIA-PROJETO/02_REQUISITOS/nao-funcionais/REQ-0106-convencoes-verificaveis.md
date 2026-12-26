# REQ-0106 — Convenções de código verificáveis pela integridade

- Status: TESTADO (verificação estática, `TEST-0001`)
- Prioridade: importante
- Origem: `AGENTS.md`
- Relacionados: `PROC-0004`, `TEST-0001`

## Descrição

Regras que `npm run check` consegue provar:

1. Todo `import` relativo resolve e o símbolo importado existe.
2. Nenhuma declaração de topo duplicada no mesmo arquivo.
3. Toda classe CSS usada em `class:` pelo JavaScript existe em `css/`.
4. Nenhuma cor fixa fora dos tokens (`variables.css`).
5. Toda página referencia assets existentes e carrega módulo.
6. Nenhum arquivo de mídia versionado.

Regras de projeto que o check **não** prova: `el()` como único construtor de
elementos, texto sempre por `textContent`, rede sempre por `withTimeout`.

## Evidência

- `tests/check-project.js`; execução de 2026-12-26 em
  `09_EVIDENCIAS/testes/TEST-0001-verificacao-integridade.md`
  (21 módulos, 134 classes, 2 páginas, 0 problemas).

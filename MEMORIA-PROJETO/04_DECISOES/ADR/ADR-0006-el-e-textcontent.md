# ADR-0006 — `el()` como único construtor de elementos; texto por `textContent`

- Status: ACEITA
- Data: anterior a 2026-12-07
- Responsável: responsável do projeto (`PEND-06`)
- Substitui: construção de HTML por string (`innerHTML`)
- Substituída por: —

## Contexto

Nomes de pastas e campos de `song.json` vêm de fora (Drive). Interpolar isso em
HTML seria vetor de XSS.

## Alternativas

1. Templates com `innerHTML`.
2. `document.createElement` espalhado.
3. Um único helper `el()` (`js/core/dom.js`) com texto via `textContent`.

## Decisão

`el()` é o único construtor de elementos. Não existe prop de HTML bruto; todo
texto entra por `textContent`.

## Justificativa

Elimina a classe inteira de XSS por interpolação e mantém a criação de DOM
consistente em todos os componentes.

## Consequências

- Positivas: nenhuma string de HTML montada com dado externo.
- Negativas: HTML estático grande é verboso em JS.

## Evidência

`js/core/dom.js` (`el`), `AGENTS.md` (convenções), uso em todos os componentes.
**Não há teste automatizado** que proíba `innerHTML`; a regra é de revisão.

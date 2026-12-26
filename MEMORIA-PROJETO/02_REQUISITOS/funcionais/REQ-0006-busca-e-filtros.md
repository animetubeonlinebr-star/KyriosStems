# REQ-0006 — Busca e filtros

- Status: IMPLEMENTADO
- Prioridade: importante
- Origem: `README.md`, `AGENTS.md` (componentes `search`, `filters`)
- Relacionados: `REQ-0001`

## Descrição

Busca por texto (título, artista, tags) e filtros derivados dos dados carregados
(artista, tom, categoria, DAW), com contagem de resultados.

## Critérios de aceitação

1. Facetas são derivadas da biblioteca carregada, não de lista fixa.
2. Busca ignora acentuação e caixa (`normalizeText`).
3. Limpar filtros devolve o catálogo completo.

## Evidência

- `js/components/search.js`, `js/components/filters.js`,
  `js/services/library-service.js` (`buildFacets`, `searchSongs`).
- **Sem teste automatizado.**

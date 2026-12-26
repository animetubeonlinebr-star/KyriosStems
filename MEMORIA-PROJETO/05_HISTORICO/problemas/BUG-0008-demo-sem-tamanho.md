# BUG-0008 — Biblioteca de exemplo sem tamanho de pacote

- Status: ABERTO
- Severidade: baixa (cosmético, mas é a primeira impressão do produto)
- Encontrado em: 2026-12-26 (ciclo 1, cenário `TM-09`)
- Componente: `js/data/demo-data.js`, renderização em `js/pages/song.js:173`
- Relacionados: `REQ-0007`, `BUG-0002`

## Sintoma

No cabeçalho do download principal aparece `v2 • 17/09/2026 • —`: o separador
final fica com um travessão porque `formatBytes(null)` devolve `—`.

## Causa confirmada

`demo-data.js` define `packageSize: null` em pelo menos uma sessão; o template
concatena o tamanho sem condicional.

## Impacto

A demonstração — que é o que todo visitante vê antes de configurar o Drive —
mostra um dado faltando. Não afeta o modo real, onde o tamanho vem do Drive.

## Correção sugerida

Preencher `packageSize` nos dados de exemplo (valores plausíveis) ou omitir o
separador quando não houver tamanho.

## Evidência

`grep -n "packageSize" js/data/demo-data.js` → `null`; conteúdo da página em
`song.html?id=song_001`, ciclo 1.

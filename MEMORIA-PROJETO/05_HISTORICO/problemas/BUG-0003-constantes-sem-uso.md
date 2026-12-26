# BUG-0003 — Constantes de domínio sem uso em `js/core/constants.js`

- Status: ABERTO
- Severidade: baixa (código morto)
- Encontrado em: 2026-12-26
- Componente: `js/core/constants.js`
- Relacionados: `ADR-0003`, `BUG-0002`

## Sintoma

Constantes declaradas e não referenciadas fora do próprio arquivo: `DAWS`,
`DAW_PROJECT_EXTENSIONS`, `MUSICAL_KEYS`, `TIME_SIGNATURES`, `CATEGORIES`,
`AUDIO_FORMATS`, `SAMPLE_RATES`, `BIT_DEPTHS`, `COLLECTIONS`,
`FILE_CATEGORY_ORDER`, `ACCEPTED_EXTENSIONS`, `STORAGE_QUOTA_BYTES`.

## Causa

Sobras do painel administrativo/upload removido. `ACCEPTED_EXTENSIONS` descreve
um upload que não existe.

## Impacto

Uma IA pode concluir que há upload ou cadastro implementado. `npm run check` não
detecta código morto.

## Correção sugerida

Apagar as que não voltarão. Se `ADR-0007` for aprovado, reaproveitar apenas
`ACCEPTED_EXTENSIONS` e as listas de DAW (`DAWS`, `DAW_PROJECT_EXTENSIONS`).

## Evidência

Busca em 2026-12-26: contagem de referências fora de `constants.js` = 0 para
todas as constantes listadas.

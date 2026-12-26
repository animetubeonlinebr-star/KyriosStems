# BUG-0004 — Versão da aplicação divergente entre `package.json` e `constants.js`

- Status: ABERTO
- Severidade: baixa (rastreabilidade)
- Encontrado em: 2026-12-26
- Componentes: `package.json` (2.0.0) e `js/core/constants.js` (`APP.version` = `1.0.0`)
- Relacionados: `CONFLITO-0003`

## Sintoma

Duas versões declaradas para o mesmo projeto. `APP.version` não é exibido em
lugar nenhum (só `APP.name`, `APP.tagline` e `APP.fullName` são usados).

## Impacto

Não existe versão única confiável para citar em relatórios ou releases.

## Correção sugerida

Fonte única em `package.json`; remover `APP.version` (não há build para derivar
a exibição).

## Evidência

`package.json` (`"version": "2.0.0"`); `js/core/constants.js` (`APP.version:
'1.0.0'`); `grep -rn "APP.version" js` = 0 usos.

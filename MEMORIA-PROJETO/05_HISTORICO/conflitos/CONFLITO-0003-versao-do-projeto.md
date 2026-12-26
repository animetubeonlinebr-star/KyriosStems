# CONFLITO-0003 — Duas versões para o mesmo projeto

- Status: ABERTO (impacto baixo)
- Registrado em: 2026-12-26
- Fontes: `package.json` × `js/core/constants.js`
- Relacionados: `BUG-0004`, `PEND-07`

## Fonte A

`package.json`: `"version": "2.0.0"`.

## Fonte B

`js/core/constants.js`: `APP.version = '1.0.0'`, sem uso na interface
(`grep -rn "APP.version" js` = 0).

## Divergência

Duas versões declaradas; nenhuma é exibida ao usuário.

## Impacto

Relatórios, releases e a memória não têm uma versão única para citar.

## Situação

ABERTO. Resolução sugerida: `package.json` como fonte única e remover
`APP.version`.

## Evidência

Inspeção de 2026-12-26.

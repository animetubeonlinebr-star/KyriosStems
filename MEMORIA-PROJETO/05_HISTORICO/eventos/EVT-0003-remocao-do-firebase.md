# EVT-0003 — Remoção da tela de cadastro e da dependência do Firebase

- Data: 2026-12 (commit `4625831`)
- Responsável: responsável do projeto
- Componentes afetados: `index.html`, `css/`, `js/pages/`, `js/firebase/`,
  `js/core/constants.js`, `tests/check-project.js`, workflow do Pages
- Estado: RESOLVIDO (com resíduos — `BUG-0001`, `BUG-0002`)

## Contexto

A tela de cadastro existia, mas não havia login na arquitetura: o site deveria
abrir direto no catálogo.

## Acontecimento

`catalogo.html` voltou a ser `index.html`; apagaram-se `css/cadastro.css`,
`js/pages/cadastro.js` e `js/firebase/`; constantes, verificação e workflow
foram ajustados.

## Resultado observado

Verificado em 2026-12-26: os arquivos citados não existem; `index.html` carrega
apenas `js/pages/catalog.js`; não há SDK de Firebase no repositório. Restaram um
CSS órfão e um link morto no estado vazio do catálogo.

## Impacto

`ADR-0003`. O catálogo é a página inicial; nenhuma credencial é gravada no
cliente.

## Evidências

`git log`: HEAD de `main` = `4625831 Remove a tela temporária de cadastro e a
dependência do Firebase`; inspeção de 2026-12-26.

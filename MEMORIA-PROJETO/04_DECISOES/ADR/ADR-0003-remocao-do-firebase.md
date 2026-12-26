# ADR-0003 — Remoção da tela de cadastro e do Firebase

- Status: ACEITA
- Data: 2026-12 (commit `4625831`)
- Responsável: responsável do projeto (`PEND-06`)
- Substitui: tela temporária de cadastro com Firebase Auth/Firestore
- Substituída por: —

## Contexto

Existia uma tela de cadastro sustentada por Firebase, mas a arquitetura vigente
não tem login: o site abre direto no catálogo.

## Alternativas

1. Manter a tela e o Firebase.
2. Remover a tela, o Firebase e voltar `catalogo.html` a ser `index.html`.

## Decisão

Remover. Saíram `css/cadastro.css`, `js/pages/cadastro.js` e `js/firebase/`;
`index.html` passou a ser a entrada; workflow e `tests/check-project.js` foram
ajustados.

## Justificativa

Não havia login na arquitetura; manter um cadastro sem uso só adicionava
configuração (rules) e risco de guardar credencial em repositório público.

## Consequências

- Positivas: menos configuração, menos superfície.
- Negativas: **resíduos ficaram para trás** — `css/admin.css` órfão e o link
  "Acessar o painel" no estado vazio apontando para `ROUTES.login`, que não
  existe (`BUG-0001`, `BUG-0002`).
- Regra herdada: se a tela voltar, nunca gravar senha/hash/token no cliente.

## Evidência

`git log -1` = `4625831 Remove a tela temporária de cadastro e a dependência do
Firebase`. Verificado em 2026-12-26: não existem `js/firebase/`,
`js/pages/cadastro.js`, `css/cadastro.css`.

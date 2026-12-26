# REQ-0102 — Sem login, sem cadastro, sem banco

- Status: IMPLEMENTADO
- Prioridade: essencial
- Origem: `README.md`, `AGENTS.md`
- Relacionados: `ADR-0001`, `ADR-0003`, `REQ-0008`

## Descrição

O site abre direto no catálogo. Não há conta, sessão, cookie de autenticação nem
persistência no servidor. O Firebase foi removido em 2026-12 (commit `4625831`).

## Critérios de aceitação

1. Nenhum SDK de autenticação, banco ou backend no repositório.
2. Nenhuma tela de cadastro/login.
3. Nenhum dado do usuário coletado.

## Evidência

- Ausência de `js/firebase/`, `js/pages/cadastro.js`, `css/cadastro.css`
  (verificado em 2026-12-26).
- `index.html` e `song.html` carregam apenas um módulo cada (`js/pages/*.js`).

## Atenção

Se algum dia voltar tela de cadastro: **nunca** gravar senha, hash ou token — o
repositório é público e o navegador é do visitante (`AGENTS.md`).

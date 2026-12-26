# TASK-0003 — Limpar resíduos do painel administrativo removido

- Status: TODO
- Responsável: desenvolvimento (com decisão em `PEND-05`)
- Prioridade: baixa

## Objetivo

Remover o que restou do painel/cadastro removido em `ADR-0003`, para que o
repositório não sugira funcionalidades inexistentes.

## Requisitos relacionados

`REQ-0001`, `REQ-0106`.

## Critérios de aceitação

1. Estado vazio do catálogo sem menção a painel e sem link morto (`BUG-0001`).
2. `css/admin.css` apagado **ou** reduzido às classes que serão usadas por
   `ADR-0007`, e removido de `themedFiles` se sair (`BUG-0002`).
3. Constantes sem uso decididas uma a uma (`BUG-0003`).
4. `navigationItems(adminHref)` limpo (`BUG-0006`).
5. `npm run check` verde; páginas testadas por HTTP.

## Restrições

- Não alterar o comportamento do catálogo além do estado vazio.
- Se `ADR-0007` for aprovado antes, preservar as classes de upload.

## Arquivos envolvidos

`js/pages/catalog.js`, `js/core/constants.js`, `js/components/app-header.js`,
`css/admin.css`, `tests/check-project.js`.

## Plano

1. Decidir `PEND-05`.
2. Corrigir `BUG-0001` (texto + link).
3. Aplicar a decisão sobre `admin.css`.
4. Remover constantes e parâmetro vestigial.
5. Rodar check, testar as duas páginas, registrar evidência.

## Testes

`NAO_EXECUTADO`.

## Resultado

Não iniciado.

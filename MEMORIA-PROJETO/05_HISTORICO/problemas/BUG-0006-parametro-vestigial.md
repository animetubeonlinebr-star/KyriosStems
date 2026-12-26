# BUG-0006 — `navigationItems()` recebe `adminHref` que não existe na assinatura

- Status: ABERTO
- Severidade: baixa (sem efeito funcional)
- Encontrado em: 2026-12-26
- Componente: `js/components/app-header.js`
- Relacionados: `ADR-0003`, `BUG-0003`

## Sintoma

`renderHeader`/`renderBottomNav` aceitam `adminHref`, repassam para
`navigationItems(adminHref)`, mas `navigationItems()` foi declarada sem
parâmetros e devolve só o item "Catálogo". O JSDoc ainda tipa
`active?: 'catalog'|'song'|'admin'`.

## Causa

Resíduo do painel administrativo removido.

## Impacto

Nenhum em execução; confunde quem lê (parâmetro que parece ter efeito e não tem).

## Evidência

`js/components/app-header.js`; `grep -rn "adminHref" js/pages` = 0 usos.

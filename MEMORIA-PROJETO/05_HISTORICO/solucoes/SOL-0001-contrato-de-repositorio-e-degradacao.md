# SOL-0001 — Contrato único de repositório com degradação avisada

- Status: EM USO
- Registrado em: 2026-12-26
- Relacionados: `ADR-0005`, `REQ-0007`, `ARQ-0003`

## Problema

A interface precisa funcionar (a) sem Drive configurado, (b) com Drive instável e
(c) com a origem de dados possivelmente trocada no futuro — sem que as páginas
conheçam nada disso.

## Solução

Todo repositório devolve o mesmo contrato, sempre:

```js
{ songs, sessions, source: 'drive'|'demo', error, notConfigured }
```

Falha vira dado (`source: 'demo'` + `error`) em vez de exceção, e a interface tem
uma única responsabilidade: avisar (`renderNotices`). O serviço
(`library-service`) só consome o contrato.

## Por que é reutilizável

Trocar a origem (banco, API própria, outro provedor) é escrever outro repositório
que respeite o contrato; nenhuma página muda. É também o caminho de menor risco
se `ADR-0007` for aprovado: um `drive-writer` novo não altera a leitura.

## Custo

O aviso é obrigatório por convenção, não por tipo: remover `renderNotices` não
quebra o check. Por isso virou requisito explícito (`REQ-0007`).

## Onde ver

`js/repositories/drive-repository.js`, `js/services/library-service.js`,
`js/pages/catalog.js:111`, `js/pages/song.js:68`.

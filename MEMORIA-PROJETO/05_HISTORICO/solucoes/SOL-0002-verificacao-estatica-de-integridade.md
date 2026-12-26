# SOL-0002 — Verificação estática de integridade antes do deploy

- Status: EM USO
- Registrado em: 2026-12-26
- Relacionados: `REQ-0106`, `PROC-0004`, `TEST-0001`

## Problema

Sem build e sem bundler, erros bobos (import quebrado, classe sem estilo, asset
inexistente, mídia versionada) só apareceriam no navegador — ou nunca.

## Solução

`tests/check-project.js`, rodando no CI antes do deploy e localmente:

1. imports relativos resolvem e o símbolo importado existe;
2. nenhuma declaração duplicada de topo;
3. toda classe usada em `class:` existe no CSS e não há cor fixa fora dos tokens;
4. as páginas carregam módulos e seus assets existem;
5. nenhum arquivo de mídia no diretório.

## Limite (importante)

É análise textual, não compilação: não pega erro de sintaxe, campo renomeado nem
propriedade inexistente (`BUG-0001`). Para sintaxe, importar cada módulo (ver
`PROC-0004`).

## Custo

Falso negativo silencioso: "verificação OK" não significa "funciona". Nunca
apresentar `npm run check` como teste de comportamento.

## Onde ver

`tests/check-project.js`, `.github/workflows/pages.yml` (job `verify`).

# PROC-0004 — Testes e verificação

- Status: EM USO
- Verificado em: 2026-12-26
- Fontes: `tests/check-project.js`, `.github/workflows/pages.yml`

## O que existe

| Verificação | Comando | O que prova |
|---|---|---|
| Integridade do projeto | `npm run check` | imports/símbolos, declarações duplicadas, classes CSS, cores por token, assets das páginas, mídia versionada |
| Consistência da memória | `npm run check:memoria` | links relativos, identificadores duplicados, registros sem status, fontes citadas |
| Sintaxe dos módulos | laço com `node --input-type=module` (ver `PROC-0001`) | erro de sintaxe por arquivo |

## O que **não** existe

- Nenhum teste de comportamento (sem Playwright, sem jsdom, sem runner).
- Nenhum teste automatizado da API do Drive.
- Nenhum teste de acessibilidade.

Portanto: **nenhum requisito pode ser marcado `TESTADO`** com base em `npm run
check`, exceto as convenções que ele realmente verifica (`REQ-0106`).

## Como registrar resultado

Seguir o Passo 4.2 do SMPP: comando, ambiente, data, resultado, saída relevante e
arquivo de evidência em `09_EVIDENCIAS/testes/`. Estados: `NAO_EXECUTADO`,
`PASSOU`, `FALHOU`, `BLOQUEADO`, `NAO_APLICAVEL`.

## Teste manual mínimo antes de publicar

1. `npm run serve` e abrir `http://localhost:12000`.
2. Catálogo carrega (demo ou Drive) e mostra o aviso correto.
3. Busca filtra; limpar filtros restaura.
4. Abrir uma música: sessões agrupadas por DAW, versão atual marcada.
5. Download inicia (ou exibe erro claro com a pasta não pública).

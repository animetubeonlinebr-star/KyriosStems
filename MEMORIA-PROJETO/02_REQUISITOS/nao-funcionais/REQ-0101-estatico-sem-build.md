# REQ-0101 — Aplicação 100% estática, sem build

- Status: IMPLEMENTADO
- Prioridade: essencial
- Origem: `README.md`, `AGENTS.md`
- Relacionados: `ADR-0001`, `REQ-0201`, `REQ-0103`

## Descrição

HTML5 + CSS3 + JavaScript ES Modules, sem transpilação, sem bundler, sem
`devDependencies`. O que está no repositório é o que o navegador executa.

## Critérios de aceitação

1. Nenhuma etapa de compilação: publicar é copiar arquivos.
2. `package.json` sem dependências de produção; `devDependencies` vazio.
3. Servir é `npm run serve` (`python3 -m http.server 12000`).

## Evidência

- `package.json` (v2.0.0, `devDependencies: {}`).
- `.github/workflows/pages.yml` copia `index.html song.html css js assets` para
  `dist/` — não há passo de build.

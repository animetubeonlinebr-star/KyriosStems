# PROC-0005 — Publicação

- Status: EM USO
- Verificado em: 2026-12-26
- Fontes: `.github/workflows/pages.yml`, `README.md`

## Gatilho

Push em `main` (ou `workflow_dispatch` manual).

## O que o workflow faz

1. Job `verify`: `actions/checkout` + Node 22 + `node tests/check-project.js`.
   Se falhar, **não publica**.
2. Job `deploy`: copia `index.html song.html css js assets` para `dist/` e publica
   no GitHub Pages.

## O que **não** vai para o site

`exemplo/`, `tests/`, `MEMORIA-PROJETO/`, `memoria.md`, `Designe/`, `.github/`.

Consequência: documentação nova no repositório não aumenta o site nem quebra o
Pages.

## Checklist

- [ ] `npm run check` verde localmente.
- [ ] `npm run check:memoria` verde (se a memória mudou).
- [ ] Página aberta por HTTP e testada (ver `PROC-0004`).
- [ ] `PROJECT_STATE.md` e `CHANGELOG.md` atualizados.
- [ ] Commit descritivo; sem credencial no diff (`REQ-0105`).
- [ ] Depois do push, conferir o job `verify` e o deploy.

## Endereço publicado

`https://animetubeonlinebr-star.github.io/KyriosStems/` — a origem usada na
restrição da API key e no Client ID OAuth (proposto em `ADR-0007`) precisa ser
`https://animetubeonlinebr-star.github.io`.

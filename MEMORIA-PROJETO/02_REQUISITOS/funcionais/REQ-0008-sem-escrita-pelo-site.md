# REQ-0008 — Nesta etapa, a aplicação não escreve no Drive

- Status: IMPLEMENTADO (restrição vigente)
- Prioridade: essencial
- Origem: `README.md`, `AGENTS.md`
- Relacionados: `ADR-0004`, `TENT-0001`, `REQ-0010`, `REQ-0202`

## Descrição

A biblioteca é alimentada arrastando pastas no próprio Drive. A aplicação apenas
lê. Escrever exigiria OAuth (usuário) ou service account (servidor); nenhum dos
dois existe no código.

## Critérios de aceitação

1. Nenhuma requisição de escrita (`POST`/`PATCH`/`PUT`/`DELETE`) para o Drive.
2. Nenhuma credencial de escrita no repositório.

## Evidência

- Busca em `js/` por `method:`/`fetch(` em 2026-12-26: só há `GET` de listagem,
  leitura de `song.json` e download.
- `js/core/config.js` só exporta API key de leitura.

## Observação

`REQ-0010` propõe mudar isso (envio pelo site). Enquanto não houver ADR aceito,
este requisito continua valendo.

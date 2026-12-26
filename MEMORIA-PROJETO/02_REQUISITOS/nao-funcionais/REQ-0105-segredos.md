# REQ-0105 — Nenhum segredo no repositório; API key restrita

- Status: IMPLEMENTADO no código; **configuração externa PENDENTE** (`PEND-01`)
- Prioridade: essencial
- Origem: `README.md`, `AGENTS.md`, `js/core/config.js`
- Relacionados: `ADR-0004`, `REQ-0202`

## Descrição

A única credencial é a API key do Google, pública por natureza: identifica a
aplicação, não o usuário. O que a protege é a restrição por sites no Google
Cloud (`http://localhost:12000` e `https://animetubeonlinebr-star.github.io`).
Não há senha, token, service account ou chave privada.

## Critérios de aceitação

1. Nenhum arquivo com credencial versionado (`serviceAccount.json` no
   `.gitignore`).
2. A API key só existe em `js/core/config.js`, com comentário explicando que é
   pública e precisa de restrição por sites.

## Evidência

- `js/core/config.js` (comentário na definição de `driveApiKey`).
- `.gitignore` bloqueia `serviceAccount.json`, `.env*` e `*.local.js`.
- **Não verificado**: se a restrição por sites está realmente aplicada no Google
  Cloud. Só o responsável pode conferir (`PEND-01`).

# REQ-0202 — A API key do Google só lê dados públicos

- Status: CONFIRMADO (restrição do Google)
- Prioridade: essencial
- Origem: `js/core/config.js`, `AGENTS.md`
- Relacionados: `ADR-0004`, `REQ-0008`, `TENT-0001`

## Descrição

API key autoriza leitura de dados públicos (Drive API, escopo de leitura). Não
existe upload anônimo no Drive: `files.create` exige escopo OAuth (usuário) ou
credencial de service account (servidor). Não há como "dar" escrita a uma API
key.

## Consequência

Toda proposta de escrita precisa de uma identidade: a do usuário (OAuth/Picker,
`ADR-0007`) ou uma credencial de servidor (rejeitada por custo/complexidade).

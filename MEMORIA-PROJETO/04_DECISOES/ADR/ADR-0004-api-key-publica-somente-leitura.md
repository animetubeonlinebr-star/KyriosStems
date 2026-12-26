# ADR-0004 — Leitura do Drive por API key pública, restrita por sites

- Status: ACEITA
- Data: anterior a 2026-12-07
- Responsável: responsável do projeto (`PEND-06`)
- Substitui: OAuth do Drive no cliente (arquitetura intermediária)
- Substituída por: —

## Contexto

Ler uma pasta pública do Drive não precisa de identidade de usuário. OAuth no
cliente exigia configuração e consentimento para uma operação de leitura.

## Alternativas

1. OAuth 2.0 do usuário (leitura e escrita).
2. API key pública com restrição por sites (somente leitura).
3. Proxy em servidor com service account.

## Decisão

API key pública, restrita aos sites do projeto no Google Cloud.

## Justificativa

A API key identifica a aplicação; o que protege é a restrição por sites. Não há
segredo a vazar e a leitura funciona para visitante anônimo.

## Consequências

- Positivas: zero login, zero segredo, custo zero.
- Negativas: a chave está no JavaScript; sem a restrição, qualquer site consome
  a cota. E API key **não escreve** (`REQ-0202`).

## Evidência

`js/core/config.js`, `README.md`. Aplicação real da restrição por sites:
**NÃO VERIFICADO** (`PEND-01`).

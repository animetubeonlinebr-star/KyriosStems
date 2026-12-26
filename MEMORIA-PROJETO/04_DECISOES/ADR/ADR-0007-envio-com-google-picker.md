# ADR-0007 — Envio pelo site com Google Identity Services + Picker (`drive.file`)

- Status: PROPOSTA — **não aprovada, não implementada**
- Data: 2026-12-07 (proposta), registrada em 2026-12-26
- Responsável: responsável do projeto (aguardando decisão — `PEND-02`)
- Substitui: —
- Substituída por: —

## Contexto

O responsável quer enviar e baixar sessões pelo sistema, mantendo custo zero e
sem servidor. Escrita no Drive exige identidade (`REQ-0202`); o sistema é aberto
e não deve conter segredo.

## Alternativas

1. Função serverless com service account (segredo no servidor).
2. Google Apps Script publicado como web app (URL pública abusável).
3. Google Identity Services + Picker, escopo `drive.file`, sem servidor.
4. Banco público append-only (ex.: Supabase com RLS só `insert`).

## Decisão proposta

Opção 3: leitura continua anônima por API key; escrita usa a credencial Google do
próprio usuário, escolhendo a pasta no Picker. Token só em memória; nenhum
segredo no repositório.

## Justificativa

É o único desenho que entrega envio + download sem servidor, sem segredo e sem
custo, usando a ACL do Drive como controle de quem escreve.

## Consequências

- Positivas: escrita segura; `drive.file` é escopo não sensível (sem verificação
  do Google); base de código continua vanilla.
- Negativas: exige conta Google para enviar; depende de OAuth Client ID e Picker
  API configurados; upload resumable é mais complexo (CORS do `Location`).
- Alternativas rejeitadas registradas em `ADR-0008` e `TENT-0001`.

## Evidência

Conversa `81d336b4d5374108ae87269fbc9e7681` (2026-12-07) —
`09_EVIDENCIAS/conversas/2026-12-07-conversa-81d336b4.md`.
`03_ARQUITETURA/proposta-envio-pelo-site.md`.

## Pendências para aceitar

Confirmar as 4 decisões de produto e executar o smoke test (`TASK-0002`).

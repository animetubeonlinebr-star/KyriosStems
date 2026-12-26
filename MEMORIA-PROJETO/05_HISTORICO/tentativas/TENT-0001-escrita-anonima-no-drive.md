# TENT-0001 — Escrita no Drive sem servidor e sem login (avaliada e rejeitada)

- Status: ENCERRADA — inviável como proposto
- Data: 2026-12-07
- Ambiente: navegador, Google Drive API v3
- Relacionados: `ADR-0008`, `REQ-0008`, `REQ-0202`

## Objetivo

Permitir que qualquer visitante salve arquivos no Drive mantendo tudo no
navegador, sem servidor e sem conta.

## Hipóteses avaliadas

| Hipótese | Procedimento | Resultado |
|---|---|---|
| H1: usar a API key para criar arquivos | Ler a documentação de `files.create` e o modelo de credenciais do Google | FALHOU por desenho: API key só autoriza leitura de dados públicos; escrita exige escopo OAuth ou service account |
| H2: guardar uma "contracheave" num arquivo do repositório | Analisar o que o atacante tem acesso | FALHOU por desenho: repositório público ⇒ a chave é pública; criptografia não concede permissão |
| H3: derivar a chave de uma senha digitada | — | Viável, mas equivale a login (`ADR-0007` é o caminho sem senha) |
| H4: URL pública de web app (Apps Script) | — | Viável, porém quem descobrir a URL escreve; exige moderação |

## Causa

Não é limitação de implementação: é o modelo de credenciais do Google e a
definição de "aberto sem identidade". Confirmado por documentação e por revisão
das alternativas, **não** por teste em conta real.

## Próxima ação

Se escrita for aprovada, seguir `ADR-0007` (identidade do usuário) — e começar
pelo smoke test de `TASK-0002`.

## Evidência

Conversa `81d336b4...` (2026-12-07):
`09_EVIDENCIAS/conversas/2026-12-07-conversa-81d336b4.md`.

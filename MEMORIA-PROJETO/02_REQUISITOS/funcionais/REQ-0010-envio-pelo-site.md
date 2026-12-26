# REQ-0010 — Envio de sessões pelo site (PROPOSTO, não aprovado)

- Status: PROPOSTO
- Prioridade: indefinida (depende do responsável)
- Origem: conversa OpenHands `81d336b4d5374108ae87269fbc9e7681` (2026-12-07) —
  `09_EVIDENCIAS/conversas/2026-12-07-conversa-81d336b4.md`
- Relacionados: `ADR-0007` (proposta), `TENT-0001` (alternativas rejeitadas),
  `PEND-02`

## Descrição proposta

Permitir que o usuário envie uma sessão pelo site sem servidor e sem segredo no
repositório: ele autoriza o app com a **própria** conta Google (Google Identity
Services), escolhe a pasta de destino no **Google Picker** e o app grava com o
escopo `drive.file` (não sensível, sem verificação do Google).

## Critérios de aceitação propostos

1. Nenhum token, chave ou segredo no repositório; token só em memória.
2. Só escreve onde o usuário já é Editor (ACL do Drive é o controle).
3. Upload resumable com progresso; nada acima de ~5 MB em upload simples.
4. Sem Client ID configurado, o botão fica desabilitado explicando o que falta.

## Estado

**Nada implementado.** Requer: 5 passos no Google Cloud (ver `PEND-02`), 4
decisões do responsável e o smoke test descrito em `TASK-0002`.
Não tratar esta proposta como decisão: ver `ADR-0007` e a regra 3.2 do SMPP.

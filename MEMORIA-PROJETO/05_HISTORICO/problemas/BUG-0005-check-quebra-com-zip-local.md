# BUG-0005 — `npm run check` falha com `.zip` local, mesmo gitignored

- Status: ABERTO (armadilha conhecida, não corrigida)
- Severidade: média (bloqueia a verificação local sem motivo real)
- Encontrado em: 2026-12-26
- Componente: `tests/check-project.js` (grupo "Privacidade")
- Relacionados: `REQ-0203`, `PROC-0004`

## Sintoma

A verificação falhou com:

```text
Privacidade
  FALHA arquivo de midia no repositorio: .agent_tmp/transcripts/conversa-81d336b4-events.zip
```

## Causa confirmada

O script percorre o **diretório** (`walk(ROOT)`) e ignora apenas `.git/` e
`node_modules/`. Qualquer `.zip`/`.wav` local — inclusive em pasta gitignored
como `.agent_tmp/` — reprova a verificação.

## Correção possível

Percorrer os arquivos rastreados (`git ls-files`) ou respeitar o `.gitignore`.

## Contorno usado

Mover o artefato para fora do repositório antes de rodar o check.

## Evidência

Saída acima e `09_EVIDENCIAS/testes/TEST-0001-verificacao-integridade.md`.

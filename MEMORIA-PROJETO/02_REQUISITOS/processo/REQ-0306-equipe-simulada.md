# REQ-0306 — Processo de equipe de desenvolvimento simulado

- Status: APROVADO (ordem direta do responsável, 2026-12-26); IMPLEMENTADO como processo em `PROC-0007`
- Prioridade: importante
- Origem: instrução do responsável em 2026-12-26 ("leia equipe.md e estruture uma
  rotina de processos simulando uma equipe completa")
- Relacionados: `PROC-0007`, `PEND-09`

## Descrição

O trabalho segue uma rotina de equipe completa — papéis, artefatos de handoff e
portões de qualidade — mesmo quando executado por um único agente. A rotina está
em `06_PROCEDIMENTOS/equipe.md`.

## Critérios de aceitação

1. Cada etapa passa pelos papéis definidos (produto, arquitetura, desenvolvimento,
   QA, revisão independente, release, memória).
2. Cada portão tem artefato verificável, não declaração de intenção.
3. A revisão independente não é feita pelo mesmo papel que implementou — o agente
   troca de chapéu e registra o resultado.

## Observação

O arquivo `equipe.md` citado na ordem **não foi encontrado** no repositório nem no
ambiente em 2026-12-26 (`PEND-09`). A rotina foi construída a partir do SMPP e das
práticas já usadas no projeto; será alinhada quando o arquivo chegar.

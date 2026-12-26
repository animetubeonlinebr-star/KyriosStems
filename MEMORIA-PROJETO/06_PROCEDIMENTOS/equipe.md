# PROC-0007 — Equipe de desenvolvimento simulada

- Status: EM USO
- Registrado em: 2026-12-26
- Relacionados: `REQ-0306`, `REQ-0301`, `REQ-0305`, `PEND-09`

## Por que existe

A ordem do responsável em 2026-12-26 pediu uma rotina de processos que simule uma
equipe completa. O arquivo `equipe.md` citado na ordem **não foi encontrado**
(`PEND-09`); esta rotina foi derivada do SMPP e do que o projeto já pratica. Um
único agente executa todos os papéis, em sequência, trocando de chapéu e
produzindo o artefato de cada um.

## Papéis e artefatos

| Papel | Pergunta que responde | Artefato (onde fica) |
|---|---|---|
| **Produto (PO)** | O que entra nesta etapa e por quê? | requisito em `02_REQUISITOS/`, prioridade, critério de aceitação |
| **Arquitetura / Tech Lead** | Isso cabe na arquitetura atual? | ADR em `04_DECISOES/ADR/`, impacto em `03_ARQUITETURA/` |
| **Desenvolvimento** | Como fica o código? | diff em `main`, commits pequenos e descritivos |
| **QA** | Como sei que funciona? | `teste/teste.md` (cenário + resultado), `TEST-*` na memória |
| **Revisão independente** | O que o autor não viu? | parecer no relatório de encerramento |
| **Release / DevOps** | Pode publicar? | `npm run check` verde, workflow `verify`, `PROC-0005` |
| **Memória / Scribe** | O que a próxima IA precisa saber? | `MEMORIA-PROJETO/*`, `CHANGELOG.md`, `PROJECT_STATE.md` |

## Fluxo de uma etapa

```text
1. ENTRADA      ler AI_HANDOFF + PROJECT_STATE + requisito relacionado
                 ↓ (portão: entendi o pedido e o que não pode mudar?)
2. PLANO        PO define escopo; Tech Lead decide se exige ADR
                 ↓ (portão: mudança de escopo/arquitetura tem aprovação?)
3. TESTE ANTES  QA escreve/atualiza o cenário em teste/teste.md
                 ↓ (portão: existe cenário para o que vai mudar?)
4. IMPLEMENTAÇÃO em main, commits pequenos
                 ↓ (portão: npm run check + sintaxe verdes?)
5. TESTE        QA executa o ciclo e registra resultado real
                 ↓ (portão: nada FALHOU sem BUG registrado?)
6. REVISÃO      leitura independente do diff contra o requisito
                 ↓ (portão: afirmações sem evidência? código morto?)
7. PUBLICAÇÃO   push em main; workflow verify/deploy
                 ↓ (portão: CI verde?)
8. MEMÓRIA      atualizar memória em memoria; push
                 ↓ (portão: check:memoria verde? estado cita o commit?)
9. ENCERRAMENTO relatório em 11_CONTEXTO_DE_SESSAO/encerramentos/
```

## Definition of Ready (antes de começar)

- Requisito com origem e critério de aceitação (ou `BUG-*` com sintoma
  reproduzível).
- Se depende de decisão do responsável: decisão tomada ou explicitamente
  bloqueada.
- Se depende de configuração externa: registrada como `PEND-*`.

## Definition of Done (antes de encerrar)

- Critério de aceitação verificado **com evidência** (comando, data, saída).
- Teste correspondente em `teste/teste.md` atualizado.
- `npm run check` e `npm run check:memoria` verdes.
- Memória atualizada: requisito/decisão/evento/problema/estado/changelog.
- Relatório de encerramento com classificação real (`CONCLUIDA_E_VALIDADA`,
  `PARCIALMENTE_CONCLUIDA`, `BLOQUEADA`…).

## Revisão independente (como fazer sozinho)

Trocar de papel de propósito e responder, por escrito:

1. O diff faz o que o requisito pede — e **só** isso?
2. Alguma afirmação de "funciona" está sem execução registrada?
3. Ficou código, CSS, constante ou comentário órfão? (Este projeto já produziu
   seis desses: `BUG-0001`…`BUG-0006`.)
4. Algum teste deixou de cobrir o que a mudança toca?
5. A memória continua verdadeira sobre o estado?

## Regras de convivência entre papéis

- QA não corrige: registra e devolve.
- Desenvolvimento não aprova requisito próprio: quando a mudança é de escopo, é
  o responsável (PO humano) quem decide.
- Memória não inventa: sem evidência, `NÃO VERIFICADO`.
- Release não publica com portão vermelho, mesmo que "só falte um detalhe".

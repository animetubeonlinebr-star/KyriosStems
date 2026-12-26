# TASK-0001 — Criar a memória persistente do projeto

- Status: CONCLUIDA_E_VALIDADA
- Responsável: agente OpenHands (a pedido do responsável do projeto)
- Prioridade: alta
- Data: 2026-12-26

## Objetivo

Criar, conforme o SMPP (`memoria.md`), a memória externa do KyriosStems em uma
branch dedicada, a partir do estado real do repositório e da conversa recuperada
de 2026-12-07.

## Requisitos relacionados

`REQ-0001` … `REQ-0010`, `REQ-0101` … `REQ-0106`, `REQ-0201` … `REQ-0203`
(documentar, não alterar).

## Critérios de aceitação

1. `memoria.md` versionado na branch `memoria`.
2. Estrutura de `MEMORIA-PROJETO/` conforme seção 4 do SMPP, sem diretórios
   vazios.
3. Identidade, requisitos, arquitetura, ADRs, histórico, procedimentos, estado,
   transmissão, evidências e metadados preenchidos.
4. Afirmações sobre o código sustentadas por inspeção; o que não foi verificado
   marcado como tal.
5. Validação do Passo 1.10 registrada em `09_EVIDENCIAS/validacoes/`.
6. `npm run check` continua verde (nada do app foi alterado).

## Restrições

- Não alterar código de produção.
- Não aprovar `ADR-0007` nem mudar escopo.
- Não criar credenciais nem inventar dados ausentes.

## Arquivos envolvidos

`memoria.md`, `MEMORIA-PROJETO/**`, `tests/check-memoria.js`, `package.json`
(script `check:memoria`), `AGENTS.md` (ponteiro).

## Plano

1. Inventariar fontes e verificar o estado real.
2. Criar identidade e glossário.
3. Consolidar requisitos e arquitetura.
4. Registrar ADRs, histórico e tentativas.
5. Documentar procedimentos e estado.
6. Preencher transmissão, evidências e metadados.
7. Validar (Passo 1.10) e versionar.

## Testes

`npm run check`, `npm run check:memoria`, laço de sintaxe dos módulos —
resultados em `09_EVIDENCIAS/testes/TEST-0001-verificacao-integridade.md`.

## Resultado

Memória criada e validada. Classificação: `CONCLUIDA_E_VALIDADA` para a memória;
nada foi implementado no produto.

## Evidências

`09_EVIDENCIAS/validacoes/VALIDACAO-0001-memoria-inicial.md`,
`11_CONTEXTO_DE_SESSAO/encerramentos/TASK-0001-encerramento.md`.

## Pendências

`PEND-01` … `PEND-08` permanecem abertas (nenhuma é da memória em si).

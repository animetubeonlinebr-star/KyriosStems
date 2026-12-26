# REQ-0305 — Rotina de testes viva em `teste/teste.md`

- Status: APROVADO (ordem direta do responsável, 2026-12-26); IMPLEMENTADO no commit `c5a19e5`
- Prioridade: essencial
- Origem: instrução do responsável em 2026-12-26
- Relacionados: `PROC-0006`, `TEST-0002`, `ADR-0010`

## Descrição

A rotina completa de testes vive em `teste/teste.md` na branch `main`. Ela é
atualizada **a cada erro** encontrado e **a cada resultado diferente do
esperado**; antes de iniciar um ciclo, os cenários possíveis são revisados e o
arquivo é atualizado.

## Critérios de aceitação

1. Todo erro novo entra na seção de erros do arquivo, com ID, sintoma, origem e
   o teste que o cobre.
2. Todo resultado inesperado entra como registro do ciclo, e o cenário é ajustado
   para capturar o que faltou observar.
3. Todo requisito novo ganha cenário **antes** de ser testado.
4. Nenhum ciclo termina com `FALHOU` sem registro correspondente.
5. O arquivo registra ambiente, commit e data de cada ciclo.

## Evidência

`teste/teste.md` v2 (2026-12-26) — seções 5, 8, 9, 10 e 11; `TEST-0002`.

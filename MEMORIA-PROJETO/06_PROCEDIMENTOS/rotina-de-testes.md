# PROC-0006 — Rotina de testes (ciclo)

- Status: EM USO
- Registrado em: 2026-12-26
- Relacionados: `REQ-0305`, `TEST-0002`, `PROC-0004`, `ADR-0010`

## Onde está a rotina

`teste/teste.md`, na branch `main`. **Este documento não duplica a rotina**: ele
explica como executá-la e como mantê-la em sincronia com a memória.

## Ciclo, em ordem

1. **Preparar** — confirmar commit (`git log -1`), modo (demo ou real), ausência
   de `.zip`/`.wav` no diretório (`BUG-0005`).
2. **Automatizar primeiro** — `npm run check` e o laço de sintaxe; se falhar,
   nenhum teste manual vale.
3. **Revisar cenários** — ler a seção 9 do `teste/teste.md` (erros conhecidos) e
   a seção 7 ("antes de iniciar"); acrescentar cenário para o que a etapa mudou.
4. **Executar manual** — TM-01…TM-16 e TNF-01…TNF-06, anotando status.
5. **Registrar** — preencher a seção 8 (ciclo) com data, commit, ambiente e
   resultado por ID.
6. **Atualizar o arquivo** — todo erro novo vira linha em 9; todo resultado
   inesperado vira registro do ciclo e ajuste de cenário.
7. **Sincronizar memória** — na branch `memoria`: `TEST-0002` (ou novo `TEST`),
   `BUG-*` correspondentes, `07_ESTADO/bugs.md`, `PROJECT_STATE.md`,
   `CHANGELOG.md`.
8. **Fechar** — conferir os critérios de saída da seção 12 do `teste/teste.md`.

## Regras que vêm do SMPP

- Teste não executado **não** é teste aprovado (`PROC-0004`).
- `npm run check` verde não valida comportamento.
- Resultado esperado vem do requisito, não do que o código faz hoje. Se o código
  divergir, o registro é o defeito, não a "atualização" do esperado.

## Estados de fixture

Para estados impossíveis em modo demo (biblioteca vazia), usar cópia em `/tmp`
com `demoLibrary()` vazio, servida em outra porta — nunca comitar a fixture
(`teste/teste.md`, seção 5.1).

## Quando o teste falha e é bug de produto

1. Registrar em `teste/teste.md` (seção 9) **antes** de corrigir.
2. Criar `BUG-*` na memória com sintoma, causa confirmada e evidência.
3. Corrigir em `main`, repetir o cenário, atualizar status para `CORRIGIDO em
   <commit>` no teste e `RESOLVIDO` na memória.

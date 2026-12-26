# EVT-0001 — Primeira arquitetura: backend Node + Aiven PostgreSQL

- Data: anterior a 2026-12-07 (data exata desconhecida)
- Responsável: responsável do projeto
- Tarefa relacionada: —
- Componentes afetados: repositório inteiro
- Estado: SUPERADO

## Contexto

O projeto nasceu como aplicação com backend Node, banco PostgreSQL gerenciado
(Aiven) e Google Drive para os arquivos.

## Acontecimento

A arquitetura foi abandonada porque o GitHub Pages não executa servidor: não
havia onde hospedar o Node sem custo e sem operação.

## Resultado observado

`AGENTS.md` registra a branch `backend-aiven-drive-legacy` como preservação
histórica dessa etapa.

## Impacto

Origem de duas decisões vigentes: `ADR-0001` (estático) e `ADR-0002` (sem banco).

## Evidências

`AGENTS.md` (tabela de histórico).

## Verificação

**NÃO VERIFICADO** em 2026-12-26: a branch citada não aparece em `git branch -r`
(o remoto só tem `main`) e o clone é raso. Ver `CONFLITO-0001`.
A data e o conteúdo da arquitetura anterior não podem ser conferidos aqui.

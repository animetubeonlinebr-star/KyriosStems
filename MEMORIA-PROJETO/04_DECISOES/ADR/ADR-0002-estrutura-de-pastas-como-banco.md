# ADR-0002 — A estrutura de pastas do Drive é a fonte da verdade (sem banco)

- Status: ACEITA
- Data: anterior a 2026-12-07
- Responsável: responsável do projeto (`PEND-06`)
- Substitui: persistência em PostgreSQL (arquitetura legada)
- Substituída por: —

## Contexto

Havia banco relacional com metadados de músicas e sessões. Manter banco e Drive
em sincronia criava dois donos da verdade.

## Alternativas

1. Banco + rotina de ingestão do Drive (cron/service account).
2. Estrutura de pastas como modelo, sem banco.

## Decisão

A árvore de pastas é o modelo de dados. Nada é persistido: pasta = música,
subpasta = sessão, nome = rótulo, `song.json` opcional para metadados extras.

## Justificativa

Elimina sincronização, migração de esquema, backup e hospedagem de banco.
"Organizar a biblioteca é organizar pastas."

## Consequências

- Positivas: zero manutenção; renomear pasta é editar o catálogo.
- Negativas: busca e agregação dependem de varrer o Drive a cada carga; nomes de
  pasta viram dados (renomear pode quebrar a chave de `sessions` no `song.json`).
- Risco: sem índice, bibliotecas grandes custam uma requisição por música.

## Evidência

`js/repositories/drive-repository.js`, `README.md`, `AGENTS.md`, `REQ-0002`.

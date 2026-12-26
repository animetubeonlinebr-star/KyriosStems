# TASK-0004 — Conectar a biblioteca real do Drive

- Status: TODO (bloqueada por configuração externa)
- Responsável: responsável do projeto
- Prioridade: alta (sem isso o site mostra dados de exemplo)

## Objetivo

Fazer o catálogo ler a biblioteca real: pasta pública, Drive API ativa, API key
restrita por sites e `js/core/config.js` preenchido.

## Requisitos relacionados

`REQ-0001`, `REQ-0007`, `REQ-0105`, `REQ-0202`.

## Critérios de aceitação

1. `isDriveConfigured()` retorna `true`.
2. Catálogo lista as músicas reais, **sem** o aviso de demonstração.
3. Download de um pacote funciona sem login.
4. Aviso "não configurada" desaparece; aviso "falhou" só aparece em falha real.

## Restrições

- Nenhuma credencial de escrita no repositório.
- Não remover o aviso de demonstração do código (`REQ-0007`).

## Arquivos envolvidos

`js/core/config.js` (único arquivo alterado).

## Plano

1. Compartilhar a pasta no Drive (leitor, por link).
2. Ativar Google Drive API e criar/limitar a API key.
3. Preencher `driveApiKey` e `driveRootFolderId`.
4. Abrir por HTTP, conferir o catálogo e o download.

## Testes

`NAO_EXECUTADO` — depende de `PEND-01`.

## Resultado

Não iniciado.

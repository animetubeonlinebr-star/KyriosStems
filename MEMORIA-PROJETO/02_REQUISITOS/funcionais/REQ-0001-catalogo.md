# REQ-0001 — Catálogo de músicas

- Status: IMPLEMENTADO
- Prioridade: essencial
- Origem: `README.md` (documentação do projeto)
- Relacionados: `ADR-0001`, `ADR-0002`, `TASK-0002`

## Descrição

A página inicial (`index.html`) lista todas as músicas da pasta raiz do Drive,
com capa, título, artista, tom, BPM, quantidade de sessões e tamanho total.

## Critérios de aceitação

1. Cada pasta de primeiro nível da raiz aparece como uma música.
2. O nome da pasta é usado como título quando não há `song.json`.
3. O estado de carregamento aparece antes da resposta e nenhum erro de rede
   trava a página (`withTimeout`).

## Evidência

- `js/pages/catalog.js`, `js/services/library-service.js`,
  `js/repositories/drive-repository.js`.
- Inspeção de código em 2026-12-26. **Sem teste de comportamento**: nenhum teste
  automatizado abre a página. Não declarar como `TESTADO`.

# TEST-0003 — Ciclo 2: descoberta pela documentação

- **Registro:** TEST-0003
- Status: PASSOU
- Data: 2026-12-26
- Commit testado: `main @ 419ef3d`
- Escopo: portões de documentação — nenhuma tela foi aberta; código de aplicação
  inalterado desde `TEST-0002`
- Relacionados: `REQ-0307`, `PROC-0006`, `TASK-0006`, `EVT-0007`

## Execução

| Verificação | Resultado | Observação |
|---|---|---|
| TA-01 `npm run check` | PASSOU | 21 módulos, 134 classes, 2 páginas, 0 problemas |
| TA-02 sintaxe (21 módulos) | PASSOU | nenhum `SyntaxError` |
| TA-03 `check:memoria` | NAO_APLICAVEL em `main` | roda nesta branch |
| TA-04 CI | PASSOU | run `52034797323`, "Deploy to GitHub Pages", 34 s (verify + deploy), em 2026-12-27 00:57 UTC |
| TA-05 portões de documentação | PASSOU | `README.md` e `AGENTS.md` citam memória e testes; `AI_HANDOFF`, `PROJECT_STATE` e `equipe.md` existem em `origin/memoria` |
| TM-17 descoberta pela documentação | PASSOU | seção "Memória e testes" responde o que é, onde está e para que serve |

Cenários funcionais (`TM-01`…`TM-16`) e não funcionais (`TNF-01`…`TNF-06`) **não
foram reexecutados**: o código não mudou. Mantêm o resultado de `TEST-0002`.

## Resultado inesperado

`git fetch origin memoria` não cria `origin/memoria` neste clone raso (refspec
mapeia só `main`), então o portão `TA-05` falhava dizendo que a memória não
existe. Corrigido com `git fetch origin memoria:refs/remotes/origin/memoria`, no
comando do portão e na instrução do `README.md`.

Resíduo evitado antes do commit: o primeiro rascunho da seção do `README.md` saiu
duplicado (duas subseções + a seção) e foi reescrito antes de entrar no
repositório.

## O que este ciclo **não** prova

- Nada sobre o comportamento da aplicação (nenhum cenário funcional reexecutado).
- Nada sobre o modo real do Drive (`PEND-01`).
- Que a memória está alinhada ao `equipe.md` — o arquivo segue ausente
  (`PEND-09`).

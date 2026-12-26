# TEST-0002 — Ciclo 1 da rotina de testes

- **Registro:** TEST-0002
- Status: PASSOU com falhas registradas (2 falhas de interface, 2 cenários bloqueados)
- Data: 2026-12-26
- Ambiente: Linux, Node v24.22.3, Python 3 `http.server` (portas 12000 e 12001),
  Chromium via automação de navegador
- Commit testado: `main @ c5a19e5` (CI em `main @ 2a9c373`)
- Rotina: `teste/teste.md` (branch `main`), seções 4 a 8
- Relacionados: `REQ-0305`, `PROC-0006`, `TASK-0005`, `BUG-0001`, `BUG-0007`,
  `BUG-0008`, `BUG-0009`

## Execução

| Grupo | Resultado |
|---|---|
| TA-01 `npm run check` | PASSOU — 21 módulos, 134 classes, 2 páginas, 0 problemas |
| TA-02 sintaxe (21 módulos) | PASSOU — nenhum `SyntaxError` |
| TA-03 `check:memoria` | NAO_APLICAVEL em `main` (existe na branch `memoria`) |
| TA-04 CI | PASSOU — run `52009465155`, workflow "Deploy to GitHub Pages", 31 s (verify + deploy) |
| TM-01…TM-16 | 13 PASSOU (1 com ressalva) · 1 FALHOU · 2 BLOQUEADO |
| TNF-01…TNF-06 | 2 PASSOU · 1 PASSOU parcial · 2 NAO_EXECUTADO · 1 BLOQUEADO |

## Cenários que falharam

| ID | Cenário | Observado | Defeito |
|---|---|---|---|
| TM-08 | Biblioteca vazia (fixture `/tmp/fixture-vazio`) | "Acessar o painel" é `<a>` **sem `href`**; texto manda a um painel inexistente | `BUG-0001` (reproduzido) |
| TM-15 | Música inexistente | mensagem correta, mas o título "Sessões" do esqueleto permanece acima | `BUG-0009` |

## Resultado inesperado

O toast de erro do download em modo demo não foi capturado por leitura de DOM
(elemento transitório). O cenário `TM-12` passou a exigir captura de tela
(`TST-P01`), em vez de afirmar que "não há aviso".

## O que este ciclo **não** prova

- Modo real (Drive): `TM-03`, `TM-13`, `TNF-04` dependem de `PEND-01`.
- Mobile e console: `TNF-01` e `TNF-03` não executados.
- Nenhuma automação de navegador existe; o ciclo é manual e repetível apenas por
  quem o executa.

## Arquivo atualizado

`teste/teste.md` v2: `TM-08` e `TM-15` com resultado real, seção 5.1 (técnica de
fixture), `BUG-0007`…`0009` na seção 9, pendências `TST-P01`…`TST-P07` na seção
10.

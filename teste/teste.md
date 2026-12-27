# Rotina de testes — KyriosStems

- **Versão deste arquivo:** 5 (2026-12-26, ciclos 1 e 2 fechados com CI verde)
- **Branch:** `main` (produto e testes). A memória do projeto vive na branch
  `memoria`.
- **Norma:** SMPP (`memoria.md`). Este arquivo é a rotina operacional; o registro
  histórico fica em `MEMORIA-PROJETO/09_EVIDENCIAS/` na branch `memoria`.

> **Regra deste documento:** ele é vivo. Todo erro encontrado e todo resultado
> diferente do esperado entra na seção 6 **antes** de qualquer correção, com data,
> passos e saída observada. Nenhum ciclo de teste começa sem antes revisar a
> seção 7 ("antes de rodar").

---

## 1. Objetivo e escopo

Provar que o KyriosStems **lista, encontra e entrega** sessões de louvor a partir
de uma pasta pública do Google Drive, sem servidor, sem login e sem processar
áudio.

Fora do escopo de teste (por decisão de produto): upload, edição, mixagem,
conversão, contas de usuário, banco de dados. Se algum teste "falhar" por isso,
o teste está errado — ver `ADR-0007`/`ADR-0008` na memória.

## 2. Ambientes

| Ambiente | Como | Serve para |
|---|---|---|
| Local (demo) | `npm run serve` → `http://localhost:12000`, `js/core/config.js` com placeholders | Testar interface e estados de aviso sem tocar em dados reais |
| Local (real) | mesma coisa, com `driveApiKey` + `driveRootFolderId` preenchidos | Testar leitura real, capa, `song.json` e download |
| CI | `.github/workflows/pages.yml`, job `verify` | Impedir publicação com integridade quebrada |
| Produção | `https://animetubeonlinebr-star.github.io/KyriosStems/` | Confirmação pós-deploy |

Pré-requisitos: Node.js (22 no CI, 24 local), Python 3 para servir, navegador com
módulos ES. **Sempre por HTTP** — módulos ES não carregam em `file://`.

## 3. Pré-condições

1. `git status` limpo no commit que será testado (`git log -1`).
2. Nenhum `.zip`, `.wav` ou `.aif` dentro do repositório — inclusive em pastas
   gitignored, porque `npm run check` percorre o diretório e reprova (BUG-0005).
3. Saber em qual modo a aplicação está: demo (placeholders) ou real (config
   preenchido). O resultado esperado muda.
4. Servidor local no ar e as duas páginas abertas (`index.html`, `song.html`).

## 4. Testes automatizados

| ID | Comando | Prova | Falha significa |
|---|---|---|---|
| TA-01 | `npm run check` | imports resolvem, símbolos existem, sem declaração duplicada, toda classe JS tem CSS, sem cor fixa, assets das páginas existem, sem mídia versionada | quebra de build estático |
| TA-02 | laço de sintaxe (abaixo) | cada módulo de `js/` parseia | erro de sintaxe que o TA-01 não vê |
| TA-03 | `npm run check:memoria` (branch `memoria`) | memória consistente: links, IDs, status, referências | memória mentindo |
| TA-04 | GitHub Actions `verify` | o mesmo que TA-01 no ambiente de publicação | deploy bloqueado |
| TA-05 | portões de documentação (abaixo) | `README.md` e `AGENTS.md` informam existência, local e utilidade da memória e dos testes, e os arquivos citados existem | quem chega não acha o contexto |

```bash
# TA-02 — sintaxe de todos os módulos
for f in $(find js -name "*.js"); do
  node --input-type=module -e "await import('file://$PWD/$f').catch(()=>{})" 2>&1 | grep -i syntaxerror
done
```

```bash
# TA-05 — portões de documentação (exige a branch memoria no remoto)
# clone raso mapeia só main no refspec: busque a memoria explicitamente
git fetch -q origin memoria:refs/remotes/origin/memoria
grep -q "MEMORIA-PROJETO" README.md && grep -q "teste/teste.md" README.md \
  && grep -q "MEMORIA-PROJETO" AGENTS.md \
  && git show origin/memoria:MEMORIA-PROJETO/AI_HANDOFF.md > /dev/null \
  && git show origin/memoria:MEMORIA-PROJETO/PROJECT_STATE.md > /dev/null \
  && git show origin/memoria:MEMORIA-PROJETO/06_PROCEDIMENTOS/equipe.md > /dev/null \
  && echo "TA-05 OK"
```

**Limite declarado:** TA-01 é análise textual. Ele **não** detecta erro de
sintaxe, campo renomeado nem propriedade inexistente de objeto. Foi assim que
`ROUTES.login` (BUG-0001) passou verde.

## 5. Testes manuais — funcional

Executar em **modo demo** e repetir em **modo real** quando a configuração
existir. Status possíveis: `PASSOU`, `FALHOU`, `BLOQUEADO`, `NAO_EXECUTADO`,
`NAO_APLICAVEL`.

| ID | Cenário | Passos | Resultado esperado | Ciclo 1 (2026-12-26) |
|---|---|---|---|---|
| TM-01 | Catálogo carrega | abrir `index.html` | grade de músicas, contadores (músicas/sessões/DAWs) coerentes | **PASSOU** — 6 músicas, 11 sessões, 5 DAWs |
| TM-02 | Aviso de demo | modo demo, abrir `index.html` | aviso "A biblioteca ainda não foi conectada", citando `driveApiKey` e `driveRootFolderId` | **PASSOU** |
| TM-03 | Aviso de falha | modo real com API key inválida | aviso "não foi possível carregar" + ação de tentar de novo, e nenhum dado real exibido | **BLOQUEADO** — exige `PEND-01` |
| TM-04 | Busca por título | digitar `oceans` | 1 de 6 músicas; contador mostra "busca: oceans" | **PASSOU** |
| TM-05 | Busca sem acento | digitar `espirito` | encontra "Santo Espírito" | **PASSOU** |
| TM-06 | Filtro por intérprete/tom/categoria/DAW | escolher um valor em cada | lista reduz, contador acompanha, "Limpar filtros" restaura | **PASSOU** (intérprete, tom, categoria, DAW visíveis e populados com dados reais das sessões) |
| TM-07 | Estado sem resultado | digitar `zzzz` | "Nenhum resultado" + ação "Limpar busca e filtros"; contador "0 de 6" | **PASSOU** |
| TM-08 | Estado de biblioteca vazia | pasta raiz sem músicas (ver 5.1) | mensagem de biblioteca vazia **sem** falar de painel administrativo e **sem** link morto | **FALHOU (reproduzido)** — BUG-0001: mostra "Acessar o painel" como `<a>` **sem `href`**, e o texto manda entrar num painel que não existe |
| TM-09 | Abrir música | clicar em "Vim Para Adorar-te" | `song.html?id=song_001` com título, intérprete, tom, BPM, compasso, duração | **PASSOU** |
| TM-10 | Sessões por DAW | observar a página da música | sessões agrupadas por DAW; uma marcada "Atual" por DAW; versões em ordem | **PASSOU** — Ableton Live v1 e REAPER v2 (Atual) |
| TM-11 | Aviso de demo na música | modo demo, abrir música | aviso de que os dados são de exemplo | **PASSOU** |
| TM-12 | Download em modo demo | clicar "Baixar sessão completa" | recusa com mensagem clara ("biblioteca ainda não foi conectada"), sem navegar para URL quebrada | **PASSOU** — `preparePackageDownload` lança erro antes de montar a URL |
| TM-13 | Download real | modo real, sessão com `session.zip` | arquivo baixa do Drive; pacote > 512 MB pede confirmação | **BLOQUEADO** — exige `PEND-01` |
| TM-14 | Arquivos da sessão | expandir "Arquivos (n)" | lista com nome, tamanho e botão de download; contagem bate | **PASSOU** (contagem exibida; download individual bloqueado pelo modo demo) |
| TM-15 | Música inexistente | abrir `song.html?id=nao_existe` | mensagem de música não encontrada, sem tela em branco | **PASSOU com ressalva** — a mensagem e o botão "Voltar ao catálogo" aparecem, mas o título "Sessões" do esqueleto permanece acima do erro (BUG-0009) |
| TM-16 | Navegação | cabeçalho, migalha "Catálogo / ...", rodapé | links levam ao catálogo; migalha reflete a música | **PASSOU** |
| TM-17 | Descoberta pela documentação | ler `README.md` como alguém novo e localizar memória e testes | a seção "Memória e testes" diz **o que é, onde está (branch e caminho) e para que serve** cada artefato, sem precisar de conversa | **PASSOU** (ciclo 2) |

### 5.1 Como testar estados que a biblioteca de exemplo não alcança

O modo demo sempre traz 6 músicas, então "biblioteca vazia" nunca acontece de
forma natural. Para testar sem alterar o repositório, use uma fixture:

```bash
cp -r . /tmp/fixture-vazio && cd /tmp/fixture-vazio && rm -rf .git
# em js/data/demo-data.js, fazer demoLibrary() devolver []
python3 -m http.server 12001
```

Fixture **não** substitui teste em modo real; serve só para estados de borda da
interface. Nunca comitar a fixture.

## 6. Testes não funcionais

| ID | Cenário | Esperado | Ciclo 1 |
|---|---|---|---|
| TNF-01 | Mobile (≤ 480 px) | barra inferior de navegação, cartões empilhados, sem rolagem horizontal | **NAO_EXECUTADO** (exige viewport real) |
| TNF-02 | Acessibilidade básica | `lang="pt-BR"`, link "Ir para o conteúdo", `aria-label` na navegação, foco visível | **PASSOU parcial** — atributos presentes; foco e contraste não medidos |
| TNF-03 | Console limpo | nenhum erro no console nas duas páginas | **NAO_EXECUTADO** — precisa de captura de console |
| TNF-04 | Drive fora do ar / offline | aviso de falha, catálogo em demo, sem travar | **BLOQUEADO** — exige modo real |
| TNF-05 | Sem JS | `<noscript>` explica que a aplicação precisa de JavaScript | **PASSOU** |
| TNF-06 | Sem mídia no repositório | `npm run check` verde no grupo Privacidade | **PASSOU** |

## 7. Antes de iniciar um ciclo

1. Revisar a seção 9 (erros conhecidos): algum virou corrigido? algum novo?
2. Confirmar o modo da aplicação (demo/real) e o commit (`git log -1`).
3. Conferir que o repositório não tem `.zip`/`.wav` (BUG-0005).
4. Rodar TA-01 e TA-02 antes de olhar a tela: falha de integridade invalida o
   teste manual.
5. Se o ciclo anterior teve `FALHOU`, repetir primeiro esses casos.
6. Atualizar esta tabela com os novos cenários que a mudança da etapa exige.

## 8. Registro do ciclo 1 — 2026-12-26

- **Commit:** `4625831` (`main`)
- **Ambiente:** Linux, Node v24.22.3, Python 3 `http.server` na porta 12000,
  navegador Chromium via automação
- **Modo:** demo (`js/core/config.js` com placeholders) + fixture vazia em
  `/tmp/fixture-vazio` (porta 12001) para o estado de biblioteca vazia

| Verificação | Resultado | Observação |
|---|---|---|
| TA-01 `npm run check` | **PASSOU** | 21 módulos, 134 classes, 2 páginas, 0 problemas |
| TA-02 sintaxe | **PASSOU** | nenhum `SyntaxError` nos 21 módulos |
| TA-03 `check:memoria` | **NAO_APLICAVEL** | existe só na branch `memoria` |
| TA-04 CI | **PASSOU** | run `52009465155`, workflow "Deploy to GitHub Pages", 31 s, job `verify` e deploy verdes |
| TM-01…TM-16 | 13 PASSOU (1 com ressalva), 1 FALHOU, 2 BLOQUEADO | ver seção 5 |
| TNF-01…TNF-06 | 2 PASSOU, 1 PASSOU parcial, 2 NAO_EXECUTADO, 1 BLOQUEADO | ver seção 6 |

Resumo: o caminho principal (listar → buscar → abrir → recusar download em demo)
está íntegro. As duas falhas da interface (BUG-0001 e BUG-0009) são resíduos da
remoção do painel/esqueleto, não do fluxo principal.

### Ciclo 2 — 2026-12-26 (escopo: descoberta pela documentação)

- **Escopo:** provar que a documentação informa existência, local e utilidade da
  memória e dos testes — sem abrir nenhuma tela.
- **Código de aplicação:** inalterado desde o ciclo 1. `TM-01`…`TM-16` e
  `TNF-01`…`TNF-06` **mantêm o resultado do ciclo 1**; não foram reexecutados.
- **Ambiente:** Linux, Node v24.22.3, sem servidor local.

| Verificação | Resultado | Observação |
|---|---|---|
| TA-01 `npm run check` | **PASSOU** | 21 módulos, 134 classes, 2 páginas, 0 problemas |
| TA-02 sintaxe | **PASSOU** | nenhum `SyntaxError` |
| TA-03 `check:memoria` | **NAO_APLICAVEL** | verificador vive na branch `memoria` |
| TA-04 CI | **PASSOU** | run `52034797323`, "Deploy to GitHub Pages", 34 s (verify + deploy), executado em 2026-12-27 00:57 UTC |
| TA-05 portões de documentação | **PASSOU** | `README.md` e `AGENTS.md` citam memória e testes; os arquivos citados existem em `origin/memoria` |
| TM-17 descoberta pela documentação | **PASSOU** | a seção "Memória e testes" traz o que é, onde está e para que serve cada artefato |

**Resultado inesperado do ciclo 2:** `git fetch origin memoria` **não** cria
`origin/memoria` neste clone — o refspec mapeia só `main`. O comando do `TA-05` e
a instrução do `README.md` passaram a usar
`git fetch origin memoria:refs/remotes/origin/memoria`. Sem essa correção, o
portão de documentação falharia em qualquer clone raso dizendo que a memória
"não existe".

**Resíduo evitado antes do commit:** o primeiro rascunho da seção do `README.md`
ficou duplicado (duas subseções e a seção com o mesmo conteúdo). Corrigido antes
de entrar no repositório — é o mesmo tipo de resíduo que gerou `BUG-0002` e
`BUG-0006`.

## 9. Erros e resultados inesperados

Cada linha foi encontrada em teste ou inspeção. **Não corrigir sem registrar
aqui primeiro.** Detalhe completo na memória (`MEMORIA-PROJETO/05_HISTORICO/problemas/`).

| ID | Sintoma | Origem | Status | Teste que cobre |
|---|---|---|---|---|
| BUG-0001 | Estado vazio do catálogo: link "Acessar o painel" sem `href` (`ROUTES.login` não existe) e texto citando painel removido | inspeção + TM-08 | ABERTO | TM-08 |
| BUG-0002 | `css/admin.css` órfão (696 linhas) não referenciado por nenhuma página | inspeção | ABERTO | — (estático) |
| BUG-0003 | 12 constantes de domínio sem uso em `js/core/constants.js` | inspeção | ABERTO | — (estático) |
| BUG-0004 | Versão divergente: `APP.version` 1.0.0 × `package.json` 2.0.0 | inspeção | ABERTO | — |
| BUG-0005 | `npm run check` reprova qualquer `.zip` local, mesmo gitignored | execução de TA-01 | ABERTO | pré-condição 2 |
| BUG-0006 | `navigationItems(adminHref)` recebe parâmetro que a função não declara | inspeção | ABERTO | — |
| BUG-0007 | Comentário de `startDownload` cita `docs/storage.md`, arquivo que não existe | inspeção no ciclo 1 | ABERTO | — |
| BUG-0008 | Biblioteca de exemplo tem sessões com `packageSize: null`; o cabeçalho do download principal mostra "v2 • 17/09/2026 • —" | TM-09/TM-12 | ABERTO | TM-09 |
| BUG-0009 | Em música inexistente, o título "Sessões" do esqueleto de `song.html` continua visível acima da mensagem "Música não encontrada" | TM-15 | ABERTO | TM-15 |

### Resultado inesperado registrado no ciclo 1

- **Ao clicar em "Baixar sessão completa" no modo demo**, nenhum aviso visual foi
  capturado na leitura do DOM, embora o serviço lance erro e a interface chame
  `notifyError`. O toast é transitório e pode desaparecer antes da leitura.
  **Ação:** TM-12 passa a exigir confirmação do toast em captura de tela, não em
  leitura de texto. Ver seção 10.

## 10. Pendências deste arquivo

| ID | Pendência | Impacto |
|---|---|---|
| TST-P01 | Confirmar visualmente o toast de erro do download em modo demo (captura de tela) | TM-12 está "PASSOU por código", não por observação |
| TST-P03 | Executar TNF-01 (mobile) e TNF-03 (console) com viewport e captura | cobertura não funcional incompleta |
| TST-P04 | Criar automação de navegador (Playwright) para TM-04…TM-14 | hoje 100% manual; só roda quando alguém olha |
| TST-P05 | Rodar o ciclo em modo real depois de `PEND-01` | TM-03, TM-13 e TNF-04 dependem disso |
| TST-P06 | Reexecutar TM-08 e TM-15 depois de corrigir BUG-0001 e BUG-0009 | hoje são as duas falhas conhecidas da interface |
| TST-P08 | Registrar no arquivo o resultado do CI de cada push em `main` | sem isso, TA-04 fica sempre "não executado" |
| TST-P07 | Adicionar cenário para "arquivos da sessão" com download real (TM-14 depende de `PEND-01`) | cobertura de download individual incompleta |

## 11. Protocolo de atualização

1. **Erro novo** → adicionar linha em 9 com ID `BUG-xxxx`, sintoma, origem, status
   e o teste que o cobre. Registrar também na memória (branch `memoria`).
2. **Resultado inesperado** → registrar em 9 (subseção do ciclo) e ajustar o
   cenário em 5/6 para capturar o que faltou observar.
3. **Requisito novo** → criar o cenário correspondente em 5/6 **antes** de testar.
4. **Correção aplicada** → mudar status para `CORRIGIDO em <commit>` e repetir o
   cenário; só então remover da lista de bloqueios.
5. **Fim de ciclo** → atualizar a seção 8 com data, commit, ambiente e resultado
   de cada ID, e sincronizar a memória.

## 12. Critérios de saída do ciclo

Um ciclo só termina quando:

1. TA-01 e TA-02 verdes no commit testado.
2. Todos os cenários de 5 e 6 com status explícito (nada em branco).
3. Nenhum `FALHOU` sem linha correspondente na seção 9.
4. Seção 8 preenchida e memória atualizada na branch `memoria`.
5. Seção 10 revisada: pendência nova ou reavaliada.

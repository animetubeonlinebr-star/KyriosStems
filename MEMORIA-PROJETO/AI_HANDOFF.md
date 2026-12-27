# AI_HANDOFF — leia isto primeiro

**Projeto:** KyriosStems — biblioteca pessoal de sessões de louvor prontas para
DAW. Estática, no GitHub Pages, lendo uma pasta pública do Google Drive.
**Memória:** versão 3, criada em 2026-12-26, base `main @ 419ef3d`.
**Norma:** `memoria.md` (SMPP 1.0), na raiz do repositório.

## Regras não negociáveis

1. **Não processar áudio** — nem separar stems, nem converter, nem pré-ouvir
   (`ADR-0009`).
2. **Nada de segredo no repositório.** A API key é pública e só lê
   (`REQ-0105`, `REQ-0202`).
3. **Não remover o aviso de demonstração** (`REQ-0007`).
4. **Proposta não é decisão.** `REQ-0010`/`ADR-0007` (envio pelo site) **não
   estão implementados**.
5. **`npm run check` não é teste de comportamento** (`PROC-0004`).
6. **Não inventar.** Sem informação: escrever `NÃO VERIFICADO` /
   `INFORMAÇÃO NÃO ENCONTRADA`.
7. **Verifique o código real** antes de afirmar estado (regra 7.5 do SMPP).
8. Mudança de escopo, arquitetura ou requisito aprovado exige aprovação do
   responsável e ADR novo.
9. **Busque o contexto aqui, não em conversa.** Todo agente e todo usuário novo
   começa pela branch `memoria` (`REQ-0303`).
10. **Toda etapa atualiza a memória; todo push em `main` tem push aqui**
    (`REQ-0301`, `REQ-0304`).
11. **Antes de testar, atualize `teste/teste.md`; a cada erro, registre lá e
    aqui** (`REQ-0305`). Rotina completa em `PROC-0006`.
12. **Execute o processo de equipe** (`PROC-0007`): produto → arquitetura →
    teste → implementação → QA → revisão independente → release → memória.

## Leitura mínima

| Ordem | Arquivo | Por quê |
|---|---|---|
| 1 | `INDEX.md` | mapa de tudo |
| 2 | `PROJECT_STATE.md` | estado real na última verificação |
| 3 | `01_IDENTIDADE/escopo.md` | o que está dentro e fora |
| 4 | `02_REQUISITOS/README.md` | requisitos e estados |
| 5 | `04_DECISOES/ADR/` | decisões vigentes e a proposta pendente |
| 6 | `07_ESTADO/pendencias.md` | o que falta e de quem depende |
| 7 | `06_PROCEDIMENTOS/equipe.md` | papéis, portões e DoD do processo |
| 8 | `teste/teste.md` (branch `main`) | rotina de testes viva |

O `README.md` de `main` tem a seção "Memória e testes" (existência, local e
utilidade de cada artefato — `REQ-0307`): é por ali que um usuário novo chega
aqui.

## O que é verdade hoje (2026-12-26)

- Catálogo, página da música, busca/filtros e download: **implementados**.
- Upload/escrita pelo site, login, banco: **não existem**.
- `js/core/config.js`: **placeholders** → o site roda em modo demonstração.
- 9 defeitos abertos (`BUG-0001`…`BUG-0009`), nenhum bloqueante; `BUG-0001` e
  `BUG-0009` são os dois visíveis na interface.
- 10 pendências (`PEND-01`…`PEND-10`).
- Ciclo 1 de testes executado em 2026-12-26 (`TEST-0002`): 13 cenários PASSOU,
  1 FALHOU, 2 BLOQUEADOS por falta de configuração do Drive.
- Produto e testes em `main`; memória e `check:memoria` aqui (`ADR-0010`).
- Dois ciclos de teste registrados: ciclo 1 (comportamento) e ciclo 2
  (documentação, com `TA-05` e `TM-17`).

> `README.md` e `AGENTS.md` **nesta branch** são cópias do commit em que a
> memória nasceu. A versão vigente é a de `main`; ao citar conteúdo deles, leia em
> `main`.

## Como conferir o estado

```bash
npm run serve          # http://localhost:12000 (branch main para o produto)
npm run check          # integridade estatica do app (main)
npm run check:memoria  # consistencia desta memoria (branch memoria)
```

Rotina de testes: `teste/teste.md` na branch `main` (`PROC-0006`).

## Estrutura em uma linha

`01_IDENTIDADE` · `02_REQUISITOS` · `03_ARQUITETURA` · `04_DECISOES` ·
`05_HISTORICO` · `06_PROCEDIMENTOS` · `07_ESTADO` · `08_TRANSMISSAO` ·
`09_EVIDENCIAS` · `10_METADADOS` · `11_CONTEXTO_DE_SESSAO`

## Ao encerrar sua sessão

Relatório em `11_CONTEXTO_DE_SESSAO/encerramentos/`, atualizar
`PROJECT_STATE.md`, `07_ESTADO/*`, `CHANGELOG.md`, registrar em `teste/teste.md`
o que foi testado, e rodar `npm run check:memoria`. Checklist completo em
`PROC-0007` (Definition of Done).

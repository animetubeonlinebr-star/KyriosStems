# AI_HANDOFF — leia isto primeiro

**Projeto:** KyriosStems — biblioteca pessoal de sessões de louvor prontas para
DAW. Estática, no GitHub Pages, lendo uma pasta pública do Google Drive.
**Memória:** versão 1, criada em 2026-12-26, base `main @ 4625831`.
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

## Leitura mínima

| Ordem | Arquivo | Por quê |
|---|---|---|
| 1 | `INDEX.md` | mapa de tudo |
| 2 | `PROJECT_STATE.md` | estado real na última verificação |
| 3 | `01_IDENTIDADE/escopo.md` | o que está dentro e fora |
| 4 | `02_REQUISITOS/README.md` | requisitos e estados |
| 5 | `04_DECISOES/ADR/` | decisões vigentes e a proposta pendente |
| 6 | `07_ESTADO/pendencias.md` | o que falta e de quem depende |

## O que é verdade hoje (2026-12-26)

- Catálogo, página da música, busca/filtros e download: **implementados**.
- Upload/escrita pelo site, login, banco: **não existem**.
- `js/core/config.js`: **placeholders** → o site roda em modo demonstração.
- 6 defeitos menores abertos (`BUG-0001`…`BUG-0006`), nenhum bloqueante.
- 8 pendências, todas do responsável ou de baixa prioridade (`PEND-01`…`08`).

## Como conferir o estado

```bash
npm run serve          # http://localhost:12000
npm run check          # integridade estatica do app
npm run check:memoria  # consistencia desta memoria
```

## Estrutura em uma linha

`01_IDENTIDADE` · `02_REQUISITOS` · `03_ARQUITETURA` · `04_DECISOES` ·
`05_HISTORICO` · `06_PROCEDIMENTOS` · `07_ESTADO` · `08_TRANSMISSAO` ·
`09_EVIDENCIAS` · `10_METADADOS` · `11_CONTEXTO_DE_SESSAO`

## Ao encerrar sua sessão

Relatório em `11_CONTEXTO_DE_SESSAO/encerramentos/`, atualizar
`PROJECT_STATE.md`, `07_ESTADO/*`, `CHANGELOG.md` e rodar
`npm run check:memoria`.

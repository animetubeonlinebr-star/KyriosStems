# ADR-0001 — Publicação estática no GitHub Pages, sem servidor

- Status: ACEITA
- Data: anterior a 2026-12-07 (registrada em `README.md`/`AGENTS.md`)
- Responsável: responsável do projeto (não nomeado — `PEND-06`)
- Substitui: arquitetura com backend Node + Aiven PostgreSQL (branch legado)
- Substituída por: —

## Contexto

O projeto precisa publicar um catálogo sem custo e sem operação. O GitHub Pages
não executa código de servidor (`REQ-0201`).

## Alternativas

1. Backend Node + banco gerenciado (Aiven) — arquitetura anterior.
2. Estático + Firebase + OAuth do Drive — arquitetura intermediária.
3. Estático + Drive lido por API key (atual).

## Decisão

Manter aplicação 100% estática: HTML, CSS e JavaScript ES Modules, sem build.

## Justificativa

GitHub Pages não roda servidor (elimina 1), e a opção 2 exigia Firebase, rules e
cliente OAuth — mais configuração que o necessário.

## Consequências

- Positivas: custo zero, deploy por push, nenhum segredo no repositório.
- Negativas: sem escrita pelo site (`REQ-0008`), sem processamento no servidor.
- Risco: qualquer necessidade futura de escrita exige uma peça fora do Pages.

## Evidência

`README.md`, `AGENTS.md` (tabela de histórico), `.github/workflows/pages.yml`.
A existência das branches das arquiteturas anteriores **não** foi confirmada no
remoto (ver `CONFLITO-0001`).

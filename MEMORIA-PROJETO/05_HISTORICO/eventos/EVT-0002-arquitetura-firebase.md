# EVT-0002 — Segunda arquitetura: estático + Firebase + OAuth do Drive

- Data: anterior a 2026-12-07 (PR #2, data exata desconhecida)
- Responsável: responsável do projeto
- Componentes afetados: autenticação, tela de cadastro, acesso ao Drive
- Estado: SUPERADO

## Contexto

Tentativa de manter tudo estático, mas com Firebase (Auth/Firestore) e cliente
OAuth para escrever no Drive.

## Acontecimento

A arquitetura exigia Firebase, regras de segurança e cliente OAuth — mais
configuração do que o projeto precisava — e a tela de cadastro que a sustentava
foi removida depois (`EVT-0003`).

## Resultado observado

Sobrou código de duas gerações: `fromDocument`/`toDocument` nos modelos
(Firestore) e `css/admin.css` (painel), hoje resíduos (`BUG-0002`).

## Impacto

Consolidou `ADR-0001` e `ADR-0004` (API key de leitura, sem OAuth).

## Evidências

`AGENTS.md` (tabela de histórico: `arquitetura-estatica-drive`, PR #2).

## Verificação

**NÃO VERIFICADO**: branch e PR não localizados no clone raso (`CONFLITO-0001`).

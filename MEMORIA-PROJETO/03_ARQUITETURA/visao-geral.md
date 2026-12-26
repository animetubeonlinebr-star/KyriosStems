# Arquitetura — visão geral

- **Registro:** ARQ-0001
- **Status:** ATUAL (implementada)
- **Atualizado em:** 2026-12-26
- **Fontes:** código em `js/`, `index.html`, `song.html`, `.github/workflows/pages.yml`

## Forma atual

```text
Google Drive (pasta pública por link)
   │  API key pública, SOMENTE LEITURA
   ▼
GitHub Pages (HTML + CSS + JS ES Modules, sem build)
   │
   ▼
Navegador do visitante: catálogo e downloads diretos do Drive
```

Não há servidor, build, login, banco nem cache persistente. A árvore de pastas do
Drive é o modelo de dados (`ADR-0002`).

## Camadas (fluxo de dependência)

```text
página  →  serviço  →  repositório  →  API do Drive
   ↑           ↑
   └─ componentes e ui (visual)   modelos/core (domínio e utilitários)
```

Regra: **a página nunca fala com a API do Drive**. Quem conhece a rede é
`js/repositories/drive-repository.js` (`AGENTS.md`).

## Fluxo de leitura do catálogo

1. `js/pages/catalog.js` chama `loadLibrary()`.
2. `js/services/library-service.js` chama `fetchLibrary()` e deriva facetas.
3. `js/repositories/drive-repository.js` lista os filhos da pasta raiz
   (`files?q='<id>' in parents`), lê `song.json` de cada pasta de música e
   monta músicas + sessões.
4. Falha ou ausência de configuração degrada para `js/data/demo-data.js` com
   aviso na tela (`ADR-0005`).

Diagrama detalhado: `diagramas/fluxo-de-leitura.md`.

## Tecnologias

| Peça | Versão / forma | Observação |
|---|---|---|
| JavaScript | ES Modules nativos | Sem transpilação; `type="module"` nas páginas |
| CSS | 7 arquivos, tokens em `variables.css` | Cor fixa fora dos tokens falha no check |
| Node.js | 22 no CI (`pages.yml`), 24 local | Usado só para `tests/check-project.js` |
| Python | `http.server` | Apenas servidor de desenvolvimento (`npm run serve`) |

## O que não existe (não descrever como existente)

- Nenhuma rota de escrita, upload, edição ou exclusão.
- Nenhuma autenticação, sessão ou permissão.
- Nenhum banco, índice ou fila.
- Nenhum teste de comportamento (só verificação estática).

## Arquitetura desejada (PROPOSTA, não implementada)

Envio de sessões pelo site com Google Identity Services + Google Picker, escopo
`drive.file`. Registro em `proposta-envio-pelo-site.md` e `ADR-0007`. **Não é a
arquitetura atual.**

# PROC-0002 — Instalação

- Status: EM USO
- Verificado em: 2026-12-26
- Fontes: `README.md`, `AGENTS.md`, `js/core/config.js`

## O que é preciso ter

| Ferramenta | Para quê | Versão observada |
|---|---|---|
| Git | versionar | — |
| Node.js | rodar `tests/check-project.js` | v24.22.3 local; 22 no CI |
| Python 3 | `npm run serve` (`http.server`) | — |
| Navegador moderno | módulos ES, `fetch` | — |

Nada além disso. Sem Docker, sem bundler, sem banco.

## Instalação do projeto

```bash
git clone https://github.com/animetubeonlinebr-star/KyriosStems.git
cd KyriosStems
npm run serve
```

## Configuração da biblioteca (externo, uma vez)

1. No Drive, compartilhar a pasta da biblioteca como **qualquer pessoa com o
   link** (Leitor).
2. No Google Cloud: ativar a **Google Drive API** e criar uma **API key**.
3. Restringir a key por sites: `http://localhost:12000` e
   `https://animetubeonlinebr-star.github.io`.
4. Preencher em `js/core/config.js`: `driveApiKey` e `driveRootFolderId`.

Enquanto 1–4 não estiverem prontos, o catálogo roda em modo demonstração com
aviso (`REQ-0007`). **Nunca** colocar API de escrita, senha ou service account
no repositório (`REQ-0105`).

> Status em 2026-12-26: `config.js` está com placeholders. A biblioteca real
> **não** está conectada neste clone (`PEND-01`).

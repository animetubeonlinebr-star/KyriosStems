# Escopo

- **Registro:** IDT-0002
- **Status:** APROVADO (aprovação documental; ver PEND-06)
- **Atualizado em:** 2026-12-26
- **Fontes:** `README.md`, `AGENTS.md`, código em `js/`

## Dentro do escopo (implementado)

| Item | Onde |
|---|---|
| Catálogo de músicas com busca e filtros | `index.html`, `js/pages/catalog.js` |
| Página da música com sessões agrupadas por DAW | `song.html`, `js/pages/song.js` |
| Download do pacote principal (`session.zip`) e de arquivos avulsos | `js/services/download-service.js` |
| Leitura da biblioteca de uma pasta pública do Google Drive | `js/repositories/drive-repository.js` |
| Metadados opcionais por música (`song.json`) e capa | `js/models/song.js`, `exemplo/song.json` |
| Modo demonstração com aviso obrigatório | `js/data/demo-data.js` |
| Publicação estática no GitHub Pages | `.github/workflows/pages.yml` |

## Fora do escopo (deliberadamente)

| Item | Motivo | Registro |
|---|---|---|
| Escrever no Drive pelo site | Exigiria OAuth ou segredo no cliente | `REQ-0008`, `TENT-0001` |
| Banco de dados | A estrutura de pastas é a fonte da verdade | `ADR-0002` |
| Login, cadastro, contas | Removidos junto com o Firebase | `ADR-0003` |
| Processar, converter ou editar áudio | Princípio inegociável | `ADR-0009` |
| Servidor, build, dependências de produção | Publicação é estática | `ADR-0001` |

## Em análise (não aprovado, não implementado)

Envio de sessões pelo próprio site, usando a identidade Google do usuário e o
Google Picker (`REQ-0010`, `ADR-0007`, `03_ARQUITETURA/proposta-envio-pelo-site.md`).
Nada disso existe no código atual; qualquer documento que descreva upload como
pronto está errado.

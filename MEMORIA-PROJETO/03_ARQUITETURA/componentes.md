# Componentes

- **Registro:** ARQ-0002
- **Status:** ATUAL
- **Atualizado em:** 2026-12-26
- **Fontes:** `js/` (inspeção direta; 21 módulos + 2 páginas)

## Núcleo (`js/core/`)

| Módulo | Responsabilidade |
|---|---|
| `config.js` | API key, id da pasta raiz, endpoints, `isDriveConfigured()`, `driveUrl()` |
| `constants.js` | Vocabulário do domínio: DAWs, tons, categorias, rotas, limites, `NETWORK` |
| `dom.js` | `el()` (único construtor de elementos), `$`, `clear`, `mount`, `setText`, `queryParams`, `fillSelect` |
| `async.js` | `withTimeout()` — toda operação de rede passa por aqui; `isOffline()` |
| `format.js` | bytes, duração, datas, BPM, normalização de texto, `fileExtension`, `debounce` |

## Domínio (`js/models/`)

| Módulo | Responsabilidade |
|---|---|
| `song.js` | `createSong`, `fromDriveFolder`, `fromDocument`, `validate`, ordenação e índice de busca |
| `daw-session.js` | `createSession`, `fromDriveFolder`, versões (`markCurrentVersions`, `nextVersion`), agrupamento por DAW, `groupFiles` |

`fromDocument`/`toDocument` são herança da época do Firestore: hoje só
`fromDriveFolder` é usado no fluxo real (ver `ADR-0003`).

## Acesso a dados e regras

| Módulo | Responsabilidade | Depende de |
|---|---|---|
| `repositories/drive-repository.js` | Lista pastas, lê `song.json`, monta músicas/sessões, gera URL de download | `config`, `async`, `constants`, `format`, `models`, `demo-data` |
| `services/library-service.js` | Carrega biblioteca, facetas, busca, estatísticas | `drive-repository`, `models` |
| `services/download-service.js` | Prepara alvo de download e aviso de pacote grande | `drive-repository`, `models`, `constants` |
| `data/demo-data.js` | Biblioteca de exemplo para o modo demonstração | — |

## Interface

| Módulo | Responsabilidade |
|---|---|
| `components/app-header.js` | Cabeçalho, navegação inferior, rodapé (`mountChrome`) |
| `components/search.js` | Campo de busca com debounce |
| `components/filters.js` | Filtros (artista, tom, categoria, DAW) |
| `components/song-card.js` / `session-card.js` | Cartões de música e sessão |
| `ui/modal.js` | `openModal`, `confirmDialog` |
| `ui/toast.js` | `toast`, `notifySuccess/Error/Info` |
| `ui/icons.js` | Ícones SVG inline |

## Páginas

| Página | Módulo | Monta |
|---|---|---|
| `index.html` | `js/pages/catalog.js` | Cabeçalho, avisos, busca, filtros, grade de músicas |
| `song.html` | `js/pages/song.js` | Cabeçalho, avisos, detalhe da música, sessões por DAW, download |

## Resíduos conhecidos (não são componentes em uso)

- `css/admin.css` (696 linhas) — estilos do painel/login removidos; nenhuma
  página o referencia (`BUG-0002`).
- Constantes sem uso em `constants.js` (`DAWS`, `MUSICAL_KEYS`,
  `TIME_SIGNATURES`, `CATEGORIES`, `AUDIO_FORMATS`, `SAMPLE_RATES`,
  `BIT_DEPTHS`, `COLLECTIONS`, `FILE_CATEGORY_ORDER`, `ACCEPTED_EXTENSIONS`,
  `DAW_PROJECT_EXTENSIONS`, `STORAGE_QUOTA_BYTES`) — `BUG-0003`.

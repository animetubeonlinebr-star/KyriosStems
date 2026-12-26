# Diagrama — fluxo de leitura

- **Registro:** ARQ-0004
- **Status:** ATUAL (representa o código de 2026-12-26)
- **Fonte:** `js/pages/catalog.js`, `js/services/library-service.js`, `js/repositories/drive-repository.js`

```text
navegador
   │
   ├─ index.html ──► js/pages/catalog.js
   │                     │
   │                     ├─ mountChrome() ─► app-header
   │                     │
   │                     └─ loadLibrary()
   │                            │
   │                            ▼
   │                    library-service.js
   │                            │  fetchLibrary()
   │                            ▼
   │                    drive-repository.js
   │                            │
   │        ┌───────────────────┴───────────────────┐
   │        │ isDriveConfigured()?                  │
   │        ▼ não                                   ▼ sim
   │   demo-data.js                      GET /drive/v3/files?q='raiz' in parents
   │   (source: demo)                              │
   │        │                            para cada pasta: GET files?q='pasta' in parents
   │        │                                          └─ se houver song.json: GET ?alt=media
   │        │                                          └─ se houver capa: usa o arquivo
   │        └──────────────┬───────────────────────────┘
   │                       ▼
   │            { songs, sessions, source, error, notConfigured }
   │                       │
   │                       ▼
   └────────────────  renderNotices()  ── aviso obrigatório se source == demo
                        + busca, filtros, cartões
```

## Falha de rede

`withTimeout(fetch(...), 10s)` rejeita → `fetchLibrary` captura, devolve
`source: 'demo'` **com** `error` preenchido → a interface mostra o aviso "falhou,
tente de novo". O aviso nunca é suprimido (`ADR-0005`).

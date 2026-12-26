# Dados e integrações

- **Registro:** ARQ-0003
- **Status:** ATUAL
- **Atualizado em:** 2026-12-26
- **Fontes:** `js/repositories/drive-repository.js`, `js/models/*.js`, `exemplo/song.json`

## Modelo de dados = árvore de pastas

| Drive | Vira | Regra |
|---|---|---|
| Pasta raiz (`driveRootFolderId`) | Biblioteca | Precisa estar "qualquer pessoa com o link" |
| Pasta de 1º nível | Música | Nome da pasta = título |
| Subpasta de música | Sessão | Nome da pasta = rótulo da DAW |
| `song.json` na pasta da música | Metadados | Opcional; sobrepõe o inferido |
| `capa.jpg` / `capa.png` / `cover.jpg` / `cover.png` | Capa | Primeiro nome encontrado |
| `session.zip` | Pacote principal | `PACKAGE_FILE_NAME` |

Classificação de arquivo por extensão (`EXTENSION_CATEGORY`):
`package` (`.zip`, `.rar`, `.7z`), `project` (`.rpp`, `.als`, `.cpr`, `.song`,
`.ptx`, `.flp`, `.bwproject`, `.ardour`, `.logicx`), `audio` (`.wav`, `.aif`,
`.aiff`, `.flac`, `.mp3`), e o resto `aux`.

## Endpoints usados (todos `GET`)

| Uso | Requisição |
|---|---|
| Listar filhos de uma pasta | `GET /drive/v3/files?q='<id>' in parents and trashed = false&fields=...&pageSize=1000&orderBy=name&key=<API_KEY>` |
| Ler `song.json` | `GET /drive/v3/files/<id>?alt=media&key=<API_KEY>` |
| Download de arquivo | `GET /drive/v3/files/<id>?alt=media&key=<API_KEY>` |
| Metadados de uma pasta | `GET /drive/v3/files/<id>?fields=id,name,mimeType&key=<API_KEY>` |

Nenhuma chamada de escrita. Nenhum header de autorização: a API key vai na query
string.

## Contrato do repositório

`fetchLibrary()` devolve sempre a mesma forma, inclusive no modo demonstração:

```js
{ songs: Song[], sessions: Session[], source: 'drive'|'demo', error: string|null, notConfigured: boolean }
```

`fetchSongDetail(folderId)` devolve `{ song, sessions, source, error, notConfigured }`.

Esse contrato é a razão pela qual trocar a origem dos dados (por exemplo, um
futuro `db-repository.js` ou um repositório de escrita) não exigiria mexer nas
páginas.

## `song.json` — campos aceitos

`title`, `artist`, `album`, `key`, `bpm`, `timeSignature`, `duration`,
`category`, `tags[]`, `description`, e `sessions.<nome exato da subpasta>` com
`dawVersion`, `version`, `format`, `sampleRate`, `bitDepth`, `duration`,
`description`. Modelo comentado: `exemplo/song.json`.

## Integrações externas

| Serviço | Papel | Credencial |
|---|---|---|
| GitHub Pages | Publica `index.html`, `song.html`, `css/`, `js/`, `assets/` | Nenhuma |
| Google Drive API v3 | Listar e baixar | API key pública restrita por sites (`REQ-0105`) |
| Google Fonts | Fonte Inter | Nenhuma |

`exemplo/` **não** é publicado: o workflow copia apenas os caminhos listados
acima.

## Cota e limites

- `NETWORK.readTimeoutMs = 10000` para leitura da biblioteca.
- Download acima de 512 MB (`UPLOAD_LIMITS.largePackageBytes`) pede confirmação.
- Leitura de cada pasta de música é sequencial: 1 requisição por música para
  listar + 1 se houver `song.json`. Biblioteca grande = muitas requisições.

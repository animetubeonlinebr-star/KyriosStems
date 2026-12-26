# REQ-0003 — `song.json` opcional acrescenta metadados

- Status: IMPLEMENTADO
- Prioridade: importante
- Origem: `README.md`, `exemplo/song.json`
- Relacionados: `REQ-0002`, `ADR-0002`

## Descrição

Um arquivo `song.json` na pasta da música sobrepõe os dados inferidos do nome da
pasta: título, artista, álbum, tom, BPM, compasso, duração, categoria, tags,
descrição e especificações por sessão (`sessions.<nome da subpasta>`).

## Critérios de aceitação

1. Sem `song.json`, a música continua utilizável.
2. Campo presente no JSON vence o valor inferido.
3. JSON inválido não derruba o catálogo.

## Evidência

- `js/models/song.js` (`fromDriveFolder`), `js/repositories/drive-repository.js`
  (`readTextFile`), `exemplo/song.json`.
- **Sem teste automatizado.**

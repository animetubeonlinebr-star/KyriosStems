# REQ-0203 — Áudio e pacotes nunca são versionados

- Status: IMPLEMENTADO (verificado por `TEST-0001`)
- Prioridade: essencial
- Origem: `README.md`, `AGENTS.md`, `.gitignore`
- Relacionados: `REQ-0101`, `ADR-0002`

## Descrição

O repositório guarda código e documentação. Mídia (`.wav`, `.aiff`, `.flac`,
`.mp3`, `.zip`, `.rar`, `.7z`) e projetos de DAW (`.rpp`, `.als`, `.cpr`, `.ptx`,
`.flp`, `.bwproject`) ficam no Drive.

## Critérios de aceitação

1. `.gitignore` bloqueia as extensões.
2. `npm run check` falha se encontrar qualquer uma delas no diretório.

## Evidência

- `.gitignore` (seção de mídia).
- `tests/check-project.js`, grupo "Privacidade".
- Armadilha: o check percorre o diretório (não o índice do git), então um `.zip`
  local — mesmo gitignored — quebra a verificação (`BUG-0005`).

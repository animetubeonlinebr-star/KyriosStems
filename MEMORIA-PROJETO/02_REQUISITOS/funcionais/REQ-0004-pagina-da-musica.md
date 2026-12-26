# REQ-0004 — Página da música com sessões por DAW

- Status: IMPLEMENTADO
- Prioridade: essencial
- Origem: `README.md`
- Relacionados: `REQ-0005`, `ADR-0002`

## Descrição

`song.html?id=<pasta>` mostra a música e suas sessões agrupadas por DAW, com a
versão atual marcada e os arquivos de cada sessão classificados por extensão
(pacote, projeto, áudio, auxiliar).

## Critérios de aceitação

1. Agrupamento por DAW e ordenação por versão (`byDawThenVersion`).
2. Uma sessão por DAW marcada como atual (`markCurrentVersions`).
3. Música inexistente mostra mensagem, não tela em branco.

## Evidência

- `js/pages/song.js`, `js/models/daw-session.js`.
- **Sem teste automatizado.**

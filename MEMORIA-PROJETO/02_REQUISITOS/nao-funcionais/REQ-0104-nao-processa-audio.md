# REQ-0104 — O sistema não processa áudio

- Status: IMPLEMENTADO
- Prioridade: inegociável
- Origem: `README.md`, `AGENTS.md`
- Relacionados: `ADR-0009`

## Descrição

Não há separação de stems, edição, mixagem, conversão, renderização ou
normalização. Arquivos são apenas listados, classificados por extensão e
baixados.

## Critérios de aceitação

1. Nenhuma Web Audio API, nenhum decoder, nenhum worker de áudio no repositório.
2. Nenhuma dependência de DSP.

## Evidência

- Busca em `js/` em 2026-12-26: nenhuma ocorrência de `AudioContext`,
  `decodeAudioData` ou `Worker`.

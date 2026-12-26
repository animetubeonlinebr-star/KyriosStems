# ADR-0009 — O sistema não processa áudio

- Status: ACEITA (princípio inegociável)
- Data: anterior a 2026-12-07
- Responsável: responsável do projeto (`PEND-06`)
- Substitui: —
- Substituída por: —

## Contexto

O nome "Stems" sugere separação de faixas. Seria tentador adicionar conversão,
normalização ou pré-escuta no navegador.

## Alternativas

1. Processar áudio no navegador (Web Audio) ou no servidor.
2. Não processar: apenas armazenar, catalogar e baixar.

## Decisão

Opção 2. O processamento acontece na DAW do usuário.

## Justificativa

Processar áudio traria custo, complexidade, limites de memória e erro de
qualidade fora do escopo. O valor do projeto é organização, não edição.

## Consequências

- Positivas: aplicação leve, sem worker nem dependência de DSP.
- Negativas: nenhuma prévia de áudio no site (decisão consciente).

## Evidência

`README.md` ("princípio inegociável"), `AGENTS.md`, `REQ-0104`. Verificado em
2026-12-26: nenhum `AudioContext`/`decodeAudioData`/`Worker` em `js/`.

# BUG-0007 — Comentário cita `docs/storage.md`, que não existe

- Status: ABERTO
- Severidade: baixa (comentário enganoso)
- Encontrado em: 2026-12-26 (ciclo 1 de testes, inspeção)
- Componente: `js/services/download-service.js:65`
- Relacionados: `ADR-0003`, `BUG-0002`

## Sintoma

O comentário de `startDownload` diz que a limitação do nome do arquivo "é
documentada em `docs/storage.md`". Não existe diretório `docs/` no repositório.

## Causa confirmada

Referência sobrou de uma documentação antiga (provavelmente da arquitetura com
backend). `grep -rn "docs/"` só encontra essa ocorrência.

## Impacto

Quem lê o código procura um arquivo que não existe; uma IA pode "confirmar" a
limitação citando um documento inexistente.

## Correção sugerida

Apontar para `README.md` (seção "Limitações conhecidas"), que realmente descreve
o comportamento do atributo `download` entre origens.

## Evidência

`grep -rn "docs/" js css index.html song.html README.md` → 1 ocorrência;
`ls docs` → não existe. Registrado em `teste/teste.md`, seção 9.

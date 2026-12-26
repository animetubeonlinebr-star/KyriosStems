# BUG-0002 — `css/admin.css` órfão (696 linhas) no repositório

- Status: ABERTO (apagar ou reaproveitar é decisão do responsável)
- Severidade: baixa (peso de manutenção)
- Encontrado em: 2026-12-26
- Componente: `css/admin.css`
- Relacionados: `ADR-0003`, `PEND-02`

## Sintoma

Existe um CSS de 696 linhas com estilos de login, painel, wizard e estados de
upload que nenhuma página carrega.

## Causa confirmada

Resíduo da remoção do painel/cadastro (`ADR-0003`). Verificado: `index.html` e
`song.html` não o referenciam; nenhum módulo JS o importa; `tests/check-project.js:158`
ainda o inclui em `themedFiles` (valida cores fixas nele).

## Impacto

- Não afeta o site (o navegador não baixa esse arquivo).
- Polui a leitura do projeto e pode induzir uma IA a achar que existe painel.
- As classes de upload (`is-dragover`, `is-uploaded`, `is-done`) entraram na
  lista `runtimeOnly` do check por causa dele.

## Opções

1. Apagar `css/admin.css` e removê-lo de `themedFiles`.
2. Reaproveitar as classes de upload se `ADR-0007` for aprovado.

## Evidência

`wc -l css/admin.css` = 696; `grep -rn "admin.css" index.html song.html js` = 0
ocorrências (fora do próprio CSS e do check).

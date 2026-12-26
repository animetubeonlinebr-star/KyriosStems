# BUG-0001 — Link "Acessar o painel" aponta para rota inexistente

- Status: ABERTO
- Severidade: baixa (só aparece com biblioteca vazia)
- Encontrado em: 2026-12-26
- Componente: `js/pages/catalog.js` (estado vazio)
- Relacionados: `ADR-0003`, `REQ-0001`

## Sintoma

No catálogo, quando não há músicas, aparece o texto "Ainda não há músicas
cadastradas. Entre no painel administrativo..." e um botão "Acessar o painel".

## Causa confirmada

`js/pages/catalog.js:302` usa `href: ROUTES.login`, mas `ROUTES` em
`js/core/constants.js:135` só define `catalog` e `song`. O valor é `undefined` e
`el()` ignora atributos `undefined` — o botão vira um `<a>` sem `href`, que não
navega para lugar algum. O texto também cita um painel que não existe desde
`ADR-0003`.

## Por que passou

`npm run check` valida imports, símbolos e classes — não propriedades de objetos
(`ROUTES.login`). É a armadilha descrita em `AGENTS.md` acontecendo de verdade.

## Correção sugerida (não aplicada)

Remover o botão e trocar o texto por orientação de organização no Drive (ou
apontar para o `README.md`, seção "Estrutura da pasta no Drive").

## Evidência

Inspeção de 2026-12-26: `grep -rn "ROUTES.login" js` → 1 ocorrência;
`js/core/dom.js` (`el`, que descarta `undefined`).

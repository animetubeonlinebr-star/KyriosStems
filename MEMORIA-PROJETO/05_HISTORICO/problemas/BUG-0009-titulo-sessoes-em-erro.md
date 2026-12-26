# BUG-0009 — Título "Sessões" permanece visível no erro de música inexistente

- Status: ABERTO
- Severidade: baixa (visual, em rota inválida)
- Encontrado em: 2026-12-26 (ciclo 1, cenário `TM-15`)
- Componente: `song.html` (esqueleto) + `js/pages/song.js` (estado de erro)
- Relacionados: `BUG-0001`, `REQ-0004`

## Sintoma

Ao abrir `song.html?id=nao_existe`, a página mostra o título de seção "Sessões"
(do esqueleto pré-renderizado) **acima** do bloco "Música não encontrada" e do
botão "Voltar ao catálogo".

## Causa confirmada

`song.html:42` traz `<h2 class="section-title">Sessões</h2>` como estado inicial
(para não ficar em branco antes do módulo carregar). O estado de erro de
`js/pages/song.js:379` substitui apenas a área de conteúdo, deixando o título.

## Impacto

Rota inválida (link antigo, id digitado à mão) exibe uma seção vazia com título
sem conteúdo — parece defeito de carregamento.

## Correção sugerida

Ocultar o título junto com o esqueleto ao renderizar erro, ou mover o título para
dentro do bloco de sessões renderizado.

## Evidência

Conteúdo da página em `song.html?id=nao_existe`, ciclo 1; `song.html:42`;
`teste/teste.md` seção 9.

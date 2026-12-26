# CONFLITO-0002 — "Aplicação completa e funcional" × defeitos encontrados

- Status: ABERTO (impacto baixo)
- Registrado em: 2026-12-26
- Fontes: `AGENTS.md` × inspeção de código
- Relacionados: `BUG-0001`, `BUG-0002`, `BUG-0003`

## Fonte A

`AGENTS.md`, seção "Estado atual": "Aplicação completa e funcional. Falta apenas
configuração de conta."

## Fonte B

Inspeção de 2026-12-26: o estado vazio do catálogo oferece um link sem `href` e
um texto sobre painel que não existe (`BUG-0001`); há CSS órfão (`BUG-0002`) e
configuração pendente confirmada (`config.js` com placeholders).

## Divergência

"Completa e funcional" é verdadeiro para o fluxo principal (catálogo e download)
e falso para o estado vazio. As duas afirmações não podem ser tomadas
literalmente ao mesmo tempo.

## Impacto

Quem lê `AGENTS.md` tende a não procurar defeito. Não há impacto em execução
para o caminho normal.

## Situação

ABERTO. Resolução natural: corrigir `BUG-0001` e ajustar a frase de
`AGENTS.md` para "núcleo pronto; pendências listadas na memória".

## Evidência

`js/pages/catalog.js:300-302`; `MEMORIA-PROJETO/07_ESTADO/bugs.md`.

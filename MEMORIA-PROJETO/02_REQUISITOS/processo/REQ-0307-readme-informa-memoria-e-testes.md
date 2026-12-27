# REQ-0307 — O README principal informa memória e testes

- Status: APROVADO (ordem direta do responsável, 2026-12-26); IMPLEMENTADO em `main @ 419ef3d`
- Prioridade: essencial
- Origem: instrução do responsável em 2026-12-26 ("no md principal do projeto,
  informe a existência, local e utilidades dos arquivos de teste e de memória")
- Relacionados: `REQ-0303`, `REQ-0305`, `ADR-0010`, `TEST-0003`

## Descrição

O `README.md` do projeto (branch `main`) informa, para cada artefato de memória e
de teste: **que existe**, **onde está** (branch e caminho) e **para que serve**.
O `AGENTS.md` de `main` repete o mapa em versão curta, porque é o arquivo que um
agente lê ao começar.

## Critérios de aceitação

1. Seção dedicada no `README.md` com tabela de artefato × local × utilidade.
2. Instrução de como consultar (com e sem trocar de branch), incluindo o caso do
   clone raso que só mapeia `main`.
3. As regras de convivência (branch exclusiva, memória a cada push, testes a cada
   erro) aparecem no próprio README, não só na memória.
4. Portão automatizado que falha se o README deixar de citar memória ou testes
   (`TA-05`, em `teste/teste.md`).
5. Cenário de descoberta que simula alguém novo procurando o contexto (`TM-17`).

## Evidência

`README.md` seção "Memória e testes" (`main @ 419ef3d`); `AGENTS.md` de `main`;
`TA-05` e `TM-17` em `teste/teste.md` v4; `TEST-0003`.

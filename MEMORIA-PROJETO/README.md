# MEMORIA-PROJETO

Memória persistente do **KyriosStems**, escrita conforme o SMPP
([`../memoria.md`](../memoria.md)): markdown + JSON, sem ferramenta proprietária,
versionada junto do código.

## Para que serve

Permitir que **outra IA ou pessoa** continue o trabalho sem depender do histórico
de conversas: o que o projeto é, o que foi decidido, o que está implementado, o
que falta e de quem depende.

## Como usar

1. Leia `AI_HANDOFF.md`.
2. Consulte `INDEX.md` para achar o resto.
3. Confira `PROJECT_STATE.md` e, sempre, o código real.
4. Antes de encerrar: relatório em `11_CONTEXTO_DE_SESSAO/encerramentos/`,
   atualizar estado e `CHANGELOG.md`.

## Como manter

| Situação | O que atualizar |
|---|---|
| Novo requisito | `02_REQUISITOS/` + `02_REQUISITOS/README.md` |
| Decisão tomada | `04_DECISOES/ADR/ADR-00xx-*.md` (novo; não apague o antigo) |
| Acontecimento relevante | `05_HISTORICO/eventos/` |
| Defeito encontrado | `05_HISTORICO/problemas/` + `07_ESTADO/bugs.md` |
| Procedimento novo | `06_PROCEDIMENTOS/` |
| Estado mudou | `07_ESTADO/` + `PROJECT_STATE.md` |
| Evidência de teste | `09_EVIDENCIAS/testes/` |
| Qualquer mudança | `CHANGELOG.md` |

Regra de histórico: decisão substituída vira `SUPERADA` e ganha um registro novo;
nada é apagado para esconder mudança.

## Verificação

```bash
npm run check:memoria
```

Confere links relativos, identificador declarado duas vezes, registro sem status,
referência a ID inexistente e credencial nos documentos.

## Convenções

- Português; identificadores estáveis (`REQ-0001`, `ADR-0002`…) nunca reutilizados.
- Fato, requisito, decisão, proposta, hipótese e pendência nunca se misturam.
- Sem senha, token ou chave privada — em documento nenhum.
- Arquivo grande, binário e código ficam fora daqui; a memória aponta para eles.

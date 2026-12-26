# TASK-0002 — Envio de sessões pelo site (proposta)

- Status: BLOQUEADA (aguarda `PEND-02`)
- Responsável: responsável do projeto (decisão) + desenvolvimento (execução)
- Prioridade: indefinida

## Objetivo

Permitir que um usuário envie uma sessão pelo site, sem servidor e sem segredo no
repositório, usando a identidade Google dele e o Google Picker (`ADR-0007`).

## Requisitos relacionados

`REQ-0010` (PROPOSTO), `ADR-0007` (PROPOSTA), `ADR-0008` (alternativas
rejeitadas), `REQ-0202`.

## Critérios de aceitação (propostos)

1. Nenhum token/segredo no repositório; token só em memória.
2. Só escreve onde o usuário é Editor.
3. Upload resumable com progresso; sem teto de 5 MB.
4. Sem Client ID configurado ⇒ botão desabilitado com explicação.
5. `npm run check` verde; classes novas com estilo.

## Restrições

- Não introduzir build, framework, servidor ou banco.
- Não coletar dados do usuário além do necessário.
- Não tratar a proposta como decisão antes da aprovação.

## Arquivos previstos (não existentes)

Ver `03_ARQUITETURA/proposta-envio-pelo-site.md`.

## Plano (sugerido pelo agente em 2026-12-07)

1. **Smoke test (~30 linhas)**: Picker → escolher pasta → criar arquivo filho.
   Valida a hipótese central antes da interface.
2. Upload resumable com progresso.
3. Painel de envio integrado às páginas.
4. Estado "não configurado" (Client ID vazio).

## Testes

Nenhum executado. Depende de configuração externa (OAuth Client ID, Picker API).

## Resultado

Não iniciado.

## Evidências

Conversa `81d336b4...` (2026-12-07).

## Pendências

`PEND-02` (decisão + Google Cloud), `PEND-05` (reaproveitar ou apagar
`css/admin.css`).

# ADR-0008 — Recusa de escrita anônima no Drive e de "contrachave" no repositório

- Status: REJEITADA (as alternativas abaixo foram rejeitadas; a decisão é não
  implementá-las)
- Data: 2026-12-07
- Responsável: responsável do projeto (concordância não registrada — `PEND-02`)
- Substitui: —
- Substituída por: —

## Contexto

Foram propostas três ideias para permitir escrita mantendo tudo no navegador:

1. "usar a API key para salvar arquivos no Drive";
2. "criptografar com um arquivo no GitHub servindo de contrachave";
3. "sistema aberto, sem usuário, sem informação sensível".

## Alternativas analisadas e por que falham

| Ideia | Por que não funciona |
|---|---|
| API key cria arquivos | API key só lê dados públicos; `files.create` exige OAuth ou service account (`REQ-0202`) |
| Chave/contrachave no repositório | Repositório é público: chave publicada não é segredo |
| Criptografia como autorização | Cifrar protege leitura, não autoriza escrita |
| Sistema aberto + escrita | Sem identidade, todo visitante escreve, apaga e sobrescreve a biblioteca, e não há como revogar sem derrubar o site |

## Decisão

Não implementar escrita anônima nem "contrachave no repositório". Escrita, se
houver, usa identidade do usuário (`ADR-0007`) ou credencial de servidor (fora da
arquitetura atual).

## Consequências

- Positivas: nenhuma credencial de escrita no cliente; biblioteca não pode ser
  vandalizada por visitante.
- Negativas: envio pelo site deixa de ser trivial; depende de OAuth/Picker.

## Evidência

`TENT-0001`, conversa `81d336b4...` (2026-12-07), `REQ-0202`.

# EVT-0004 — Conversa técnica sobre banco de dados e envio de arquivos

- Data: 2026-12-07 (14:25 → 15:09 UTC)
- Responsável: responsável do projeto + agente OpenHands
- Tarefa relacionada: —
- Componentes afetados: nenhum (nenhuma alteração de código)
- Estado: ABERTO (terminou em pergunta sem resposta)

## Contexto

Quatro perguntas do responsável sobre como evoluir o armazenamento:

1. "O que falta para enviar os dados para um banco de dados?"
2. "Podemos usar JS vanilla para tudo? Salvar no Drive com a API key e
   criptografar com um arquivo no GitHub como contrachave? Sistema aberto, sem
   usuário, sem informação sensível?"
3. "Como o usuário pode subir e baixar mantendo custo zero?"
4. "O que precisa para fazermos isso?"

## Acontecimento

O agente explicou os limites (Pages não roda servidor; API key não escreve; chave
em repositório público é pública) e propôs envio com a identidade Google do
usuário via Picker/`drive.file`. Nenhum arquivo foi criado ou alterado — a
trajetória só contém leitura (`ls`, `cat`, `grep`) e `npm run check`.

## Resultado observado

Ficaram pendentes: 5 passos de configuração no Google Cloud (do responsável), 4
decisões de produto e a decisão sobre `css/admin.css`. O agente se ofereceu para
começar pelo smoke test.

## Impacto

Origem de `REQ-0010` (PROPOSTO), `ADR-0007` (PROPOSTA), `ADR-0008` (alternativas
rejeitadas), `TENT-0001` e `PEND-02`. Nada disso é decisão aprovada.

## Evidências

Trajetória da conversa `81d336b4d5374108ae87269fbc9e7681`, recuperada em
2026-12-26: `09_EVIDENCIAS/conversas/2026-12-07-conversa-81d336b4.md`.

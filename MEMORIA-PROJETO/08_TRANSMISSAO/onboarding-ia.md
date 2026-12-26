# Onboarding de IA

- **Registro:** TRN-0001
- **Status:** ATIVO
- **Atualizado em:** 2026-12-26

## Ordem de leitura (não pule)

1. `AI_HANDOFF.md` — regras e mapa.
2. `INDEX.md` — onde está cada coisa.
3. `PROJECT_STATE.md` — estado real na última verificação.
4. O documento específico da tarefa (requisito, ADR, procedimento).

## Antes de alterar qualquer coisa

- Confirme que está no repositório certo: `animetubeonlinebr-star/KyriosStems`.
- Verifique o código real; a memória pode estar desatualizada (regra 7.5 do SMPP).
- Diferencie fato, requisito, decisão, proposta e hipótese. Neste projeto, o
  exemplo crítico é `ADR-0007`/`REQ-0010`: é **proposta**, não existe no código.
- Se a tarefa exigir mudar escopo, arquitetura ou requisito aprovado: pare e
  peça aprovação. Não crie ADR "ACEITA" sozinho.

## Erros fáceis de cometer aqui

| Erro | Correção |
|---|---|
| Descrever upload/painel/cadastro como existentes | Não existem. Ver `ADR-0003`, `ADR-0008`. |
| Tratar a API key como segredo ou como credencial de escrita | É pública e só lê (`REQ-0105`, `REQ-0202`). |
| Remover o aviso de demonstração | Proibido (`REQ-0007`). |
| Dizer "testes passaram" após `npm run check` | O check é estático; não testa comportamento (`PROC-0004`). |
| Introduzir build/bundler | Exige ADR novo (`ADR-0001`). |
| Processar áudio | Proibido (`ADR-0009`). |
| Gravar segredo/senha/token no repositório | Proibido (`REQ-0105`). |
| Rodar `npm run check` com `.zip`/`.wav` local | Falha por desenho (`BUG-0005`). |

## Ao encerrar

Siga a Fase 5 e 6 do SMPP: relatório de encerramento em
`11_CONTEXTO_DE_SESSAO/encerramentos/`, atualizar `PROJECT_STATE.md`,
`07_ESTADO/*`, `CHANGELOG.md` e rodar `npm run check:memoria`.

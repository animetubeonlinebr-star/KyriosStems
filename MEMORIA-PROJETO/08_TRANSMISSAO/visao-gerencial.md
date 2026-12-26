# Visão gerencial

- **Registro:** TRN-0004
- **Status:** ATIVO
- **Atualizado em:** 2026-12-26

## Em uma frase

Catálogo estático de sessões de louvor que lê uma pasta pública do Google Drive:
custo zero, sem servidor, sem login, sem banco — e sem processar áudio.

## Progresso

| Frente | Situação |
|---|---|
| Catálogo, busca, página da música, download | Implementado |
| Publicação no GitHub Pages | Implementado |
| Memória do projeto (SMPP) | Implementado em 2026-12-26 (branch `memoria`) |
| Biblioteca real conectada | **Pendente** (`PEND-01`, só o responsável) |
| Envio de sessões pelo site | **Proposta**, não aprovada (`ADR-0007`) |
| Limpeza de resíduos do painel | Planejada, baixa prioridade (`TASK-0003`) |

## Riscos

| Risco | Impacto | Mitigação |
|---|---|---|
| API key sem restrição por sites | Consumo da cota por terceiros | Conferir no Google Cloud (`PEND-01`) |
| Pasta do Drive deixar de ser pública | Catálogo lista, download falha | Conferir compartilhamento |
| Aviso de demonstração removido em refatoração | Usuário acha que vê a biblioteca real | `REQ-0007` é requisito explícito |
| Envio pelo site sem identidade | Biblioteca vandalizada | `ADR-0008` rejeita escrita anônima |
| Duas fontes da verdade (se entrar banco) | Divergência silenciosa | `ADR-0002` mantém pastas como fonte |
| Memória desatualizada | IA decide com dado velho | `PROJECT_STATE.md` datado + validação periódica |

## Decisões que custam dinheiro ou escopo

1. Escrever no Drive pelo site → exige OAuth/Picker (`PEND-02`).
2. Qualquer banco → quebra custo zero e cria sincronização.
3. Processar áudio → fora do escopo por princípio.

## O que se pede do responsável

Apenas decisões e configuração de conta (Google Cloud/Drive): `PEND-01`,
`PEND-02`, `PEND-05`, `PEND-06`, `PEND-08`. Nada exige código.

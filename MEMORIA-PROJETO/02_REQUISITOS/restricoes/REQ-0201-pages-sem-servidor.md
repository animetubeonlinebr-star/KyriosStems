# REQ-0201 — GitHub Pages não executa código de servidor

- Status: CONFIRMADO (restrição de plataforma)
- Prioridade: essencial
- Origem: `README.md`, `AGENTS.md`
- Relacionados: `ADR-0001`, `REQ-0008`, `TENT-0001`

## Descrição

O GitHub Pages serve arquivos estáticos: não recebe `POST`, não roda processo
persistente e não guarda segredo. Qualquer escrita exige uma peça fora do Pages
(função serverless, Apps Script ou credencial do próprio usuário no navegador).

## Consequência

`REQ-0008` não é preguiça: é a plataforma. Ver `TENT-0001` para as alternativas
já avaliadas e rejeitadas.

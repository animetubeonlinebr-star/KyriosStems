# Pendências

- **Registro:** EST-0004
- **Atualizado em:** 2026-12-26
- **Regra:** pendência é assunto que exige ação ou confirmação; não é requisito
  nem decisão.

| ID | Pendência | Quem resolve | Bloqueia | Status |
|---|---|---|---|---|
| **PEND-01** | Conectar a biblioteca real: compartilhar a pasta no Drive, ativar a Drive API, criar API key restrita por sites e preencher `driveApiKey` + `driveRootFolderId` em `js/core/config.js`. Além disso, **confirmar** que a restrição por sites está aplicada (não verificável daqui). | responsável do projeto | uso real do catálogo; `REQ-0105` | ABERTA |
| **PEND-02** | Decidir sobre envio pelo site (`ADR-0007`): aprovar/rejeitar; responder as 4 decisões (onde aparecem os botões; permitir criar música nova; tamanho do bloco de upload; origem de produção); executar os 5 passos do Google Cloud; autorizar o smoke test. | responsável do projeto | `TASK-0002`, `REQ-0010` | ABERTA |
| **PEND-03** | Confirmar se as branches históricas citadas em `AGENTS.md` (`backend-aiven-drive-legacy`, `arquitetura-estatica-drive`) ainda existem no remoto. Hoje `git branch -r` só mostra `main` (clone raso). | responsável do projeto | `CONFLITO-0001` | ABERTA |
| **PEND-04** | Corrigir o estado vazio do catálogo (`BUG-0001`): remover/ajustar o link e o texto do painel. | desenvolvimento | — | ABERTA |
| **PEND-05** | Decidir o destino de `css/admin.css` (`BUG-0002`): apagar ou reaproveitar as classes de upload. | responsável do projeto | `TASK-0003` | ABERTA |
| **PEND-06** | Confirmar formalmente o escopo/requisitos e indicar o responsável nomeado. Hoje a aprovação é **documental** (`README.md`/`AGENTS.md` versionados), sem registro de sign-off. | responsável do projeto | estados `APROVADO` de IDT/REQ/ADR | ABERTA |
| **PEND-07** | Resolver a versão do projeto (`BUG-0004`/`CONFLITO-0003`): manter `APP.version` ou `package.json` como fonte única. | desenvolvimento | — | ABERTA |
| **PEND-08** | Verificar se `Designe/telas_desktop.jpg` e `telas_Mobile.jpg` representam a interface atual. **NÃO VERIFICADO** (imagens não foram comparadas com a UI em execução). | responsável do projeto | documentação visual | ABERTA |
| **PEND-09** | Fornecer o `equipe.md` citado na ordem de 2026-12-26. O arquivo não existe no repositório nem no ambiente; o processo em `PROC-0007` foi derivado do SMPP e deve ser alinhado ao documento. | responsável do projeto | `REQ-0306` | ABERTA |
| **PEND-10** | Automatizar o ciclo de testes (Playwright ou equivalente) para `TM-04`…`TM-14`. Hoje o ciclo é manual (`TST-P04`). Exige dependência de desenvolvimento — decisão sobre quebrar o "sem dependências". | responsável + desenvolvimento | cobertura contínua | ABERTA |

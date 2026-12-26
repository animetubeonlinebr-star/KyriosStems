# Bugs e defeitos conhecidos

- **Registro:** EST-0003
- **Última verificação:** 2026-12-26

| ID | Defeito | Severidade | Status |
|---|---|---|---|
| [BUG-0001](../05_HISTORICO/problemas/BUG-0001-link-morto-painel.md) | Link "Acessar o painel" sem `href` (`ROUTES.login` inexistente) e texto citando painel removido | baixa | ABERTO |
| [BUG-0002](../05_HISTORICO/problemas/BUG-0002-css-admin-orfao.md) | `css/admin.css` órfão (696 linhas) | baixa | ABERTO |
| [BUG-0003](../05_HISTORICO/problemas/BUG-0003-constantes-sem-uso.md) | 12 constantes de domínio sem uso | baixa | ABERTO |
| [BUG-0004](../05_HISTORICO/problemas/BUG-0004-versao-divergente.md) | `APP.version` 1.0.0 × `package.json` 2.0.0 | baixa | ABERTO |
| [BUG-0005](../05_HISTORICO/problemas/BUG-0005-check-quebra-com-zip-local.md) | `npm run check` reprova `.zip` local gitignored | média | ABERTO |
| [BUG-0006](../05_HISTORICO/problemas/BUG-0006-parametro-vestigial.md) | `navigationItems(adminHref)` com parâmetro inexistente | baixa | ABERTO |
| [BUG-0007](../05_HISTORICO/problemas/BUG-0007-comentario-docs-inexistente.md) | Comentário cita `docs/storage.md`, que não existe | baixa | ABERTO |
| [BUG-0008](../05_HISTORICO/problemas/BUG-0008-demo-sem-tamanho.md) | Biblioteca de exemplo sem `packageSize`; download principal mostra "• —" | baixa | ABERTO |
| [BUG-0009](../05_HISTORICO/problemas/BUG-0009-titulo-sessoes-em-erro.md) | Título "Sessões" permanece no erro de música inexistente | baixa | ABERTO |

Nenhum deles impede o uso do catálogo. Não há bug conhecido de perda de dados
(o projeto não escreve nada).

`BUG-0001` e `BUG-0009` foram **reproduzidos** no ciclo 1 de testes
(`TEST-0002`): o primeiro com fixture de biblioteca vazia, o segundo em rota
inválida. Os demais vêm de inspeção de código.

# Estado dos módulos

- **Registro:** EST-0001
- **Status:** ATUAL
- **Última verificação do estado real:** 2026-12-26 (inspeção de código + `npm run check`)
- **Base:** `main` @ `c5a19e5` (produto) · branch `memoria` para esta memória

| Módulo / área | Estado | Verificação |
|---|---|---|
| `js/core/config.js` | PRONTO, **não configurado** (placeholders) | placeholders presentes |
| `js/core/constants.js` | PRONTO com resíduos (`BUG-0003`) | constantes sem uso |
| `js/core/dom.js` | PRONTO | — |
| `js/core/async.js` | PRONTO | `withTimeout` usado em toda rede |
| `js/core/format.js` | PRONTO | — |
| `js/models/song.js` | PRONTO | `fromDocument`/`toDocument` sem uso (herança Firestore) |
| `js/models/daw-session.js` | PRONTO | idem |
| `js/repositories/drive-repository.js` | PRONTO | todos os `fetch` embrulhados em `withTimeout` |
| `js/services/library-service.js` | PRONTO | — |
| `js/services/download-service.js` | PRONTO | — |
| `js/data/demo-data.js` | PRONTO | fallback do modo demonstração |
| `js/components/*` | PRONTO | `app-header` com parâmetro vestigial (`BUG-0006`) |
| `js/ui/*` | PRONTO | — |
| `js/pages/catalog.js` | PRONTO com defeito visual (`BUG-0001`) | link sem `href` no estado vazio |
| `js/pages/song.js` | PRONTO | — |
| `css/*` | PRONTO; `admin.css` órfão (`BUG-0002`) | nenhuma referência nas páginas |
| `index.html`, `song.html` | PRONTO | assets resolvem; 1 módulo cada |
| `tests/check-project.js` | PRONTO | verde em 2026-12-26 (`TEST-0001`) |
| `tests/check-memoria.js` | NOVO em 2026-12-26 | valida esta memória |
| `teste/teste.md` | NOVO em 2026-12-26 (`main`) | rotina completa de testes, ciclo 1 executado (`TEST-0002`) |
| `.github/workflows/pages.yml` | PRONTO | verify + deploy |
| `MEMORIA-PROJETO/` | NOVO em 2026-12-26 | `VALIDACAO-0001` |
| Upload / escrita | **NÃO EXISTE** | proposta em `ADR-0007` |
| Autenticação / contas | **NÃO EXISTE** | removida em `ADR-0003` |
| Banco de dados | **NÃO EXISTE** (por decisão) | `ADR-0002` |

## Ambiente deste clone

`js/core/config.js` está sem API key e sem pasta raiz ⇒ a aplicação roda em modo
demonstração, com aviso. Não é defeito: é o estado esperado antes de `PEND-01`.

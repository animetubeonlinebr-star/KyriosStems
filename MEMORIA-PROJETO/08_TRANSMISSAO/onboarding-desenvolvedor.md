# Onboarding de desenvolvedor

- **Registro:** TRN-0003
- **Status:** ATIVO
- **Atualizado em:** 2026-12-26

## Em 5 minutos

```bash
git clone https://github.com/animetubeonlinebr-star/KyriosStems.git
cd KyriosStems
npm run serve        # http://localhost:12000
npm run check        # verificação estática
```

Sem `npm install`, sem build, sem banco. Detalhes em `PROC-0001`/`PROC-0002`.

## Onde mexer

| Quero mudar… | Vá para |
|---|---|
| Como a biblioteca é lida do Drive | `js/repositories/drive-repository.js` |
| Regras de busca/filtros/estatísticas | `js/services/library-service.js` |
| Campos de música/sessão e validações | `js/models/*.js` |
| Vocabulário (DAWs, tons, categorias) | `js/core/constants.js` |
| Textos, layout e componentes | `js/pages/*.js`, `js/components/*`, `css/*` |
| URL de download / aviso de pacote grande | `js/services/download-service.js` |
| Verificação de integridade | `tests/check-project.js` |

## Contratos que não devem ser quebrados

1. `fetchLibrary()` devolve `{ songs, sessions, source, error, notConfigured }`
   (`SOL-0001`).
2. `el()` é o único construtor de elementos; texto por `textContent`
   (`ADR-0006`).
3. Toda rede por `withTimeout` (`js/core/async.js`).
4. Página → serviço → repositório; página não chama a API do Drive.
5. Nenhuma classe CSS nova sem estilo correspondente.

## Antes de abrir PR

- [ ] `npm run check` verde.
- [ ] `npm run check:memoria` verde se tocou na memória.
- [ ] Páginas testadas por HTTP (módulos ES não rodam em `file://`).
- [ ] Requisito/ADR relacionados citados no PR.
- [ ] Nenhum segredo, `.wav`, `.zip` ou credencial no diff.

## Onde estão as respostas

`AGENTS.md` (convenções e armadilhas), `README.md` (produto),
`MEMORIA-PROJETO/AI_HANDOFF.md` (memória, decisões, pendências).

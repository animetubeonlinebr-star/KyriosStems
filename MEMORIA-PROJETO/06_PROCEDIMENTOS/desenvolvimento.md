# PROC-0001 — Desenvolvimento

- Status: EM USO
- Verificado em: 2026-12-26
- Fontes: `README.md`, `AGENTS.md`, `package.json`

## Preparar

```bash
git clone https://github.com/animetubeonlinebr-star/KyriosStems.git
cd KyriosStems
npm run serve          # http://localhost:12000
```

Não há `npm install`: `devDependencies` está vazio e não há dependência de
produção. Se `node_modules/` aparecer, algo saiu do padrão.

## Ciclo

1. Editar em `js/`, `css/`, `index.html`/`song.html`.
2. Rodar `npm run check` antes de cada commit.
3. Rodar `npm run check:memoria` se tocou em `MEMORIA-PROJETO/`.
4. Abrir as duas páginas no navegador e testar o caminho alterado (o check não
   testa comportamento).
5. Commit descritivo, em português, explicando o porquê.

## Convenções obrigatórias

| Regra | Detalhe |
|---|---|
| Comentários em português, código em inglês | `AGENTS.md` |
| Comentar só o não óbvio | invariantes, ordem, decisão; não narrar diff |
| `el()` é o único construtor de elementos | texto por `textContent`; não há prop de HTML bruto (`ADR-0006`) |
| Toda classe CSS usada pelo JS existe em `css/` | o check falha se faltar |
| Toda rede passa por `withTimeout` | `js/core/async.js`, `NETWORK.readTimeoutMs` |
| Cor sempre por token | `variables.css`; cor fixa falha no check |
| Dependência flui página → serviço → repositório | página nunca chama a API do Drive |

## Armadilhas

- Módulos ES não carregam por `file://` — a origem é `null`. Sempre HTTP.
- O check não detecta erro de sintaxe nem propriedade inexistente. Para sintaxe:

```bash
for f in $(find js -name "*.js"); do
  node --input-type=module -e "await import('file://$PWD/$f').catch(()=>{})" 2>&1 | grep -i syntaxerror
done
```

- O check reprova qualquer `.zip`/`.wav` local, mesmo gitignored (`BUG-0005`).

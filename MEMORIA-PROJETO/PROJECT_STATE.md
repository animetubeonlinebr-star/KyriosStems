# PROJECT_STATE

- **Versão do projeto:** `package.json` 2.0.0 (`js/core/constants.js` ainda diz
  1.0.0 — `BUG-0004`)
- **Base verificada:** `main @ 4625831` ("Remove a tela temporária de cadastro e a
  dependência do Firebase"), clone raso
- **Última verificação do estado real:** 2026-12-26 (inspeção de código +
  `npm run check` + `npm run check:memoria`)
- **Memória:** versão 1

## Módulos existentes

21 módulos em `js/` (core, models, repositories, services, components, pages, ui,
data), 7 folhas de estilo em `css/` (uma órfã), 2 páginas HTML, 1 verificação de
integridade, 1 workflow de publicação. Detalhe: `07_ESTADO/modulos.md`.

## Módulos em desenvolvimento

Nenhum. `TASK-0002` (envio pelo site) está **bloqueada** e não iniciada.

## Funcionalidades implementadas

- Catálogo com capa, busca e filtros.
- Página da música com sessões por DAW, versão atual marcada e arquivos
  classificados.
- Download do pacote principal e de arquivos avulsos, direto do Drive.
- Metadados opcionais por `song.json` e capa por nome de arquivo.
- Modo demonstração com aviso obrigatório.
- Publicação automática no GitHub Pages (com verificação antes do deploy).

## Funcionalidades testadas

Só o que `npm run check` prova (`TEST-0001`): imports/símbolos, declarações,
classes CSS, cores por token, assets das páginas, ausência de mídia versionada.
**Nenhum teste de comportamento existe** — não há teste de navegador, de Drive ou
de download.

## Bugs conhecidos

6 abertos, todos de baixa severidade exceto `BUG-0005` (média): link morto no
estado vazio (`BUG-0001`), CSS órfão (`BUG-0002`), constantes sem uso
(`BUG-0003`), versão divergente (`BUG-0004`), check reprovando `.zip` local
(`BUG-0005`), parâmetro vestigial (`BUG-0006`). Lista: `07_ESTADO/bugs.md`.

## Pendências

8 abertas (`PEND-01`…`PEND-08`), em `07_ESTADO/pendencias.md`. As que bloqueiam
valor real:

1. **`PEND-01`** — conectar a biblioteca (API key + pasta + config) ⇒ hoje o site
   mostra exemplos.
2. **`PEND-02`** — decidir se haverá envio pelo site (`ADR-0007`, proposta).

## Riscos em destaque

- API key sem restrição por sites (`PEND-01`).
- Alguém descrever upload/painel como existente (não existem).
- Aviso de demonstração removido em refatoração (`REQ-0007`).

## Próxima atividade recomendada

1. **Responsável:** executar `PEND-01` (conectar a biblioteca real) e responder
   `PEND-02`.
2. **Desenvolvimento:** `TASK-0003` — corrigir `BUG-0001` e decidir o destino de
   `css/admin.css` (`PEND-05`).

## Divergências entre memória e realidade

Nenhuma pendente de apuração nesta data. As três contradições documentadas
(`CONFLITO-0001`…`0003`) seguem abertas por dependerem de informação externa ou
de decisão, não de nova inspeção.

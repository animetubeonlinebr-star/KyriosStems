# PROJECT_STATE

- **Versão do projeto:** `package.json` 2.0.0 (`js/core/constants.js` ainda diz
  1.0.0 — `BUG-0004`)
- **Base verificada:** `main @ 684ecec` ("Fecha o ciclo 2 com o resultado do CI");
  ciclos de teste: `c5a19e5` (ciclo 1) e `419ef3d` (ciclo 2), ambos com CI verde
- **Última verificação do estado real:** 2026-12-26 (inspeção de código +
  `npm run check` + `npm run check:memoria` + ciclo 1 de testes no navegador)
- **Memória:** versão 3

## Módulos existentes

21 módulos em `js/` (core, models, repositories, services, components, pages, ui,
data), 7 folhas de estilo em `css/` (uma órfã), 2 páginas HTML, 1 verificação de
integridade, 1 verificador de memória, 1 rotina de testes (`teste/teste.md`) e 1
workflow de publicação. Detalhe: `07_ESTADO/modulos.md`.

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

- Verificação estática (`TEST-0001`): imports/símbolos, declarações, classes CSS,
  cores por token, assets das páginas, ausência de mídia versionada.
- Ciclo manual de comportamento (`TEST-0002`, 2026-12-26): catálogo, busca com e
  sem acento, filtros, estado sem resultado, página da música, agrupamento por
  DAW, recusa de download em modo demo, música inexistente e biblioteca vazia.
- Ciclo de documentação (`TEST-0003`, 2026-12-26): `TA-05` (README e AGENTS
  informam memória e testes) e `TM-17` (descoberta por quem chega).

**Não testado:** modo real (Drive), download real, mobile, console limpo,
acessibilidade de foco/contraste. Não existe automação de navegador.

## Bugs conhecidos

9 abertos, todos de baixa severidade exceto `BUG-0005` (média). Os dois visíveis
na interface foram **reproduzidos** no ciclo 1: link morto no estado vazio
(`BUG-0001`) e título "Sessões" sobrando no erro de música inexistente
(`BUG-0009`). Também abertos: CSS órfão (`BUG-0002`), constantes sem uso
(`BUG-0003`), versão divergente (`BUG-0004`), check reprovando `.zip` local
(`BUG-0005`), parâmetro vestigial (`BUG-0006`), comentário citando `docs/`
inexistente (`BUG-0007`) e tamanho ausente na biblioteca de exemplo
(`BUG-0008`). Lista: `07_ESTADO/bugs.md`.

## Pendências

10 abertas (`PEND-01`…`PEND-10`), em `07_ESTADO/pendencias.md`. As que bloqueiam
valor real:

1. **`PEND-01`** — conectar a biblioteca (API key + pasta + config) ⇒ hoje o site
   mostra exemplos, e metade dos cenários de teste fica bloqueada.
2. **`PEND-02`** — decidir se haverá envio pelo site (`ADR-0007`, proposta).
3. **`PEND-09`** — fornecer o `equipe.md` citado na ordem de 2026-12-26.

## Riscos em destaque

- API key sem restrição por sites (`PEND-01`).
- Alguém descrever upload/painel como existente (não existem).
- Aviso de demonstração removido em refatoração (`REQ-0007`).

## Próxima atividade recomendada

1. **Desenvolvimento:** `TASK-0003` — corrigir `BUG-0001`, `BUG-0009`,
   `BUG-0007` e `BUG-0008` (todos pequenos), decidir o destino de `css/admin.css`
   (`PEND-05`) e reexecutar `TM-08`/`TM-15` (`teste/teste.md`, `TST-P06`).
2. **Responsável:** `PEND-01` (conectar a biblioteca real), `PEND-02` (envio pelo
   site) e `PEND-09` (`equipe.md`).
3. **QA:** fechar `TST-P01`…`TST-P03` (toast, mobile, console) no próximo ciclo.
4. **Documentação:** manter `TA-05` verde a cada push — o README é o mapa de
   entrada e não pode perder os ponteiros (`REQ-0307`).

## Divergências entre memória e realidade

Nenhuma pendente de apuração nesta data. As três contradições documentadas
(`CONFLITO-0001`…`0003`) seguem abertas por dependerem de informação externa ou
de decisão, não de nova inspeção.

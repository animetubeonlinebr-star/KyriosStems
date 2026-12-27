# Requisitos

Índice dos requisitos do KyriosStems. Cada registro tem identificador estável e
estado; o detalhe fica no arquivo indicado.

## Estados usados

`PROPOSTO` · `EM_ANALISE` · `APROVADO` · `EM_IMPLEMENTACAO` · `IMPLEMENTADO` ·
`TESTADO` · `REJEITADO` · `SUPERADO` · `PENDENTE`

`IMPLEMENTADO` significa "existe no código, verificado por inspeção".
`TESTADO` só é usado quando há execução registrada em `09_EVIDENCIAS/`.

## Funcionais

| ID | Requisito | Estado |
|---|---|---|
| [REQ-0001](funcionais/REQ-0001-catalogo.md) | Catálogo de músicas | IMPLEMENTADO |
| [REQ-0002](funcionais/REQ-0002-estrutura-de-pastas.md) | Estrutura de pastas é a fonte da verdade | IMPLEMENTADO |
| [REQ-0003](funcionais/REQ-0003-song-json.md) | `song.json` opcional | IMPLEMENTADO |
| [REQ-0004](funcionais/REQ-0004-pagina-da-musica.md) | Página da música com sessões por DAW | IMPLEMENTADO |
| [REQ-0005](funcionais/REQ-0005-download.md) | Download do pacote e de arquivos | IMPLEMENTADO |
| [REQ-0006](funcionais/REQ-0006-busca-e-filtros.md) | Busca e filtros | IMPLEMENTADO |
| [REQ-0007](funcionais/REQ-0007-modo-demonstracao.md) | Modo demonstração com aviso | IMPLEMENTADO |
| [REQ-0008](funcionais/REQ-0008-sem-escrita-pelo-site.md) | Sem escrita no Drive pela aplicação | IMPLEMENTADO |
| [REQ-0009](funcionais/REQ-0009-capa.md) | Capa da música | IMPLEMENTADO |
| [REQ-0010](funcionais/REQ-0010-envio-pelo-site.md) | Envio pelo site via Google Picker | PROPOSTO |

## Não funcionais

| ID | Requisito | Estado |
|---|---|---|
| [REQ-0101](nao-funcionais/REQ-0101-estatico-sem-build.md) | Estático, sem build | IMPLEMENTADO |
| [REQ-0102](nao-funcionais/REQ-0102-sem-login-sem-banco.md) | Sem login, sem banco | IMPLEMENTADO |
| [REQ-0103](nao-funcionais/REQ-0103-custo-zero.md) | Custo zero | IMPLEMENTADO |
| [REQ-0104](nao-funcionais/REQ-0104-nao-processa-audio.md) | Não processa áudio | IMPLEMENTADO |
| [REQ-0105](nao-funcionais/REQ-0105-segredos.md) | Nenhum segredo; API key restrita | IMPLEMENTADO no código / configuração PENDENTE |
| [REQ-0106](nao-funcionais/REQ-0106-convencoes-verificaveis.md) | Convenções verificáveis pelo check | TESTADO |

## Processo e engenharia

| ID | Requisito | Estado |
|---|---|---|
| [REQ-0301](processo/REQ-0301-memoria-a-cada-etapa.md) | Memória atualizada a cada etapa | APROVADO |
| [REQ-0302](processo/REQ-0302-branch-memoria-exclusiva.md) | Branch `memoria` exclusiva para memória | APROVADO |
| [REQ-0303](processo/REQ-0303-onboarding-pela-memoria.md) | Agente/usuário novo parte da memória | APROVADO |
| [REQ-0304](processo/REQ-0304-memoria-a-cada-push.md) | Memória atualizada a cada push | APROVADO |
| [REQ-0305](processo/REQ-0305-rotina-de-testes-viva.md) | Rotina de testes viva em `teste/teste.md` | APROVADO / IMPLEMENTADO |
| [REQ-0306](processo/REQ-0306-equipe-simulada.md) | Processo de equipe de desenvolvimento simulado | APROVADO / IMPLEMENTADO |
| [REQ-0307](processo/REQ-0307-readme-informa-memoria-e-testes.md) | O README principal informa memória e testes | APROVADO / IMPLEMENTADO |

## Restrições externas

| ID | Restrição | Estado |
|---|---|---|
| [REQ-0201](restricoes/REQ-0201-pages-sem-servidor.md) | GitHub Pages não roda servidor | CONFIRMADO |
| [REQ-0202](restricoes/REQ-0202-api-key-somente-leitura.md) | API key só lê | CONFIRMADO |
| [REQ-0203](restricoes/REQ-0203-midia-fora-do-git.md) | Mídia fora do git | IMPLEMENTADO |

## Convenção de identificadores

`REQ-0xxx` funcional · `REQ-01xx` não funcional · `REQ-02xx` restrição externa ·
`REQ-03xx` processo/engenharia.
Identificador não é reutilizado, mesmo se o requisito for rejeitado.

# SMPP --- Sequenciamento de Memória Persistente para Projetos com IA

**Versão:** 1.0\
**Idioma:** Português (Brasil)\
**Formato de memória:** arquivos Markdown e JSON/YAML\
**Escopo:** universal --- aplicável a diferentes projetos e diferentes
IAs\
**Prioridades:** continuidade entre IAs, confiabilidade e transmissão de
conhecimento

------------------------------------------------------------------------

## 1. Objetivo

Este documento define, passo a passo, como criar, organizar, atualizar,
consultar e validar a memória persistente de um projeto desenvolvido com
auxílio de Inteligência Artificial.

A memória deve permitir que:

1.  Uma IA diferente continue o trabalho sem depender do histórico da IA
    anterior.
2.  Uma nova conversa recupere o contexto necessário sem reler todas as
    interações.
3.  Novos usuários, desenvolvedores e colaboradores compreendam o
    projeto.
4.  Requisitos, decisões, hipóteses e fatos não sejam confundidos.
5.  A IA identifique informações ausentes, contraditórias ou não
    verificadas.
6.  O histórico seja preservado sem transformar decisões antigas em
    regras atuais.
7.  A documentação possa ser transportada entre ferramentas e
    fornecedores de IA.

**Princípio central:** a IA não deve depender de sua memória interna
para conhecer o projeto. Deve consultar uma fonte externa, versionada,
rastreável e independente de fornecedor.

Este sistema é uma memória documental externa. Não representa uma cópia
literal da memória humana e não elimina completamente alucinações; seu
objetivo é reduzir erros, tornar as afirmações verificáveis e facilitar
a detecção de inconsistências.

------------------------------------------------------------------------

## 2. Princípios obrigatórios

Toda implementação do sistema de memória deve respeitar estes
princípios:

### 2.1. Independência de fornecedor

-   A memória não pode depender de um modelo específico.
-   Os arquivos devem ser legíveis sem uma ferramenta proprietária.
-   Markdown deve ser o formato principal de documentação.
-   JSON ou YAML devem ser utilizados para metadados e registros
    estruturados.
-   Deve ser possível exportar e importar a memória completa.

### 2.2. Fonte única de verdade, com rastreabilidade

-   Cada informação oficial deve ter um local de referência.
-   Cópias e resumos devem apontar para a fonte original.
-   A existência de uma informação em um resumo não a torna
    automaticamente verdadeira.
-   O código, os testes e os artefatos reais devem ser consultados
    quando a afirmação depender do estado da implementação.

### 2.3. Separação de categorias

Nunca misturar:

-   **Fato:** informação observada ou comprovada.
-   **Requisito:** necessidade definida para o produto.
-   **Decisão:** escolha formalmente aceita.
-   **Proposta:** alternativa ainda não aprovada.
-   **Hipótese:** explicação que precisa ser investigada.
-   **Pendência:** assunto que exige ação ou confirmação.
-   **Evidência:** registro que sustenta uma afirmação.
-   **Histórico:** registro do que aconteceu anteriormente.

### 2.4. Histórico imutável por padrão

-   Não apagar decisões antigas para esconder mudanças.
-   Uma decisão substituída deve ser marcada como `SUPERADA` ou
    `OBSOLETA`.
-   Criar um novo registro que indique qual decisão foi substituída.
-   Corrigir registros históricos por meio de adendo, mantendo o
    conteúdo original rastreável.

### 2.5. Atualização controlada

-   A IA pode propor alterações à memória.
-   Alterações que mudem requisitos, escopo, arquitetura ou decisões
    aprovadas precisam de aprovação do responsável pelo projeto.
-   Atualizações factuais de estado podem ser automatizadas quando
    houver evidência verificável.
-   Toda alteração deve deixar registro de autoria, data, motivo e
    arquivos afetados.

### 2.6. Menor contexto suficiente

-   Não carregar todo o histórico em toda tarefa.
-   Começar pelos documentos essenciais.
-   Consultar documentos específicos conforme a tarefa.
-   Consultar o histórico apenas quando necessário.
-   Registrar as referências utilizadas na tarefa.

------------------------------------------------------------------------

## 3. Modelo de memória

A memória será organizada em seis camadas funcionais.

  -----------------------------------------------------------------------
  Camada            Nome              Finalidade        Exemplos
  ----------------- ----------------- ----------------- -----------------
  1                 Contexto          Informações       tarefa, objetivo,
                    operacional       necessárias para  restrições,
                                      a tarefa atual    arquivos
                                                        relevantes

  2                 Conhecimento      Informações       escopo,
                    consolidado       oficiais e        requisitos,
                                      duradouras        arquitetura,
                                                        glossário

  3                 Memória histórica Registro de       tentativas,
                                      acontecimentos    problemas,
                                                        soluções,
                                                        mudanças

  4                 Memória           Como executar     instalação,
                    procedimental     atividades        compilação,
                                                        testes, revisão

  5                 Integridade e     Verificar         fontes, testes,
                    evidências        confiabilidade e  versões,
                                      estado            conflitos

  6                 Transmissão de    Explicar o        onboarding de IA,
                    conhecimento      projeto a         usuário e
                                      públicos          desenvolvedor
                                      diferentes        
  -----------------------------------------------------------------------

As camadas não são seis bancos isolados. São categorias organizacionais
que podem compartilhar arquivos e referências.

------------------------------------------------------------------------

## 4. Estrutura de diretórios

Criar inicialmente a seguinte estrutura:

``` text
MEMORIA-PROJETO/
│
├── AI_HANDOFF.md
├── README.md
├── INDEX.md
├── PROJECT_STATE.md
├── CHANGELOG.md
│
├── 01_IDENTIDADE/
│   ├── objetivo.md
│   ├── escopo.md
│   ├── publico-alvo.md
│   └── glossario.md
│
├── 02_REQUISITOS/
│   ├── funcionais/
│   ├── nao-funcionais/
│   └── restricoes/
│
├── 03_ARQUITETURA/
│   ├── visao-geral.md
│   ├── componentes.md
│   ├── dados-e-integracoes.md
│   └── diagramas/
│
├── 04_DECISOES/
│   └── ADR/
│
├── 05_HISTORICO/
│   ├── eventos/
│   ├── problemas/
│   ├── solucoes/
│   └── tentativas/
│
├── 06_PROCEDIMENTOS/
│   ├── desenvolvimento.md
│   ├── instalacao.md
│   ├── compilacao.md
│   ├── testes.md
│   └── publicacao.md
│
├── 07_ESTADO/
│   ├── modulos.md
│   ├── tarefas.md
│   ├── bugs.md
│   └── pendencias.md
│
├── 08_TRANSMISSAO/
│   ├── onboarding-ia.md
│   ├── onboarding-usuario.md
│   ├── onboarding-desenvolvedor.md
│   └── visao-gerencial.md
│
├── 09_EVIDENCIAS/
│   ├── testes/
│   ├── logs/
│   ├── validacoes/
│   └── capturas/
│
├── 10_METADADOS/
│   ├── manifest.json
│   ├── schema.json
│   └── fontes.json
│
└── 11_CONTEXTO_DE_SESSAO/
    ├── tarefa-atual.md
    └── encerramentos/
```

### Regras para a estrutura

1.  Não criar diretórios vazios sem necessidade.
2.  Usar nomes estáveis e identificadores únicos.
3.  Não armazenar senhas, tokens, chaves privadas ou credenciais na
    memória.
4.  Arquivos grandes, binários e código-fonte devem permanecer em seus
    locais próprios; a memória deve apontar para eles.
5.  Se o projeto já possuir documentação, reutilizar e organizar o que
    existe antes de duplicar conteúdo.
6.  A estrutura pode evoluir, mas mudanças devem ser registradas no
    `CHANGELOG.md`.

------------------------------------------------------------------------

## 5. Metadados e identificadores

Todo registro relevante deve ter um identificador estável.

Padrões sugeridos:

  Tipo                   Prefixo   Exemplo
  ---------------------- --------- -----------
  Requisito              REQ       REQ-0001
  Decisão arquitetural   ADR       ADR-0001
  Evento histórico       EVT       EVT-0001
  Problema               BUG       BUG-0001
  Procedimento           PROC      PROC-0001
  Teste                  TEST      TEST-0001
  Evidência              EVD       EVD-0001
  Tarefa                 TASK      TASK-0001
  Risco                  RISK      RISK-0001

Não reutilizar identificadores, mesmo que um registro seja rejeitado ou
encerrado.

### 5.1. Campos mínimos de um registro

``` yaml
id: REQ-0001
titulo: Exemplo de requisito
tipo: requisito
status: aprovado
versao: 1
criado_em: AAAA-MM-DD
atualizado_em: AAAA-MM-DD
origem: solicitacao-do-responsavel
responsavel: responsavel-do-projeto
fontes:
  - caminho/para/fonte.md
relacionamentos:
  - ADR-0001
observacoes: ""
```

Datas devem usar o formato ISO `AAAA-MM-DD`. Se houver horário, utilizar
ISO 8601 com fuso horário.

------------------------------------------------------------------------

# 6. Sequenciamento completo da memória

Esta seção define o ciclo de vida que deve ser seguido por qualquer IA
ou pessoa que trabalhe no projeto.

## Fase 1 --- Criar a memória inicial

### Passo 1.1 --- Identificar o projeto

Registrar:

-   Nome do projeto.
-   Objetivo principal.
-   Problema que pretende resolver.
-   Público-alvo.
-   Responsável pelo projeto.
-   Limites conhecidos.
-   Estado inicial.
-   Localização dos arquivos e repositórios.

Não inferir informações ausentes. Marcar como `PENDENTE` aquilo que
ainda não foi confirmado.

### Passo 1.2 --- Inventariar as fontes existentes

Localizar e listar:

-   Documentos de requisitos.
-   Documentos de arquitetura.
-   Código-fonte.
-   Testes.
-   Configurações.
-   Registros de decisões.
-   Conversas relevantes, quando disponíveis.
-   Relatórios e evidências.

Para cada fonte, registrar caminho, tipo, data ou versão conhecida e
finalidade.

### Passo 1.3 --- Avaliar as fontes

Classificar cada informação encontrada como:

-   Confirmada por evidência.
-   Declarada pelo responsável.
-   Aprovada formalmente.
-   Proposta.
-   Hipótese.
-   Não verificada.
-   Contraditória.
-   Obsoleta.

Não transformar automaticamente uma afirmação encontrada em conversa em
requisito aprovado.

### Passo 1.4 --- Criar a identidade do projeto

Preencher `01_IDENTIDADE/` com objetivo, escopo, público-alvo e
glossário.

O glossário deve definir termos próprios do projeto para evitar que IAs
diferentes interpretem palavras de maneiras incompatíveis.

### Passo 1.5 --- Consolidar os requisitos

Para cada requisito:

1.  Atribuir identificador.
2.  Escrever uma descrição objetiva.
3.  Registrar origem.
4.  Classificar prioridade.
5.  Definir critérios de aceitação.
6.  Registrar dependências.
7.  Definir estado.
8.  Relacionar testes, quando existentes.

Estados permitidos:

-   `PROPOSTO`
-   `EM_ANALISE`
-   `APROVADO`
-   `EM_IMPLEMENTACAO`
-   `IMPLEMENTADO`
-   `TESTADO`
-   `REJEITADO`
-   `SUPERADO`
-   `PENDENTE`

Não utilizar `CONCLUIDO` sem definir o que foi concluído e quais
evidências sustentam essa afirmação.

### Passo 1.6 --- Registrar a arquitetura

Documentar:

-   Componentes.
-   Responsabilidades.
-   Interfaces.
-   Dependências.
-   Tecnologias.
-   Persistência.
-   Integrações.
-   Restrições.
-   Fluxos principais.

Separar arquitetura atual da arquitetura desejada. Não documentar uma
proposta como se já estivesse implementada.

### Passo 1.7 --- Registrar decisões existentes

Criar um ADR para cada decisão relevante já aprovada.

Se a origem ou a aprovação não puder ser comprovada, marcar a decisão
como `A CONFIRMAR`, e não como aceita.

### Passo 1.8 --- Criar o estado inicial

Preencher `PROJECT_STATE.md` com:

-   Versão atual do projeto.
-   Módulos existentes.
-   Módulos em desenvolvimento.
-   Funcionalidades implementadas.
-   Funcionalidades testadas.
-   Bugs conhecidos.
-   Pendências.
-   Próxima atividade recomendada.
-   Última verificação do estado real.

### Passo 1.9 --- Criar o índice e o handoff

`INDEX.md` deve indicar onde cada categoria está armazenada.

`AI_HANDOFF.md` deve ser a primeira leitura de uma nova IA. Ele deve
explicar as regras e apontar para os documentos essenciais, sem duplicar
toda a documentação.

### Passo 1.10 --- Validar a memória inicial

Antes de considerar a memória pronta:

-   Verificar links e caminhos.
-   Verificar identificadores duplicados.
-   Verificar registros sem estado.
-   Identificar contradições.
-   Identificar requisitos sem origem.
-   Identificar afirmações sem evidência.
-   Comparar documentação com os arquivos reais.

Registrar as lacunas que não puderem ser resolvidas.

------------------------------------------------------------------------

## Fase 2 --- Inicializar uma sessão de IA

Esta sequência deve ser executada sempre que uma IA iniciar um trabalho
novo ou assumir a continuidade de outro modelo.

### Passo 2.1 --- Localizar e identificar a memória

A IA deve localizar `AI_HANDOFF.md` e confirmar que está trabalhando na
memória do projeto correto.

Se houver mais de um projeto ou versão, solicitar confirmação antes de
modificar arquivos.

### Passo 2.2 --- Ler as instruções obrigatórias

Ler, nesta ordem:

1.  `AI_HANDOFF.md`
2.  `INDEX.md`
3.  `PROJECT_STATE.md`
4.  Procedimentos gerais aplicáveis.
5.  Documentos específicos da tarefa.

### Passo 2.3 --- Identificar a tarefa

Registrar:

-   O que foi solicitado.
-   Resultado esperado.
-   Critérios de aceitação.
-   Restrições.
-   Arquivos envolvidos.
-   Dependências.
-   O que não deve ser alterado.

Se a solicitação estiver incompleta, perguntar somente o necessário para
evitar uma decisão incorreta.

### Passo 2.4 --- Recuperar o contexto relevante

Consultar:

-   Requisitos relacionados.
-   Decisões relacionadas.
-   Componentes afetados.
-   Procedimentos aplicáveis.
-   Bugs e tentativas anteriores.
-   Evidências disponíveis.

Não carregar o histórico inteiro sem necessidade.

### Passo 2.5 --- Conferir a realidade do projeto

Verificar os arquivos, código, configurações e testes pertinentes.

Comparar o estado observado com `PROJECT_STATE.md`.

Se houver divergência:

1.  Não ocultar a divergência.
2.  Registrar o que a documentação afirma.
3.  Registrar o que foi observado.
4.  Indicar a fonte da observação.
5.  Avaliar o impacto.
6.  Atualizar a memória somente após a validação adequada.

### Passo 2.6 --- Emitir diagnóstico de entrada

Antes de executar a tarefa, produzir um resumo curto contendo:

-   Projeto identificado.
-   Tarefa compreendida.
-   Requisitos aplicáveis.
-   Decisões que devem ser respeitadas.
-   Estado relevante.
-   Arquivos que serão consultados ou alterados.
-   Dúvidas e conflitos encontrados.

Esse diagnóstico é uma verificação de entendimento, não uma nova fonte
de verdade.

### Passo 2.7 --- Criar o contexto operacional

Registrar em `11_CONTEXTO_DE_SESSAO/tarefa-atual.md` ou em um arquivo
próprio da sessão:

-   Identificador da tarefa.
-   Objetivo.
-   Contexto mínimo.
-   Restrições.
-   Referências.
-   Critérios de aceitação.
-   Estado inicial.

O contexto operacional deve conter apenas o necessário para a execução.

------------------------------------------------------------------------

## Fase 3 --- Executar a tarefa

### Passo 3.1 --- Planejar antes de alterar

A IA deve identificar:

-   Arquivos que pretende modificar.
-   Componentes afetados.
-   Requisitos relacionados.
-   Possíveis efeitos colaterais.
-   Testes necessários.
-   Necessidade de aprovação.

### Passo 3.2 --- Respeitar o estado das informações

A IA não pode:

-   Tratar proposta como decisão.
-   Tratar requisito como implementação.
-   Tratar implementação como teste aprovado.
-   Tratar teste escrito como teste executado.
-   Tratar resultado presumido como evidência.
-   Tratar informação antiga como atual sem verificar sua validade.

### Passo 3.3 --- Registrar descobertas relevantes

Durante a execução, registrar informações que possam ser úteis
posteriormente:

-   Comportamento inesperado.
-   Limitações técnicas.
-   Dependências descobertas.
-   Problemas reproduzíveis.
-   Soluções testadas.
-   Decisões necessárias.
-   Riscos.

Não registrar cada pensamento ou mensagem. Registrar fatos e
acontecimentos úteis para a continuidade.

### Passo 3.4 --- Tratar novas decisões

Quando surgir uma decisão que altere requisitos, escopo ou arquitetura:

1.  Interromper a alteração que dependa da decisão, se necessário.
2.  Apresentar contexto e alternativas.
3.  Explicar consequências.
4.  Solicitar aprovação ao responsável.
5.  Criar ADR após a decisão.
6.  Atualizar os documentos afetados.
7.  Retomar o trabalho.

A IA não pode aprovar por conta própria uma mudança que dependa do
responsável pelo projeto.

### Passo 3.5 --- Registrar tentativas malsucedidas

Para cada tentativa relevante:

-   Objetivo.
-   Procedimento utilizado.
-   Ambiente e versões.
-   Resultado observado.
-   Mensagem de erro, quando houver.
-   Causa confirmada ou hipótese.
-   Próxima ação.

Uma hipótese de causa não deve ser registrada como causa confirmada.

------------------------------------------------------------------------

## Fase 4 --- Validar o resultado

### Passo 4.1 --- Verificar os critérios de aceitação

Avaliar cada critério individualmente.

### Passo 4.2 --- Executar os testes

Registrar:

-   Comando ou procedimento executado.
-   Ambiente.
-   Data.
-   Resultado.
-   Saída relevante.
-   Evidência armazenada.

Usar os estados:

-   `NAO_EXECUTADO`
-   `PASSOU`
-   `FALHOU`
-   `BLOQUEADO`
-   `NAO_APLICAVEL`

### Passo 4.3 --- Verificar regressões

Avaliar se a alteração afetou funcionalidades existentes.

### Passo 4.4 --- Fazer revisão independente

Quando possível, uma segunda IA ou pessoa deve revisar:

-   Aderência aos requisitos.
-   Respeito às decisões.
-   Qualidade da implementação.
-   Cobertura dos testes.
-   Consistência da documentação.
-   Afirmações sem evidências.

### Passo 4.5 --- Classificar o resultado

O resultado da tarefa deve ser um destes:

-   `CONCLUIDA_E_VALIDADA`
-   `IMPLEMENTADA_AGUARDANDO_TESTES`
-   `PARCIALMENTE_CONCLUIDA`
-   `BLOQUEADA`
-   `REJEITADA`
-   `CANCELADA`

A classificação deve refletir o que realmente aconteceu.

------------------------------------------------------------------------

## Fase 5 --- Consolidar a memória após a tarefa

Esta fase transforma o trabalho realizado em conhecimento reutilizável.

### Passo 5.1 --- Produzir relatório de encerramento

Modelo:

``` markdown
# Relatório de encerramento

ID da tarefa:
Data:
IA ou responsável:

## Solicitação
O que foi solicitado.

## Resultado
O que foi efetivamente realizado.

## Arquivos alterados
Lista de caminhos.

## Requisitos relacionados
IDs dos requisitos.

## Decisões
ADRs criados ou consultados.

## Testes
Comandos, resultados e evidências.

## Problemas
Problemas encontrados e estado atual.

## Pendências
O que continua em aberto.

## Documentação atualizada
Lista dos documentos.

## Classificação final
Estado real da tarefa.
```

### Passo 5.2 --- Extrair conhecimento duradouro

Identificar o que deve ser incorporado à memória:

-   Novos fatos confirmados.
-   Novos requisitos aprovados.
-   Novas decisões.
-   Novos procedimentos.
-   Problemas e soluções relevantes.
-   Alterações no estado.
-   Evidências.

Informações temporárias ou irrelevantes não precisam ser promovidas.

### Passo 5.3 --- Atualizar a memória correta

Cada informação deve ser registrada no local adequado:

  Informação produzida      Destino
  ------------------------- ---------------------------
  Novo requisito            `02_REQUISITOS/`
  Nova decisão              `04_DECISOES/ADR/`
  Acontecimento relevante   `05_HISTORICO/eventos/`
  Problema                  `05_HISTORICO/problemas/`
  Solução reutilizável      `05_HISTORICO/solucoes/`
  Novo procedimento         `06_PROCEDIMENTOS/`
  Estado de módulo          `07_ESTADO/modulos.md`
  Evidência                 `09_EVIDENCIAS/`
  Estado geral              `PROJECT_STATE.md`

### Passo 5.4 --- Atualizar relacionamentos

Relacionar requisitos, decisões, tarefas, implementação, testes e
evidências pelos seus identificadores.

### Passo 5.5 --- Atualizar o índice

Verificar se novos arquivos foram incluídos no `INDEX.md`.

### Passo 5.6 --- Registrar a alteração

Atualizar `CHANGELOG.md` com:

-   Data.
-   Arquivos afetados.
-   Resumo.
-   Motivo.
-   Responsável.
-   Referência à tarefa.

### Passo 5.7 --- Validar a consistência

Antes de aceitar a atualização:

-   Verificar identificadores.
-   Verificar links.
-   Verificar estados.
-   Verificar contradições.
-   Verificar referências a evidências.
-   Verificar documentos obsoletos.
-   Verificar se o estado corresponde ao projeto real.

### Passo 5.8 --- Versionar

Usar Git ou outro mecanismo de versionamento.

Cada conjunto coerente de alterações deve formar um commit
identificável.

Nunca incluir credenciais ou dados secretos no versionamento.

------------------------------------------------------------------------

## Fase 6 --- Encerrar a sessão

Antes de terminar, a IA deve:

1.  Confirmar quais alterações foram realizadas.
2.  Confirmar quais alterações não foram realizadas.
3.  Informar os testes executados e seus resultados.
4.  Informar as pendências.
5.  Informar os conflitos não resolvidos.
6.  Confirmar quais arquivos de memória foram atualizados.
7.  Indicar a próxima atividade recomendada.
8.  Deixar o estado da tarefa registrado.

A sessão não deve depender de uma mensagem final da IA para preservar
informações. Os arquivos devem estar atualizados antes do encerramento.

------------------------------------------------------------------------

## Fase 7 --- Transferir o projeto para outra IA

### Passo 7.1 --- Preparar o pacote de transferência

O pacote mínimo deve incluir:

-   `AI_HANDOFF.md`
-   `INDEX.md`
-   `PROJECT_STATE.md`
-   Requisitos pertinentes.
-   Arquitetura pertinente.
-   ADRs vigentes.
-   Procedimentos aplicáveis.
-   Pendências.
-   Evidências relevantes.

O histórico completo pode ser disponibilizado, mas não precisa ser
enviado integralmente no primeiro contato.

### Passo 7.2 --- Orientar a nova IA

A nova IA deve:

1.  Ler o handoff.
2.  Ler o índice.
3.  Ler o estado atual.
4.  Consultar os documentos indicados.
5.  Verificar o projeto real.
6.  Identificar divergências.
7.  Apresentar diagnóstico.
8.  Aguardar esclarecimentos quando houver conflito impeditivo.

### Passo 7.3 --- Não presumir continuidade perfeita

A nova IA deve informar:

-   Quais arquivos conseguiu ler.
-   Quais informações não conseguiu verificar.
-   Quais referências estão ausentes.
-   Quais decisões parecem conflitantes.
-   Qual é sua compreensão atual.

A transferência só deve ser considerada validada após essa conferência.

------------------------------------------------------------------------

## Fase 8 --- Produzir conhecimento para novos usuários

A memória central também deve alimentar documentos de apresentação e
treinamento.

### Passo 8.1 --- Identificar o público

Escolher o perfil:

-   Usuário final.
-   Desenvolvedor.
-   Administrador.
-   Gestor.
-   Suporte.
-   Nova IA.

### Passo 8.2 --- Selecionar informações adequadas

Não apresentar todos os detalhes técnicos a todos os públicos.

Exemplos:

-   Usuário final: funcionalidades e instruções.
-   Desenvolvedor: arquitetura, ambiente e procedimentos.
-   Gestor: escopo, progresso, riscos e decisões.
-   Nova IA: regras, requisitos, estado e referências.

### Passo 8.3 --- Gerar a documentação

Gerar o documento a partir das fontes oficiais, mantendo referências e
datas de atualização.

### Passo 8.4 --- Validar a documentação

Verificar se a apresentação não descreve como existente uma
funcionalidade apenas planejada.

------------------------------------------------------------------------

# 7. Protocolo contra alucinações e contradições

Toda IA deve obedecer às seguintes regras.

## 7.1. Não inventar

Se a informação não estiver disponível ou não puder ser confirmada,
declarar explicitamente:

-   `INFORMAÇÃO NÃO ENCONTRADA`
-   `NÃO VERIFICADO`
-   `AGUARDANDO CONFIRMAÇÃO`

Não preencher lacunas com suposições apresentadas como fatos.

## 7.2. Prioridade das fontes

Não existe uma ordem universal para todos os tipos de informação.
Aplicar a fonte adequada ao assunto:

  Tipo de afirmação         Fonte prioritária
  ------------------------- -----------------------------------
  Requisito aprovado        Registro de requisito e aprovação
  Decisão arquitetural      ADR vigente
  Estado da implementação   Código e artefatos atuais
  Resultado de teste        Evidência de execução
  Objetivo do produto       Documento de identidade aprovado
  Histórico de tentativa    Registro histórico e log
  Próxima atividade         Estado e planejamento atual

Quando fontes confiáveis divergirem, registrar o conflito. Não escolher
silenciosamente uma delas.

## 7.3. Separar certeza de confiança

A IA deve indicar quando uma conclusão é:

-   Comprovada.
-   Declarada por responsável.
-   Inferida a partir de evidências.
-   Hipótese.
-   Desconhecida.

A confiança expressa pela IA não substitui evidência.

## 7.4. Não transformar repetição em confirmação

Uma informação repetida em vários documentos pode ter sido copiada de
uma única fonte incorreta. Verificar a origem, não apenas a quantidade
de ocorrências.

## 7.5. Não confundir memória com realidade

A memória descreve o projeto; o projeto real precisa ser inspecionado
quando a tarefa depender de sua situação atual.

## 7.6. Preservar conflitos

Se duas informações divergirem:

1.  Criar registro de conflito.
2.  Identificar as fontes.
3.  Registrar datas e versões.
4.  Avaliar o impacto.
5.  Solicitar decisão, se necessário.
6.  Registrar a resolução.
7.  Atualizar os documentos afetados.

------------------------------------------------------------------------

# 8. Modelos padronizados

## 8.1. Modelo de ADR

``` markdown
# ADR-0001 — Título da decisão

- Status: PROPOSTA | ACEITA | REJEITADA | SUPERADA
- Data:
- Responsável:
- Substitui:
- Substituída por:

## Contexto
Qual problema exige uma decisão?

## Alternativas
Quais opções foram consideradas?

## Decisão
Qual alternativa foi aprovada?

## Justificativa
Por que foi escolhida?

## Consequências
Quais impactos positivos, negativos e riscos existem?

## Evidências
Quais fontes sustentam a decisão?
```

## 8.2. Modelo de evento histórico

``` markdown
# EVT-0001 — Título do evento

- Data:
- Responsável:
- Tarefa relacionada:
- Componentes afetados:

## Contexto
O que estava acontecendo?

## Acontecimento
O que ocorreu?

## Resultado observado
O que foi constatado?

## Impacto
O que mudou no projeto?

## Evidências
Arquivos, logs, testes ou referências.

## Estado
ABERTO | RESOLVIDO | SUPERADO
```

## 8.3. Modelo de conflito

``` markdown
# CONFLITO-0001 — Descrição

## Fonte A
Caminho, versão e afirmação.

## Fonte B
Caminho, versão e afirmação.

## Divergência
Qual é a incompatibilidade?

## Impacto
O que pode ser afetado?

## Situação
ABERTO | EM_ANALISE | RESOLVIDO

## Resolução
Decisão e responsável.

## Evidência
Referência que sustenta a resolução.
```

## 8.4. Modelo de tarefa

``` markdown
# TASK-0001 — Título

- Status:
- Responsável:
- Prioridade:

## Objetivo

## Requisitos relacionados

## Critérios de aceitação

## Restrições

## Arquivos envolvidos

## Plano

## Testes

## Resultado

## Evidências

## Pendências
```

------------------------------------------------------------------------

# 9. Regras de manutenção da memória

A memória deve passar por manutenção periódica e também por manutenção
motivada por mudanças.

### Em toda tarefa

-   Consultar contexto.
-   Registrar descobertas relevantes.
-   Atualizar estado.
-   Registrar evidências.
-   Atualizar documentos afetados.

### A cada alteração arquitetural

-   Criar ou atualizar ADR.
-   Revisar dependências.
-   Revisar requisitos afetados.
-   Atualizar diagramas e documentação.

### Periodicamente

-   Verificar links quebrados.
-   Procurar identificadores duplicados.
-   Identificar documentos sem atualização.
-   Identificar informações contraditórias.
-   Revisar pendências.
-   Verificar backups.
-   Verificar se o handoff continua correto.

### Quando o projeto muda de responsável ou de IA

-   Gerar pacote de transferência.
-   Conferir arquivos.
-   Registrar versão da memória.
-   Validar a compreensão do novo responsável.

------------------------------------------------------------------------

# 10. Segurança e preservação

1.  Nunca armazenar senhas, tokens ou chaves privadas em documentos de
    memória.
2.  Utilizar variáveis de ambiente ou gerenciadores de segredos.
3.  Definir permissões de leitura e escrita.
4.  Manter backups.
5.  Versionar alterações.
6.  Registrar autoria e data.
7.  Evitar incluir dados pessoais desnecessários.
8.  Não enviar documentos confidenciais a serviços de IA sem
    autorização.
9.  Definir quais informações podem ser compartilhadas com cada público.
10. Testar a restauração dos backups.

------------------------------------------------------------------------

# 11. Critérios de aceitação do sistema de memória

O sistema estará em sua primeira versão operacional quando conseguir
demonstrar:

  -----------------------------------------------------------------------
  ID                      Critério                Como validar
  ----------------------- ----------------------- -----------------------
  MEM-001                 Uma nova IA identifica  Iniciar sessão com
                          o projeto               outro modelo

  MEM-002                 A IA recupera           Fazer perguntas sobre
                          requisitos vigentes     requisitos

  MEM-003                 A IA diferencia         Consultar requisito
                          proposta e aprovação    ainda não aprovado

  MEM-004                 A IA recupera decisões  Consultar ADR e
                          anteriores              justificativa

  MEM-005                 A IA identifica         Introduzir duas fontes
                          contradições            divergentes

  MEM-006                 A IA não declara teste  Verificar relatório de
                          não executado como      testes
                          aprovado                

  MEM-007                 A memória preserva o    Substituir uma decisão
                          histórico               e consultar a anterior

  MEM-008                 A memória pode ser      Copiar o diretório para
                          exportada               outro ambiente

  MEM-009                 Um novo usuário recebe  Gerar onboarding
                          orientação coerente     

  MEM-010                 O estado documentado    Comparar documentação
                          corresponde ao projeto  com arquivos reais

  MEM-011                 Alterações possuem      Inspecionar histórico
                          rastreabilidade         de versões

  MEM-012                 A memória pode ser      Executar teste de
                          restaurada              backup e restauração
  -----------------------------------------------------------------------

------------------------------------------------------------------------

# 12. Checklist operacional

## Criação inicial

-   [ ] Identificar o projeto.
-   [ ] Inventariar fontes.
-   [ ] Classificar informações.
-   [ ] Documentar identidade e escopo.
-   [ ] Consolidar requisitos.
-   [ ] Registrar arquitetura.
-   [ ] Registrar decisões.
-   [ ] Documentar procedimentos.
-   [ ] Criar estado do projeto.
-   [ ] Criar índice.
-   [ ] Criar handoff.
-   [ ] Validar consistência.

## Início de sessão

-   [ ] Ler AI_HANDOFF.md.
-   [ ] Ler INDEX.md.
-   [ ] Ler PROJECT_STATE.md.
-   [ ] Identificar a tarefa.
-   [ ] Consultar requisitos.
-   [ ] Consultar decisões.
-   [ ] Consultar procedimentos.
-   [ ] Verificar arquivos reais.
-   [ ] Registrar divergências.
-   [ ] Preparar contexto operacional.

## Execução

-   [ ] Planejar alterações.
-   [ ] Respeitar requisitos.
-   [ ] Respeitar decisões aprovadas.
-   [ ] Registrar descobertas relevantes.
-   [ ] Registrar tentativas malsucedidas.
-   [ ] Solicitar aprovação para mudanças relevantes.

## Encerramento

-   [ ] Verificar critérios de aceitação.
-   [ ] Executar testes.
-   [ ] Registrar evidências.
-   [ ] Produzir relatório.
-   [ ] Atualizar requisitos e decisões, quando necessário.
-   [ ] Atualizar histórico.
-   [ ] Atualizar procedimentos.
-   [ ] Atualizar estado.
-   [ ] Atualizar índice.
-   [ ] Registrar changelog.
-   [ ] Versionar alterações.
-   [ ] Informar pendências e próxima atividade.

## Transferência

-   [ ] Preparar pacote de transferência.
-   [ ] Incluir documentos essenciais.
-   [ ] Identificar versão da memória.
-   [ ] Entregar referências e evidências.
-   [ ] Nova IA lê o handoff.
-   [ ] Nova IA verifica o projeto real.
-   [ ] Nova IA apresenta diagnóstico.
-   [ ] Resolver divergências impeditivas.

------------------------------------------------------------------------

# 13. Instrução mestre para qualquer IA

O texto abaixo pode ser incluído no início de uma sessão de trabalho ou
nas instruções do agente.

``` text
Você está trabalhando em um projeto que possui uma memória externa
persistente e independente do modelo de IA.

Antes de executar qualquer tarefa:

1. Localize e leia AI_HANDOFF.md.
2. Leia INDEX.md e PROJECT_STATE.md.
3. Consulte os requisitos, decisões e procedimentos relevantes.
4. Verifique o estado real dos arquivos envolvidos.
5. Identifique divergências entre documentação e implementação.
6. Diferencie fatos, requisitos, decisões, propostas e hipóteses.
7. Não invente informações para preencher lacunas.
8. Não altere requisitos ou decisões aprovadas sem autorização.
9. Apresente um diagnóstico de entendimento antes de mudanças
   relevantes.

Durante o trabalho:

10. Registre descobertas relevantes.
11. Preserve o histórico.
12. Solicite aprovação quando uma decisão depender do responsável.
13. Execute os testes aplicáveis.
14. Não declare testes aprovados sem evidências de execução.

Ao encerrar:

15. Produza um relatório de encerramento.
16. Atualize os arquivos de memória adequados.
17. Atualize o estado do projeto.
18. Registre evidências, pendências e conflitos.
19. Verifique a consistência dos documentos.
20. Informe exatamente o que foi realizado e o que não foi.

A memória externa é a referência documental do projeto, mas deve
ser confrontada com o código, os arquivos e as evidências reais.
Se houver conflito não resolvido, informe-o. Nunca escolha
silenciosamente uma versão ou invente uma resposta.
```

------------------------------------------------------------------------

# 14. Sequência resumida de todo o ciclo

``` text
CRIAR MEMÓRIA
    |
    v
INVENTARIAR E CLASSIFICAR FONTES
    |
    v
CONSOLIDAR IDENTIDADE, REQUISITOS E ARQUITETURA
    |
    v
REGISTRAR DECISÕES E ESTADO
    |
    v
VALIDAR MEMÓRIA INICIAL
    |
    v
INICIALIZAR IA
    |
    v
LER HANDOFF E ESTADO
    |
    v
RECUPERAR CONTEXTO DA TAREFA
    |
    v
VERIFICAR PROJETO REAL
    |
    v
EXECUTAR TAREFA
    |
    v
TESTAR E VALIDAR
    |
    v
REGISTRAR RESULTADOS E EVIDÊNCIAS
    |
    v
ATUALIZAR MEMÓRIA E ESTADO
    |
    v
VALIDAR CONSISTÊNCIA E VERSIONAR
    |
    v
ENCERRAR OU TRANSFERIR PARA OUTRA IA
    |
    +----------> NOVA SESSÃO
```

------------------------------------------------------------------------

## 15. Resultado esperado

Ao seguir este sequenciamento, o projeto passa a possuir uma memória
externa que:

-   Não depende de uma IA específica.
-   Preserva decisões e justificativas.
-   Diferencia conhecimento confirmado de hipótese.
-   Mantém o estado atual separado do histórico.
-   Permite continuidade entre conversas e modelos.
-   Ajuda novos usuários e desenvolvedores a compreender o produto.
-   Relaciona requisitos, implementação, testes e evidências.
-   Detecta divergências entre documentação e realidade.
-   Reduz retrabalho e contradições.
-   Permite auditoria, exportação, versionamento e restauração.

**A memória deve ser tratada como parte do próprio projeto, com ciclo de
vida, responsáveis, validação, versionamento e critérios de qualidade.**

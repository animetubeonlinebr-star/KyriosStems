# Objetivo do projeto

- **Registro:** IDT-0001
- **Status:** APROVADO (aprovação documental; ver PEND-06)
- **Atualizado em:** 2026-12-26
- **Fontes:** `README.md`, `AGENTS.md`

## Objetivo

Guardar e apresentar uma **biblioteca pessoal de sessões musicais de louvor
prontas para DAW**: cada música tem uma ou mais sessões (REAPER, Ableton Live,
Cubase etc.) com seus pacotes de stems, e o site permite encontrar a música e
baixar o pacote.

## Problema que resolve

Os arquivos de uma sessão de multitrack estão espalhados em pastas do Google
Drive, sem catálogo, sem busca e sem indicação de qual é a versão atual. O
KyriosStems transforma a árvore de pastas em catálogo navegável, com busca,
filtros e download direto.

## O que o projeto recusa fazer

O KyriosStems **não processa áudio**: não separa stems, não edita, não mixa, não
converte e não renderiza. O processamento acontece na DAW do usuário. Este é o
"princípio inegociável" declarado no `README.md` e detalhado em
`04_DECISOES/ADR/ADR-0009-nao-processar-audio.md`.

## Fora do objetivo (hoje)

- Contas de usuário, cadastro e login.
- Escrita no Drive pela aplicação (ver `REQ-0008` e `ADR-0007`).
- Qualquer banco de dados (ver `ADR-0002`).

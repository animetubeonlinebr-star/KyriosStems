# Onboarding de usuário

- **Registro:** TRN-0002
- **Status:** ATIVO
- **Atualizado em:** 2026-12-26

## Para quem vai usar o catálogo

1. Abra o site no navegador (sem login, sem cadastro).
2. Use a busca ou os filtros (artista, tom, categoria, DAW).
3. Clique na música para ver as sessões disponíveis.
4. Baixe o **pacote** (`session.zip`) para abrir na DAW, ou um arquivo isolado.

Não há nada para instalar e nada é enviado para servidor nenhum: o download vem
direto do Google Drive.

## O que o site **não** faz

- Não separa stems, não edita, não mixa, não converte áudio.
- Não permite enviar arquivos (por enquanto; ver abaixo).
- Não tem conta, histórico nem favoritos.

## Se o catálogo mostrar dados estranhos

No topo aparece um aviso quando a biblioteca real não está sendo usada:

| Aviso | Significado | O que fazer |
|---|---|---|
| "biblioteca não configurada" | Falta preencher `js/core/config.js` | seguir `PROC-0002` |
| "não foi possível carregar" | Drive fora do ar, pasta não pública ou API key restrita | tentar de novo; conferir o compartilhamento da pasta |

Enquanto um desses avisos estiver visível, **as músicas exibidas são exemplos**.

## Para quem organiza a biblioteca (dono do Drive)

- Crie uma pasta por música; o nome da pasta é o título.
- Crie uma subpasta por sessão; o nome é a DAW (`REAPER`, `Ableton Live`...).
- O pacote principal deve se chamar `session.zip`.
- Opcional: `song.json` (modelo em `exemplo/song.json`) e capa
  (`capa.jpg`, `capa.png`, `cover.jpg`, `cover.png`).
- Compartilhe a pasta raiz como "qualquer pessoa com o link" (Leitor).

Renomear ou mover pastas muda o catálogo na próxima carga — não há nada para
sincronizar.

# Arquitetura proposta — envio de sessões pelo site

- **Registro:** ARQ-0005
- **Status:** PROPOSTA — não aprovada, não implementada
- **Atualizado em:** 2026-12-26
- **Origem:** conversa OpenHands `81d336b4...` (2026-12-07); `ADR-0007`, `REQ-0010`
- **Responsável pela aprovação:** responsável do projeto (`PEND-02`)

> Este arquivo descreve o que **poderia** existir. Nada aqui está no código.

## Desenho

```text
LEITURA (atual, não muda)
  navegador ──API key pública──► Drive

ESCRITA (proposto)
  usuário clica "Enviar sessão"
        ├─ Google Identity Services → token do usuário (só em memória)
        ├─ Google Picker           → ele escolhe a pasta de destino
        ├─ cria subpasta + envia arquivos (upload resumable)
        └─ token descartado ao fechar a aba
```

## Por que este desenho

- Nenhum segredo no repositório: o Client ID do OAuth é público por natureza.
- Quem autoriza é o usuário; quem decide o que ele pode fazer é a ACL do Drive.
- `drive.file` é escopo **não sensível**: não exige verificação do Google.
- Custo zero; sem servidor; sem banco de usuários.

## Limites que a implementação teria de tratar

| Limite | Consequência |
|---|---|
| Upload simples tem teto de ~5 MB | Stems exigem upload resumable (blocos múltiplos de 256 KB) |
| Header `Location` do resumable não é exposto por CORS no `fetch` | Usar `XMLHttpRequest` + `getResponseHeader('Location')` |
| Token expira em ~1 h | Renovar antes de cada envio, nunca no meio |
| `drive.file` só vê o que o app criou ou o que o usuário escolheu no Picker | A listagem continua vindo da API key pública |
| Exige conta Google para enviar | Baixar continua anônimo |

## Arquivos que a implementação criaria (previsto, não existente)

```text
js/core/auth.js                 token GIS em memória, ensureToken(), signOut()
js/core/config.js               + oauthClientId, isUploadConfigured()
js/repositories/drive-writer.js Picker, criarPasta(), uploadResumable()
js/services/upload-service.js   orquestra pasta → estrutura → arquivos → progresso
js/components/upload-panel.js   botão, modal, drag & drop, progresso
css/...                         classes usadas pelo JS (o check exige)
index.html / song.html          <script> do GIS e do Picker
```

## Pré-requisitos externos (só o responsável pode fazer)

1. Ativar a **Google Picker API** no projeto do Google Cloud.
2. Tela de consentimento OAuth (External, escopo `drive.file`) **publicada**.
3. **OAuth Client ID** tipo Web, origens `http://localhost:12000` e
   `https://animetubeonlinebr-star.github.io`.
4. Adicionar a **Google Picker API** às restrições da API key existente.
5. Dar acesso de **Editor** a quem deve enviar.

## Primeiro passo recomendado

Smoke test de ~30 linhas (abrir Picker, escolher pasta, criar um arquivo filho).
Se "pasta escolhida no Picker autoriza criar filhos" falhar, o desenho muda antes
de escrever a interface. Ver `TASK-0002`.

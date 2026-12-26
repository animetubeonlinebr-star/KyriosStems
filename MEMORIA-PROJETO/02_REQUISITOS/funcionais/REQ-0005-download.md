# REQ-0005 — Download do pacote e de arquivos avulsos

- Status: IMPLEMENTADO
- Prioridade: essencial
- Origem: `README.md`
- Relacionados: `REQ-0004`, `ADR-0004`

## Descrição

O pacote principal (`session.zip`) e cada arquivo da sessão são baixados pelo
link direto do Drive (`/files/{id}?alt=media`), sem intermediário. Pacotes
grandes pedem confirmação (limite em `UPLOAD_LIMITS.largePackageBytes` = 512 MB).

## Critérios de aceitação

1. Download inicia com um clique, sem login.
2. Arquivo grande avisa antes.
3. Falha de download informa o usuário (toast), não silencia.

## Evidência

- `js/services/download-service.js`, `downloadUrlFor` em
  `js/repositories/drive-repository.js`.
- Limitação conhecida: o nome do arquivo baixado vem do Drive, pois o atributo
  `download` é ignorado entre origens (`README.md`).

# Glossário

- **Registro:** IDT-0004
- **Status:** APROVADO (aprovação documental; ver PEND-06)
- **Atualizado em:** 2026-12-26
- **Fontes:** código em `js/`, `README.md`, `exemplo/song.json`

Termos próprios do projeto. A definição deve ser usada por qualquer IA ou
pessoa que trabalhe aqui; não invente sinônimos.

| Termo | Definição | Onde vive |
|---|---|---|
| **Música** (song) | Pasta de primeiro nível na pasta raiz do Drive. O nome da pasta é o título. | `js/models/song.js` |
| **Sessão** (session) | Subpasta de uma música. O nome da pasta é o rótulo da DAW (ex.: `REAPER`). | `js/models/daw-session.js` |
| **Pacote** (package) | Arquivo compactado principal da sessão; nome canônico `session.zip`. | `PACKAGE_FILE_NAME` em `js/core/constants.js` |
| **Biblioteca** | A pasta raiz do Drive, com todas as músicas. | `driveRootFolderId` em `js/core/config.js` |
| **Fonte da verdade** | A árvore de pastas do Drive. Não há banco: organizar a biblioteca é organizar pastas. | `ADR-0002` |
| **Modo demonstração** | Quando o Drive não está configurado ou falha, o catálogo mostra dados de exemplo **e avisa** que não são reais. | `js/data/demo-data.js`, `REQ-0007` |
| **API key** | Chave pública do Google Cloud que identifica **a aplicação** e só lê dados públicos. Não é credencial de usuário. | `js/core/config.js` |
| **Stem** | Faixa isolada de um instrumento/voz exportada da DAW. O projeto **armazena**, não gera. | `README.md` |
| **DAW** | Estação de áudio digital; o rótulo da sessão indica em qual ela foi montada. | `js/core/constants.js` |
| **Versão atual** (da sessão) | A sessão marcada como vigente dentro de cada DAW (`markCurrentVersions`). | `js/models/daw-session.js` |
| **Integridade** (`npm run check`) | Verificação estática de imports, símbolos, classes CSS, assets e mídia versionada. Não testa comportamento. | `tests/check-project.js` |
| **SMPP** | Sequenciamento de Memória Persistente para Projetos com IA — a norma que rege este diretório. | `memoria.md` (raiz) |

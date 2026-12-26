# TEST-0001 — Verificação de integridade do projeto

- **Registro:** TEST-0001
- Status: PASSOU (na segunda execução; a primeira falhou por artefato local)
- Data: 2026-12-26
- Ambiente: Node.js v24.22.3 local (CI usa Node 22), Linux, clone raso de `main` @ `4625831`
- Comando: `npm run check` (`node tests/check-project.js`)
- Relacionados: `REQ-0106`, `REQ-0203`, `SOL-0002`, `BUG-0005`

## Execução 1 — FALHOU

```text
Privacidade
  FALHA arquivo de midia no repositorio: .agent_tmp/transcripts/conversa-81d336b4-events.zip

1 problema(s) encontrado(s)
```

Causa: artefato `.zip` local (gitignored) dentro do repositório. O check percorre
o diretório, não o índice do Git → registrado como `BUG-0005`.

## Execução 2 — PASSOU

Contorno: artefato movido para fora do repositório.

```text
Modulos
  ok    21 modulos com imports validos

Declaracoes
  ok    nenhuma declaracao duplicada

Estilos
  ok    134 classes usadas tem estilo
  ok    nenhuma cor fixa fora dos tokens

Paginas
  ok    2 paginas com assets resolvidos

Privacidade
  ok    nenhum arquivo de midia versionado

VERIFICACAO OK — 6 grupo(s) de checagem, 0 problema(s)
```

## Verificação de sintaxe (complementar)

O check não detecta erro de sintaxe; o laço abaixo foi executado para os 21
módulos de `js/`:

```bash
for f in $(find js -name "*.js"); do
  node --input-type=module -e "await import('file://$PWD/$f').catch(()=>{})" 2>&1 | grep -i syntaxerror
done
```

Resultado: nenhuma saída (nenhum `SyntaxError`).

## O que esta execução **não** prova

- Que a interface funciona no navegador (nenhum teste de comportamento existe).
- Que a leitura do Drive funciona (sem API key configurada — `PEND-01`).
- Que `ROUTES.login` não existe (propriedade de objeto não é verificada →
  `BUG-0001` passou pelo check).

`npm run check` verde **não** autoriza marcar requisito funcional como `TESTADO`.

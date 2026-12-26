# PROC-0003 — Compilação (não existe)

- Status: NÃO APLICÁVEL — não há etapa de build
- Verificado em: 2026-12-26
- Fontes: `package.json`, `.github/workflows/pages.yml`

## Situação

O projeto não compila: o navegador executa os arquivos como estão (ES Modules
nativos). `package.json` não tem script `build` e `devDependencies` está vazio.

## Se alguém pedir "buildar"

1. Confirme que não está querendo dizer "publicar" → `PROC-0005`.
2. Confirme que não está querendo dizer "verificar" → `PROC-0004`.
3. Se a intenção for introduzir bundler/transpilador, isso é mudança de
   arquitetura: exige ADR novo e aprovação do responsável (`ADR-0001`).

## Minificação

Não há. O CSS/JS é servido como está; o custo de bytes não é problema no domínio
atual. Introduzir minificação criaria etapa de build e divergência entre
repositório e site — não fazer sem decisão registrada.

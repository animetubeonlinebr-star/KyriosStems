/**
 * KyriosStems - verificacao de consistencia da memoria do projeto.
 *
 * Roda no CI e localmente. Nao depende de rede: confere que os links relativos
 * da memoria resolvem, que nao ha identificador declarado duas vezes, que todo
 * registro tem status, que nenhum ID citado ficou sem registro e que nenhuma
 * credencial foi parar nos documentos.
 *
 * Executar:
 *   node tests/check-memoria.js
 */

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const MEMORY = path.join(ROOT, 'MEMORIA-PROJETO');
const TRANSCRIPT = path.join('09_EVIDENCIAS', 'conversas');

// MEM-xxx sao criterios do SMPP (definidos em memoria.md) e TA-/TM-/TNF-xxx sao
// casos da rotina de testes (definidos em teste/teste.md, branch main): nenhum
// deles e registro desta memoria.
const ID_PATTERN = /\b((?!MEM-|TA-|TM-|TNF-)[A-Z]{2,10})-(\d{2,4})\b/g;
const DEFINITION =
  /^(?:#\s+([A-Z]{2,10}-\d{2,4})\s+—|-\s+\*\*Registro:\*\*\s+([A-Z]{2,10}-\d{2,4})|\|\s*\*\*([A-Z]{2,10}-\d{2,4})\*\*\s*\|)/gm;
const STATUS = /^\s*-\s*(?:\*\*)?(?:Status|Estado)(?:\*\*)?:|\|\s*(?:Status|Estado)\s*\|/m;

let problems = 0;
let checks = 0;

function fail(message) {
  console.log(`  FALHA ${message}`);
  problems += 1;
}

function ok(message) {
  checks += 1;
  console.log(`  ok    ${message}`);
}

function walk(dir) {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) =>
    entry.isDirectory() ? walk(path.join(dir, entry.name)) : [path.join(dir, entry.name)],
  );
}

if (!fs.existsSync(MEMORY)) {
  console.log('\nMemoria');
  fail('diretorio MEMORIA-PROJETO/ ausente');
  console.log('\nVERIFICACAO DA MEMORIA FALHOU — 1 problema(s)');
  process.exit(1);
}

const files = walk(MEMORY).filter((file) => file.endsWith('.md'));
const documents = files.filter((file) => !file.includes(path.join(MEMORY, TRANSCRIPT)));

// ---------------------------------------------------------------------------
// 1. Links relativos resolvem
// ---------------------------------------------------------------------------
console.log('\nLinks');

const beforeLinks = problems;
for (const file of documents) {
  const source = fs.readFileSync(file, 'utf8');
  for (const match of source.matchAll(/\]\(([^)\s]+)\)/g)) {
    const target = match[1];
    if (/^(https?:|mailto:|#)/.test(target)) continue;
    const resolved = path.resolve(path.dirname(file), target.split('#')[0]);
    if (!fs.existsSync(resolved)) {
      fail(`${path.relative(ROOT, file)} aponta para inexistente: ${target}`);
    }
  }
}
if (problems === beforeLinks) ok(`${documents.length} documentos com links validos`);

// ---------------------------------------------------------------------------
// 2. Identificador declarado uma unica vez
// ---------------------------------------------------------------------------
console.log('\nIdentificadores');

const beforeIds = problems;
const declared = new Map();
const withoutStatus = [];

for (const file of files) {
  const source = fs.readFileSync(file, 'utf8');
  for (const match of source.matchAll(DEFINITION)) {
    const id = match[1] || match[2] || match[3];
    if (declared.has(id) && declared.get(id) !== file) {
      fail(`${id} declarado em ${path.relative(ROOT, declared.get(id))} e em ${path.relative(ROOT, file)}`);
    }
    declared.set(id, file);
    if (!STATUS.test(source)) withoutStatus.push(`${id} (${path.relative(ROOT, file)})`);
  }
}

if (declared.size === 0) fail('nenhum registro com identificador encontrado');
if (withoutStatus.length > 0) {
  for (const item of withoutStatus) fail(`registro sem status: ${item}`);
}
if (problems === beforeIds) ok(`${declared.size} registros com identificador unico e status`);

// ---------------------------------------------------------------------------
// 3. Todo ID citado tem registro
// ---------------------------------------------------------------------------
console.log('\nReferencias');

const beforeRefs = problems;
const unknown = new Set();
for (const file of documents) {
  const source = fs.readFileSync(file, 'utf8');
  // Linhas de codigo cercado podem citar padroes que nao sao registros.
  const clean = source.replace(/```[\s\S]*?```/g, ' ');
  for (const match of clean.matchAll(ID_PATTERN)) {
    const id = `${match[1]}-${match[2]}`;
    if (!declared.has(id)) unknown.add(`${id} (${path.relative(ROOT, file)})`);
  }
}
for (const item of unknown) fail(`referencia sem registro: ${item}`);
if (problems === beforeRefs) ok('toda referencia aponta para um registro existente');

// ---------------------------------------------------------------------------
// 4. Nenhuma credencial na memoria
// ---------------------------------------------------------------------------
console.log('\nSegredos');

const secrets = [
  /AIza[0-9A-Za-z_-]{30,}/,
  /gh[pousr]_[0-9A-Za-z]{20,}/,
  /-----BEGIN [A-Z ]*PRIVATE KEY-----/,
  /"private_key"\s*:/,
  /client_secret["']?\s*[:=]\s*["'][^"']+["']/i,
];
const beforeSecrets = problems;
for (const file of files) {
  const source = fs.readFileSync(file, 'utf8');
  for (const pattern of secrets) {
    if (pattern.test(source)) fail(`possivel credencial em ${path.relative(ROOT, file)}: ${pattern}`);
  }
}
if (problems === beforeSecrets) ok('nenhuma credencial nos documentos');

// ---------------------------------------------------------------------------

console.log(
  problems === 0
    ? `\nVERIFICACAO DA MEMORIA OK — ${checks} grupo(s) de checagem, 0 problema(s)`
    : `\nVERIFICACAO DA MEMORIA FALHOU — ${problems} problema(s)`,
);
process.exit(problems === 0 ? 0 : 1);

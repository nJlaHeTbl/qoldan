import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { existsSync, mkdtempSync, readFileSync, readdirSync, rmSync, rmdirSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { fileURLToPath } from 'node:url';

if (typeof DatabaseSync.prototype.setAuthorizer !== 'function') {
  console.log('SKIP test-d1-backup: requires Node.js 24.10 or later.');
  process.exit(0);
}

const verifier = fileURLToPath(new URL('./verify-d1-backup.mjs', import.meta.url));
const migrations = readdirSync(new URL('../drizzle/', import.meta.url))
  .filter((file) => /^00(?:[01]\d|2[0-6])_.*\.sql$/.test(file))
  .sort();
assert.equal(migrations.length, 27);
const base = migrations.slice(0, 22);
const release = migrations.slice(22);
const journal = (files) => [
  'CREATE TABLE d1_migrations (name TEXT NOT NULL);',
  ...files.map((file) => `INSERT INTO d1_migrations VALUES ('${file}');`),
].join('\n');
const schema = `
PRAGMA defer_foreign_keys=TRUE;
CREATE TABLE listings (id INTEGER PRIMARY KEY, user_id INTEGER REFERENCES users(id), label TEXT);
INSERT INTO listings VALUES (1, 2, 'synthetic-private;value');
CREATE TABLE users (id INTEGER PRIMARY KEY);
INSERT INTO users VALUES (2);
CREATE TABLE bookings (id INTEGER PRIMARY KEY);
CREATE TABLE favorites (id INTEGER PRIMARY KEY);
CREATE TABLE requests (id INTEGER PRIMARY KEY);
CREATE TABLE responses (id INTEGER PRIMARY KEY);
CREATE TABLE uploads (id INTEGER PRIMARY KEY);
`;

const temp = mkdtempSync(join(tmpdir(), 'qoldan-test-d1-backup-'));
const backup = join(temp, 'export.sql');
const attached = join(temp, 'attached.sqlite').replaceAll("'", "''");
const run = (sql) => {
  writeFileSync(backup, sql);
  const result = spawnSync(process.execPath, [verifier, backup], { encoding: 'utf8' });
  if (result.error) throw result.error;
  assert.equal(result.signal, null);
  assert.doesNotMatch(result.stdout + result.stderr, /synthetic-private/);
  return result;
};

try {
  const snapshot = schema + journal([...base, release[0], release[2]]);
  const result = run(snapshot);
  assert.equal(result.status, 0, result.stderr);
  assert.deepEqual(JSON.parse(result.stdout), {
    sha256: createHash('sha256').update(snapshot).digest('hex'),
    tables: 8,
    migrations: Object.fromEntries(release.map((file, index) => [file, [0, 2].includes(index) ? 'applied' : 'pending'])),
  });
  assert.equal(readFileSync(backup, 'utf8'), snapshot);

  for (const [sql, reason] of [
    ['', /empty/i],
    [schema, /journal/i],
    [journal(base), /core tables/i],
    [snapshot + '\nDROP TABLE uploads;', /core tables/i],
    [schema + journal(base.slice(1)), /journal/i],
    [schema + journal([...base, base[0]]), /journal/i],
    [schema + journal([...base, 'unknown.sql']), /journal/i],
    [snapshot.replace('users VALUES (2)', 'users VALUES (3)'), /foreign.key/i],
    [snapshot + '\nINSERT INTO broken VALUES (\'synthetic-private', /restore/i],
    [snapshot + '\nBEGIN;', /transaction/i],
    [snapshot + '\0', /invalid/i],
    [snapshot + `\nATTACH DATABASE '${attached}' AS outside;`, /restore/i],
    [snapshot + `\nVACUUM INTO '${attached}';`, /restore/i],
  ]) {
    const failed = run(sql);
    assert.equal(failed.status, 1, failed.stderr);
    assert.equal(failed.stdout, '');
    assert.match(failed.stderr, reason);
    assert.equal(existsSync(attached), false);
  }
} finally {
  rmSync(backup, { force: true });
  rmSync(attached, { force: true });
  rmdirSync(temp);
}

console.log('PASS D1 backup: isolated restore, journal and foreign keys, refusal of malformed and external SQL.');

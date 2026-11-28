// Restore a trusted full Wrangler export in memory. The source file stays read-only.
// Table and journal checks reject obvious partial dumps. Confirm the export source and scope separately.
import { createHash } from 'node:crypto';
import { readFileSync, readdirSync } from 'node:fs';
import { DatabaseSync, constants } from 'node:sqlite';

class VerificationError extends Error {}

function requireBackup(condition, message) {
  if (!condition) throw new VerificationError(message);
}

function verifyBackup(path) {
  const bytes = readFileSync(path);
  const sql = new TextDecoder('utf-8', { fatal: true }).decode(bytes);
  requireBackup(!sql.includes('\0'), 'Invalid D1 SQL export: contains a NUL character.');
  requireBackup(sql.trim(), 'The D1 SQL export is empty.');

  const database = new DatabaseSync(':memory:', { allowExtension: false, enableForeignKeyConstraints: false });
  try {
    database.exec('PRAGMA temp_store=MEMORY');
    database.setAuthorizer((action, name) => {
      if (action === constants.SQLITE_ATTACH || action === constants.SQLITE_DETACH) return constants.SQLITE_DENY;
      if (action === constants.SQLITE_PRAGMA && name.toLowerCase() !== 'defer_foreign_keys') return constants.SQLITE_DENY;
      return constants.SQLITE_OK;
    });

    try {
      // Wrangler can emit child rows ahead of their parent tables.
      database.exec(sql);
    } catch {
      throw new VerificationError('Could not restore the D1 SQL export in memory.');
    }

    requireBackup(!database.isTransaction, 'The D1 SQL export left a transaction open.');
    database.setAuthorizer(null);
    const integrity = database.prepare('PRAGMA main.integrity_check').all();
    requireBackup(integrity.length === 1 && integrity[0].integrity_check === 'ok', 'The restored D1 database failed its integrity check.');
    requireBackup(!database.prepare('PRAGMA main.foreign_key_check').get(), 'The restored D1 database failed its foreign key check.');

    const filenames = readdirSync(new URL('../drizzle/', import.meta.url))
      .filter((file) => /^\d{4}_.+\.sql$/.test(file))
      .sort();
    requireBackup(
      filenames.length >= 27 && filenames.slice(0, 27).every((file, index) => Number(file.slice(0, 4)) === index),
      'The checkout is missing expected D1 migration files 0000–0026.',
    );
    const tables = new Set(database.prepare("SELECT name FROM main.sqlite_schema WHERE type='table' AND name NOT GLOB 'sqlite_*'").all().map((row) => row.name));
    requireBackup(tables.has('d1_migrations'), 'The D1 migration journal d1_migrations is missing.');
    const rows = database.prepare('SELECT name FROM main.d1_migrations').all();
    const applied = new Set(rows.map((row) => row.name));
    requireBackup(
      applied.size === rows.length && [...applied].every((name) => filenames.includes(name))
        && filenames.slice(0, 22).every((name) => applied.has(name)),
      'The D1 migration journal has missing base entries, duplicates, or unknown filenames.',
    );
    requireBackup(
      ['bookings', 'favorites', 'listings', 'requests', 'responses', 'uploads', 'users'].every((name) => tables.has(name)),
      'The D1 SQL export is missing core tables.',
    );
    return {
      sha256: createHash('sha256').update(bytes).digest('hex'),
      tables: tables.size,
      migrations: Object.fromEntries(filenames.slice(22, 27).map((name) => [name, applied.has(name) ? 'applied' : 'pending'])),
    };
  } finally {
    database.close();
  }
}

try {
  requireBackup(process.argv.length === 3, 'Usage: node scripts/verify-d1-backup.mjs <path-to-export.sql>');
  requireBackup(typeof DatabaseSync.prototype.setAuthorizer === 'function', 'D1 backup verification requires Node.js 24.10 or later.');
  console.log(JSON.stringify(verifyBackup(process.argv[2]), null, 2));
} catch (error) {
  // Raw SQLite errors can include values from a private database.
  console.error(error instanceof VerificationError ? error.message : 'Unable to read or verify the D1 SQL export.');
  process.exitCode = 1;
}

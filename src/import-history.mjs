import fs from 'node:fs';
import path from 'node:path';
import { config } from './config.mjs';
import { openDatabase } from './db.mjs';

const fileArg = process.argv[2];
if (!fileArg) {
  console.log('Uso: node src/import-history.mjs <caminho_arquivo_json_exportado_da_extensao>');
  process.exit(1);
}

const fullPath = path.resolve(process.cwd(), fileArg);
if (!fs.existsSync(fullPath)) {
  console.error('Arquivo não encontrado:', fullPath);
  process.exit(1);
}

const raw = JSON.parse(fs.readFileSync(fullPath, 'utf8'));
const list = Array.isArray(raw) ? raw : (raw.rounds || raw.history || []);
const store = openDatabase(config.dbPath);
const before = store.getCount();

const mapped = list
  .filter(r => r && Number.isFinite(Number(r.multiplier ?? r.result_value)))
  .map((r, idx) => {
    const ts = Number(r.timestamp || r.ts || Date.now());
    const mult = Number(r.multiplier ?? r.result_value);
    const target = Number(r.target || 1.01);
    const amount = Number(r.amount || 0);
    const profit = Number(r.profit !== undefined ? r.profit : (r.payout !== undefined ? Number(r.payout) - amount : 0));
    return {
      id: String(r.id || `imp_${ts}_${idx}`),
      hash: null,
      game: 'limbo',
      currency: r.currency || config.currency,
      amount,
      target,
      result_value: mult,
      state: mult >= target ? 'win' : 'loss',
      profit,
      created_at: new Date(ts).toISOString(),
      ts
    };
  })
  .sort((a, b) => a.ts - b.ts);

store.insertMany(mapped);
console.log(`Importadas ${mapped.length} rodadas! Antes: ${before} | Agora no SQLite: ${store.getCount()}`);

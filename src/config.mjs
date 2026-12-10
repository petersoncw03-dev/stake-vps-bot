import fs from 'node:fs';
import path from 'node:path';

function loadEnvFile(envPath) {
  if (!fs.existsSync(envPath)) return;
  const lines = fs.readFileSync(envPath, 'utf8').split(/\r?\n/);
  for (const raw of lines) {
    const line = raw.trim();
    if (!line || line.startsWith('#')) continue;
    const eqIdx = line.indexOf('=');
    if (eqIdx === -1) continue;
    const key = line.slice(0, eqIdx).trim();
    let val = line.slice(eqIdx + 1).trim();
    if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
      val = val.slice(1, -1);
    }
    if (process.env[key] === undefined) {
      process.env[key] = val;
    }
  }
}

loadEnvFile(path.resolve(process.cwd(), '.env'));

export const config = {
  token: (process.env.STAKE_TOKEN || '').trim(),
  stakeBaseUrl: (process.env.STAKE_BASE_URL || 'https://stake.bet.br').trim().replace(/\/+$/, ''),
  cookie: (process.env.STAKE_COOKIE || '').trim(),
  userAgent: (
    process.env.USER_AGENT ||
    'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/136.0.0.0 Safari/537.36'
  ).trim(),
  proxyUrl: (process.env.PROXY_URL || '').trim(),
  currency: (process.env.CURRENCY || 'brl').toLowerCase(),
  baseBet: Number(process.env.BASE_BET || '0.01'),
  sniperBaseBet: Number(process.env.SNIPER_BASE_BET || '0.05'),
  scoutTarget: Math.max(1.01, Number(process.env.SCOUT_TARGET || '1.01')),
  mode: (process.env.MODE || 'sniper').toLowerCase(), // 'collect' | 'sniper'
  autoStart: String(process.env.AUTO_START || 'false').toLowerCase() === 'true',
  requestDelayMs: Math.max(60, Number(process.env.REQUEST_DELAY_MS || '220')),
  minBalanceStop: Number(process.env.MIN_BALANCE_STOP || '0'),
  stopWinAmount: Number(process.env.STOP_WIN_AMOUNT || '0'),
  stopLossAmount: Number(process.env.STOP_LOSS_AMOUNT || '0'),
  dbPath: path.resolve(process.cwd(), process.env.DB_PATH || './data/stake.db'),
  controlPort: Number(process.env.CONTROL_PORT || process.env.PORT || '3002'),
  controlSecret: process.env.CONTROL_SECRET || 'stake-apex-2026'
};

if (!config.token) {
  console.warn('[Config] AVISO: STAKE_TOKEN ainda não definido no .env. O painel HTTP subirá normalmente aguardando configuração.');
}

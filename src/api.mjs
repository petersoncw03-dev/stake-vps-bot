import crypto from 'node:crypto';
import dns from 'node:dns';
import { config } from './config.mjs';

const cfResolver = new dns.Resolver();
cfResolver.setServers(['1.1.1.1', '1.0.0.1', '8.8.8.8']);
const dnsCache = new Map();

function cfLookup(hostname, options, callback) {
  if (typeof options === 'function') {
    callback = options;
    options = {};
  }
  const wantAll = Boolean(options && options.all);
  const cached = dnsCache.get(hostname);
  if (cached && Date.now() - cached.ts < 60000) {
    return wantAll
      ? callback(null, cached.ips.map(ip => ({ address: ip, family: 4 })))
      : callback(null, cached.ips[0], 4);
  }
  cfResolver.resolve4(hostname, (err, addresses) => {
    if (err || !addresses || addresses.length === 0) {
      return dns.lookup(hostname, options, callback);
    }
    dnsCache.set(hostname, { ts: Date.now(), ips: addresses });
    return wantAll
      ? callback(null, addresses.map(ip => ({ address: ip, family: 4 })))
      : callback(null, addresses[0], 4);
  });
}

export const rateState = {
  limit: 300,
  remaining: 300,
  lastStatus: 200,
  endpointMode: 'rest' // 'rest' (/_api/casino/limbo/bet) | 'graphql' (/_api/graphql)
};

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

let cachedProxyUrl = '';
let cachedDispatcher = undefined;
let cachedDirectAgent = undefined;

async function getDispatcher() {
  const pUrl = (config.proxyUrl || '').trim();
  const undici = await import('undici');
  if (pUrl) {
    if (pUrl === cachedProxyUrl && cachedDispatcher) return cachedDispatcher;
    if (undici && undici.ProxyAgent) {
      cachedDispatcher = new undici.ProxyAgent(pUrl);
      cachedProxyUrl = pUrl;
      return cachedDispatcher;
    }
  }
  if (!cachedDirectAgent && undici && undici.Agent) {
    cachedDirectAgent = new undici.Agent({
      connect: { lookup: cfLookup }
    });
  }
  return cachedDirectAgent;
}

function buildHeaders() {
  const base = (config.stakeBaseUrl || 'https://stake.bet.br').replace(/\/+$/, '');
  const headers = {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
    'x-access-token': config.token,
    'x-language': 'pt',
    'User-Agent': config.userAgent,
    'Origin': base,
    'Referer': `${base}/casino/games/limbo`
  };
  if (config.cookie) {
    headers['Cookie'] = config.cookie;
  }
  return headers;
}

function randomIdentifier() {
  return crypto.randomBytes(12).toString('base64url');
}

function extractBalancesArray(userObj) {
  if (!userObj || !userObj.balances) return [];
  const raw = userObj.balances;
  const out = [];
  if (Array.isArray(raw)) {
    for (const item of raw) {
      const av = item?.available || item;
      if (av && av.currency !== undefined && av.amount !== undefined) {
        out.push({ currency: String(av.currency).toLowerCase(), amount: Number(av.amount) });
      }
    }
  } else if (Array.isArray(raw.available)) {
    for (const av of raw.available) {
      if (av && av.currency !== undefined && av.amount !== undefined) {
        out.push({ currency: String(av.currency).toLowerCase(), amount: Number(av.amount) });
      }
    }
  }
  return out;
}

async function rawStakePost(path, payload, attempt = 1) {
  if (!config.token) {
    throw new Error('STAKE_TOKEN não configurado. Cole sua chave de API da Stake no painel ou .env.');
  }
  const base = (config.stakeBaseUrl || 'https://stake.bet.br').replace(/\/+$/, '');
  const url = `${base}${path}`;
  const ac = new AbortController();
  const timer = setTimeout(() => ac.abort(new Error('HTTP timeout (15s)')), 15000);

  try {
    const dispatcher = await getDispatcher();
    const fetchOpts = {
      method: 'POST',
      headers: buildHeaders(),
      body: JSON.stringify(payload),
      signal: ac.signal
    };
    if (dispatcher) fetchOpts.dispatcher = dispatcher;

    const res = await fetch(url, fetchOpts);

    const lim = res.headers.get('x-ratelimit-limit') || res.headers.get('ratelimit-limit');
    const rem = res.headers.get('x-ratelimit-remaining') || res.headers.get('ratelimit-remaining');
    if (lim !== null) rateState.limit = Number(lim);
    if (rem !== null) rateState.remaining = Number(rem);
    rateState.lastStatus = res.status;

    if (res.status === 429 && attempt <= 5) {
      clearTimeout(timer);
      try { await res.body?.cancel(); } catch {}
      const retryAfter = Number(res.headers.get('retry-after') || '0');
      const waitMs = Math.max(retryAfter * 1000, Math.min(30000, 3000 * attempt));
      console.warn(`[Stake API] 429 Rate Limit! Pausando ${Math.round(waitMs / 1000)}s (tentativa ${attempt})...`);
      await sleep(waitMs);
      return rawStakePost(path, payload, attempt + 1);
    }

    if (res.status >= 502 && res.status <= 504 && attempt <= 3) {
      clearTimeout(timer);
      try { await res.body?.cancel(); } catch {}
      const waitMs = 1500 * attempt;
      console.warn(`[Stake API] HTTP ${res.status}. Tentando novamente em ${waitMs}ms...`);
      await sleep(waitMs);
      return rawStakePost(path, payload, attempt + 1);
    }

    const text = await res.text();
    clearTimeout(timer);

    if (res.status === 403 && (text.includes(' Cloudflare') || text.includes('Just a moment') || text.includes('cf-chl') || text.includes('<!DOCTYPE html>'))) {
      throw new Error(
        `HTTP 403 Cloudflare WAF em ${base} (IP da VPS bloqueado ou exige proxy/mirror). Verifique STAKE_BASE_URL, PROXY_URL ou STAKE_COOKIE.`
      );
    }

    let data;
    try {
      data = text ? JSON.parse(text) : {};
    } catch {
      throw new Error(`HTTP ${res.status} resposta não-JSON de ${url}: ${text.slice(0, 180)}`);
    }

    if (!res.ok) {
      const errMsg = data?.errors?.[0]?.message || data?.error || data?.message || JSON.stringify(data).slice(0, 220);
      const e = new Error(`HTTP ${res.status}: ${errMsg}`);
      e.status = res.status;
      throw e;
    }

    if (Array.isArray(data?.errors) && data.errors.length > 0 && !data.data) {
      throw new Error(`Stake GraphQL: ${data.errors[0].message || JSON.stringify(data.errors[0])}`);
    }

    return data;
  } catch (err) {
    clearTimeout(timer);
    throw err;
  }
}

export async function getBalances() {
  const gql = {
    operationName: 'UserBalances',
    query: `query UserBalances {
      user {
        id
        name
        balances {
          available {
            amount
            currency
          }
        }
      }
    }`,
    variables: {}
  };

  const data = await rawStakePost('/_api/graphql', gql);
  const user = data?.data?.user || data?.user;
  if (!user) {
    throw new Error('Token inválido ou sessão expirada na Stake (usuário nulo em UserBalances).');
  }
  return {
    userId: user.id,
    userName: user.name,
    balances: extractBalancesArray(user)
  };
}

export async function getCurrencyBalance(currency = config.currency) {
  const info = await getBalances();
  const targetCur = String(currency || 'brl').toLowerCase();
  const found = info.balances.find(b => b.currency === targetCur);
  return found ? Number(found.amount) : 0;
}

function normalizeStakeLimboBet(raw, reqAmount, reqTarget, reqCurrency) {
  const cand =
    raw?.limboBet ||
    raw?.data?.limboBet ||
    raw?.casinoBet ||
    raw?.data?.casinoBet ||
    raw;

  const stateObj = cand?.state;
  const resultVal = Number(
    stateObj?.result !== undefined
      ? stateObj.result
      : cand?.result !== undefined
        ? cand.result
        : NaN
  );

  if (!Number.isFinite(resultVal)) {
    throw new Error(`Resposta inesperada da Stake no Limbo: ${JSON.stringify(raw).slice(0, 260)}`);
  }

  const amount = Number(cand?.amount !== undefined ? cand.amount : reqAmount);
  const target = Number(
    stateObj?.multiplierTarget ??
    stateObj?.multiplier ??
    cand?.multiplierTarget ??
    reqTarget
  );
  const payout = Number(
    cand?.payout !== undefined
      ? cand.payout
      : resultVal >= target
        ? amount * target
        : 0
  );
  const profit = Number((payout - amount).toFixed(8));
  const won = payout > 0 || resultVal >= target;
  const createdAt = cand?.updatedAt || cand?.createdAt || new Date().toISOString();
  const currency = String(cand?.currency || reqCurrency).toLowerCase();

  let updatedBal = undefined;
  const bals = extractBalancesArray(cand?.user);
  if (bals.length > 0) {
    const match = bals.find(b => b.currency === currency);
    if (match) updatedBal = match.amount;
  }

  return {
    bet: {
      id: String(cand?.id || cand?.iid || `stake_${Date.now()}_${randomIdentifier()}`),
      hash: cand?.iid ? String(cand.iid) : null,
      game: 'limbo',
      currency,
      amount,
      multiplier: target,
      result_value: resultVal,
      payout,
      profit,
      state: won ? 'win' : 'loss',
      created_at: createdAt
    },
    userBalance: updatedBal !== undefined ? { amount: updatedBal } : undefined
  };
}

export async function placeLimboBet(amount, multiplier, currency = config.currency) {
  const cur = String(currency || 'brl').toLowerCase();
  const isFiat = cur === 'brl' || cur === 'usd' || cur === 'eur' || cur === 'cad' || cur === 'ars' || cur === 'clp' || cur === 'pen' || cur === 'mxn';
  const cleanAmount = isFiat
    ? Math.max(0.01, Number(Number(amount).toFixed(2)))
    : Math.max(0.00000001, Number(Number(amount).toFixed(8)));
  const cleanTarget = Math.max(1.01, Number(Number(multiplier).toFixed(2)));
  const identifier = randomIdentifier();

  if (rateState.endpointMode !== 'graphql') {
    try {
      const restPayload = {
        multiplierTarget: cleanTarget,
        identifier,
        amount: cleanAmount,
        currency: cur
      };
      const raw = await rawStakePost('/_api/casino/limbo/bet', restPayload);
      return normalizeStakeLimboBet(raw, cleanAmount, cleanTarget, cur);
    } catch (err) {
      if (err?.status === 404 || err?.status === 405) {
        console.log('[Stake API] Endpoint REST /_api/casino/limbo/bet indisponível; alternando automaticamente para GraphQL limboBet.');
        rateState.endpointMode = 'graphql';
      } else {
        throw err;
      }
    }
  }

  const gqlPayload = {
    operationName: 'LimboBet',
    query: `mutation LimboBet($amount: Float!, $multiplierTarget: Float!, $currency: CurrencyEnum!, $identifier: String!) {
      limboBet(
        amount: $amount
        currency: $currency
        multiplierTarget: $multiplierTarget
        identifier: $identifier
      ) {
        id
        iid
        active
        payoutMultiplier
        amountMultiplier
        amount
        payout
        updatedAt
        currency
        game
        user {
          id
          balances {
            available {
              amount
              currency
            }
          }
        }
        state {
          ... on CasinoGameLimbo {
            result
            multiplierTarget
          }
        }
      }
    }`,
    variables: {
      amount: cleanAmount,
      multiplierTarget: cleanTarget,
      currency: cur,
      identifier
    }
  };

  const rawGql = await rawStakePost('/_api/graphql', gqlPayload);
  return normalizeStakeLimboBet(rawGql, cleanAmount, cleanTarget, cur);
}


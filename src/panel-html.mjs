export const PANEL_HTML = `<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Apex Stake VPS Bot • Painel Ao Vivo</title>
  <style>
    :root { --bg: #070b14; --card: #0f172a; --border: #1e293b; --green: #10b981; --red: #ef4444; --amber: #f59e0b; --text: #f8fafc; --muted: #94a3b8; }
    * { box-sizing: border-box; font-family: system-ui, -apple-system, sans-serif; }
    body { margin: 0; background: var(--bg); color: var(--text); padding: 20px; }
    .wrap { max-width: 1220px; margin: 0 auto; display: flex; flex-direction: column; gap: 16px; }
    .card { background: var(--card); border: 1px solid var(--border); border-radius: 12px; padding: 16px; }
    .row { display: flex; flex-wrap: wrap; gap: 12px; align-items: center; justify-content: space-between; }
    .grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 12px; }
    .stat { background: #09101d; border: 1px solid var(--border); border-radius: 10px; padding: 12px; }
    .stat-label { font-size: 12px; color: var(--muted); }
    .stat-val { font-size: 20px; font-weight: 700; margin-top: 4px; }
    label { display: block; font-size: 12px; color: var(--muted); margin-bottom: 4px; }
    input, select { width: 100%; background: #070d19; border: 1px solid #263449; color: var(--text); padding: 9px 10px; border-radius: 8px; font-size: 13px; }
    button { cursor: pointer; border: none; border-radius: 8px; padding: 9px 14px; font-weight: 600; font-size: 13px; color: #fff; background: #2563eb; }
    button.green { background: var(--green); color: #042f2e; }
    button.red { background: var(--red); }
    button.amber { background: var(--amber); color: #1e1b04; }
    button.ghost { background: #1e293b; color: #e2e8f0; }
    table { width: 100%; border-collapse: collapse; font-size: 13px; }
    th, td { text-align: left; padding: 8px 10px; border-bottom: 1px solid var(--border); }
    th { color: var(--muted); font-weight: 600; font-size: 12px; }
    .badge { display: inline-block; padding: 3px 8px; border-radius: 999px; font-size: 11px; font-weight: 700; }
    .b-on { background: rgba(16,185,129,.18); color: #34d399; }
    .b-off { background: rgba(239,68,68,.18); color: #f87171; }
    .b-arm { background: rgba(245,158,11,.2); color: #fbbf24; }
    .err { background: rgba(239,68,68,.14); border: 1px solid rgba(239,68,68,.4); color: #fca5a5; padding: 10px 12px; border-radius: 8px; font-size: 13px; }
  </style>
</head>
<body>
<div class="wrap">
  <div class="card row">
    <div>
      <h2 style="margin:0;font-size:20px;">🎯 Apex Stake VPS Bot • Pack 15 Estratégias</h2>
      <div id="subInfo" style="font-size:12px;color:var(--muted);margin-top:4px;">Conectando ao servidor...</div>
    </div>
    <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
      <input id="secInput" type="password" placeholder="Control Secret" style="width:165px;" />
      <button class="ghost" onclick="saveSecret()">Conectar</button>
      <button class="green" onclick="sendCtrl({action:'start'})">▶️ Iniciar</button>
      <button class="red" onclick="sendCtrl({action:'stop'})">⏹️ Pausar</button>
      <button class="amber" onclick="sendCtrl({action:'reset-gales'})">🔄 Reset Gales</button>
    </div>
  </div>

  <div id="errBox" class="err" style="display:none;"></div>

  <div class="grid">
    <div class="stat"><div class="stat-label">Status / Modo</div><div id="stRun" class="stat-val">--</div></div>
    <div class="stat"><div class="stat-label">Saldo Stake</div><div id="stBal" class="stat-val">--</div></div>
    <div class="stat"><div class="stat-label">PnL Sessão</div><div id="stPnl" class="stat-val">--</div></div>
    <div class="stat"><div class="stat-label">Última Vela</div><div id="stLast" class="stat-val">--</div></div>
    <div class="stat"><div class="stat-label">Rodadas (Sessão / SQLite)</div><div id="stRounds" class="stat-val">--</div></div>
    <div class="stat"><div class="stat-label">Sniper Ativo</div><div id="stActive" class="stat-val" style="font-size:14px;">Sentinela</div></div>
  </div>

  <div class="card">
    <h3 style="margin:0 0 12px 0;font-size:15px;">🔑 Conexão API da Stake & Configurações Ao Vivo</h3>
    <div class="grid">
      <div><label>Domínio Stake</label>
        <select id="cfgUrl">
          <option value="https://stake.bet.br">https://stake.bet.br (Stake Brasil BRL)</option>
          <option value="https://stake.com">https://stake.com (Global)</option>
          <option value="https://stake.games">https://stake.games (Mirror)</option>
          <option value="https://stake.pet">https://stake.pet (Mirror)</option>
        </select>
      </div>
      <div><label>API Token Stake (x-access-token)</label><input id="cfgToken" type="password" placeholder="Deixe vazio p/ manter o atual" /></div>
      <div><label>Modo</label><select id="cfgMode"><option value="sniper">Sniper (Pack 15 Stake)</option><option value="collect">Coletor (Apenas Scout)</option></select></div>
      <div><label>Moeda (brl, usdt, btc...)</label><input id="cfgCur" value="brl" /></div>
      <div><label>Bet Base Scout (mín 0.01 BRL)</label><input id="cfgBase" type="number" step="any" value="0.01" /></div>
      <div><label>Escala Bet Sniper (padrão 0.05 = R$500)</label><input id="cfgSniper" type="number" step="any" value="0.05" /></div>
      <div><label>Alvo Scout</label><input id="cfgTarget" type="number" step="0.01" value="1.01" /></div>
      <div><label>Delay entre bets (ms)</label><input id="cfgDelay" type="number" value="220" /></div>
      <div><label>Saldo Mínimo Stop (0 = off)</label><input id="cfgMinBal" type="number" step="any" value="0" /></div>
      <div><label>Stop Win Global (0 = off)</label><input id="cfgSw" type="number" step="any" value="0" /></div>
      <div><label>Stop Loss Global (0 = off)</label><input id="cfgSl" type="number" step="any" value="0" /></div>
      <div><label>Proxy URL (opcional)</label><input id="cfgProxy" placeholder="http://user:pass@ip:port" /></div>
    </div>
    <div style="margin-top:12px;display:flex;gap:10px;flex-wrap:wrap;">
      <button class="green" onclick="applyConfig()">💾 Salvar & Aplicar no Bot</button>
      <button class="ghost" onclick="testStake()">🔍 Testar Conexão & Atualizar Saldo</button>
      <button class="ghost" onclick="exportJson()">📥 Exportar Rodadas JSON</button>
    </div>
  </div>

  <div class="card">
    <h3 style="margin:0 0 10px 0;font-size:15px;">📋 Pack 15 Estratégias Stake (Memória Individual em Tempo Real)</h3>
    <div style="overflow-x:auto;">
      <table>
        <thead><tr><th>Status</th><th>Estratégia</th><th>Seca Atual / Gatilho</th><th>Bet Base Efetiva</th><th>Memória Gale / Lote</th><th>Ação</th></tr></thead>
        <tbody id="stratBody"></tbody>
      </table>
    </div>
  </div>

  <div class="card">
    <h3 style="margin:0 0 10px 0;font-size:15px;">⚡ Últimos Eventos Sniper</h3>
    <div id="evList" style="font-size:12px;color:var(--muted);display:flex;flex-direction:column;gap:5px;"></div>
  </div>
</div>

<script>
  const secEl = document.getElementById('secInput');
  secEl.value = localStorage.getItem('stake_ctrl_sec') || 'stake-apex-2026';
  let formLoaded = false;

  function saveSecret() {
    localStorage.setItem('stake_ctrl_sec', secEl.value.trim());
    formLoaded = false;
    poll();
  }

  async function api(path, opts = {}) {
    const headers = Object.assign({ 'x-control-secret': secEl.value.trim(), 'Content-Type': 'application/json' }, opts.headers || {});
    const res = await fetch(path, Object.assign({}, opts, { headers }));
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || ('HTTP ' + res.status));
    return data;
  }

  async function sendCtrl(payload) {
    try {
      await api('/control', { method: 'POST', body: JSON.stringify(payload) });
      await poll();
    } catch (e) {
      alert('Erro: ' + e.message);
    }
  }

  async function testStake() {
    try {
      const r = await api('/control', { method: 'POST', body: JSON.stringify({ action: 'test-connection' }) });
      const nonZero = (r.allBalances || []).filter(b => Number(b.amount) > 0)
        .map(b => b.currency.toUpperCase() + ': ' + b.amount).join(' | ');
      alert('Conectado! Usuário: ' + (r.userName || 'OK') +
        '\nMoeda atual (' + (r.currency || '').toUpperCase() + '): ' + r.balance +
        '\nSaldos disponíveis: ' + (nonZero || 'nenhum > 0'));
      await poll();
    } catch (e) {
      alert('Falha na conexão Stake: ' + e.message);
    }
  }

  async function applyConfig() {
    const updates = {
      stakeBaseUrl: document.getElementById('cfgUrl').value,
      mode: document.getElementById('cfgMode').value,
      currency: document.getElementById('cfgCur').value.trim(),
      baseBet: Number(document.getElementById('cfgBase').value),
      sniperBaseBet: Number(document.getElementById('cfgSniper').value),
      scoutTarget: Number(document.getElementById('cfgTarget').value),
      requestDelayMs: Number(document.getElementById('cfgDelay').value),
      minBalanceStop: Number(document.getElementById('cfgMinBal').value),
      stopWinAmount: Number(document.getElementById('cfgSw').value),
      stopLossAmount: Number(document.getElementById('cfgSl').value),
      proxyUrl: document.getElementById('cfgProxy').value.trim()
    };
    const tok = document.getElementById('cfgToken').value.trim();
    if (tok) updates.token = tok;
    await sendCtrl({ action: 'update-config', updates });
    document.getElementById('cfgToken').value = '';
  }

  function exportJson() {
    window.open('/export?secret=' + encodeURIComponent(secEl.value.trim()), '_blank');
  }

  async function poll() {
    try {
      const s = await api('/status?limit=20');
      const cur = (s.currency || 'brl').toUpperCase();
      document.getElementById('subInfo').textContent =
        'Domínio: ' + (s.config?.stakeBaseUrl || '') + ' | Token: ' + (s.hasToken ? 'Configurado ✅' : 'Pendente ⚠️') +
        ' | Uptime: ' + (s.uptimeSec || 0) + 's';

      const errBox = document.getElementById('errBox');
      if (s.lastError) {
        errBox.style.display = 'block';
        errBox.textContent = '⚠️ Último aviso/erro: ' + s.lastError;
      } else {
        errBox.style.display = 'none';
      }

      document.getElementById('stRun').innerHTML = s.running
        ? '<span class="badge b-on">RODANDO • ' + (s.lastOrderMode || s.mode).toUpperCase() + '</span>'
        : '<span class="badge b-off">PAUSADO</span>';
      document.getElementById('stBal').textContent = Number(s.balance || 0).toFixed(cur === 'BRL' ? 2 : 6) + ' ' + cur;
      const pnl = Number(s.sessionPnl || 0);
      const pnlEl = document.getElementById('stPnl');
      pnlEl.textContent = (pnl >= 0 ? '+' : '') + pnl.toFixed(cur === 'BRL' ? 2 : 6) + ' ' + cur;
      pnlEl.style.color = pnl >= 0 ? '#34d399' : '#f87171';
      document.getElementById('stLast').textContent = s.lastMult !== null ? Number(s.lastMult).toFixed(2) + 'x' : '--';
      document.getElementById('stRounds').textContent = (s.sessionRounds || 0) + ' / ' + (s.summary?.total || 0);

      const act = s.sniperSnapshot?.activeSniper;
      document.getElementById('stActive').innerHTML = act
        ? '<span class="badge b-arm">🎯 ' + act.strategyName + ' | Tiro ' + act.shot + '/' + act.maxEntries + ' | Bet ' + Number(act.bet).toFixed(2) + '</span>'
        : 'Sentinela (' + (s.config?.scoutTarget || 1.01) + 'x)';

      if (!formLoaded && s.config) {
        formLoaded = true;
        document.getElementById('cfgUrl').value = s.config.stakeBaseUrl || 'https://stake.bet.br';
        document.getElementById('cfgMode').value = s.mode || 'sniper';
        document.getElementById('cfgCur').value = s.currency || 'brl';
        document.getElementById('cfgBase').value = s.config.baseBet;
        document.getElementById('cfgSniper').value = s.config.sniperBaseBet;
        document.getElementById('cfgTarget').value = s.config.scoutTarget;
        document.getElementById('cfgDelay').value = s.config.requestDelayMs;
        document.getElementById('cfgMinBal').value = s.config.minBalanceStop;
        document.getElementById('cfgSw').value = s.config.stopWinAmount;
        document.getElementById('cfgSl').value = s.config.stopLossAmount;
        document.getElementById('cfgProxy').value = s.config.proxyUrl || '';
      }

      const states = s.sniperSnapshot?.states || [];
      document.getElementById('stratBody').innerHTML = states.map(st => {
        const memTxt = st.galeMode === 'continuous'
          ? ('Contínuo: ' + st.contShots + '/' + st.maxTotalShots + (st.contBet > 0 ? ' (Próx: ' + Number(st.contBet).toFixed(3) + ')' : ''))
          : ('Loss seguidos: ' + st.consecLoss + (st.ladder > 0 ? ' | Ladder Nv.' + st.ladder : ''));
        const tdTxt = st.minTargetDrought > 0 ? (' | Alvo: ' + st.targetDrought + '/' + st.minTargetDrought + 'r') : '';
        return '<tr>' +
          '<td><span class="badge ' + (st.active ? 'b-on' : 'b-off') + '">' + (st.active ? 'ATIVA' : 'OFF') + '</span></td>' +
          '<td>' + st.name + '</td>' +
          '<td>' + st.trigDrought + ' / ' + st.threshold + 'r' + tdTxt + '</td>' +
          '<td>' + Number(st.effectiveBaseBet || 0).toFixed(cur === 'BRL' ? 2 : 6) + ' ' + cur + '</td>' +
          '<td>' + memTxt + '</td>' +
          '<td><button class="ghost" style="padding:5px 10px;font-size:12px;" onclick="sendCtrl({action:\\'toggle-strategy\\',id:\\'' + st.id + '\\'})">' + (st.active ? 'Desativar' : 'Ativar') + '</button></td>' +
        '</tr>';
      }).join('');

      const evs = s.sniperEvents || [];
      document.getElementById('evList').innerHTML = evs.slice(0, 15).map(e =>
        '<div>[' + new Date(e.ts).toLocaleTimeString('pt-BR') + '] <b>' + e.type + '</b> • ' + (e.strategyName || '') +
        ' | Alvo ' + (e.target || '') + 'x | Tiro ' + (e.shot || 0) + '/' + (e.maxEntries || 0) +
        ' | Bet ' + Number(e.bet || 0).toFixed(3) + (e.mult ? ' | Saiu ' + Number(e.mult).toFixed(2) + 'x' : '') + '</div>'
      ).join('') || '<div>Nenhum evento Sniper registrado ainda.</div>';
    } catch (err) {
      document.getElementById('subInfo').textContent = 'Erro de conexão/autenticação: ' + err.message;
    }
  }

  poll();
  setInterval(poll, 2500);
</script>
</body>
</html>`;


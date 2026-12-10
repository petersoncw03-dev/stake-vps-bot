# 🎯 Stake VPS Bot (Limbo Collector + Pack 15 Estratégias Sniper)

Bot headless em Node.js 24 para rodar 24/7 na VPS (Coolify / Docker), operando diretamente na API oficial da Stake (`/_api/casino/limbo/bet` e `/_api/graphql` via `x-access-token`) com banco SQLite multi-vCPU, retenção automática de `350.000` rodadas e painel web integrado.

## ✨ Recursos Inclusos
- **Pack 15 Estratégias da Stake (`v4.5.0`)**:
  - 8 estratégias originais (Confluência 20x, 2x Pós-50x, 12x via 5x Pós-2L/3L/4L, 3x Exato, 20x Combo Contínuo)
  - 7 novas estratégias Seca/Gale Mínimo & Lotes Contínuos calibradas para banca de `R$ 500` e aposta mínima `R$ 0,01` (`30x Seca`, `10x Seca`, `100x Seca`, `50x Seca`, `20x Contínuo ≤1.01x`, `2x Seca`, `10x Contínuo 1.00x`).
- **Memória Individual Persistida no SQLite**: cada estratégia guarda sua própria seca, ciclos de loss, nível de ladder e lote contínuo (`contBet` / `contShots`).
- **Multi-vCPU + Retenção Automática**: pool de `worker_threads` com transferência zero-copy (`Float64Array`) e retenção incremental de `350k` rodadas para nunca travar a VPS.
- **Painel Web Integrado**: basta abrir a URL do serviço no navegador (porta `3002`) para colar o `STAKE_TOKEN`, testar saldo, iniciar/pausar e gerenciar as 15 estratégias.

## 🚀 Como pegar a chave de API na Stake
1. Entre na sua conta (`https://stake.bet.br` ou `https://stake.com`).
2. Vá em **Configurações (Settings) → API**.
3. Clique em **Criar Token (Create Token)** (ou revele o token ativo) e copie a chave gerada.

## ⚙️ Variáveis de Ambiente (Coolify / `.env`)
Veja `.env.example`:
- `STAKE_TOKEN`: chave de API gerada na Stake (`x-access-token`)
- `STAKE_BASE_URL`: `https://stake.bet.br` (Stake Brasil em BRL) ou `https://stake.com`
- `CURRENCY`: `brl` (ou `usdt`, `btc`, `ltc`, etc.)
- `BASE_BET`: `0.01`
- `SNIPER_BASE_BET`: `0.05` (escala de referência para banca de R$ 500; dobrar para `0.10` dobra proporcionalmente todas as 15 estratégias)
- `CONTROL_PORT`: `3002`
- `CONTROL_SECRET`: `stake-apex-2026`
- `PROXY_URL` *(opcional)*: proxy HTTP residencial (`http://user:pass@host:port`) caso o IP datacenter da VPS receba bloqueio `403 Cloudflare` no domínio escolhido.

// Pack Elite Stake v4.5 (15 estratégias: 8 originais + 7 novas Seca/Gale Mínimo & Lotes Contínuos calibradas p/ Banca R$ 500 • Min R$ 0,01)
export const STAKE_PACK = [
  // ── 8 ESTRATÉGIAS ORIGINAIS STAKE ──
  { id: 'ext_conf_20x_atraso60_5x', galeMode: 'reset_cycle', cycleLadder: { stepPct: 0.5, maxLevel: 4, winDropLevels: 1 }, name: '💎 20x Confluência (Atraso≥60r + 18r<5x → 25t)', target: 20.0, triggerTarget: 5.0, betTarget: 20.0, threshold: 18, maxEntries: 25, minTargetDrought: 60, condition: 'always', baseBet: 0.25, galePct: 5.26, active: true },
  { id: 'ext_post_50x_2x_wait6', galeMode: 'reset_cycle', name: '🛡️ 2x Pós-50x Sniper (Espera 6r / 3t - 100%)', target: 2.0, triggerTarget: 2.0, betTarget: 2.0, threshold: 6, maxEntries: 3, minPrecedingMultiplier: 50.0, condition: 'always', baseBet: 0.60, galePct: 100, active: true },
  { id: 'ext_new_12x_5x_15r_10t_p3', galeMode: 'reset_cycle', name: '💎 12x via 5x (15r / 10t • Pós-3L)', target: 12.0, triggerTarget: 5.0, betTarget: 12.0, threshold: 15, maxEntries: 10, condition: 'post_3_loss', baseBet: 0.25, galePct: 9.09, active: true },
  { id: 'ext_new_12x_5x_15r_10t_p2', galeMode: 'reset_cycle', name: '🚀 12x via 5x (15r / 10t • Pós-2L)', target: 12.0, triggerTarget: 5.0, betTarget: 12.0, threshold: 15, maxEntries: 10, condition: 'post_2_loss', baseBet: 0.20, galePct: 9.09, active: true },
  { id: 'ext_new_12x_5x_15r_8t_p4', galeMode: 'reset_cycle', name: '🥇 12x via 5x (15r / 8t • Pós-4L)', target: 12.0, triggerTarget: 5.0, betTarget: 12.0, threshold: 15, maxEntries: 8, condition: 'post_4_loss', baseBet: 0.30, galePct: 9.09, active: true },
  { id: 'ext_new_3x_12r_3t_p1', galeMode: 'reset_cycle', name: '🛡️ 3x Exato (12r / 3t • Pós-1L)', target: 3.0, triggerTarget: 3.0, betTarget: 3.0, threshold: 12, maxEntries: 3, condition: 'post_1_loss', baseBet: 0.45, galePct: 50, active: true },
  { id: 'ext_new_3x_10r_5t_f10', galeMode: 'reset_cycle', name: '🌊 3x Exato (10r / 5t • Fria 10x≤10)', target: 3.0, triggerTarget: 3.0, betTarget: 3.0, threshold: 10, maxEntries: 5, condition: 'always', zoneFilter: { window: 100, mult: 10.0, maxHits: 10 }, baseBet: 0.20, galePct: 50, active: true },
  { id: 'ext_combo_20x_fria5x', galeMode: 'continuous', name: '🌊 20x Combo (Atraso≥29r + 40r<10x + Fria5x → 10t Cont.)', target: 20.0, triggerTarget: 10.0, betTarget: 20.0, threshold: 40, maxEntries: 10, maxTotalShots: 80, minTargetDrought: 29, condition: 'always', zoneFilter: { window: 50, mult: 5.0, maxHits: 7 }, baseBet: 0.03, galePct: 5.79, active: true },
  // ── 7 NOVAS ESTRATÉGIAS SECA / GALE MÍNIMO & LOTES CONTÍNUOS (Banca R$ 500 • Min R$ 0,01) ──
  { id: 'ext_seca_30x_210r_90t', galeMode: 'reset_cycle', name: '🎯 30x Seca (210r / 90t • g3.50%)', target: 30.0, triggerTarget: 30.0, betTarget: 30.0, threshold: 210, maxEntries: 90, condition: 'always', baseBet: 0.10, galePct: 3.50, active: true },
  { id: 'ext_seca_10x_60r_45t', galeMode: 'reset_cycle', name: '🎯 10x Seca (60r / 45t • g11.2%)', target: 10.0, triggerTarget: 10.0, betTarget: 10.0, threshold: 60, maxEntries: 45, condition: 'always', baseBet: 0.06, galePct: 11.20, active: true },
  { id: 'ext_seca_100x_600r_280t', galeMode: 'reset_cycle', name: '💎 100x Seca (600r / 280t • g1.02%)', target: 100.0, triggerTarget: 100.0, betTarget: 100.0, threshold: 600, maxEntries: 280, condition: 'always', baseBet: 0.04, galePct: 1.02, active: true },
  { id: 'ext_seca_50x_350r_150t', galeMode: 'reset_cycle', name: '🔥 50x Seca (350r / 150t • g2.05%)', target: 50.0, triggerTarget: 50.0, betTarget: 50.0, threshold: 350, maxEntries: 150, condition: 'always', baseBet: 0.06, galePct: 2.05, active: true },
  { id: 'ext_cont_20x_100r_101c_15t', galeMode: 'continuous', name: '♾️ 20x Contínuo (≥100r + ≤1.01x → 15t/90t • g5.5%)', target: 20.0, triggerTarget: 20.0, betTarget: 20.0, threshold: 100, maxTriggerMult: 1.01, maxEntries: 15, maxTotalShots: 90, condition: 'always', baseBet: 0.04, galePct: 5.50, active: true },
  { id: 'ext_seca_2x_11r_8t', galeMode: 'reset_cycle', name: '🛡️ 2x Seca (11r / 8t • g100%)', target: 2.0, triggerTarget: 2.0, betTarget: 2.0, threshold: 11, maxEntries: 8, condition: 'always', baseBet: 0.15, galePct: 100, active: true },
  { id: 'ext_cont_10x_40r_100c_5t', galeMode: 'continuous', name: '♾️ 10x Contínuo (≥40r + 1.00x → 5t/45t • g11.2%)', target: 10.0, triggerTarget: 10.0, betTarget: 10.0, threshold: 40, maxTriggerMult: 1.00, maxEntries: 5, maxTotalShots: 45, condition: 'always', baseBet: 0.06, galePct: 11.20, active: true }
];

const REFERENCE_SNIPER_BASE = 0.05;

function makeState(def) {
  return {
    def: { ...def, active: def.active !== false },
    trigDrought: 0,
    targetDrought: 0,
    inPrecedingHigh: !def.minPrecedingMultiplier,
    consecLoss: 0,
    ladder: 0,
    contBet: 0,
    contShots: 0,
    inVirtCycle: false,
    virtShots: 0
  };
}

export function createSniperEngine(initialBaseBet, initialStrategies, initialSniperBaseBet, onEvent, onMemoryChange, initialCurrency = 'brl') {
  let baseBet = Number(initialBaseBet) || 0.01;
  let sniperBaseBet = Number(initialSniperBaseBet) || REFERENCE_SNIPER_BASE;
  let currency = String(initialCurrency || 'brl').toLowerCase();
  let states = (Array.isArray(initialStrategies) && initialStrategies.length > 0 ? initialStrategies : STAKE_PACK).map(makeState);

  const recentMults = [];
  const recentEvents = [];
  let activeSniper = null;
  let recoveryMode = false;
  let recoveryWins = 0;
  let liveBalance = 0;

  function minBetFloor() {
    const isFiat = currency === 'brl' || currency === 'usd' || currency === 'eur' || currency === 'cad' || currency === 'ars' || currency === 'clp' || currency === 'pen' || currency === 'mxn';
    return isFiat ? 0.01 : 0.00000001;
  }

  function pushEvent(evt) {
    const fullEvt = { ts: Date.now(), ...evt };
    recentEvents.unshift(fullEvt);
    if (recentEvents.length > 40) recentEvents.length = 40;
    if (typeof onEvent === 'function') {
      try { onEvent(fullEvt); } catch {}
    }
  }

  function calcBaseForDef(def, bal) {
    const floor = minBetFloor();
    const b = Number(bal || liveBalance || 0);
    if (Number(def.bankrollPct) > 0 && b > 0) {
      const raw = b * (Number(def.bankrollPct) / 100);
      return Math.max(floor, Number(raw.toFixed(6)));
    }
    // Escala proporcional a partir da bet calibrada da estratégia (referência sniperBaseBet = 0.05 p/ R$ 500)
    const scale = sniperBaseBet > 0 ? (sniperBaseBet / REFERENCE_SNIPER_BASE) : 1;
    if (Number(def.baseBet) > 0) {
      return Math.max(floor, Number((Number(def.baseBet) * scale).toFixed(6)));
    }
    return Math.max(floor, Number((sniperBaseBet * (def.baseBetFactor || 1)).toFixed(6)));
  }

  function checkZoneFilter(zf) {
    if (!zf || !zf.window) return true;
    const win = Number(zf.window);
    if (recentMults.length < win) return false;
    const targetMult = Number(zf.mult || 10);
    const maxHits = Number(zf.maxHits ?? win);
    let hits = 0;
    for (let i = recentMults.length - win; i < recentMults.length; i++) {
      if (recentMults[i] >= targetMult) hits++;
    }
    return hits <= maxHits;
  }

  function cmp2C(a, b) {
    const betA = (a.def.galeMode === 'continuous' && a.contBet > 0) ? a.contBet : calcBaseForDef(a.def, liveBalance);
    const betB = (b.def.galeMode === 'continuous' && b.contBet > 0) ? b.contBet : calcBaseForDef(b.def, liveBalance);
    const profA = (a.def.betTarget - 1) * betA;
    const profB = (b.def.betTarget - 1) * betB;
    if (Math.abs(profA - profB) > 1e-12) return profB - profA;
    if (Math.abs(betA - betB) > 1e-12) return betB - betA;
    return (b.trigDrought / Math.max(1, b.def.threshold)) - (a.trigDrought / Math.max(1, a.def.threshold));
  }

  function exportMemoryObj() {
    const mem = {};
    for (const st of states) {
      mem[st.def.id] = {
        trigDrought: st.trigDrought,
        targetDrought: st.targetDrought,
        inPrecedingHigh: st.inPrecedingHigh,
        consecLoss: st.consecLoss,
        ladder: st.ladder,
        contBet: st.contBet,
        contShots: st.contShots
      };
    }
    return mem;
  }

  function notifyMemory() {
    if (typeof onMemoryChange === 'function') {
      try { onMemoryChange(exportMemoryObj()); } catch {}
    }
  }

  return {
    exportMemory() {
      return exportMemoryObj();
    },
    importMemory(mem) {
      if (!mem || typeof mem !== 'object') return;
      for (const st of states) {
        const m = mem[st.def.id];
        if (!m || typeof m !== 'object') continue;
        if (Number(m.trigDrought) >= 0) st.trigDrought = Number(m.trigDrought);
        if (Number(m.targetDrought) >= 0) st.targetDrought = Number(m.targetDrought);
        if (typeof m.inPrecedingHigh === 'boolean') st.inPrecedingHigh = m.inPrecedingHigh;
        if (Number(m.consecLoss) >= 0) st.consecLoss = Number(m.consecLoss);
        if (Number(m.ladder) >= 0) st.ladder = st.def.cycleLadder ? Number(m.ladder) : 0;
        if (st.def.galeMode === 'continuous') {
          if (Number(m.contBet) >= 0) st.contBet = Number(m.contBet);
          if (Number(m.contShots) >= 0) st.contShots = Number(m.contShots);
        }
      }
    },
    setCurrency(c) {
      if (c) currency = String(c).toLowerCase();
    },
    setBaseBet(b) {
      if (Number(b) > 0) baseBet = Number(b);
    },
    setSniperBaseBet(b) {
      if (Number(b) > 0) sniperBaseBet = Number(b);
    },
    getStrategies() {
      return states.map(s => s.def);
    },
    setStrategies(list) {
      const prevMap = new Map(states.map(s => [s.def.id, s]));
      const nextStates = (Array.isArray(list) ? list : []).map(def => {
        const prev = prevMap.get(def.id);
        const st = makeState(def);
        if (prev) {
          st.trigDrought = prev.trigDrought;
          st.targetDrought = prev.targetDrought;
          st.inPrecedingHigh = def.minPrecedingMultiplier ? prev.inPrecedingHigh : true;
          st.consecLoss = prev.consecLoss;
          st.ladder = def.cycleLadder ? prev.ladder : 0;
          st.contBet = def.galeMode === 'continuous' ? prev.contBet : 0;
          st.contShots = def.galeMode === 'continuous' ? prev.contShots : 0;
        }
        return st;
      });
      states = nextStates;
      if (activeSniper) {
        const stillActive = states.find(s => s.def.id === activeSniper.st.def.id && s.def.active !== false);
        if (!stillActive) {
          activeSniper = null;
        } else {
          activeSniper.st = stillActive;
        }
      }
      notifyMemory();
    },
    getLiveSnapshot() {
      return {
        recoveryMode,
        recoveryWins,
        activeSniper: activeSniper
          ? {
              strategyId: activeSniper.st.def.id,
              strategyName: activeSniper.st.def.name,
              target: activeSniper.st.def.betTarget,
              shot: activeSniper.st.def.galeMode === 'continuous'
                ? activeSniper.st.contShots + 1
                : activeSniper.shots + 1,
              maxEntries: activeSniper.st.def.galeMode === 'continuous'
                ? (activeSniper.st.def.maxTotalShots || activeSniper.st.def.maxEntries)
                : activeSniper.st.def.maxEntries,
              batchShot: activeSniper.shots + 1,
              batchMax: activeSniper.st.def.maxEntries,
              bet: activeSniper.bet
            }
          : null,
        states: states.map(s => ({
          id: s.def.id,
          name: s.def.name,
          active: s.def.active !== false,
          trigDrought: s.trigDrought,
          targetDrought: s.targetDrought,
          minTargetDrought: s.def.minTargetDrought || 0,
          threshold: s.def.threshold,
          consecLoss: s.consecLoss,
          ladder: s.ladder,
          galeMode: s.def.galeMode || 'reset_cycle',
          contShots: s.contShots,
          contBet: s.contBet,
          maxTotalShots: s.def.maxTotalShots || s.def.maxEntries,
          effectiveBaseBet: calcBaseForDef(s.def, liveBalance)
        })),
        recentEvents: recentEvents.slice(0, 25)
      };
    },
    resetGales() {
      for (const st of states) {
        st.ladder = 0;
        st.contBet = 0;
        st.contShots = 0;
      }
      activeSniper = null;
      notifyMemory();
    },
    enterRecovery() {
      recoveryMode = true;
      recoveryWins = 0;
      activeSniper = null;
    },
    isInRecovery() {
      return recoveryMode;
    },
    getNextOrder(scoutTarget) {
      if (activeSniper && !recoveryMode) {
        const floor = minBetFloor();
        const outAmount = floor >= 0.01
          ? Math.max(0.01, Number(activeSniper.bet.toFixed(2)))
          : Math.max(floor, Number(activeSniper.bet.toFixed(8)));
        return {
          mode: 'SNIPER',
          ruleName: activeSniper.st.def.name,
          target: activeSniper.st.def.betTarget,
          amount: outAmount,
          shot: activeSniper.shots + 1
        };
      }
      return {
        mode: recoveryMode ? 'RECOVERY' : 'SCOUT',
        ruleName: recoveryMode ? `Espera (${recoveryWins}/2 Greens)` : 'Sentinela',
        target: scoutTarget,
        amount: baseBet,
        shot: 0
      };
    },
    onRoundResult(mult, currentBalance) {
      if (Number(currentBalance) > 0) liveBalance = Number(currentBalance);
      let memoryDirty = false;

      // 1. Avalia tiro ativo do Sniper
      if (activeSniper) {
        const st = activeSniper.st;
        const def = st.def;
        const isCont = def.galeMode === 'continuous';
        const totalCap = isCont ? (def.maxTotalShots || 80) : def.maxEntries;
        activeSniper.shots++;
        if (isCont) st.contShots++;
        memoryDirty = true;

        const displayShot = isCont ? st.contShots : activeSniper.shots;

        if (mult >= def.betTarget) {
          pushEvent({
            type: 'WIN',
            strategyId: def.id,
            strategyName: def.name,
            target: def.betTarget,
            bet: activeSniper.bet,
            shot: displayShot,
            maxEntries: totalCap,
            mult
          });
          st.consecLoss = 0;
          st.contBet = 0;
          st.contShots = 0;
          if (def.minPrecedingMultiplier) {
            st.inPrecedingHigh = false;
            st.trigDrought = 0;
          }
          if (def.cycleLadder) st.ladder = Math.max(0, st.ladder - (def.cycleLadder.winDropLevels || 1));
          activeSniper = null;
        } else if (isCont ? st.contShots >= totalCap : activeSniper.shots >= def.maxEntries) {
          pushEvent({
            type: 'LOSS',
            strategyId: def.id,
            strategyName: def.name,
            target: def.betTarget,
            bet: activeSniper.bet,
            shot: displayShot,
            maxEntries: totalCap,
            mult
          });
          st.consecLoss++;
          st.contBet = 0;
          st.contShots = 0;
          if (def.minPrecedingMultiplier) {
            st.inPrecedingHigh = false;
            st.trigDrought = 0;
          }
          if (def.cycleLadder) st.ladder = Math.min(def.cycleLadder.maxLevel || 4, st.ladder + 1);
          activeSniper = null;
        } else {
          // Mantém precisão interna de 8 casas para gales pequenos (1.02%, 2.05%, 3.50%) crescerem suavemente
          const nextBet = Number((activeSniper.bet * (1 + def.galePct / 100)).toFixed(8));
          if (isCont && activeSniper.shots >= def.maxEntries) {
            st.contBet = nextBet;
            if (def.minPrecedingMultiplier) {
              st.inPrecedingHigh = false;
              st.trigDrought = 0;
            }
            pushEvent({
              type: 'HOLD',
              strategyId: def.id,
              strategyName: def.name,
              target: def.betTarget,
              bet: nextBet,
              shot: st.contShots,
              maxEntries: totalCap,
              mult
            });
            activeSniper = null;
          } else {
            activeSniper.bet = nextBet;
            pushEvent({
              type: 'GALE',
              strategyId: def.id,
              strategyName: def.name,
              target: def.betTarget,
              bet: activeSniper.bet,
              shot: displayShot + 1,
              maxEntries: totalCap,
              mult
            });
          }
        }
      }

      // 2. Atualiza janela de zona fria
      recentMults.push(mult);
      if (recentMults.length > 200) recentMults.shift();

      // 3. Atualiza contadores de seca, atraso do alvo, vela prévia alta e ciclos virtuais
      for (const st of states) {
        const def = st.def;
        const betTarget = Number(def.betTarget || def.target || 2);
        const trigTarget = Number(def.triggerTarget || def.target || 2);
        const minPrec = def.minPrecedingMultiplier ? Number(def.minPrecedingMultiplier) : 0;

        if (!activeSniper || activeSniper.st !== st) {
          if (st.inVirtCycle) {
            st.virtShots++;
            if (mult >= betTarget) {
              st.consecLoss = 0;
              st.inVirtCycle = false;
              st.virtShots = 0;
              memoryDirty = true;
              if (recoveryMode) {
                recoveryWins++;
                if (recoveryWins >= 2) {
                  recoveryMode = false;
                  recoveryWins = 0;
                }
              }
            } else if (st.virtShots >= def.maxEntries) {
              st.consecLoss++;
              st.inVirtCycle = false;
              st.virtShots = 0;
              memoryDirty = true;
              if (recoveryMode) recoveryWins = 0;
            }
          }
        }

        // Seca do alvo real (para minTargetDrought, ex.: 20x atrasado >= 60r)
        if (mult >= betTarget) st.targetDrought = 0;
        else st.targetDrought++;

        // Seca do gatilho (com suporte a minPrecedingMultiplier, ex.: pós-50x espera 6r < 2x)
        if (minPrec > 0 && mult >= minPrec) {
          st.inPrecedingHigh = true;
          st.trigDrought = 0;
        } else if (!minPrec || st.inPrecedingHigh) {
          if (mult >= trigTarget) {
            st.trigDrought = 0;
            if (minPrec > 0) st.inPrecedingHigh = false;
          } else {
            st.trigDrought++;
          }
        }
      }

      // 4. Arma próxima estratégia qualificada caso Sniper esteja livre
      if (!activeSniper) {
        const ready = [];
        for (const st of states) {
          const def = st.def;
          if (def.active === false) continue;

          if (def.minPrecedingMultiplier && !st.inPrecedingHigh) continue;
          if (def.minTargetDrought && st.targetDrought < Number(def.minTargetDrought)) continue;

          let ok = false;
          if (def.maxTriggerMult !== undefined && def.maxTriggerMult !== null) {
            ok = st.trigDrought >= def.threshold && mult <= Number(def.maxTriggerMult);
          } else {
            ok = st.trigDrought >= def.threshold && st.trigDrought < def.threshold + def.maxEntries;
          }

          if (ok && def.zoneFilter && !checkZoneFilter(def.zoneFilter)) ok = false;
          if (!ok) continue;

          const reqL =
            def.condition === 'post_1_loss' ? 1 :
            def.condition === 'post_2_loss' ? 2 :
            def.condition === 'post_3_loss' ? 3 :
            def.condition === 'post_4_loss' ? 4 : 0;

          if (st.consecLoss >= reqL) {
            if (recoveryMode) {
              if (!st.inVirtCycle && (def.maxTriggerMult !== undefined || st.trigDrought === def.threshold)) {
                st.inVirtCycle = true;
                st.virtShots = 0;
              }
            } else {
              ready.push(st);
            }
          } else if (!st.inVirtCycle && (def.maxTriggerMult !== undefined || st.trigDrought === def.threshold)) {
            st.inVirtCycle = true;
            st.virtShots = 0;
          }
        }

        if (!recoveryMode && ready.length > 0) {
          ready.sort(cmp2C);
          const chosen = ready[0];
          const isCont = chosen.def.galeMode === 'continuous';
          const totalCap = isCont ? (chosen.def.maxTotalShots || 80) : chosen.def.maxEntries;
          chosen.inVirtCycle = false;
          chosen.virtShots = 0;

          let startBet;
          if (isCont && chosen.contBet > 0) {
            startBet = chosen.contBet;
          } else {
            if (isCont) chosen.contShots = 0;
            startBet = calcBaseForDef(chosen.def, liveBalance);
            if (!isCont && chosen.def.cycleLadder && chosen.ladder > 0) {
              const ladderMult = 1 + chosen.ladder * (chosen.def.cycleLadder.stepPct || 0.5);
              startBet = Number((startBet * ladderMult).toFixed(6));
            }
          }

          activeSniper = { st: chosen, shots: 0, bet: startBet };
          memoryDirty = true;
          pushEvent({
            type: 'ARM',
            strategyId: chosen.def.id,
            strategyName: chosen.def.name,
            target: chosen.def.betTarget,
            bet: startBet,
            shot: isCont ? chosen.contShots + 1 : 1,
            maxEntries: totalCap
          });
        }
      }

      if (memoryDirty) notifyMemory();
    }
  };
}

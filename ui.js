// UI Controller: Main Menu (4 Agents, Free Skins, Solo/Squad), Tactical HUD, Buy Menu, Crosshair, Scoreboard
import { AGENTS, WEAPONS, ECONOMY, BUY_MENU_ITEMS, GUN_SKINS, KNIFE_SKINS } from './data.js';
import { getPlantZoneAt } from './map.js';
import { ValorantGame } from './game.js';

export class GameUI {
  constructor() {
    this.selectedAgent = 'jett';
    this.selectedDiff = 'normal';
    this.selectedSide = 'attack';
    this.selectedGunSkin = 'prime';
    this.selectedKnifeSkin = 'prime_karambit';
    this.soloMode = true;

    this.el = {
      menuScreen: document.getElementById('menu-screen'),
      hud: document.getElementById('hud'),
      buyModal: document.getElementById('buy-modal'),
      pauseModal: document.getElementById('pause-modal'),
      scoreboardModal: document.getElementById('scoreboard-modal'),
      matchEndModal: document.getElementById('match-end-modal'),
      pointerPrompt: document.getElementById('pointer-prompt'),
      scopeOverlay: document.getElementById('scope-overlay'),
      flashOverlay: document.getElementById('flash-overlay'),
      damageOverlay: document.getElementById('damage-overlay'),
      banner: document.getElementById('round-banner'),
      bannerTitle: document.getElementById('banner-title'),
      bannerSub: document.getElementById('banner-sub'),
      killBanner: document.getElementById('kill-banner'),
      hitmarker: document.getElementById('hitmarker'),
      spikeProgressWrap: document.getElementById('spike-progress-wrap'),
      spikeProgressLabel: document.getElementById('spike-progress-label'),
      spikeProgressFill: document.getElementById('spike-progress-fill'),
      actionHint: document.getElementById('action-hint'),
      spectateBanner: document.getElementById('spectate-banner'),
    };

    this.buildAgentCards();
    this.buildSkinSelectors();
    this.bindMenuEvents();
    this.bindCrosshairSettings();

    try {
      this.game = new ValorantGame(this);
    } catch (err) {
      console.error(err);
      this.game = null;
      alert('3D WebGL2 초기화 오류: ' + err.message);
    }
  }

  buildAgentCards() {
    const container = document.getElementById('agent-cards');
    container.innerHTML = '';
    for (const ag of Object.values(AGENTS)) {
      const card = document.createElement('div');
      card.className = `agent-card ${ag.id === this.selectedAgent ? 'selected' : ''}`;
      card.style.setProperty('--agent-color', ag.color);
      card.innerHTML = `
        <div class="agent-role">${ag.role}</div>
        <div class="agent-name">${ag.name}</div>
        <p class="agent-desc">${ag.desc}</p>
        <div class="agent-ab-list">
          <div><span class="ab-key">C</span> ${ag.abilities.C.name}</div>
          <div><span class="ab-key">Q</span> ${ag.abilities.Q.name}</div>
          <div><span class="ab-key">E</span> ${ag.abilities.E.name}</div>
          <div><span class="ab-key ult">X</span> ${ag.abilities.X.name}</div>
        </div>
      `;
      card.addEventListener('click', () => {
        this.selectedAgent = ag.id;
        this.buildAgentCards();
      });
      container.appendChild(card);
    }
  }

  buildSkinSelectors() {
    const gunWrap = document.getElementById('gun-skin-list');
    gunWrap.innerHTML = '';
    for (const sk of Object.values(GUN_SKINS)) {
      const btn = document.createElement('button');
      btn.className = `opt-btn skin-btn ${sk.id === this.selectedGunSkin ? 'active' : ''}`;
      btn.innerHTML = `${sk.name} <span class="free-tag">공짜</span>`;
      btn.title = sk.desc;
      btn.addEventListener('click', () => {
        this.selectedGunSkin = sk.id;
        this.buildSkinSelectors();
      });
      gunWrap.appendChild(btn);
    }

    const knifeWrap = document.getElementById('knife-skin-list');
    knifeWrap.innerHTML = '';
    for (const sk of Object.values(KNIFE_SKINS)) {
      const btn = document.createElement('button');
      btn.className = `opt-btn skin-btn ${sk.id === this.selectedKnifeSkin ? 'active' : ''}`;
      btn.innerHTML = `${sk.name} <span class="free-tag">공짜</span>`;
      btn.title = sk.desc;
      btn.addEventListener('click', () => {
        this.selectedKnifeSkin = sk.id;
        this.buildSkinSelectors();
      });
      knifeWrap.appendChild(btn);
    }
  }

  bindMenuEvents() {
    document.querySelectorAll('.diff-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.diff-btn').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        this.selectedDiff = btn.dataset.diff;
      });
    });

    document.querySelectorAll('.side-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.side-btn').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        this.selectedSide = btn.dataset.side;
      });
    });

    document.querySelectorAll('.team-mode-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.team-mode-btn').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        this.soloMode = btn.dataset.mode === 'solo';
      });
    });

    document.getElementById('start-match-btn').addEventListener('click', () => {
      if (!this.game) return;
      this.game.startMatch(
        this.selectedAgent,
        this.selectedDiff,
        this.selectedSide,
        this.selectedGunSkin,
        this.selectedKnifeSkin,
        this.soloMode
      );
    });

    document.getElementById('close-buy-btn').addEventListener('click', () => this.game?.closeBuyMenu());
    document.getElementById('ready-combat-btn').addEventListener('click', () => this.game?.skipBuyPhase());

    document.getElementById('resume-btn').addEventListener('click', () => {
      if (!this.game) return;
      this.game.pauseMenuOpen = false;
      this.setPauseMenu(false);
      this.game.requestPointerLock();
    });

    document.getElementById('quit-menu-btn').addEventListener('click', () => {
      if (!this.game) return;
      this.game.phase = 'MENU';
      this.game.pauseMenuOpen = false;
      this.setPauseMenu(false);
      this.el.hud.classList.add('hidden');
      this.el.menuScreen.classList.remove('hidden');
      document.exitPointerLock?.();
    });

    document.getElementById('play-again-btn').addEventListener('click', () => {
      this.el.matchEndModal.classList.add('hidden');
      this.game?.startMatch(
        this.selectedAgent,
        this.selectedDiff,
        this.selectedSide,
        this.selectedGunSkin,
        this.selectedKnifeSkin,
        this.soloMode
      );
    });

    document.getElementById('back-lobby-btn').addEventListener('click', () => {
      this.el.matchEndModal.classList.add('hidden');
      this.el.hud.classList.add('hidden');
      this.el.menuScreen.classList.remove('hidden');
      if (this.game) this.game.phase = 'MENU';
    });

    this.el.pointerPrompt.addEventListener('click', () => this.game?.requestPointerLock());
  }

  bindCrosshairSettings() {
    const sensSlider = document.getElementById('sens-slider');
    const sensVal = document.getElementById('sens-val');
    sensSlider.addEventListener('input', () => {
      const v = parseFloat(sensSlider.value);
      if (this.game) this.game.sensitivity = v * 0.001;
      sensVal.textContent = v.toFixed(1);
    });

    const chLen = document.getElementById('ch-len');
    const chGap = document.getElementById('ch-gap');
    const chThick = document.getElementById('ch-thick');
    const chColor = document.getElementById('ch-color');
    const chDyn = document.getElementById('ch-dyn');

    const syncCh = () => {
      if (!this.game) return;
      this.game.crosshair.length = parseInt(chLen.value, 10);
      this.game.crosshair.gap = parseInt(chGap.value, 10);
      this.game.crosshair.thickness = parseInt(chThick.value, 10);
      this.game.crosshair.color = chColor.value;
      this.game.crosshair.dynamic = chDyn.checked;
    };
    [chLen, chGap, chThick, chColor, chDyn].forEach((el) => el.addEventListener('input', syncCh));
  }

  showInGame() {
    this.el.menuScreen.classList.add('hidden');
    this.el.hud.classList.remove('hidden');
    this.el.matchEndModal.classList.add('hidden');
  }

  onPointerLockChange(locked) {
    if (!this.game) return;
    if (locked || this.game.buyMenuOpen || this.game.pauseMenuOpen || this.game.phase === 'MENU' || this.game.phase === 'MATCH_END') {
      this.el.pointerPrompt.classList.add('hidden');
    } else {
      this.el.pointerPrompt.classList.remove('hidden');
    }
  }

  setBuyMenu(open) {
    this.el.buyModal.classList.toggle('hidden', !open);
    if (open) this.el.pointerPrompt.classList.add('hidden');
  }

  setPauseMenu(open) {
    this.el.pauseModal.classList.toggle('hidden', !open);
    if (open) this.el.pointerPrompt.classList.add('hidden');
  }

  showBanner(title, sub, color = '#FFFFFF') {
    this.el.bannerTitle.textContent = title;
    this.el.bannerTitle.style.color = color;
    this.el.bannerSub.textContent = sub;
    this.el.banner.classList.remove('hidden');
    clearTimeout(this._bannerTimeout);
    this._bannerTimeout = setTimeout(() => this.el.banner.classList.add('hidden'), 3000);
  }

  updateBuyMenu() {
    const g = this.game;
    if (!g || !g.player) return;
    const p = g.player;

    document.getElementById('buy-credits').textContent = `${p.credits.toLocaleString()} CR`;

    const wGrid = document.getElementById('buy-weapons-grid');
    wGrid.innerHTML = '';
    for (const id of BUY_MENU_ITEMS) {
      const w = WEAPONS[id];
      const owned = p.weaponPrimary === id || p.weaponSidearm === id;
      const canBuy = p.credits >= w.cost && !owned;
      const btn = document.createElement('button');
      btn.className = `buy-item ${owned ? 'owned' : ''} ${!canBuy && !owned ? 'disabled' : ''}`;
      btn.innerHTML = `
        <div class="buy-item-top">
          <span class="buy-item-name">${p.gunSkin === 'prime' ? '프라임 ' : ''}${w.name}</span>
          <span class="buy-item-cost">${w.cost === 0 ? 'FREE' : w.cost}</span>
        </div>
        <div class="buy-item-meta">${w.enName} · HS ${w.damage.head} / BD ${w.damage.body}</div>
      `;
      btn.addEventListener('click', () => g.buyWeapon(id));
      wGrid.appendChild(btn);
    }

    const aGrid = document.getElementById('buy-armor-grid');
    aGrid.innerHTML = '';
    [
      { id: 'light', name: '경량 방어구 (+25)', cost: ECONOMY.LIGHT_SHIELD_COST, val: 25 },
      { id: 'heavy', name: '중형 방어구 (+50)', cost: ECONOMY.HEAVY_SHIELD_COST, val: 50 },
    ].forEach((ar) => {
      const owned = p.armor >= ar.val;
      const actualCost = (ar.id === 'heavy' && p.armor === 25) ? ar.cost - ECONOMY.LIGHT_SHIELD_COST : ar.cost;
      const canBuy = !owned && p.credits >= actualCost;
      const btn = document.createElement('button');
      btn.className = `buy-item ${owned ? 'owned' : ''} ${!canBuy && !owned ? 'disabled' : ''}`;
      btn.innerHTML = `
        <div class="buy-item-top">
          <span class="buy-item-name">${ar.name}</span>
          <span class="buy-item-cost">${owned ? '보유중' : actualCost}</span>
        </div>
        <div class="buy-item-meta">피해량의 66% 흡수</div>
      `;
      btn.addEventListener('click', () => g.buyArmor(ar.id));
      aGrid.appendChild(btn);
    });

    const abGrid = document.getElementById('buy-abilities-grid');
    abGrid.innerHTML = '';
    const ag = AGENTS[p.agentId];
    ['C', 'Q', 'E'].forEach((k) => {
      const ab = ag.abilities[k];
      const cur = p.abilities[k];
      const full = cur >= ab.maxCharges;
      const canBuy = !full && ab.cost > 0 && p.credits >= ab.cost;
      const btn = document.createElement('button');
      btn.className = `buy-item ${full ? 'owned' : ''} ${!canBuy && !full ? 'disabled' : ''}`;
      btn.innerHTML = `
        <div class="buy-item-top">
          <span class="buy-item-name">[${k}] ${ab.name}</span>
          <span class="buy-item-cost">${ab.cost === 0 ? '무료' : ab.cost}</span>
        </div>
        <div class="buy-item-meta">보유: ${cur} / ${ab.maxCharges}</div>
      `;
      btn.addEventListener('click', () => g.buyAbility(k));
      abGrid.appendChild(btn);
    });
  }

  updateScoreboard(g) {
    this.el.scoreboardModal.classList.toggle('hidden', !g.scoreboardOpen);
    if (!g.scoreboardOpen) return;

    const tbody = document.getElementById('scoreboard-body');
    tbody.innerHTML = '';
    const sorted = [...g.actors].sort((a, b) => (a.team === b.team ? b.kills - a.kills : a.team === g.player.team ? -1 : 1));
    for (const a of sorted) {
      const tr = document.createElement('tr');
      tr.className = a.team === g.player.team ? 'row-ally' : 'row-enemy';
      tr.innerHTML = `
        <td>${a.name} ${a.alive ? '' : '💀'}</td>
        <td>${a.team === 'attack' ? 'ATK' : 'DEF'}</td>
        <td>${a.kills}</td>
        <td>${a.deaths}</td>
        <td>${a.credits}</td>
      `;
      tbody.appendChild(tr);
    }
  }

  showMatchEnd(g, playerWon) {
    this.el.matchEndModal.classList.remove('hidden');
    const title = document.getElementById('match-end-title');
    title.textContent = playerWon ? 'VICTORY // 승리' : 'DEFEAT // 패배';
    title.style.color = playerWon ? '#00F5D4' : '#FF4655';

    const allyScore = g.player.team === 'attack' ? g.scoreAttack : g.scoreDefend;
    const enemyScore = g.player.team === 'attack' ? g.scoreDefend : g.scoreAttack;
    document.getElementById('match-end-score').textContent = `${allyScore} : ${enemyScore}`;
    document.getElementById('match-end-stats').textContent = `KILLS ${g.player.kills} / DEATHS ${g.player.deaths}`;
  }

  updateHud(g) {
    const p = g.player;
    if (!p) return;

    const allyScore = p.team === 'attack' ? g.scoreAttack : g.scoreDefend;
    const enemyScore = p.team === 'attack' ? g.scoreDefend : g.scoreAttack;
    document.getElementById('score-ally').textContent = allyScore;
    document.getElementById('score-enemy').textContent = enemyScore;
    document.getElementById('round-label').textContent = `R${g.roundNumber} · ASCENT · ${p.team === 'attack' ? '공격' : '수비'}`;

    const timerEl = document.getElementById('round-timer');
    if (g.spike.state === 'planted') {
      timerEl.textContent = 'SPIKE';
      timerEl.classList.add('spike-active');
    } else {
      timerEl.classList.remove('spike-active');
      const sec = Math.max(0, Math.ceil(g.phaseTimer));
      const m = Math.floor(sec / 60);
      const s = sec % 60;
      timerEl.textContent = g.phase === 'BUY' ? `BUY ${sec}s` : `${m}:${s < 10 ? '0' : ''}${s}`;
    }

    const alliesTotal = g.actors.filter((a) => a.team === p.team).length;
    const enemiesTotal = g.actors.filter((a) => a.team !== p.team).length;
    const alliesAlive = g.actors.filter((a) => a.team === p.team && a.alive).length;
    const enemiesAlive = g.actors.filter((a) => a.team !== p.team && a.alive).length;
    document.getElementById('alive-ally').textContent = '●'.repeat(alliesAlive) + '○'.repeat(alliesTotal - alliesAlive);
    document.getElementById('alive-enemy').textContent = '●'.repeat(enemiesAlive) + '○'.repeat(enemiesTotal - enemiesAlive);

    document.getElementById('hud-hp').textContent = p.alive ? Math.ceil(p.hp) : 0;
    document.getElementById('hud-armor').textContent = p.alive ? Math.ceil(p.armor) : 0;
    document.getElementById('hud-credits').textContent = `${p.credits} CR`;

    const w = WEAPONS[p.weaponId];
    const skinPrefix = p.weaponId === 'knife'
      ? (p.knifeSkin === 'prime_karambit' ? '프라임 카람빗' : p.knifeSkin === 'prime_axe' ? '프라임 액스' : w.name)
      : ((p.gunSkin === 'prime' && p.weaponId !== 'bladestorm') ? `프라임 ${w.name}` : w.name);
    document.getElementById('hud-weapon').textContent = skinPrefix;

    if (w && w.magSize > 0) {
      document.getElementById('hud-ammo').textContent = p.reloadTimer > 0 ? '재장전...' : `${p.ammo} / ${p.reserve}`;
    } else {
      document.getElementById('hud-ammo').textContent = '∞';
    }

    const ag = AGENTS[p.agentId];
    ['C', 'Q', 'E'].forEach((k) => {
      const slot = document.getElementById(`ab-${k}`);
      slot.querySelector('.ab-name').textContent = ag.abilities[k].name;
      slot.querySelector('.ab-count').textContent = p.abilities[k];
      slot.classList.toggle('empty', p.abilities[k] <= 0 && !(k === 'C' && p.flowAnchor));
    });
    const ultSlot = document.getElementById('ab-X');
    ultSlot.querySelector('.ab-name').textContent = ag.abilities.X.name;
    ultSlot.querySelector('.ab-count').textContent = p.huntersFuryShots > 0 ? `${p.huntersFuryShots}발` : `${p.ultPoints}/${p.maxUltPoints}`;
    ultSlot.classList.toggle('ult-ready', p.ultPoints >= p.maxUltPoints || p.huntersFuryShots > 0);

    document.getElementById('buy-phase-hint').classList.toggle('hidden', g.phase !== 'BUY');

    const isScoped = !!(p.alive && p.isAds && w && w.hasScope);
    this.el.scopeOverlay.classList.toggle('hidden', !isScoped);

    this.el.flashOverlay.style.opacity = p.alive ? Math.min(0.95, p.flashedTimer * 0.9) : 0;
    this.el.damageOverlay.style.opacity = Math.min(0.55, g.damageFlashTimer * 2.0);

    if (g.hitmarkerTimer > 0) {
      this.el.hitmarker.classList.remove('hidden');
      this.el.hitmarker.classList.toggle('headshot', g.hitmarkerHead);
    } else {
      this.el.hitmarker.classList.add('hidden');
    }

    if (g.killBannerTimer > 0) {
      this.el.killBanner.textContent = g.killBannerText;
      this.el.killBanner.classList.toggle('prime-kill', !!g.killBannerPrime);
      this.el.killBanner.classList.remove('hidden');
    } else {
      this.el.killBanner.classList.add('hidden');
    }

    let showHint = '';
    if (p.alive && g.phase === 'COMBAT') {
      if (p.team === 'attack' && p.hasSpike && g.spike.state === 'carried' && getPlantZoneAt(p.x, p.z)) {
        showHint = '[4] 또는 [F] 길게 눌러 스파이크 설치';
      } else if (p.team === 'defend' && g.spike.state === 'planted' && Math.hypot(p.x - g.spike.x, p.z - g.spike.z) < 2.2) {
        showHint = '[4] 또는 [F] 길게 눌러 스파이크 해체';
      }
    }
    if (showHint) {
      this.el.actionHint.textContent = showHint;
      this.el.actionHint.classList.remove('hidden');
    } else {
      this.el.actionHint.classList.add('hidden');
    }

    if (g.spike.plantProgress > 0 && g.spike.state === 'carried') {
      this.el.spikeProgressWrap.classList.remove('hidden');
      this.el.spikeProgressLabel.textContent = '스파이크 설치 중...';
      this.el.spikeProgressFill.style.width = `${Math.min(100, (g.spike.plantProgress / 3.5) * 100)}%`;
    } else if (g.spike.defuseProgress > 0 && g.spike.state === 'planted') {
      this.el.spikeProgressWrap.classList.remove('hidden');
      this.el.spikeProgressLabel.textContent = g.spike.halfDefused ? '스파이크 해체 중 (절반 완료)...' : '스파이크 해체 중...';
      this.el.spikeProgressFill.style.width = `${Math.min(100, (g.spike.defuseProgress / 6.0) * 100)}%`;
    } else {
      this.el.spikeProgressWrap.classList.add('hidden');
    }

    const aliveAllies = g.actors.filter((a) => a.alive && a.team === p.team && !a.isLocalPlayer);
    this.el.spectateBanner.classList.toggle('hidden', p.alive || aliveAllies.length === 0);

    const kf = document.getElementById('killfeed');
    kf.innerHTML = '';
    for (const item of g.killfeed) {
      const div = document.createElement('div');
      div.className = 'kf-item';
      div.innerHTML = `
        <span class="${item.killerTeam === p.team ? 'kf-ally' : 'kf-enemy'}">${item.killer}</span>
        <span class="kf-weapon">${item.headshot ? '🎯 ' : ''}[${item.weapon}]</span>
        <span class="${item.victimTeam === p.team ? 'kf-ally' : 'kf-enemy'}">${item.victim}</span>
      `;
      kf.appendChild(div);
    }

    this.updateCrosshair(g, p, w, isScoped);
  }

  updateCrosshair(g, p, w, isScoped) {
    const chEl = document.getElementById('crosshair');
    if (!p.alive || isScoped || g.buyMenuOpen || g.pauseMenuOpen) {
      chEl.classList.add('hidden');
      return;
    }
    chEl.classList.remove('hidden');

    const ch = this.game.crosshair;
    let dynGap = ch.gap;
    if (ch.dynamic && w) {
      const moveErr = !p.grounded ? 22 : (p.speed > 2.2 ? (p.speed / 5.5) * 14 : 0);
      const bloomErr = (p.spreadBloom || 0) * 260;
      dynGap = Math.round(ch.gap + moveErr + bloomErr);
    }

    const top = document.getElementById('ch-top');
    const bot = document.getElementById('ch-bot');
    const left = document.getElementById('ch-left');
    const right = document.getElementById('ch-right');
    const dot = document.getElementById('ch-dot');

    [top, bot, left, right, dot].forEach((el) => (el.style.background = ch.color));

    top.style.width = `${ch.thickness}px`;
    top.style.height = `${ch.length}px`;
    top.style.transform = `translate(-50%, ${-dynGap - ch.length}px)`;

    bot.style.width = `${ch.thickness}px`;
    bot.style.height = `${ch.length}px`;
    bot.style.transform = `translate(-50%, ${dynGap}px)`;

    left.style.width = `${ch.length}px`;
    left.style.height = `${ch.thickness}px`;
    left.style.transform = `translate(${-dynGap - ch.length}px, -50%)`;

    right.style.width = `${ch.length}px`;
    right.style.height = `${ch.thickness}px`;
    right.style.transform = `translate(${dynGap}px, -50%)`;

    dot.style.width = `${ch.thickness + 1}px`;
    dot.style.height = `${ch.thickness + 1}px`;
    dot.style.display = ch.dot ? 'block' : 'none';
  }
}

if (document.readyState === 'loading') {
  window.addEventListener('DOMContentLoaded', () => new GameUI());
} else {
  new GameUI();
}

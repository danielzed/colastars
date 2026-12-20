(function () {
  'use strict';

  const STORE_KEY = 'cola-stars-v1';
  const DAYS = 14;
  // 定价规则：1★ = ¥1。界面只显示星星，默认物价按这条规则换算。
  const YUAN_PER_STAR = 1;
  const starsForYuan = yuan => Math.round(yuan / YUAN_PER_STAR);
  const APP = document.getElementById('app');
  const MODAL = document.getElementById('modal-root');
  const TOAST = document.getElementById('toast-root');
  const PARTY = document.getElementById('party-root');

  const ICON = {
    star: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 2.5 2.8 5.8 6.4.9-4.6 4.5 1.1 6.3-5.7-3-5.7 3 1.1-6.3-4.6-4.5 6.4-.9Z" fill="#ffd04f" stroke="#273469" stroke-width="1.8" stroke-linejoin="round"/></svg>`,
    gear: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 15.2A3.2 3.2 0 1 0 12 8.8a3.2 3.2 0 0 0 0 6.4Z"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1-2.8 2.8-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.6v.2h-4V21a1.7 1.7 0 0 0-1-1.6 1.7 1.7 0 0 0-1.9.3l-.1.1L4.2 17l.1-.1a1.7 1.7 0 0 0 .3-1.9A1.7 1.7 0 0 0 3 14H2.8v-4H3a1.7 1.7 0 0 0 1.6-1 1.7 1.7 0 0 0-.3-1.9L4.2 7 7 4.2l.1.1A1.7 1.7 0 0 0 9 4.6a1.7 1.7 0 0 0 1-1.6v-.2h4V3a1.7 1.7 0 0 0 1 1.6 1.7 1.7 0 0 0 1.9-.3l.1-.1L19.8 7l-.1.1a1.7 1.7 0 0 0-.3 1.9 1.7 1.7 0 0 0 1.6 1h.2v4H21a1.7 1.7 0 0 0-1.6 1Z"/></svg>`,
    home: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m3 11 9-8 9 8"/><path d="M5.5 9.5V21h13V9.5M9 21v-6h6v6"/></svg>`,
    gift: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 10h16v11H4zM3 6h18v4H3zM12 6v15"/><path d="M12 6C10.5 2 5.5 2 6 4.8 6.4 7 9 6.8 12 6Zm0 0c1.5-4 6.5-4 6-1.2-.4 2.2-3 2-6 1.2Z"/></svg>`,
    chart: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/></svg>`,
    check: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12.5 4.3 4.2L19 6.8"/></svg>`,
    plus: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>`,
    edit: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m4 20 4.3-1 10.9-11a2.6 2.6 0 0 0-3.7-3.7L4.6 15.3Z"/><path d="m14 6 4 4M4 20h16"/></svg>`,
    trash: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h16M9 3h6l1 4H8zM7 7l1 14h8l1-14M10 11v6M14 11v6"/></svg>`,
    close: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>`,
    back: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 5-7 7 7 7"/></svg>`,
    paw: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><ellipse cx="7" cy="8" rx="2.2" ry="3"/><ellipse cx="12" cy="5.6" rx="2.2" ry="3"/><ellipse cx="17" cy="8" rx="2.2" ry="3"/><path d="M7.2 15.2c0-2.3 2.2-4.2 4.8-4.2s4.8 1.9 4.8 4.2c0 2.5-2.1 3.6-4.8 3.6s-4.8-1.1-4.8-3.6Z"/></svg>`,
    crown: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m3 7 5 4 4-7 4 7 5-4-2 11H5Z" fill="#ffd04f" stroke="#273469" stroke-width="1.8" stroke-linejoin="round"/></svg>`
  };

  const ART_CHOICES = [
    'sleep', 'rope', 'teeth', 'tidy', 'read', 'water',
    'icecream', 'movie', 'park', 'plushie', 'book', 'gift'
  ];
  const ART_LABELS = {
    sleep: '睡觉', rope: '跳绳', teeth: '刷牙', tidy: '收玩具', read: '阅读', water: '喝水',
    icecream: '冰淇淋', movie: '看电影', park: '去公园', plushie: '玩偶', book: '绘本', gift: '礼物'
  };

  const defaultPets = () => ([
    { id: 'lizard', name: '小蜥蜴', art: 'lizard', target: starsForYuan(200), fed: 0, boughtAt: null },
    { id: 'cat', name: '小猫', art: 'cat', target: starsForYuan(800), fed: 0, boughtAt: null },
    { id: 'dog', name: '小狗', art: 'dog', target: starsForYuan(1200), fed: 0, boughtAt: null }
  ]);

  const defaultState = () => ({
    version: 2,
    tasks: [
      { id: 't-sleep', title: '自己睡觉', stars: 5, art: 'sleep' },
      { id: 't-rope', title: '跳绳', stars: 3, art: 'rope' },
      { id: 't-teeth', title: '自己刷牙', stars: 3, art: 'teeth' },
      { id: 't-tidy', title: '收好玩具', stars: 2, art: 'tidy' },
      { id: 't-read', title: '读绘本', stars: 4, art: 'read' },
      { id: 't-water', title: '好好喝水', stars: 2, art: 'water' }
    ],
    wishes: [
      { id: 'w-icecream', title: '冰淇淋', cost: starsForYuan(8), art: 'icecream' },
      { id: 'w-cartoon', title: '看动画', cost: starsForYuan(12), art: 'movie' },
      { id: 'w-park', title: '去游乐场', cost: starsForYuan(30), art: 'park' },
      { id: 'w-book', title: '新绘本', cost: starsForYuan(25), art: 'book' },
      { id: 'w-plushie', title: '毛绒玩偶', cost: starsForYuan(45), art: 'plushie' },
      { id: 'w-gift', title: '神秘礼物', cost: starsForYuan(60), art: 'gift' }
    ],
    pets: defaultPets(),
    logs: []
  });

  let state = loadState();
  let activeTab = 'home';
  let historyFilter = 'all';
  let showParent = false;
  let modal = null;
  let holdFrame = 0;
  let holdTimer = 0;

  function uid(prefix) {
    const rand = window.crypto && crypto.randomUUID
      ? crypto.randomUUID()
      : `${Date.now()}-${Math.random().toString(16).slice(2)}`;
    return `${prefix}-${rand}`;
  }

  function loadState() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORE_KEY));
      if (saved && Array.isArray(saved.tasks) && Array.isArray(saved.wishes) && Array.isArray(saved.logs)) {
        const bases = defaultPets();
        saved.pets = bases.map(base => {
          const old = Array.isArray(saved.pets) ? saved.pets.find(pet => pet.id === base.id) : null;
          return {
            ...base,
            target: Math.max(1, Math.round(Number(old && old.target) || base.target)),
            fed: Math.max(0, Math.round(Number(old && old.fed) || 0)),
            boughtAt: old && old.boughtAt ? old.boughtAt : null
          };
        });
        saved.version = 2;
        return saved;
      }
    } catch (error) {
      console.warn('无法读取本机数据，将使用初始状态。', error);
    }
    return defaultState();
  }

  function saveState() {
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify(state));
    } catch (error) {
      toast('本机空间不足，保存失败');
      console.warn(error);
    }
  }

  function esc(value) {
    return String(value).replace(/[&<>"']/g, char => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;'
    }[char]));
  }

  function art(key, extraClass = '') {
    const svg = window.ART && window.ART[key] ? window.ART[key] : window.ART.gift;
    return svg.replace('class="art ', `class="art ${esc(extraClass)} `);
  }

  function dateKey(date = new Date()) {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, '0');
    const d = String(date.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }

  function parseDateKey(key) {
    const [y, m, d] = key.split('-').map(Number);
    return new Date(y, m - 1, d);
  }

  function recentDays() {
    const today = new Date();
    today.setHours(12, 0, 0, 0);
    return Array.from({ length: DAYS }, (_, index) => {
      const day = new Date(today);
      day.setDate(today.getDate() - (DAYS - 1 - index));
      return dateKey(day);
    });
  }

  function weekday(key) {
    return ['日', '一', '二', '三', '四', '五', '六'][parseDateKey(key).getDay()];
  }

  function fullDayLabel(key) {
    const date = parseDateKey(key);
    const today = dateKey();
    const yesterdayDate = new Date();
    yesterdayDate.setDate(yesterdayDate.getDate() - 1);
    if (key === today) return '今天';
    if (key === dateKey(yesterdayDate)) return '昨天';
    return `${date.getMonth() + 1}月${date.getDate()}日 · 周${weekday(key)}`;
  }

  function logTimeLabel(log) {
    const key = log.date || dateKey(new Date(log.at));
    const date = parseDateKey(key);
    const time = new Date(log.at).toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit', hour12: false });
    return `${fullDayLabel(key)} ${time}`;
  }

  function totals() {
    let earned = 0;
    let spent = 0;
    for (const log of state.logs) {
      if (log.type === 'earn') earned += Number(log.amount) || 0;
      if (log.type === 'spend') spent += Number(log.amount) || 0;
    }
    return { earned, spent, balance: Math.max(0, earned - spent) };
  }

  function todayTaskLog(taskId) {
    const today = dateKey();
    return state.logs.find(log => log.type === 'earn' && log.taskId === taskId && log.date === today);
  }

  function topbar() {
    return `
      <header class="topbar">
        <button class="brand" data-action="go-home" aria-label="回到星星屋">
          <span class="brand-mark">${ICON.star}</span>
          <span><strong>小可乐的星星屋</strong><small>COLA'S STAR HOUSE</small></span>
        </button>
        <button class="icon-button" data-action="open-parent" aria-label="家长管理">${ICON.gear}</button>
      </header>`;
  }

  function bottomNav() {
    const tabs = [
      ['home', ICON.home, '星星'],
      ['shop', ICON.gift, '愿望'],
      ['history', ICON.chart, '脚印']
    ];
    return `<nav class="bottom-nav" aria-label="主要页面">${tabs.map(([id, icon, label]) => `
      <button class="nav-button ${activeTab === id ? 'active' : ''}" data-action="nav" data-tab="${id}" aria-current="${activeTab === id ? 'page' : 'false'}">
        ${icon}<span>${label}</span>
      </button>`).join('')}</nav>`;
  }

  function heroView() {
    const { earned, spent, balance } = totals();
    const now = new Date();
    return `
      <section class="hero-card" aria-label="小可乐现在有 ${balance} 颗星星">
        <div class="hero-copy">
          <span class="hero-kicker">${ICON.paw} ${now.getMonth() + 1}/${now.getDate()} · 周${weekday(dateKey(now))}</span>
          <div class="balance-line">
            <span class="balance-number">${balance}</span>
            <span class="hero-star">${ICON.star}</span>
          </div>
          <span class="balance-caption">我的小星星</span>
          <div class="hero-mini-stats"><span>攒了 ${earned}</span><span>花掉 ${spent}</span></div>
        </div>
        <div class="hero-art"><img class="elsa-photo" src="assets/elsa-frozen2.jpg" alt=""></div>
      </section>
      `;
  }

  function jarStarMarkup(type, index) {
    const isBig = type === 'big';
    const tilt = ((index * 37) % 23) - 11;
    const svg = isBig
      ? `<svg viewBox="0 0 48 48" aria-hidden="true"><path d="m24 4 5.6 11.5L42 17.3l-9.1 8.9 2.2 12.5L24 32.8l-11.1 5.9 2.2-12.5L6 17.3l12.4-1.8Z" fill="#ffc83d" stroke="#273469" stroke-width="3.2" stroke-linejoin="round"/><circle cx="19.5" cy="23" r="1.8" fill="#273469"/><circle cx="28.5" cy="23" r="1.8" fill="#273469"/><path d="M20.5 28c2.4 2.1 4.6 2.1 7 0" fill="none" stroke="#273469" stroke-width="2" stroke-linecap="round"/></svg>`
      : `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 2.5 2.8 5.8 6.4.9-4.6 4.5 1.1 6.3-5.7-3-5.7 3 1.1-6.3-4.6-4.5 6.4-.9Z" fill="#8edcff" stroke="#315b94" stroke-width="2" stroke-linejoin="round"/></svg>`;
    return `<span class="jar-star ${type}" style="--star-index:${Math.min(index, 24)};--star-tilt:${tilt}deg">${svg}</span>`;
  }

  function starJarView() {
    const { balance } = totals();
    const bigCount = Math.floor(balance / 10);
    const smallCount = balance % 10;
    const density = bigCount <= 8 ? 'sparse' : bigCount <= 20 ? 'medium' : bigCount <= 40 ? 'compact' : bigCount <= 80 ? 'dense' : 'tiny';
    const stars = [
      ...Array.from({ length: bigCount }, (_, index) => jarStarMarkup('big', index)),
      ...Array.from({ length: smallCount }, (_, index) => jarStarMarkup('small', index))
    ].join('');
    return `
      <section class="star-jar-card" aria-label="星星罐，共有 ${balance} 颗星星，相当于 ${bigCount} 颗大星星和 ${smallCount} 颗小星星">
        <div class="jar-heading">
          <div><span class="jar-kicker">${ICON.star} 星星罐</span><h2><b>${balance}</b> 颗星星</h2></div>
          <span class="jar-rule">1 大 = 10 小</span>
        </div>
        <div class="jar-layout">
          <div class="jar-breakdown">
            <div class="jar-count big-count"><span class="count-star">${jarStarMarkup('big', 0)}</span><div><b>${bigCount}</b><small>颗大星星</small></div></div>
            <div class="jar-count small-count"><span class="count-star">${jarStarMarkup('small', 0)}</span><div><b>${smallCount}</b><small>颗小星星</small></div></div>
            <div class="jar-equation">${bigCount} × 10 + ${smallCount} = ${balance}★</div>
          </div>
          <div class="jar-scene" aria-hidden="true">
            <div class="jar-lid"></div>
            <div class="jar-body">
              <div class="jar-stars ${density} ${balance === 0 ? 'is-empty' : ''}">${stars || '<span class="jar-empty">还没装星星</span>'}</div>
              <span class="jar-shine"></span>
            </div>
          </div>
        </div>
      </section>`;
  }

  function petStatus(pet) {
    if (pet.boughtAt) return '已经回家';
    if (pet.fed >= pet.target) return '可以接回家';
    const progress = pet.fed / Math.max(1, pet.target);
    if (progress >= 0.75) return '快长大了';
    if (progress >= 0.5) return '长高啦';
    if (progress >= 0.25) return '长大一点';
    return '刚遇见';
  }

  function petCard(pet) {
    const target = Math.max(1, Number(pet.target) || 1);
    const fed = Math.min(Math.max(0, Number(pet.fed) || 0), target);
    const progress = Math.min(1, fed / target);
    const ready = !pet.boughtAt && fed >= target;
    const bought = Boolean(pet.boughtAt);
    const scale = 0.76 + progress * 0.30;
    return `
      <article class="pet-card ${ready ? 'ready' : ''} ${bought ? 'bought' : ''}">
        <div class="pet-avatar">
          ${ready || bought ? `<span class="pet-crown">${ICON.crown}</span>` : ''}
          <span class="pet-pet-art" style="--pet-scale:${scale.toFixed(2)}">${art(pet.art)}</span>
        </div>
        <div class="pet-copy"><b>${esc(pet.name)}</b><small>${petStatus(pet)}</small></div>
        <div class="pet-progress-track"><div class="pet-progress-fill" style="width:${Math.round(progress * 100)}%"></div></div>
        <div class="pet-numbers"><b>${fed} / ${target}★</b><span>目标 ${target}★</span></div>
        ${bought
          ? `<button class="pet-feed-button bought-button" disabled>${ICON.check} 已回家</button>`
          : ready
            ? `<button class="pet-feed-button ready-button" data-action="open-ready" data-id="${esc(pet.id)}">去接它</button>`
            : `<button class="pet-feed-button" data-action="open-feed" data-id="${esc(pet.id)}">${ICON.star} 喂星星</button>`}
      </article>`;
  }

  function petSectionView() {
    return `
      <section class="pet-room" aria-labelledby="pet-room-title">
        <div class="pet-room-heading">
          <div><h2 id="pet-room-title">宠物成长屋</h2><p>喂星星，陪它慢慢长大</p></div>
          <span class="count-pill">${state.pets.length} 只</span>
        </div>
        <div class="pet-grid">${state.pets.map(petCard).join('')}</div>
      </section>`;
  }

  function taskCard(task) {
    return `
      <button class="task-card" data-action="toggle-task" data-id="${esc(task.id)}">
        <span class="task-art">${art(task.art)}</span>
        <span class="task-info">
          <h3>${esc(task.title)}</h3>
          <span class="reward-pill">${ICON.star} +${task.stars}</span>
        </span>
      </button>`;
  }

  function homeView() {
    const pendingTasks = state.tasks.filter(task => !todayTaskLog(task.id));
    const doneCount = state.tasks.length - pendingTasks.length;
    const tasksDone = state.tasks.length > 0 && pendingTasks.length === 0;
    return `${topbar()}${heroView()}${starJarView()}${petSectionView()}
      <section class="page-section" aria-labelledby="today-title">
        <div class="section-heading">
          <div><h2 id="today-title">今天赚星星</h2><p>每件事今天只能做一次</p></div>
          <span class="count-pill">${doneCount} / ${state.tasks.length}</span>
        </div>
        <div class="task-grid">
          ${tasksDone
            ? `<div class="empty-card complete">${art('dog')}<p>今天的星星全都赚到啦！</p></div>`
            : state.tasks.length
              ? pendingTasks.map(taskCard).join('')
              : `<div class="empty-card">${art('lizard')}<p>还没有事情可以做</p><button class="primary-button" data-action="open-parent">${ICON.plus} 添加</button></div>`}
        </div>
      </section>${bottomNav()}`;
  }

  function wishCard(wish, balance) {
    const cost = Math.max(1, Number(wish.cost) || 1);
    const affordable = balance >= cost;
    const shortfall = Math.max(0, cost - balance);
    const percent = Math.min(100, Math.round((balance / cost) * 100));
    return `
      <article class="wish-card ${affordable ? 'affordable' : ''}">
        <div class="wish-visual">${art(wish.art)}</div>
        <div class="wish-info">
          <h3>${esc(wish.title)}</h3>
          <div class="wish-progress">
            <div class="wish-progress-track"><div class="wish-progress-fill" style="width:${percent}%"></div></div>
            <div class="wish-progress-label"><span>${ICON.star} ${cost}</span><span>${affordable ? '可以兑换' : `还差 ${shortfall}`}</span></div>
          </div>
        </div>
        <button class="primary-button" data-action="ask-redeem" data-id="${esc(wish.id)}" ${affordable ? '' : 'disabled'}>
          ${ICON.star} ${affordable ? '兑换' : '再攒攒'}
        </button>
      </article>`;
  }

  function shopView() {
    const { balance } = totals();
    return `${topbar()}
      <div class="section-heading">
        <div><h1>愿望小铺</h1><p>每一颗星星都有用处</p></div>
      </div>
      <div class="wallet-strip">
        <span class="wallet-star">${ICON.star}</span>
        <b>${balance} 颗</b>
        <span>现在可以用</span>
      </div>
      <section class="page-section" aria-label="可以兑换的愿望">
        <div class="wish-grid">
          ${state.wishes.length ? state.wishes.map(wish => wishCard(wish, balance)).join('') : `
            <div class="empty-card">${art('gift')}<p>还没有想要的奖励</p><button class="primary-button" data-action="open-parent">${ICON.plus} 添加</button></div>`}
        </div>
      </section>${bottomNav()}`;
  }

  function historyData() {
    const days = recentDays();
    const start = days[0];
    const end = days[days.length - 1];
    const logs = state.logs
      .filter(log => log.date >= start && log.date <= end)
      .sort((a, b) => new Date(b.at) - new Date(a.at));
    const map = new Map(days.map(day => [day, { earn: 0, spend: 0 }]));
    for (const log of logs) {
      if (!map.has(log.date)) continue;
      const row = map.get(log.date);
      if (log.type === 'earn') row.earn += Number(log.amount) || 0;
      if (log.type === 'spend') row.spend += Number(log.amount) || 0;
    }
    return { days, logs, map };
  }

  function chartView(data) {
    const max = Math.max(1, ...Array.from(data.map.values()).flatMap(row => [row.earn, row.spend]));
    const barHeight = value => value ? Math.max(7, Math.round((value / max) * 138)) : 4;
    const today = dateKey();
    return `
      <div class="chart-scroll" id="chart-scroll" tabindex="0" aria-label="最近十四天星星图表，可左右滑动">
        <div class="fortnight-chart">
          ${data.days.map(day => {
            const row = data.map.get(day);
            const date = parseDateKey(day);
            return `
              <div class="day-column ${day === today ? 'today' : ''}" aria-label="${fullDayLabel(day)}，攒 ${row.earn}，花 ${row.spend}">
                <div class="bars-wrap">
                  <div class="bar-hole earn"><span class="bar-value">${row.earn || ''}</span><i class="bar-fill" style="height:${barHeight(row.earn)}px"></i></div>
                  <div class="bar-hole spend"><span class="bar-value">${row.spend || ''}</span><i class="bar-fill" style="height:${barHeight(row.spend)}px"></i></div>
                </div>
                <span class="day-label"><b>${date.getMonth() + 1}/${date.getDate()}</b>周${weekday(day)}</span>
              </div>`;
          }).join('')}
        </div>
      </div>`;
  }

  function ledgerView(logs) {
    const filtered = logs.filter(log => historyFilter === 'all' || log.type === historyFilter);
    if (!filtered.length) return `<div class="ledger-empty">这里还没有脚印</div>`;
    return `<div class="ledger-list">${filtered.slice(0, 80).map(log => `
      <div class="ledger-row">
        <span class="ledger-art">${art(log.art || (log.type === 'earn' ? 'read' : 'gift'))}</span>
        <span class="ledger-copy"><b>${esc(log.title)}</b><span>${esc(logTimeLabel(log))}</span></span>
        <span class="ledger-amount ${log.type}">${log.type === 'earn' ? '+' : '−'}${log.amount} ★</span>
      </div>`).join('')}</div>`;
  }

  function historyView() {
    const data = historyData();
    return `${topbar()}
      <div class="section-heading">
        <div><h1>最近 14 天</h1><p>每颗星星都算数</p></div>
      </div>
      <div class="history-layout">
        <section class="panel" aria-labelledby="chart-title">
          <div class="panel-title">
            <h2 id="chart-title">星星足迹</h2>
            <div class="chart-legend"><span class="legend-item"><i class="legend-dot earn"></i>攒</span><span class="legend-item"><i class="legend-dot spend"></i>花</span></div>
          </div>
          ${chartView(data)}
          ${data.logs.length ? '' : `<div class="chart-empty">${art('lizard')}<span>完成第一件小事，这里就会亮起来</span></div>`}
        </section>
        <section class="panel" aria-labelledby="ledger-title">
          <div class="panel-title">
            <h2 id="ledger-title">星星账本</h2>
            <div class="filter-tabs" role="tablist" aria-label="记录筛选">
              ${[['all', '全部'], ['earn', '攒'], ['spend', '花']].map(([key, label]) => `
                <button class="filter-tab ${historyFilter === key ? 'active' : ''}" data-action="filter-history" data-filter="${key}" role="tab" aria-selected="${historyFilter === key}">${label}</button>`).join('')}
            </div>
          </div>
          ${ledgerView(data.logs)}
        </section>
      </div>${bottomNav()}`;
  }

  function manageRow(item, kind) {
    const amount = kind === 'task' ? `+${item.stars}★` : `${item.cost}★`;
    return `
      <div class="manage-row">
        <span>${art(item.art)}</span>
        <span class="manage-copy"><b>${esc(item.title)}</b><span>${amount}</span></span>
        <button class="mini-action" data-action="edit-item" data-kind="${kind}" data-id="${esc(item.id)}" aria-label="编辑${esc(item.title)}">${ICON.edit}</button>
        <button class="mini-action danger" data-action="ask-delete" data-kind="${kind}" data-id="${esc(item.id)}" aria-label="删除${esc(item.title)}">${ICON.trash}</button>
      </div>`;
  }

  function petManageRow(pet) {
    const ready = !pet.boughtAt && pet.fed >= pet.target;
    return `
      <div class="manage-row">
        <span>${art(pet.art)}</span>
        <span class="manage-copy"><b>${esc(pet.name)}</b><span>${pet.fed}/${pet.target}★ · ${petStatus(pet)}</span></span>
        ${ready ? `<button class="small-text-action" data-action="ask-buy-pet" data-id="${esc(pet.id)}">接回家</button>` : ''}
        ${pet.boughtAt ? '<span class="manage-badge">已回家</span>' : ''}
        <button class="mini-action" data-action="edit-pet" data-id="${esc(pet.id)}" aria-label="修改${esc(pet.name)}目标">${ICON.edit}</button>
      </div>`;
  }

  function parentView() {
    return `
      <div class="parent-screen">
        <header class="parent-header">
          <button class="icon-button back-button" data-action="close-parent" aria-label="返回小可乐的星星屋">${ICON.back}</button>
          <div><h1>家长管理</h1><p>设定事情、奖励和星星目标</p></div>
        </header>
        <section class="panel manage-panel">
          <div class="panel-title"><h2>赚星星</h2><button class="primary-button" data-action="add-item" data-kind="task">${ICON.plus} 添加</button></div>
          <div class="manage-list">${state.tasks.length ? state.tasks.map(item => manageRow(item, 'task')).join('') : '<div class="ledger-empty">还没有事情</div>'}</div>
        </section>
        <section class="panel manage-panel">
          <div class="panel-title"><h2>花星星</h2><button class="primary-button" data-action="add-item" data-kind="wish">${ICON.plus} 添加</button></div>
          <div class="manage-list">${state.wishes.length ? state.wishes.map(item => manageRow(item, 'wish')).join('') : '<div class="ledger-empty">还没有愿望</div>'}</div>
        </section>
        <section class="panel manage-panel">
          <div class="panel-title"><h2>宠物目标</h2></div>
          <p class="panel-note">喂养的星星会进入成长进度；达到目标后，由家长接回家。</p>
          <div class="manage-list">${state.pets.map(petManageRow).join('')}</div>
        </section>
        <section class="panel">
          <div class="panel-title"><h2>本机数据</h2></div>
          <p style="margin:0;color:var(--ink-soft);font-size:13px;line-height:1.6">记录只保存在这台设备上。</p>
          <div class="data-actions">
            <button class="soft-button" data-action="ask-reset-logs">清空记录</button>
            <button class="soft-button" data-action="ask-reset-all">恢复默认</button>
          </div>
        </section>
      </div>`;
  }

  function render() {
    if (showParent) {
      APP.innerHTML = parentView();
    } else {
      APP.innerHTML = activeTab === 'shop' ? shopView() : activeTab === 'history' ? historyView() : homeView();
    }
    renderModal();
    const chart = document.getElementById('chart-scroll');
    if (chart) {
      chart.scrollLeft = chart.scrollWidth;
      requestAnimationFrame(() => { chart.scrollLeft = chart.scrollWidth; });
    }
  }

  function itemModalMarkup() {
    const isTask = modal.kind === 'task';
    const noun = isTask ? '事情' : '愿望';
    return `
      <div class="modal-backdrop" data-backdrop="true">
        <form class="modal-card" id="item-form" novalidate>
          <div class="modal-head"><h2>${modal.id ? '改一改' : '添一个'}${noun}</h2><button class="modal-close" type="button" data-action="close-modal" aria-label="关闭">${ICON.close}</button></div>
          <label class="field-label" for="item-title">名字</label>
          <input class="text-input" id="item-title" name="title" type="text" maxlength="12" autocomplete="off" placeholder="${isTask ? '例如：自己穿衣' : '例如：吃蛋糕'}" value="${esc(modal.title || '')}">
          <span class="field-label">选一张图</span>
          <input type="hidden" name="art" value="${esc(modal.art)}">
          <div class="art-picker">
            ${ART_CHOICES.map(key => `<button class="art-option ${modal.art === key ? 'selected' : ''}" type="button" data-action="choose-art" data-art="${key}" aria-label="${ART_LABELS[key]}" aria-pressed="${modal.art === key}">${art(key)}</button>`).join('')}
          </div>
          <label class="field-label" for="item-value">${isTask ? '可以得到几颗星星' : '需要几颗星星'}</label>
          <div class="stepper">
            <button type="button" data-action="step-value" data-step="-1" aria-label="减少">−</button>
            <input id="item-value" name="value" type="number" min="1" max="10000" inputmode="numeric" value="${Number(modal.value) || 1}">
            <span>颗星星</span>
            <button type="button" data-action="step-value" data-step="1" aria-label="增加">+</button>
          </div>
          <div class="modal-actions">
            <button class="soft-button" type="button" data-action="close-modal">取消</button>
            <button class="primary-button" type="submit">${ICON.check} 保存</button>
          </div>
        </form>
      </div>`;
  }

  function petTargetModalMarkup() {
    const pet = state.pets.find(item => item.id === modal.id);
    if (!pet) return '';
    return `
      <div class="modal-backdrop" data-backdrop="true">
        <form class="modal-card" id="pet-target-form" novalidate>
          <div class="modal-head"><h2>${esc(pet.name)}的目标</h2><button class="modal-close" type="button" data-action="close-modal" aria-label="关闭">${ICON.close}</button></div>
          <div class="pet-target-preview">${art(pet.art)}</div>
          <label class="field-label" for="pet-target-value">准备攒多少颗星星接它回家？</label>
          <div class="stepper">
            <button type="button" data-action="step-target" data-step="-50" aria-label="减少五十">−</button>
            <input id="pet-target-value" name="value" type="number" min="1" max="10000" inputmode="numeric" value="${pet.target}">
            <span>颗星星</span>
            <button type="button" data-action="step-target" data-step="50" aria-label="增加五十">+</button>
          </div>
          <div class="modal-actions">
            <button class="soft-button" type="button" data-action="close-modal">取消</button>
            <button class="primary-button" type="submit">${ICON.check} 保存</button>
          </div>
        </form>
      </div>`;
  }

  function feedModalMarkup() {
    const pet = state.pets.find(item => item.id === modal.id);
    if (!pet) return '';
    const remaining = Math.max(0, pet.target - pet.fed);
    const available = Math.min(remaining, totals().balance);
    const amounts = [...new Set([1, 5, 10, 20, remaining].filter(amount => amount >= 1 && amount <= available))].sort((a, b) => a - b);
    const percent = Math.min(100, Math.round((pet.fed / Math.max(1, pet.target)) * 100));
    return `
      <div class="modal-backdrop" data-backdrop="true">
        <div class="modal-card feed-card" role="dialog" aria-modal="true" aria-labelledby="feed-title">
          <div class="modal-head"><h2 id="feed-title">喂${esc(pet.name)}吃星星</h2><button class="modal-close" data-action="close-modal" aria-label="关闭">${ICON.close}</button></div>
          <div class="feed-hero">
            <div class="feed-pet-art">${art(pet.art)}</div>
            <div class="feed-copy"><b>${pet.fed} / ${pet.target}★</b><span>还差 ${remaining}★</span></div>
          </div>
          <div class="pet-progress-track feed-progress"><div class="pet-progress-fill" style="width:${percent}%"></div></div>
          ${amounts.length ? `
            <p class="field-label">选一份星星喂给它</p>
            <div class="feed-options">
              ${amounts.map(amount => `
                <button class="feed-option" data-action="feed-pet" data-id="${esc(pet.id)}" data-amount="${amount}">
                  <span>${ICON.star} ${amount}★</span>
                </button>`).join('')}
            </div>` : `<div class="feed-empty">${art('lizard')}<span>星星还不够，先去完成今天的小事吧</span></div>`}
          <button class="soft-button feed-cancel" data-action="close-modal">${amounts.length ? '先不喂' : '知道啦'}</button>
        </div>
      </div>`;
  }

  function confirmModalMarkup() {
    return `
      <div class="modal-backdrop" data-backdrop="true">
        <div class="modal-card confirm-card" role="dialog" aria-modal="true" aria-labelledby="confirm-title">
          <div class="confirm-art">${art(modal.art || 'gift')}</div>
          <h2 id="confirm-title">${esc(modal.title)}</h2>
          <p>${esc(modal.message || '')}</p>
          ${modal.price ? `<div class="confirm-price">${ICON.star} ${modal.price}</div>` : ''}
          <div class="modal-actions">
            <button class="soft-button" data-action="close-modal">再想想</button>
            <button class="${modal.danger ? 'danger-button' : 'primary-button'}" data-action="confirm-modal">${esc(modal.confirmLabel || '确定')}</button>
          </div>
        </div>
      </div>`;
  }

  function gateModalMarkup() {
    return `
      <div class="modal-backdrop" data-backdrop="true">
        <div class="gate-card" role="dialog" aria-modal="true" aria-labelledby="gate-title">
          <div class="gate-art">${art('lizard')}</div>
          <h2 id="gate-title">家长来一下</h2>
          <p>长按小爪子 2 秒</p>
          <button class="hold-button" id="hold-button" type="button" aria-label="长按进入家长管理">
            <span class="hold-progress"></span>${ICON.paw}
          </button>
          <button class="gate-close" data-action="close-modal">返回星星屋</button>
        </div>
      </div>`;
  }

  function renderModal() {
    clearHold();
    if (!modal) {
      MODAL.innerHTML = '';
      return;
    }
    if (modal.type === 'item') MODAL.innerHTML = itemModalMarkup();
    if (modal.type === 'confirm') MODAL.innerHTML = confirmModalMarkup();
    if (modal.type === 'pet-target') MODAL.innerHTML = petTargetModalMarkup();
    if (modal.type === 'feed') MODAL.innerHTML = feedModalMarkup();
    if (modal.type === 'gate') {
      MODAL.innerHTML = gateModalMarkup();
      setupHoldButton();
    }
    if (modal.type === 'item') {
      requestAnimationFrame(() => {
        const input = document.getElementById('item-title');
        if (input && !modal.id) input.focus({ preventScroll: true });
      });
    }
  }

  function clearHold() {
    cancelAnimationFrame(holdFrame);
    clearTimeout(holdTimer);
    holdFrame = 0;
    holdTimer = 0;
  }

  function setupHoldButton() {
    const button = document.getElementById('hold-button');
    if (!button) return;
    let start = 0;
    let active = false;
    const finish = () => {
      if (!active) return;
      active = false;
      clearHold();
      modal = null;
      showParent = true;
      activeTab = 'home';
      render();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    const stop = () => {
      active = false;
      clearHold();
      button.style.setProperty('--hold', '0');
    };
    const startHold = event => {
      if (event.type === 'keydown' && ![' ', 'Enter'].includes(event.key)) return;
      if (event.type === 'pointerdown' && event.button !== 0) return;
      event.preventDefault();
      if (active) return;
      active = true;
      start = performance.now();
      if (button.setPointerCapture && event.pointerId !== undefined) {
        try { button.setPointerCapture(event.pointerId); } catch (error) { /* 合成事件没有真实指针 */ }
      }
      holdTimer = setTimeout(finish, 1800);
      const tick = now => {
        if (!active) return;
        const percent = Math.min(100, ((now - start) / 1800) * 100);
        button.style.setProperty('--hold', String(percent));
        if (percent >= 100) finish();
        else holdFrame = requestAnimationFrame(tick);
      };
      holdFrame = requestAnimationFrame(tick);
    };
    button.addEventListener('pointerdown', startHold);
    button.addEventListener('pointerup', stop);
    button.addEventListener('pointercancel', stop);
    button.addEventListener('lostpointercapture', stop);
    button.addEventListener('keydown', startHold);
    button.addEventListener('keyup', stop);
    button.addEventListener('contextmenu', event => event.preventDefault());
  }

  function closeModal() {
    modal = null;
    renderModal();
  }

  function toast(message) {
    TOAST.innerHTML = `<div class="toast">${ICON.star}<span>${esc(message)}</span></div>`;
    clearTimeout(toast.timer);
    toast.timer = setTimeout(() => {
      const node = TOAST.firstElementChild;
      if (!node) return;
      node.classList.add('leaving');
      setTimeout(() => { TOAST.innerHTML = ''; }, 260);
    }, 1800);
  }

  function celebrate(big = false) {
    const colors = ['#ffd04f', '#78cfff', '#ff7fa4', '#6c63e8', '#59c9aa', '#b8a8ff'];
    const count = big ? 34 : 16;
    for (let index = 0; index < count; index += 1) {
      const piece = document.createElement('i');
      const angle = (Math.PI * 2 * index) / count + Math.random() * 0.3;
      const distance = (big ? 180 : 100) + Math.random() * (big ? 230 : 120);
      piece.className = `confetti ${index % 4 === 0 ? 'star' : ''}`;
      piece.style.setProperty('--dx', `${Math.cos(angle) * distance}px`);
      piece.style.setProperty('--dy', `${Math.sin(angle) * distance - (big ? 50 : 15)}px`);
      piece.style.setProperty('--rot', `${Math.round((Math.random() - 0.5) * 540)}deg`);
      piece.style.background = colors[index % colors.length];
      piece.style.animationDelay = `${Math.random() * 0.12}s`;
      if (index % 4 === 0) piece.innerHTML = ICON.star;
      PARTY.appendChild(piece);
      setTimeout(() => piece.remove(), 1250);
    }
  }

  function toggleTask(id) {
    const task = state.tasks.find(item => item.id === id);
    if (!task) return;
    if (todayTaskLog(id)) return;
    const now = new Date();
    state.logs.push({
      id: uid('log'), type: 'earn', taskId: task.id, title: task.title, art: task.art,
      amount: Number(task.stars), date: dateKey(now), at: now.toISOString()
    });
    saveState();
    render();
    celebrate(false);
    const allDone = state.tasks.length > 0 && state.tasks.every(item => todayTaskLog(item.id));
    toast(allDone ? '今天的星星全亮啦！' : `+${task.stars} 颗星星！`);
  }

  function askRedeem(id) {
    const wish = state.wishes.find(item => item.id === id);
    if (!wish) return;
    const { balance } = totals();
    if (balance < wish.cost) return;
    modal = {
      type: 'confirm', confirmAction: 'redeem', payload: { id },
      title: `换「${wish.title}」吗？`,
      message: `用掉后还剩 ${balance - wish.cost} 颗星星`,
      price: wish.cost, art: wish.art, confirmLabel: '兑换'
    };
    renderModal();
  }

  function redeem(id) {
    const wish = state.wishes.find(item => item.id === id);
    if (!wish || totals().balance < wish.cost) {
      closeModal();
      toast('星星还不够');
      return;
    }
    const now = new Date();
    state.logs.push({
      id: uid('log'), type: 'spend', wishId: wish.id, title: wish.title, art: wish.art,
      amount: Number(wish.cost), date: dateKey(now), at: now.toISOString()
    });
    saveState();
    modal = null;
    render();
    celebrate(true);
    toast(`兑换成功：${wish.title}`);
  }

  function openFeed(id) {
    const pet = state.pets.find(item => item.id === id);
    if (!pet || pet.boughtAt) return;
    if (pet.fed >= pet.target) {
      openReadyPet(id);
      return;
    }
    modal = { type: 'feed', id };
    renderModal();
  }

  function openReadyPet(id) {
    const pet = state.pets.find(item => item.id === id);
    if (!pet) return;
    modal = {
      type: 'confirm', confirmAction: 'close',
      title: `${pet.name}攒够啦！`,
      message: `已经攒够 ${pet.target}★，和爸爸妈妈一起去接它回家吧！`,
      art: pet.art, confirmLabel: '好呀'
    };
    renderModal();
  }

  function feedPet(id, rawAmount) {
    const pet = state.pets.find(item => item.id === id);
    if (!pet || pet.boughtAt) return;
    const remaining = Math.max(0, pet.target - pet.fed);
    const amount = Math.min(remaining, totals().balance, Math.max(0, Math.round(Number(rawAmount) || 0)));
    if (amount < 1) {
      closeModal();
      toast('星星还不够');
      return;
    }
    pet.fed += amount;
    const now = new Date();
    state.logs.push({
      id: uid('log'), type: 'spend', category: 'pet', petId: pet.id,
      title: `喂${pet.name}`, art: pet.art, amount,
      date: dateKey(now), at: now.toISOString()
    });
    saveState();
    modal = null;
    render();
    const ready = pet.fed >= pet.target;
    celebrate(ready);
    toast(ready ? `${pet.name}的星星攒够啦！` : `${pet.name}长大啦：+${amount}★`);
  }

  function openPetTarget(id) {
    if (!state.pets.some(pet => pet.id === id)) return;
    modal = { type: 'pet-target', id };
    renderModal();
  }

  function savePetTarget(form) {
    const pet = state.pets.find(item => item.id === modal.id);
    const value = Math.round(Number(form.elements.value.value));
    if (!pet) return closeModal();
    if (!Number.isFinite(value) || value < 1 || value > 10000) {
      form.elements.value.focus();
      toast('目标要是 1 到 10000');
      return;
    }
    pet.target = value;
    saveState();
    modal = null;
    render();
    toast(`${pet.name}的目标已更新`);
  }

  function askBuyPet(id) {
    const pet = state.pets.find(item => item.id === id);
    if (!pet || pet.boughtAt || pet.fed < pet.target) return;
    modal = {
      type: 'confirm', confirmAction: 'buy-pet', payload: { id },
      title: `把${pet.name}接回家？`, message: `已经攒够 ${pet.target}★`,
      art: pet.art, confirmLabel: '接回家'
    };
    renderModal();
  }

  function openItemModal(kind, id = null) {
    const list = kind === 'task' ? state.tasks : state.wishes;
    const item = id ? list.find(entry => entry.id === id) : null;
    modal = {
      type: 'item', kind, id,
      title: item ? item.title : '',
      art: item ? item.art : kind === 'task' ? 'sleep' : 'gift',
      value: item ? (kind === 'task' ? item.stars : item.cost) : kind === 'task' ? 3 : 20
    };
    renderModal();
  }

  function saveItemForm(form) {
    const title = form.elements.title.value.trim();
    const artKey = form.elements.art.value;
    const value = Math.round(Number(form.elements.value.value));
    if (!title) {
      form.elements.title.focus();
      toast('先写个名字');
      return;
    }
    if (!Number.isFinite(value) || value < 1 || value > 10000) {
      form.elements.value.focus();
      toast('星星数量要是 1 到 10000');
      return;
    }
    const list = modal.kind === 'task' ? state.tasks : state.wishes;
    if (modal.id) {
      const item = list.find(entry => entry.id === modal.id);
      if (item) {
        item.title = title;
        item.art = artKey;
        if (modal.kind === 'task') item.stars = value;
        else item.cost = value;
      }
    } else if (modal.kind === 'task') {
      list.push({ id: uid('task'), title, stars: value, art: artKey });
    } else {
      list.push({ id: uid('wish'), title, cost: value, art: artKey });
    }
    saveState();
    modal = null;
    render();
    toast('已经保存');
  }

  function askDelete(kind, id) {
    const list = kind === 'task' ? state.tasks : state.wishes;
    const item = list.find(entry => entry.id === id);
    if (!item) return;
    modal = {
      type: 'confirm', confirmAction: 'delete', payload: { kind, id }, danger: true,
      title: `删掉「${item.title}」？`, message: '以前的星星记录会保留', art: item.art, confirmLabel: '删除'
    };
    renderModal();
  }

  function confirmAction() {
    if (!modal || modal.type !== 'confirm') return;
    const action = modal.confirmAction;
    if (action === 'close') {
      closeModal();
      return;
    }
    if (action === 'redeem') redeem(modal.payload.id);
    if (action === 'buy-pet') {
      const pet = state.pets.find(item => item.id === modal.payload.id);
      if (pet && !pet.boughtAt && pet.fed >= pet.target) {
        pet.boughtAt = new Date().toISOString();
        saveState();
      }
      modal = null;
      render();
      celebrate(true);
      if (pet) toast(`${pet.name}回家啦！`);
    }
    if (action === 'delete') {
      const { kind, id } = modal.payload;
      if (kind === 'task') state.tasks = state.tasks.filter(item => item.id !== id);
      else state.wishes = state.wishes.filter(item => item.id !== id);
      saveState();
      modal = null;
      render();
      toast('已经删除');
    }
    if (action === 'reset-logs') {
      state.logs = [];
      state.pets.forEach(pet => { pet.fed = 0; pet.boughtAt = null; });
      saveState();
      modal = null;
      showParent = false;
      activeTab = 'home';
      render();
      window.scrollTo({ top: 0 });
      toast('星星记录已清空');
    }
    if (action === 'reset-all') {
      state = defaultState();
      saveState();
      modal = null;
      render();
      toast('已恢复默认内容');
    }
  }

  document.addEventListener('click', event => {
    if (event.target.matches && event.target.matches('[data-backdrop="true"]')) {
      closeModal();
      return;
    }
    const button = event.target.closest('[data-action]');
    if (!button) return;
    const action = button.dataset.action;

    if (action === 'nav') {
      activeTab = button.dataset.tab;
      render();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    if (action === 'go-home') {
      showParent = false;
      activeTab = 'home';
      render();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    if (action === 'open-parent' && !showParent) {
      modal = { type: 'gate' };
      renderModal();
    }
    if (action === 'close-parent') {
      showParent = false;
      activeTab = 'home';
      render();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    if (action === 'toggle-task') toggleTask(button.dataset.id);
    if (action === 'ask-redeem') askRedeem(button.dataset.id);
    if (action === 'open-feed') openFeed(button.dataset.id);
    if (action === 'open-ready') openReadyPet(button.dataset.id);
    if (action === 'feed-pet') feedPet(button.dataset.id, button.dataset.amount);
    if (action === 'edit-pet') openPetTarget(button.dataset.id);
    if (action === 'ask-buy-pet') askBuyPet(button.dataset.id);
    if (action === 'filter-history') {
      historyFilter = button.dataset.filter;
      render();
    }
    if (action === 'close-modal') closeModal();
    if (action === 'confirm-modal') confirmAction();
    if (action === 'add-item') openItemModal(button.dataset.kind);
    if (action === 'edit-item') openItemModal(button.dataset.kind, button.dataset.id);
    if (action === 'ask-delete') askDelete(button.dataset.kind, button.dataset.id);
    if (action === 'choose-art') {
      modal.art = button.dataset.art;
      MODAL.querySelectorAll('.art-option').forEach(option => {
        const selected = option === button;
        option.classList.toggle('selected', selected);
        option.setAttribute('aria-pressed', String(selected));
      });
      const hidden = MODAL.querySelector('input[name="art"]');
      if (hidden) hidden.value = modal.art;
    }
    if (action === 'step-value') {
      const input = document.getElementById('item-value');
      const next = Math.min(10000, Math.max(1, (Number(input.value) || 1) + Number(button.dataset.step)));
      input.value = String(next);
      modal.value = next;
    }
    if (action === 'step-target') {
      const input = document.getElementById('pet-target-value');
      const next = Math.min(10000, Math.max(1, (Number(input.value) || 1) + Number(button.dataset.step)));
      input.value = String(next);
    }
    if (action === 'ask-reset-logs') {
      modal = {
        type: 'confirm', confirmAction: 'reset-logs', danger: true, title: '清空全部记录？',
        message: '星星和宠物成长会回到开始，事情和愿望会保留', art: 'sleep', confirmLabel: '清空'
      };
      renderModal();
    }
    if (action === 'ask-reset-all') {
      modal = {
        type: 'confirm', confirmAction: 'reset-all', danger: true, title: '恢复默认内容？',
        message: '事情、愿望和记录都会重新开始', art: 'gift', confirmLabel: '恢复'
      };
      renderModal();
    }
  });

  document.addEventListener('submit', event => {
    if (event.target.id === 'item-form') {
      event.preventDefault();
      saveItemForm(event.target);
    }
    if (event.target.id === 'pet-target-form') {
      event.preventDefault();
      savePetTarget(event.target);
    }
  });

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && modal) closeModal();
  });

  // 安卓/卓易通系统返回键：先关弹窗，再回星星屋；已经在首页时交还系统退出。
  window.colaHandleBack = function () {
    if (modal) {
      closeModal();
      return true;
    }
    if (showParent) {
      showParent = false;
      activeTab = 'home';
      render();
      window.scrollTo({ top: 0 });
      return true;
    }
    if (activeTab !== 'home') {
      activeTab = 'home';
      render();
      window.scrollTo({ top: 0 });
      return true;
    }
    return false;
  };

  render();

  if ('serviceWorker' in navigator && ['http:', 'https:'].includes(location.protocol)) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(error => console.warn('离线缓存未启用', error));
    });
  }
})();

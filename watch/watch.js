(function () {
  'use strict';

  const DATA = {
    balance: 23,
    tasks: [
      { title: '自己睡觉', stars: 5, art: 'sleep', done: true },
      { title: '跳绳', stars: 3, art: 'rope', done: true },
      { title: '自己刷牙', stars: 3, art: 'teeth', done: false },
      { title: '收好玩具', stars: 2, art: 'tidy', done: false }
    ],
    pets: [
      { name: '小蜥蜴', art: 'lizard', fed: 60, target: 200 },
      { name: '小猫', art: 'cat', fed: 130, target: 800 },
      { name: '小狗', art: 'dog', fed: 20, target: 1200 }
    ],
    wishes: [
      { title: '冰淇淋', cost: 8, art: 'icecream' },
      { title: '看动画', cost: 12, art: 'movie' },
      { title: '去游乐场', cost: 30, art: 'park' }
    ]
  };

  const STAR = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 2.5 2.8 5.8 6.4.9-4.6 4.5 1.1 6.3-5.7-3-5.7 3 1.1-6.3-4.6-4.5 6.4-.9Z" fill="currentColor" stroke="#273469" stroke-width="1.8" stroke-linejoin="round"/></svg>`;
  const ICONS = {
    jar: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 5h12l-1 13.5c-.1 1-1 1.5-2 1.5H9c-1 0-1.9-.5-2-1.5Z"/><path d="M9 5V3h6v2M6 11h12"/></svg>`,
    day: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 6h16M4 10h16M9 14v6M15 14v6M4 10v10h16V10"/></svg>`,
    pet: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><ellipse cx="7" cy="8" rx="2.2" ry="3"/><ellipse cx="12" cy="5.6" rx="2.2" ry="3"/><ellipse cx="17" cy="8" rx="2.2" ry="3"/><path d="M7.2 15.2c0-2.3 2.2-4.2 4.8-4.2s4.8 1.9 4.8 4.2c0 2.5-2.1 3.6-4.8 3.6s-4.8-1.1-4.8-3.6Z"/></svg>`,
    wish: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 10h16v11H4zM3 6h18v4H3zM12 6v15"/><path d="M12 6C10.5 2 5.5 2 6 4.8 6.4 7 9 6.8 12 6Zm0 0c1.5-4 6.5-4 6-1.2-.4 2.2-3 2-6 1.2Z"/></svg>`
  };

  const screen = document.getElementById('watch-screen');
  const nav = document.getElementById('watch-nav');
  let activeView = 'jar';

  function art(key) {
    const svg = window.ART && window.ART[key] ? window.ART[key] : window.ART.gift;
    return svg.replace('class="art ', 'class="art watch-art ');
  }

  function jarStar(type, index) {
    const fill = type === 'big' ? '#ffc83d' : '#8edcff';
    const stroke = type === 'big' ? '#273469' : '#315b94';
    return `<span class="watch-jar-star ${type}" style="--i:${index}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 2.5 2.8 5.8 6.4.9-4.6 4.5 1.1 6.3-5.7-3-5.7 3 1.1-6.3-4.6-4.5 6.4-.9Z" fill="${fill}" stroke="${stroke}" stroke-width="1.8" stroke-linejoin="round"/></svg></span>`;
  }

  function jarView() {
    const bigCount = Math.floor(DATA.balance / 10);
    const smallCount = DATA.balance % 10;
    const stars = [
      ...Array.from({ length: bigCount }, (_, i) => jarStar('big', i)),
      ...Array.from({ length: smallCount }, (_, i) => jarStar('small', i))
    ].join('');
    return `
      <div class="view view-jar">
        <div class="view-title">我的星星</div>
        <div class="jar-total"><b>${DATA.balance}</b><span>颗星星</span></div>
        <div class="watch-jar">
          <div class="watch-jar-body">${stars}<i class="watch-jar-shine"></i></div>
          <div class="watch-jar-lid"></div>
        </div>
        <div class="jar-chips">
          <span><b>${bigCount}</b> 颗大的</span>
          <span><b>${smallCount}</b> 颗小的</span>
        </div>
        <div class="jar-rule">10 颗小的 = 1 颗大的</div>
      </div>`;
  }

  function dayView() {
    const done = DATA.tasks.filter(task => task.done).length;
    return `
      <div class="view view-day">
        <div class="view-title">今天 <em>${done} / ${DATA.tasks.length}</em></div>
        <div class="day-list">
          ${DATA.tasks.map(task => `
            <div class="day-item ${task.done ? 'done' : ''}">
              <span class="day-art">${art(task.art)}</span>
              <span class="day-copy"><b>${task.title}</b><small>+${task.stars}★</small></span>
              <span class="day-state">${task.done ? `<i>${STAR}</i> 完成` : `+${task.stars}★`}</span>
            </div>`).join('')}
        </div>
      </div>`;
  }

  function petView() {
    return `
      <div class="view view-pet">
        <div class="view-title">宠物</div>
        <div class="watch-pet-grid">
          ${DATA.pets.map(pet => `
            <div class="watch-pet-card">
              <span class="watch-pet-art">${art(pet.art)}</span>
              <b>${pet.name}</b>
              <div class="watch-pet-track"><i style="width:${Math.min(100, Math.round(pet.fed / pet.target * 100))}%"></i></div>
              <small>${pet.fed}/${pet.target}★</small>
            </div>`).join('')}
        </div>
      </div>`;
  }

  function wishView() {
    return `
      <div class="view view-wish">
        <div class="view-title">愿望</div>
        <div class="wish-list">
          ${DATA.wishes.map(wish => {
            const can = DATA.balance >= wish.cost;
            return `
              <div class="wish-item ${can ? 'can' : ''}">
                <span class="wish-art">${art(wish.art)}</span>
                <span class="wish-copy"><b>${wish.title}</b><small>${wish.cost}★</small></span>
                <span class="wish-state">${can ? '可以换' : '还差'}</span>
              </div>`;
          }).join('')}
        </div>
      </div>`;
  }

  const views = { jar: jarView, day: dayView, pet: petView, wish: wishView };

  function renderNav() {
    const items = [
      ['jar', ICONS.jar, '星星'],
      ['day', ICONS.day, '今天'],
      ['pet', ICONS.pet, '宠物'],
      ['wish', ICONS.wish, '愿望']
    ];
    nav.innerHTML = items.map(([id, icon, label]) => `
      <button class="watch-nav-button ${activeView === id ? 'active' : ''}" data-view="${id}">${icon}<span>${label}</span></button>`).join('');
  }

  function render() {
    screen.innerHTML = views[activeView]();
    renderNav();
  }

  nav.addEventListener('click', event => {
    const button = event.target.closest('[data-view]');
    if (!button) return;
    activeView = button.dataset.view;
    render();
  });

  render();
})();

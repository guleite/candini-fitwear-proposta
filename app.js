/* Candini Fitwear — proposta de loja (tema Ipanema, Nuvemshop) */
(() => {
  document.documentElement.classList.add('js');
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isMobile = () => matchMedia('(max-width: 820px)').matches;
  const brl = (v, cents = true) => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', minimumFractionDigits: cents ? 2 : 0, maximumFractionDigits: cents ? 2 : 0 });
  const lerp = (a, b, t) => a + (b - a) * t;
  const WA_NUMBER = '556293668617';

  /* ---------- Toast ---------- */
  const toastEl = $('[data-toast]');
  let toastT;
  const toast = (msg) => {
    toastEl.textContent = msg;
    toastEl.classList.add('is-on');
    clearTimeout(toastT);
    toastT = setTimeout(() => toastEl.classList.remove('is-on'), 2600);
  };

  /* ---------- Barra de avisos ---------- */
  const msgs = $$('[data-rotator] p');
  let mi = 0;
  setInterval(() => {
    const cur = msgs[mi];
    cur.classList.remove('is-on'); cur.classList.add('is-out');
    setTimeout(() => cur.classList.remove('is-out'), 650);
    mi = (mi + 1) % msgs.length;
    msgs[mi].classList.add('is-on');
  }, 3800);

  /* ---------- Cabeçalho ---------- */
  const header = $('[data-header]');
  addEventListener('scroll', () => header.classList.toggle('is-scrolled', scrollY > 10), { passive: true });

  /* ---------- Drawers (menu e sacola) ---------- */
  function drawer(el, openBtns, closeSel) {
    let last;
    const open = () => {
      last = document.activeElement;
      el.hidden = false;
      requestAnimationFrame(() => el.classList.add('is-open'));
      document.body.style.overflow = 'hidden';
      setTimeout(() => (el.querySelector('button, a') || el).focus(), 60);
    };
    const close = () => {
      el.classList.remove('is-open');
      document.body.style.overflow = '';
      setTimeout(() => { el.hidden = true; }, 450);
      last && last.focus && last.focus();
    };
    openBtns.forEach((b) => b.addEventListener('click', open));
    $$(closeSel, el).forEach((b) => b.addEventListener('click', close));
    addEventListener('keydown', (e) => { if (e.key === 'Escape' && el.classList.contains('is-open')) close(); });
    return { open, close };
  }
  const menu = drawer($('[data-menu]'), $$('[data-menu-open]'), '[data-menu-close]');
  const cartDrawer = drawer($('[data-cart]'), $$('[data-cart-open]'), '[data-cart-close]');
  $('[data-menu-open]').addEventListener('click', (e) => e.currentTarget.setAttribute('aria-expanded', 'true'));

  /* ---------- Catálogo ---------- */
  const PRODUCTS = [
    { id: 'mavi', name: 'Conjunto Mavi', price: 249.9, tags: ['diaadia', 'treino'], colors: [{ n: 'Marinho', hex: '#1D2550', img: 'img/p9.webp' }] },
    { id: 'short-mavi', name: 'Conjunto Short Mavi', price: 229.9, tags: ['treino'], colors: [{ n: 'Celeste', hex: '#9EC3EA', img: 'img/p10.webp' }] },
    { id: 'pulse-motion', name: 'Conjunto Athletic Pulse Motion', price: 289.9, tags: ['corrida'], badge: 'Pulse', colors: [{ n: 'Sensuale', hex: '#6B1430', img: 'img/p4.webp' }] },
    { id: 'dayana', name: 'Macaquinho Dayana', price: 219.9, tags: ['treino', 'diaadia'], colors: [{ n: 'Celeste', hex: '#9EC3EA', img: 'img/p8.webp' }] },
    { id: 'melissa', name: 'Conjunto Melissa', price: 269.9, tags: ['treino'], badge: 'Mais vendido', colors: [
      { n: 'Ballerina', hex: '#F0A9B8', img: 'img/p15.webp' },
      { n: 'Atlantis', hex: '#5FC79B', img: 'img/p3.webp' },
      { n: 'Carbox', hex: '#2A2A2E', img: 'img/p13.webp' }] },
    { id: 'ayla', name: 'Conjunto Ayla', price: 239.9, tags: ['treino'], colors: [{ n: 'Marinho', hex: '#1D2550', img: 'img/p17.webp' }] },
    { id: 'pulse-run', name: 'Macaquinho Pulse Run', price: 229.9, tags: ['corrida'], badge: 'Pulse', colors: [{ n: 'Sensuale', hex: '#6B1430', img: 'img/p5.webp' }] },
    { id: 'maite', name: 'Camiseta Maitê', price: 199.9, tags: ['diaadia'], colors: [{ n: 'Blush', hex: '#D9A08B', img: 'img/p11.webp' }] },
    { id: 'short-ayla', name: 'Conjunto Short Ayla', price: 219.9, tags: ['treino', 'corrida'], colors: [{ n: 'Celeste', hex: '#9EC3EA', img: 'img/p16.webp' }] },
    { id: 'layla', name: 'Macaquinho Layla', price: 269.9, tags: ['diaadia', 'treino'], colors: [{ n: 'Preto', hex: '#151317', img: 'img/p1.webp' }] },
    { id: 'helena', name: 'Macacão Helena', price: 309.9, tags: ['diaadia'], colors: [{ n: 'Castanho', hex: '#6B4632', img: 'img/p2.webp' }] },
    { id: 'brasil', name: 'Conjunto Brasil', price: 249.9, tags: ['treino', 'corrida'], colors: [{ n: 'Verde', hex: '#13A86F', img: 'img/p14.webp' }] },
  ];
  const PULSE = [
    { id: 'pulse-motion', img: 'img/p4.webp' },
    { id: 'pulse-pace', name: 'Conjunto de Short Duplo Pulse Pace', price: 299.9, colors: [{ n: 'Sensuale', hex: '#6B1430', img: 'img/p6.webp' }], img: 'img/p6.webp' },
    { id: 'pulse-run', img: 'img/p5.webp' },
    { id: 'pulse-wind', name: 'Jaqueta Pulse Wind', price: 329.9, colors: [{ n: 'Sensuale', hex: '#6B1430', img: 'img/p7.webp' }], img: 'img/p7.webp' },
    { id: 'pulse-sea', name: 'Macaquinho de compressão', price: 229.9, colors: [{ n: 'Atlântico', hex: '#2C4F9E', img: 'img/alta-compressao-short-fitness-feminino-candini-900.webp' }], img: 'img/alta-compressao-short-fitness-feminino-candini-900.webp' },
  ];
  const byId = (id) => PRODUCTS.find((p) => p.id === id) || PULSE.find((p) => p.id === id && p.name);
  const inst = (v) => `ou 6x de ${brl(v / 6)} sem juros`;

  /* ---------- Sacola ---------- */
  const cart = [];
  const countEl = $('[data-cart-count]');
  function addToCart(id, colorName) {
    const p = byId(id);
    const c = p.colors.find((x) => x.n === colorName) || p.colors[0];
    const key = id + '|' + c.n;
    const found = cart.find((i) => i.key === key);
    if (found) found.qty++;
    else cart.push({ key, name: p.name, color: c.n, price: p.price, img: c.img, qty: 1 });
    renderCart();
    countEl.classList.remove('bump'); void countEl.offsetWidth; countEl.classList.add('bump');
    toast(`${p.name} (${c.n}) foi para a sacola`);
  }
  function renderCart() {
    const list = $('[data-cart-items]');
    list.innerHTML = cart.map((i, idx) => `
      <li>
        <img src="${i.img}" alt="">
        <div><p class="ci-name">${i.name}</p><p class="ci-meta">Cor ${i.color}</p>
          <div class="ci-qty"><button data-q="-1" data-i="${idx}" aria-label="Diminuir quantidade">−</button><span>${i.qty}</span><button data-q="1" data-i="${idx}" aria-label="Aumentar quantidade">+</button></div></div>
        <p class="ci-price">${brl(i.price * i.qty)}</p>
      </li>`).join('');
    const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
    const qty = cart.reduce((s, i) => s + i.qty, 0);
    $('[data-cart-total]').textContent = brl(total);
    $('[data-cart-inst]').textContent = total ? inst(total) : '';
    $('[data-cart-empty]').hidden = cart.length > 0;
    countEl.textContent = qty;
    countEl.classList.toggle('has', qty > 0);
  }
  $('[data-cart-items]').addEventListener('click', (e) => {
    const b = e.target.closest('[data-q]');
    if (!b) return;
    const i = cart[+b.dataset.i];
    i.qty += +b.dataset.q;
    if (i.qty <= 0) cart.splice(+b.dataset.i, 1);
    renderCart();
  });
  $('[data-checkout]').addEventListener('click', () => {
    if (!cart.length) { toast('Adicione uma peça para finalizar'); return; }
    $('[data-cart-demo]').hidden = false;
  });
  renderCart();

  /* ---------- Vitrine de lançamentos ---------- */
  const grid = $('[data-grid]');
  grid.innerHTML = PRODUCTS.map((p) => `
    <article class="card" data-card="${p.id}" data-tags="${p.tags.join(' ')}">
      <div class="card-media">
        <img src="${p.colors[0].img}" alt="${p.name} na cor ${p.colors[0].n}" loading="lazy" data-card-img>
        ${p.badge ? `<span class="card-tag">${p.badge}</span>` : ''}
        <button class="card-add" data-add="${p.id}" data-color="${p.colors[0].n}">Adicionar à sacola</button>
      </div>
      <h3 class="card-name">${p.name}</h3>
      <p class="card-price"><strong>${brl(p.price)}</strong><span>${inst(p.price)}</span></p>
      <div class="card-sw">${p.colors.map((c, i) => `<button style="background:${c.hex}" aria-label="Cor ${c.n}" aria-pressed="${i === 0}" data-sw="${i}"></button>`).join('')}</div>
    </article>`).join('');

  grid.addEventListener('click', (e) => {
    const add = e.target.closest('[data-add]');
    if (add) { addToCart(add.dataset.add, add.dataset.color); return; }
    const sw = e.target.closest('[data-sw]');
    if (sw) {
      const card = sw.closest('.card');
      const p = byId(card.dataset.card);
      const c = p.colors[+sw.dataset.sw];
      const img = $('[data-card-img]', card);
      img.style.opacity = 0;
      setTimeout(() => { img.src = c.img; img.alt = `${p.name} na cor ${c.n}`; img.onload = () => (img.style.opacity = 1); }, 200);
      $$('[data-sw]', card).forEach((b) => b.setAttribute('aria-pressed', b === sw));
      $('[data-add]', card).dataset.color = c.n;
    }
  });

  function applyFilter(f) {
    $$('[data-chips] button').forEach((b) => b.setAttribute('aria-selected', b.dataset.filter === f));
    $$('.card', grid).forEach((card) => {
      const show = f === 'todos' || card.dataset.tags.includes(f);
      if (show) { card.hidden = false; requestAnimationFrame(() => card.classList.remove('is-hiding')); }
      else { card.classList.add('is-hiding'); setTimeout(() => { if (card.classList.contains('is-hiding')) card.hidden = true; }, 350); }
    });
    grid.scrollLeft = 0;
  }
  $$('[data-chips] button').forEach((b) => b.addEventListener('click', () => applyFilter(b.dataset.filter)));
  $$('[data-filter-go]').forEach((a) => a.addEventListener('click', () => applyFilter(a.dataset.filterGo)));

  /* ---------- Busca ---------- */
  const search = $('[data-search]');
  const sInput = $('#searchInput');
  const sRes = $('[data-search-results]');
  const renderSearch = () => {
    const q = sInput.value.trim().toLowerCase();
    const items = PRODUCTS.filter((p) => !q || (p.name + ' ' + p.colors.map((c) => c.n).join(' ')).toLowerCase().includes(q)).slice(0, 8);
    sRes.innerHTML = items.length
      ? items.map((p) => `<li><button data-go="${p.id}"><img src="${p.colors[0].img}" alt="">${p.name}</button></li>`).join('')
      : '<li>Nenhuma peça com esse nome. Tente “conjunto” ou uma cor, como “celeste”.</li>';
  };
  const closeSearch = () => { search.hidden = true; document.body.style.overflow = ''; };
  $$('[data-search-open]').forEach((b) => b.addEventListener('click', () => { search.hidden = false; renderSearch(); sInput.focus(); }));
  $$('[data-search-close]').forEach((b) => b.addEventListener('click', closeSearch));
  sInput.addEventListener('input', renderSearch);
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && !search.hidden) closeSearch(); });
  sRes.addEventListener('click', (e) => {
    const b = e.target.closest('[data-go]');
    if (!b) return;
    closeSearch(); applyFilter('todos');
    const card = $(`[data-card="${b.dataset.go}"]`);
    card.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center', inline: 'center' });
    card.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.04)' }, { transform: 'scale(1)' }], { duration: 700, delay: 500 });
  });

  /* ---------- HERO: tecido que estica ---------- */
  const hero = $('[data-hero]');
  const slicesBox = $('[data-slices]');
  const slices = $$('.slice', slicesBox);
  const titleSpans = $$('[data-stretch] span');
  const grow = slices.map(() => 1);
  let target = slices.map(() => 1);
  let wdth = 100, wdthT = 100;
  let pointerActive = false, heroVisible = true, autoI = 0;
  let introDone = reduce;

  titleSpans.forEach((s) => s.addEventListener('animationend', () => { s.style.animation = 'none'; introDone = true; }));

  const focusSlice = (i, strength = 1) => {
    target = slices.map((_, j) => {
      const d = Math.abs(i - j);
      return d === 0 ? 1 + 2.6 * strength : d === 1 ? 1 + .25 * strength : Math.max(.55, 1 - .4 * strength);
    });
  };
  const fromX = (clientX) => {
    const r = slicesBox.getBoundingClientRect();
    const t = Math.min(1, Math.max(0, (clientX - r.left) / r.width));
    return Math.min(slices.length - 1, Math.floor(t * slices.length));
  };

  hero.addEventListener('pointermove', (e) => {
    pointerActive = true;
    const r = hero.getBoundingClientRect();
    const t = (e.clientX - r.left) / r.width;
    wdthT = 66 + t * 54;
    const sr = slicesBox.getBoundingClientRect();
    if (e.clientX >= sr.left && e.clientX <= sr.right && e.clientY >= sr.top && e.clientY <= sr.bottom) focusSlice(fromX(e.clientX));
    else target = slices.map(() => 1);
  });
  hero.addEventListener('pointerleave', () => { pointerActive = false; });
  if (matchMedia('(hover: none)').matches) {
    const h = $('.hero-hint'); h.lastChild.textContent = 'Deslize o dedo nas fotos para esticar';
    $('.loupe-hint').textContent = 'Toque e arraste na foto para ver o tecido de perto';
  }
  slicesBox.addEventListener('pointerenter', () => { const h = $('.hero-hint'); if (h) h.style.opacity = 0; }, { once: true });
  slicesBox.addEventListener('touchmove', (e) => { pointerActive = true; focusSlice(fromX(e.touches[0].clientX)); }, { passive: true });
  slicesBox.addEventListener('touchend', () => setTimeout(() => (pointerActive = false), 1800));

  // Quando ninguém interage, o tecido "respira" sozinho
  setInterval(() => {
    if (pointerActive || reduce) return;
    autoI = (autoI + 1) % slices.length;
    focusSlice(autoI, .85);
  }, 2600);
  if (!reduce) focusSlice(0, .85);

  new IntersectionObserver(([en]) => { heroVisible = en.isIntersecting; }).observe(hero);

  let tStart = performance.now();
  function heroLoop(now) {
    if (heroVisible) {
      grow.forEach((g, i) => {
        grow[i] = lerp(g, target[i], .08);
        slices[i].style.flexGrow = grow[i].toFixed(3);
      });
      if (introDone && !reduce) {
        if (!pointerActive) wdthT = 100 + Math.sin((now - tStart) / 1400) * 22;
        wdth = lerp(wdth, wdthT, .07);
        const maxW = isMobile() ? 108 : 118;
        const w = Math.min(maxW, wdth);
        titleSpans.forEach((s, i) => {
          const wi = i === 0 ? 200 - w : w; // as linhas se compensam como um tecido puxado
          s.style.fontVariationSettings = `"wdth" ${Math.max(62, Math.min(maxW, wi)).toFixed(1)}, "wght" ${Math.round(700 + (wi - 62) * 3)}`;
        });
      }
    }
    requestAnimationFrame(heroLoop);
  }
  requestAnimationFrame(heroLoop);

  /* ---------- Categorias: imagem que segue o cursor ---------- */
  const float = $('[data-cat-float]');
  const floatImg = $('img', float);
  let fx = 0, fy = 0, tx = 0, ty = 0, floatOn = false;
  $$('[data-cat-list] a').forEach((a) => {
    a.addEventListener('mouseenter', () => {
      if (isMobile()) return;
      floatImg.src = a.dataset.img;
      float.classList.add('is-on'); floatOn = true;
    });
    a.addEventListener('mouseleave', () => { float.classList.remove('is-on'); floatOn = false; });
  });
  addEventListener('scroll', () => { if (floatOn) { float.classList.remove('is-on'); floatOn = false; } }, { passive: true });
  $('[data-cat-list]').addEventListener('mousemove', (e) => { tx = e.clientX + 150; ty = e.clientY; });
  (function floatLoop() {
    if (floatOn) {
      const dx = tx - fx;
      fx = lerp(fx, tx, .14); fy = lerp(fy, ty, .14);
      float.style.transform = `translate(${fx - 120}px, ${fy - 160}px) rotate(${Math.max(-12, Math.min(12, dx * .06))}deg)`;
    }
    requestAnimationFrame(floatLoop);
  })();

  /* ---------- Coleção Pulse: rolagem horizontal ---------- */
  const pulse = $('[data-pulse]');
  const track = $('[data-pulse-track]');
  track.innerHTML = PULSE.map((x) => {
    const p = byId(x.id);
    return `<article class="p-card">
      <div class="p-media"><img src="${x.img}" alt="${p.name}" loading="lazy"></div>
      <div class="p-info"><h3 class="p-name">${p.name}</h3><p class="p-price">${brl(p.price)}</p></div>
      <button class="p-add" data-add="${p.id}">Adicionar à sacola</button>
    </article>`;
  }).join('');
  track.addEventListener('click', (e) => { const b = e.target.closest('[data-add]'); if (b) addToCart(b.dataset.add); });
  let pulseDist = 0;
  function sizePulse() {
    if (isMobile()) { pulse.style.height = ''; track.style.transform = ''; return; }
    const sticky = $('.pulse-sticky', pulse);
    const trackRight = track.offsetLeft + track.scrollWidth;
    pulseDist = Math.max(0, trackRight - sticky.clientWidth + 80);
    pulse.style.height = (innerHeight + pulseDist) + 'px';
  }
  function scrollPulse() {
    if (isMobile()) return;
    const r = pulse.getBoundingClientRect();
    const p = Math.min(1, Math.max(0, -r.top / (r.height - innerHeight)));
    track.style.transform = `translate3d(${-p * pulseDist}px,0,0)`;
  }
  addEventListener('scroll', scrollPulse, { passive: true });
  addEventListener('resize', () => { sizePulse(); scrollPulse(); });
  addEventListener('load', () => { sizePulse(); scrollPulse(); });
  sizePulse();

  /* ---------- Tecido: lupa ---------- */
  const stage = $('[data-loupe]');
  const fImg = $('[data-fabric-img]');
  const lens = $('[data-loupe-lens]');
  const Z = 2.6;
  function moveLens(cx, cy) {
    const r = stage.getBoundingClientRect();
    const x = cx - r.left, y = cy - r.top;
    if (x < 0 || y < 0 || x > r.width || y > r.height) { stage.classList.remove('is-zoom'); return; }
    const nw = fImg.naturalWidth || 900, nh = fImg.naturalHeight || 1125;
    const s = Math.max(r.width / nw, r.height / nh);
    const rw = nw * s, rh = nh * s, ox = (r.width - rw) / 2, oy = (r.height - rh) / 2;
    const L = lens.offsetWidth / 2;
    lens.style.left = x + 'px'; lens.style.top = y + 'px';
    lens.style.backgroundImage = `url("${fImg.currentSrc || fImg.src}")`;
    lens.style.backgroundSize = `${rw * Z}px ${rh * Z}px`;
    lens.style.backgroundPosition = `${-((x - ox) * Z - L)}px ${-((y - oy) * Z - L)}px`;
    stage.classList.add('is-zoom');
  }
  stage.addEventListener('mousemove', (e) => moveLens(e.clientX, e.clientY));
  stage.addEventListener('mouseleave', () => stage.classList.remove('is-zoom'));
  stage.addEventListener('touchstart', (e) => moveLens(e.touches[0].clientX, e.touches[0].clientY), { passive: true });
  stage.addEventListener('touchmove', (e) => moveLens(e.touches[0].clientX, e.touches[0].clientY), { passive: true });
  stage.addEventListener('touchend', () => setTimeout(() => stage.classList.remove('is-zoom'), 900));

  $$('[data-fabric-tabs] button').forEach((b) => b.addEventListener('click', () => {
    $$('[data-fabric-tabs] button').forEach((x) => x.setAttribute('aria-selected', x === b));
    fImg.style.opacity = 0;
    setTimeout(() => { fImg.src = b.dataset.src; fImg.alt = b.dataset.alt; fImg.onload = () => (fImg.style.opacity = 1); }, 250);
  }));

  /* ---------- Cartela de cores ---------- */
  const COLORS = [
    { n: 'Ballerina', hex: '#F0A9B8', id: 'melissa', img: 'img/p15.webp' },
    { n: 'Atlantis', hex: '#5FC79B', id: 'melissa', img: 'img/p3.webp' },
    { n: 'Carbox', hex: '#2A2A2E', id: 'melissa', img: 'img/p13.webp' },
    { n: 'Celeste', hex: '#9EC3EA', id: 'short-ayla', img: 'img/p16.webp' },
    { n: 'Marinho', hex: '#1D2550', id: 'ayla', img: 'img/p17.webp' },
    { n: 'Sensuale', hex: '#6B1430', id: 'pulse-run', img: 'img/p5.webp' },
    { n: 'Castanho', hex: '#6B4632', id: 'helena', img: 'img/p2.webp' },
    { n: 'Verde', hex: '#13A86F', id: 'brasil', img: 'img/p14.webp' },
  ];
  const swBox = $('[data-swatches]');
  const cStage = $('[data-color-stage]');
  const [imgA, imgB] = $$('.color-img', cStage);
  let front = imgA, back = imgB, curColor = COLORS[0], busy = false;
  swBox.innerHTML = COLORS.map((c, i) => `<button class="swatch" role="radio" aria-checked="${i === 0}" aria-label="${c.n}" style="background:${c.hex}" data-ci="${i}"></button>`).join('');
  COLORS.forEach((c) => { const im = new Image(); im.src = c.img; });
  swBox.addEventListener('click', (e) => {
    const b = e.target.closest('[data-ci]');
    if (!b || busy) return;
    const c = COLORS[+b.dataset.ci];
    if (c === curColor) return;
    curColor = c; busy = true;
    $$('.swatch', swBox).forEach((x) => x.setAttribute('aria-checked', x === b));
    $('[data-color-name]').textContent = c.n;
    $('[data-color-piece]').textContent = byId(c.id).name;
    cStage.style.setProperty('--cx', isMobile() ? '50%' : '0%');
    cStage.style.setProperty('--cy', isMobile() ? '100%' : '60%');
    back.src = c.img; back.alt = `${byId(c.id).name} na cor ${c.n}`; back.removeAttribute('aria-hidden');
    back.classList.add('is-reveal');
    const go = () => {
      requestAnimationFrame(() => requestAnimationFrame(() => back.classList.add('go')));
      setTimeout(() => {
        front.classList.remove('is-front'); front.setAttribute('aria-hidden', 'true'); front.alt = '';
        back.classList.remove('is-reveal', 'go'); back.classList.add('is-front');
        back.style.zIndex = 1; front.style.zIndex = 0;
        [front, back] = [back, front];
        busy = false;
      }, reduce ? 20 : 950);
    };
    back.complete ? go() : (back.onload = go);
  });
  $('[data-color-add]').addEventListener('click', () => addToCart(curColor.id, curColor.n));

  /* ---------- Guia de medidas ---------- */
  const SIZES = ['PP', 'P', 'M', 'G', 'GG'];
  const LIMITS = { busto: [82, 88, 94, 100], cintura: [64, 69, 74, 80], quadril: [92, 98, 104, 110] };
  const sizeEl = $('[data-size]');
  const fillRange = (r) => r.style.setProperty('--p', ((r.value - r.min) / (r.max - r.min)) * 100 + '%');
  function calcSize() {
    const idx = {};
    $$('[data-measure]').forEach((r) => {
      const v = +r.value;
      $(`[data-out="${r.dataset.measure}"]`).textContent = v + ' cm';
      fillRange(r);
      const lim = LIMITS[r.dataset.measure];
      let i = lim.findIndex((l) => v <= l);
      idx[r.dataset.measure] = i === -1 ? 4 : i;
    });
    const vals = Object.values(idx);
    const hi = Math.max(...vals), lo = Math.min(...vals);
    const s = SIZES[hi];
    if (sizeEl.textContent !== s) {
      sizeEl.classList.add('squeeze');
      setTimeout(() => { sizeEl.textContent = s; sizeEl.classList.remove('squeeze'); }, 220);
    }
    $('[data-size-note]').textContent = hi === lo
      ? 'Suas medidas estão todas no mesmo tamanho. Se preferir mais compressão, experimente um abaixo.'
      : `Suas medidas ficam entre ${SIZES[lo]} e ${SIZES[hi]}. Para mais conforto, ${SIZES[hi]}. Para mais compressão, ${SIZES[lo]}.`;
  }
  $$('[data-measure]').forEach((r) => r.addEventListener('input', calcSize));
  calcSize();

  /* ---------- Calculadora de revenda ---------- */
  const calc = $('[data-calc]');
  function runCalc() {
    const v = +calc.value;
    const retail = v / 0.55;
    fillRange(calc);
    $('[data-calc-order]').textContent = brl(v, false);
    $('[data-calc-retail]').textContent = brl(Math.round(retail), false);
    $('[data-calc-profit]').textContent = brl(Math.round(retail - v), false);
  }
  calc.addEventListener('input', runCalc);
  runCalc();

  /* ---------- Depoimentos: baralho arrastável ---------- */
  const deck = $('[data-deck]');
  let cards = $$('.card-q', deck);
  function layoutDeck() {
    cards.forEach((c, i) => {
      c.style.zIndex = cards.length - i;
      c.style.transform = `translate(${i * 14}px, ${i * 14}px) rotate(${i * 1.6}deg) scale(${1 - i * .035})`;
      c.style.opacity = i > 2 ? 0 : 1;
      c.setAttribute('aria-hidden', i !== 0);
    });
  }
  function nextCard(dir = 1) {
    const top = cards[0];
    top.style.transform = `translate(${dir * 120}%, -10%) rotate(${dir * 18}deg)`;
    top.style.opacity = 0;
    setTimeout(() => { cards.push(cards.shift()); layoutDeck(); }, 380);
  }
  layoutDeck();
  $('[data-deck-next]').addEventListener('click', () => nextCard(1));
  let dragX = 0, startX = 0, dragging = false;
  deck.addEventListener('pointerdown', (e) => {
    if (e.target.closest('.card-q') !== cards[0]) return;
    dragging = true; startX = e.clientX; cards[0].classList.add('is-drag');
    cards[0].setPointerCapture(e.pointerId);
  });
  deck.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    dragX = e.clientX - startX;
    cards[0].style.transform = `translateX(${dragX}px) rotate(${dragX * .05}deg)`;
  });
  const endDrag = () => {
    if (!dragging) return;
    dragging = false; cards[0].classList.remove('is-drag');
    if (Math.abs(dragX) > 90) nextCard(Math.sign(dragX)); else layoutDeck();
    dragX = 0;
  };
  deck.addEventListener('pointerup', endDrag);
  deck.addEventListener('pointercancel', endDrag);

  /* ---------- Newsletter ---------- */
  const newsTitle = $('[data-stretch-soft]');
  new IntersectionObserver(([en]) => newsTitle.classList.toggle('is-in', en.isIntersecting), { threshold: .6 }).observe(newsTitle);
  $('[data-news]').addEventListener('submit', (e) => {
    e.preventDefault();
    const f = e.currentTarget;
    if (!f.checkValidity()) { f.reportValidity(); return; }
    f.hidden = true; $('[data-news-ok]').hidden = false;
  });

  /* =========================================================
     Formulário de qualificação: anéis de treino
     ========================================================= */
  const quiz = $('[data-quiz]');
  const form = $('[data-quiz-form]');
  const done = $('[data-q-done]');
  const btnNext = $('[data-q-next]');
  const btnBack = $('[data-q-back]');
  const bars = $$('.rb', quiz);
  const PHASES = ['Aquecimento', 'Ritmo', 'Série principal', 'Reta final'];
  let step = 1, lastFocus;

  const perfil = () => (form.querySelector('input[name="perfil"]:checked') || {}).value;
  const currentFs = () => $$('.q-step', form).find((fs) => +fs.dataset.step === step && (!fs.dataset.branch || fs.dataset.branch === perfil()));

  function paintRings(completed) {
    bars.forEach((b, i) => {
      b.classList.toggle('is-full', i < completed);
      b.classList.toggle('is-part', i === completed && completed < 4);
    });
  }
  function show(n, back = false) {
    step = n;
    $$('.q-step', form).forEach((fs) => fs.classList.remove('is-on', 'is-back'));
    const fs = currentFs();
    fs.classList.add('is-on');
    if (back) fs.classList.add('is-back');
    $$('[data-error]', fs).forEach((e) => (e.textContent = ''));
    btnBack.classList.toggle('is-ghost', step === 1);
    btnNext.textContent = step === 4 ? 'Enviar e abrir o WhatsApp' : 'Continuar';
    $('[data-phase]').textContent = PHASES[step - 1];
    $('[data-phase-step]').textContent = `Etapa ${step} de 4`;
    paintRings(step - 1);
    const first = fs.querySelector('input');
    if (first && !isMobile()) setTimeout(() => first.focus({ preventScroll: true }), 80);
  }

  function validate() {
    const fs = currentFs();
    const err = $('[data-error]', fs);
    const say = (m) => { if (err) err.textContent = m; return false; };
    if (step === 1 && !perfil()) return false;
    if (step === 2) {
      if (perfil() === 'cliente' && !fs.querySelector('input:checked')) return say('Escolha pelo menos uma opção.');
      if (perfil() !== 'cliente' && !fs.querySelector('input:checked')) return false;
    }
    if (step === 3) {
      if (perfil() === 'cliente') {
        if (!fs.querySelector('input[name="peca"]:checked')) return say('Escolha a peça que você procura.');
        if (!fs.querySelector('input[name="tamanho"]:checked')) return say('Escolha um tamanho, ou “Não sei”.');
      }
      if (perfil() === 'revenda' && !fs.querySelector('input:checked')) return false;
    }
    if (step === 4) {
      const nome = $('#qNome'), zap = $('#qZap'), cid = $('#qCidade');
      [nome, zap, cid].forEach((i) => i.classList.remove('is-bad'));
      if (nome.value.trim().length < 2) { nome.classList.add('is-bad'); nome.focus(); return say('Digite o seu nome.'); }
      const d = zap.value.replace(/\D/g, '');
      if (d.length < 10 || d.length > 11) { zap.classList.add('is-bad'); zap.focus(); return say('Digite um WhatsApp com DDD, por exemplo (62) 99999-9999.'); }
      if (cid.value.trim().length < 2) { cid.classList.add('is-bad'); cid.focus(); return say('Digite a sua cidade e o estado.'); }
    }
    return true;
  }

  // Máscara do telefone
  $('#qZap').addEventListener('input', (e) => {
    const d = e.target.value.replace(/\D/g, '').slice(0, 11);
    let o = d;
    if (d.length > 2) o = `(${d.slice(0, 2)}) ${d.slice(2)}`;
    if (d.length > 6) o = `(${d.slice(0, 2)}) ${d.slice(2, d.length - 4)}-${d.slice(-4)}`;
    e.target.value = o;
  });

  // Escolha única avança sozinha, como uma repetição concluída
  form.addEventListener('change', (e) => {
    const t = e.target;
    if (t.type !== 'radio') return;
    const auto = ['perfil', 'canal', 'duvida', 'invest'].includes(t.name);
    if (step === 3 && perfil() === 'cliente') {
      const fs = currentFs();
      if (fs.querySelector('input[name="peca"]:checked') && fs.querySelector('input[name="tamanho"]:checked')) setTimeout(next, 420);
      return;
    }
    if (auto) setTimeout(next, 420);
  });

  function next() {
    if (!validate()) return;
    if (step < 4) show(step + 1);
    else finish();
  }
  btnNext.addEventListener('click', next);
  btnBack.addEventListener('click', () => step > 1 && show(step - 1, true));
  form.addEventListener('keydown', (e) => { if (e.key === 'Enter' && e.target.tagName === 'INPUT' && e.target.type !== 'radio' && e.target.type !== 'checkbox') { e.preventDefault(); next(); } });

  function buildMessage() {
    const fd = new FormData(form);
    const p = fd.get('perfil');
    const L = [`Olá, Candini! Vim pelo site e preenchi o formulário.`, ''];
    L.push(`Nome: ${fd.get('nome').trim()}`);
    L.push(`Cidade: ${fd.get('cidade').trim()}`);
    L.push(`WhatsApp: ${fd.get('zap')}`);
    if (p === 'cliente') {
      L.push('Quero: comprar para mim');
      L.push(`O que me move: ${fd.getAll('move').join(', ')}`);
      L.push(`Peça: ${fd.get('peca')}`);
      L.push(`Tamanho: ${fd.get('tamanho')}`);
    } else if (p === 'revenda') {
      L.push('Quero: revender Candini');
      L.push(`Onde vendo: ${fd.get('canal')}`);
      L.push(`Investimento no primeiro pedido: ${fd.get('invest')}`);
    } else {
      L.push('Quero: tirar uma dúvida sobre um pedido');
      L.push(`Assunto: ${fd.get('duvida')}`);
      if (fd.get('numpedido')) L.push(`Número do pedido: ${fd.get('numpedido')}`);
    }
    return L.join('\n');
  }

  function finish() {
    const url = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(buildMessage())}`;
    $('[data-wa-link]').href = url;
    window.open(url, '_blank', 'noopener');
    const nome = $('#qNome').value.trim().split(' ')[0];
    form.hidden = true; done.hidden = false;
    quiz.classList.add('is-done');
    paintRings(4);
    $('[data-phase]').textContent = 'Treino concluído';
    $('[data-phase-step]').textContent = '4 de 4 etapas';
    $('[data-done-title]').textContent = `Tudo certo, ${nome}!`;
    $('[data-done-text]').textContent = perfil() === 'revenda'
      ? 'Abrimos o WhatsApp com as suas respostas. Uma consultora vai te enviar o catálogo com os preços de atacado.'
      : 'Abrimos o WhatsApp da Candini com as suas respostas. Se a conversa não apareceu, toque no botão abaixo.';
    setTimeout(() => $('[data-done-title]').focus(), 100);
  }

  function restart(preset) {
    form.reset();
    $$('.is-bad', form).forEach((i) => i.classList.remove('is-bad'));
    form.hidden = false; done.hidden = true;
    quiz.classList.remove('is-done');
    if (preset) {
      const r = form.querySelector(`input[name="perfil"][value="${preset}"]`);
      if (r) { r.checked = true; show(2); return; }
    }
    show(1);
  }
  $('[data-q-restart]').addEventListener('click', () => restart());

  function openQuiz(preset) {
    lastFocus = document.activeElement;
    restart(preset);
    quiz.hidden = false;
    document.body.style.overflow = 'hidden';
    setTimeout(() => (currentFs().querySelector('input') || btnNext).focus({ preventScroll: true }), 120);
  }
  function closeQuiz() {
    quiz.hidden = true;
    document.body.style.overflow = '';
    lastFocus && lastFocus.focus && lastFocus.focus();
  }
  $$('[data-open-form]').forEach((b) => b.addEventListener('click', () => openQuiz(b.dataset.profile)));
  $$('[data-quiz-close]').forEach((b) => b.addEventListener('click', closeQuiz));
  addEventListener('keydown', (e) => {
    if (quiz.hidden) return;
    if (e.key === 'Escape') closeQuiz();
    if (e.key === 'Tab') {
      const f = $$('button, a[href], input', $('.quiz-panel', quiz)).filter((el) => el.offsetParent !== null && !el.disabled);
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
})();

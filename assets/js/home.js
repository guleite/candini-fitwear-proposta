/* Página inicial */
(() => {
  const { $, $$, reduce, isMobile, brl, bySlug, url, card, rail, stars, reveal, ic, D } = window.CF;

  /* ---------- Hero: carrossel de banners ---------- */
  const hero = $('[data-hero]');
  const slides = $$('.slide', hero);
  const tabsBox = $('[data-hero-tabs]');
  const DUR = 6500;
  let idx = 0, timer, paused = false, hovering = false, userPaused = false;
  hero.style.setProperty('--dur', DUR + 'ms');
  tabsBox.innerHTML = slides.map((s, i) => `<button role="tab" aria-selected="${i === 0}" aria-label="${s.dataset.label}" data-go="${i}"><span>${s.dataset.label}</span><i></i></button>`).join('');
  const tabs = $$('button', tabsBox);
  function go(n) {
    const prev = idx;
    idx = (n + slides.length) % slides.length;
    slides.forEach((s, i) => { s.classList.toggle('is-on', i === idx); s.setAttribute('aria-hidden', i !== idx); s.inert = i !== idx; });
    tabs.forEach((t, i) => {
      t.setAttribute('aria-selected', i === idx);
      const bar = $('i', t); bar.style.display = 'none'; void bar.offsetWidth; bar.style.display = '';
    });
    if (prev !== idx) $$('img[loading="lazy"]', slides[idx]).forEach((im) => (im.loading = 'eager'));
    schedule();
  }
  function schedule() {
    clearTimeout(timer);
    if (paused || reduce) return;
    timer = setTimeout(() => go(idx + 1), DUR);
  }
  const setPaused = (p) => { paused = p; hero.classList.toggle('is-paused', p); if (p) clearTimeout(timer); else schedule(); };
  tabsBox.addEventListener('click', (e) => { const b = e.target.closest('[data-go]'); if (b) go(+b.dataset.go); });
  $('[data-hero-prev]').addEventListener('click', () => go(idx - 1));
  $('[data-hero-next]').addEventListener('click', () => go(idx + 1));
  const pauseBtn = $('[data-hero-pause]');
  pauseBtn.addEventListener('click', () => {
    userPaused = !userPaused;
    setPaused(userPaused);
    pauseBtn.setAttribute('aria-label', userPaused ? 'Continuar carrossel' : 'Pausar carrossel');
    $('[data-ico-pause]', pauseBtn).hidden = userPaused; $('[data-ico-play]', pauseBtn).hidden = !userPaused;
  });
  hero.addEventListener('mouseenter', () => { hovering = true; setPaused(true); });
  hero.addEventListener('mouseleave', () => { hovering = false; if (!userPaused) setPaused(false); });
  hero.addEventListener('focusin', () => setPaused(true));
  hero.addEventListener('focusout', (e) => { if (!hero.contains(e.relatedTarget) && !hovering && !userPaused) setPaused(false); });
  hero.addEventListener('keydown', (e) => { if (e.key === 'ArrowRight') go(idx + 1); if (e.key === 'ArrowLeft') go(idx - 1); });
  // Arrastar com o dedo
  let sx = null, sy = 0, moved = false;
  hero.addEventListener('pointerdown', (e) => { if (e.target.closest('.hero-ui')) return; sx = e.clientX; sy = e.clientY; moved = false; });
  hero.addEventListener('pointermove', (e) => { if (sx !== null && Math.abs(e.clientX - sx) > 10) moved = true; });
  hero.addEventListener('pointerup', (e) => {
    if (sx === null) return;
    const dx = e.clientX - sx, dy = e.clientY - sy;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) go(idx + (dx < 0 ? 1 : -1));
    sx = null;
  });
  hero.addEventListener('click', (e) => { if (moved) { e.preventDefault(); moved = false; } }, true);
  document.addEventListener('visibilitychange', () => setPaused(document.hidden || userPaused));
  go(0);

  /* ---------- Encontre a sua peça: mosaico ---------- */
  const order = ['conjuntos-calca', 'conjuntos-short', 'macaquinhos', 'macacoes', 'blusas'];
  $('[data-bento]').innerHTML = order.map((k) => {
    const c = D.CATS[k];
    const items = D.P.filter((p) => p.cat === k);
    const colors = [...new Map(items.flatMap((p) => p.colors).map((x) => [x.n, x.hex])).values()];
    return `<a class="tile rv" href="loja.html?cat=${k}">
      <img src="${c.img}" alt="" loading="lazy"><img class="t-alt" src="${c.alt}" alt="" loading="lazy">
      <span class="t-body">
        <span class="t-dots" aria-hidden="true">${colors.slice(0, 8).map((h) => `<i style="background:${h}"></i>`).join('')}</span>
        <span class="t-row"><span><span class="t-name">${c.n}</span><span class="t-count">${items.length} ${items.length === 1 ? 'modelo' : 'modelos'}, ${colors.length} cores</span></span>
        <span class="t-go" aria-hidden="true">${ic.right}</span></span>
      </span></a>`;
  }).join('');

  /* ---------- Vitrine com abas ---------- */
  const shelf = $('[data-shelf]');
  const more = $('[data-shelf-more]');
  const fillShelf = (col) => {
    shelf.innerHTML = D.P.filter((p) => p.col.includes(col)).map((p) => card(p)).join('');
    shelf.scrollLeft = 0;
    more.href = `loja.html?col=${col}`;
    more.textContent = `Ver ${D.COLS[col].n.toLowerCase() === 'sale candini' ? 'o Sale' : 'tudo em ' + D.COLS[col].n}`;
  };
  $$('[data-shelf-tabs] button').forEach((b) => b.addEventListener('click', () => {
    $$('[data-shelf-tabs] button').forEach((x) => x.setAttribute('aria-selected', x === b));
    shelf.classList.add('is-fading');
    setTimeout(() => { fillShelf(b.dataset.col); shelf.classList.remove('is-fading'); shelf.dispatchEvent(new Event('scroll')); }, reduce ? 0 : 250);
  }));
  fillShelf('lancamentos');
  rail(shelf, $('[data-shelf-prev]'), $('[data-shelf-next]'));

  /* ---------- Detalhes do look ---------- */
  $('[data-look-price]').textContent = brl(bySlug('conjunto-move').price);
  $$('[data-hot]').forEach((b) => b.addEventListener('click', () => {
    const n = +b.dataset.hot;
    const open = b.getAttribute('aria-expanded') === 'true';
    $$('[data-hot]').forEach((x) => x.setAttribute('aria-expanded', String(!open && +x.dataset.hot === n)));
  }));
  $$('.hot-list [data-hot]')[0].click();

  /* ---------- Coleção Pulse: fundo acompanha a cor da peça ---------- */
  const PULSE = [
    { slug: 'conjunto-athletic-pulse-motion', ci: 0, img: 1, bg: '#6E2214' },
    { slug: 'conjunto-de-short-duplo-pulse-pace', ci: 0, img: 1, bg: '#00344D' },
    { slug: 'macaquinho-pulse-run', ci: 1, img: 0, bg: '#3A0B17' },
    { slug: 'jaqueta-pulse-wind', ci: 0, img: 0, bg: '#4F4634' },
    { slug: 'macaquinho-pulse-run', ci: 0, img: 2, bg: '#002E44' },
    { slug: 'conjunto-athletic-pulse-motion', ci: 2, img: 1, bg: '#2A2730' },
  ];
  const pulse = $('[data-pulse]');
  const track = $('[data-pulse-track]');
  track.innerHTML = PULSE.map((x) => {
    const p = bySlug(x.slug), c = p.colors[x.ci];
    return `<a class="p-card" href="${url(p, x.ci)}" data-bg="${x.bg}">
      <div class="p-media"><img src="${c.imgs[x.img] || c.imgs[0]}" alt="${p.name} na cor ${c.n}" loading="lazy"></div>
      <div class="p-info"><div><h3 class="p-name">${p.name}</h3><p class="p-color"><i style="background:${c.hex}"></i>${c.n}</p></div><p class="p-price">${brl(p.price)}</p></div>
    </a>`;
  }).join('');
  const pCards = $$('.p-card', track);
  const countEl = $('[data-pulse-count]');
  let curBg = -1;
  const setBg = (i) => {
    if (i === curBg) return;
    curBg = i;
    pulse.style.setProperty('--pbg', PULSE[i].bg);
    countEl.textContent = `${String(i + 1).padStart(2, '0')} de ${String(PULSE.length).padStart(2, '0')}`;
  };
  setBg(0);
  let dist = 0;
  function sizePulse() {
    if (isMobile()) { pulse.style.height = ''; track.style.transform = ''; return; }
    const sticky = $('.pulse-sticky', pulse);
    dist = Math.max(0, track.offsetLeft + track.scrollWidth - sticky.clientWidth + 80);
    pulse.style.height = innerHeight + dist + 'px';
  }
  function scrollPulse() {
    if (isMobile()) return;
    const r = pulse.getBoundingClientRect();
    const t = Math.min(1, Math.max(0, -r.top / (r.height - innerHeight)));
    track.style.transform = `translate3d(${-t * dist}px,0,0)`;
    setBg(Math.min(PULSE.length - 1, Math.round(t * (PULSE.length - 1))));
  }
  track.addEventListener('scroll', () => {
    if (!isMobile()) return;
    const mid = track.scrollLeft + track.clientWidth / 2;
    let best = 0, bd = Infinity;
    pCards.forEach((c, i) => { const d = Math.abs(c.offsetLeft + c.offsetWidth / 2 - mid); if (d < bd) { bd = d; best = i; } });
    setBg(best);
  }, { passive: true });
  addEventListener('scroll', scrollPulse, { passive: true });
  addEventListener('resize', () => { sizePulse(); scrollPulse(); });
  addEventListener('load', () => { sizePulse(); scrollPulse(); });
  sizePulse();

  /* ---------- Tecidos: lupa e abas ---------- */
  const FABS = [
    { k: 'moove', img: 'img/prod/conjunto-short-ayla/coffe-3-2.webp' },
    { k: 'wonder', img: 'img/prod/conjunto-move/carbox-3-5.webp' },
    { k: 'wave', img: 'img/prod/camiseta-maite/carbox-2-3.webp' },
  ];
  const fTabs = $('[data-fab-tabs]');
  const fPanel = $('[data-fab-panel]');
  const fImg = $('[data-fabric-img]');
  fTabs.innerHTML = FABS.map((f, i) => `<button role="tab" aria-selected="${i === 0}" data-fab="${i}">${D.FAB[f.k].nome}</button>`).join('');
  function showFab(i) {
    const f = FABS[i], d = D.FAB[f.k];
    const list = D.P.filter((p) => p.fab === f.k).slice(0, 3);
    fPanel.innerHTML = `<h3>${d.resumo}</h3>
      <div class="meter"><span>Compressão</span><ol aria-label="Compressão ${d.compressao} de 5">${[1, 2, 3, 4, 5].map((n) => `<li class="${n <= d.compressao ? 'on' : ''}"></li>`).join('')}</ol></div>
      <p class="fab-for"><strong>Ideal para:</strong> ${d.indicacao.toLowerCase()}</p>
      <div class="fab-links">${list.map((p) => `<a href="${url(p)}"><img src="${p.colors[0].imgs[0]}" alt="">${p.name}</a>`).join('')}</div>`;
    $$('button', fTabs).forEach((b, j) => b.setAttribute('aria-selected', j === i));
    fImg.style.opacity = 0;
    setTimeout(() => { fImg.src = f.img; fImg.alt = `Tecido ${d.nome} em close`; fImg.onload = () => (fImg.style.opacity = 1); }, 250);
  }
  fTabs.addEventListener('click', (e) => { const b = e.target.closest('[data-fab]'); if (b) showFab(+b.dataset.fab); });
  showFab(0);
  const stage = $('[data-loupe]');
  const lens = $('[data-loupe-lens]');
  const Z = 2.6;
  function moveLens(cx, cy) {
    const r = stage.getBoundingClientRect();
    const x = cx - r.left, y = cy - r.top;
    if (x < 0 || y < 0 || x > r.width || y > r.height) { stage.classList.remove('is-zoom'); return; }
    const nw = fImg.naturalWidth || 900, nh = fImg.naturalHeight || 1200;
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
  if (matchMedia('(hover: none)').matches) $('.loupe-hint', stage).textContent = 'Toque e arraste na foto para ver o tecido de perto';

  /* ---------- Compre pela cor ---------- */
  const palette = new Map();
  D.P.forEach((p) => p.colors.forEach((c, ci) => {
    if (!palette.has(c.n)) palette.set(c.n, { hex: c.hex, items: [] });
    palette.get(c.n).items.push({ p, ci });
  }));
  const cols = [...palette.entries()].sort((a, b) => b[1].items.length - a[1].items.length);
  const swBox = $('[data-bc-sw]');
  const bcRail = $('[data-bc-rail]');
  swBox.innerHTML = cols.map(([n, v], i) => `<button role="radio" aria-checked="${i === 0}" aria-label="${n}" title="${n}" style="background:${v.hex}" data-bc="${i}"></button>`).join('');
  function showColor(i) {
    const [n, v] = cols[i];
    $$('button', swBox).forEach((b, j) => b.setAttribute('aria-checked', j === i));
    $('[data-bc-name]').innerHTML = `${n}<span>${v.items.length} ${v.items.length === 1 ? 'peça' : 'peças'} nesta cor</span>`;
    bcRail.innerHTML = v.items.map(({ p, ci }) => card(p, { ci })).join('');
    bcRail.scrollLeft = 0;
  }
  swBox.addEventListener('click', (e) => { const b = e.target.closest('[data-bc]'); if (b) showColor(+b.dataset.bc); });
  showColor(0);

  /* ---------- Vídeos das clientes ---------- */
  const REELS = [
    { r: 0, slug: 'conjunto-move', ci: 3 },
    { r: 2, slug: 'conjunto-mavi', ci: 0 },
    { r: 6, slug: 'conjunto-de-short-duplo-pulse-pace', ci: 0 },
    { r: 8, slug: 'macaquinho-dayana', ci: 1 },
    { r: 4, slug: 'camiseta-maite', ci: 0 },
  ];
  const reels = $('[data-reels]');
  reels.innerHTML = REELS.map((x, i) => {
    const rv = D.REV[x.r], p = bySlug(x.slug), c = p.colors[x.ci];
    return `<button class="reel" data-reel="${i}" aria-label="Assistir ao vídeo de ${rv.nome} sobre ${p.name}">
      <img class="poster" src="video/review-${rv.video}.jpg" alt="" loading="lazy">
      <span class="reel-top"><i>${rv.nome[0]}</i>${rv.nome}</span>
      <span class="reel-play" aria-hidden="true"></span>
      <span class="reel-bot">${stars(rv.nota)}<q>${rv.titulo}</q>
        <span class="reel-prod"><img src="${c.imgs[0]}" alt=""><span>${p.name}<span>${brl(p.price)}</span></span></span>
      </span>
    </button>`;
  }).join('');
  rail(reels, $('[data-reels-prev]'), $('[data-reels-next]'));
  // Prévia sem som ao passar o cursor
  if (matchMedia('(hover: hover)').matches) $$('.reel', reels).forEach((el) => {
    let v;
    el.addEventListener('mouseenter', () => {
      const rv = D.REV[REELS[+el.dataset.reel].r];
      if (!v) { v = document.createElement('video'); v.src = `video/review-${rv.video}.mp4`; v.muted = true; v.loop = true; v.playsInline = true; v.setAttribute('aria-hidden', 'true'); el.prepend(v); }
      v.play().catch(() => {});
      $('.reel-play', el).style.opacity = 0;
    });
    el.addEventListener('mouseleave', () => { if (v) v.pause(); $('.reel-play', el).style.opacity = ''; });
  });
  const viewer = $('[data-viewer]');
  const vVideo = $('[data-viewer-video]');
  let vLast;
  const closeViewer = () => { vVideo.pause(); viewer.hidden = true; document.body.style.overflow = ''; vLast && vLast.focus(); };
  reels.addEventListener('click', (e) => {
    const b = e.target.closest('[data-reel]'); if (!b) return;
    const x = REELS[+b.dataset.reel], rv = D.REV[x.r], p = bySlug(x.slug), c = p.colors[x.ci];
    vLast = b;
    vVideo.src = `video/review-${rv.video}.mp4`;
    vVideo.poster = `video/review-${rv.video}.jpg`;
    $('[data-viewer-side]').innerHTML = `${stars(rv.nota)}<h3>${rv.titulo}</h3><p>${rv.txt}</p>
      <p class="ci-meta">${rv.nome}, ${rv.cidade}. Comprou ${rv.tam}, mede ${rv.alt}.</p>
      <div class="ci"><img src="${c.imgs[0]}" alt=""><div><a class="ci-name" href="${url(p, x.ci)}">${p.name}</a><p class="ci-meta">${c.n}, ${brl(p.price)}</p></div></div>
      <a class="btn btn-solid" href="${url(p, x.ci)}">Ver a peça</a>
      <p class="demo-note">${ic.info}Vídeo de exemplo para a proposta.</p>`;
    viewer.hidden = false;
    document.body.style.overflow = 'hidden';
    vVideo.play().catch(() => {});
    setTimeout(() => $('.viewer-x', viewer).focus(), 50);
  });
  $$('[data-viewer-close]').forEach((b) => b.addEventListener('click', closeViewer));
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && !viewer.hidden) closeViewer(); });

  reveal($$('.rv'));
})();

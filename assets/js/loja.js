/* Catálogo com filtros */
(() => {
  const { $, $$, brl, card, find, isMobile, D } = window.CF;
  const params = new URLSearchParams(location.search);
  const S = {
    cat: new Set(params.getAll('cat')),
    col: new Set(params.getAll('col')),
    mom: new Set(params.getAll('mom')),
    cor: new Set(params.getAll('cor')),
    tam: new Set(params.getAll('tam')),
    fab: new Set(params.getAll('fab')),
    max: +params.get('max') || 380,
    q: params.get('q') || '',
    sort: params.get('ordem') || 'rel',
  };
  const X = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>';

  // Cabeçalho da página conforme a coleção ou a categoria
  const only = (set) => (set.size === 1 ? [...set][0] : null);
  function heading() {
    const c = only(S.cat), k = only(S.col);
    let t = 'Toda a loja', d = 'Conjuntos, macaquinhos, macacões e blusas com produção própria em Goiânia.';
    if (S.q) { t = `Busca: “${S.q}”`; d = 'Resultados da sua busca na loja.'; }
    else if (k && !S.cat.size) { t = D.COLS[k].n; d = D.COLS[k].txt; }
    else if (c && !S.col.size) { t = D.CATS[c].n; d = 'Escolha a cor e o tamanho e veja como fica em quem já usa.'; }
    $('[data-title]').textContent = t;
    $('[data-desc]').textContent = d;
    $('[data-crumb]').textContent = t;
    document.title = `${t} | Candini Fitwear`;
  }

  // Atalhos por categoria
  const pills = [['', 'Tudo', 'img/prod/conjunto-move/carmim-1-2.webp'], ...Object.entries(D.CATS).map(([k, c]) => [k, c.n, c.alt])];
  $('[data-pills]').innerHTML = pills.map(([k, n, img]) => `<a href="loja.html${k ? `?cat=${k}` : ''}" data-pill="${k}"><img src="${img}" alt="">${n}</a>`).join('');
  $$('[data-pill]').forEach((a) => {
    const on = a.dataset.pill ? S.cat.size === 1 && S.cat.has(a.dataset.pill) : !S.cat.size;
    a.setAttribute('aria-current', on);
    a.addEventListener('click', (e) => { e.preventDefault(); S.cat = new Set(a.dataset.pill ? [a.dataset.pill] : []); S.col.clear(); S.q = ''; $$('[data-pill]').forEach((x) => x.setAttribute('aria-current', x === a)); sync(); });
  });

  // Monta os filtros
  const count = (pred) => D.P.filter(pred).length;
  const checks = (key, entries) => {
    $(`[data-f="${key}"]`).innerHTML = entries.map(([v, n, c]) => `<label class="f-check"><input type="checkbox" value="${v}" ${S[key].has(v) ? 'checked' : ''}>${n}<small>${c}</small></label>`).join('');
    $(`[data-f="${key}"]`).addEventListener('change', (e) => { const v = e.target.value; e.target.checked ? S[key].add(v) : S[key].delete(v); sync(); });
  };
  checks('cat', Object.entries(D.CATS).map(([k, c]) => [k, c.n, count((p) => p.cat === k)]));
  checks('col', Object.entries(D.COLS).map(([k, c]) => [k, c.n, count((p) => p.col.includes(k))]));
  checks('mom', Object.entries(D.MOM).map(([k, n]) => [k, n, count((p) => p.mom.includes(k))]));
  checks('fab', Object.entries(D.FAB).map(([k, f]) => [k, f.nome, count((p) => p.fab === k)]));
  const palette = new Map();
  D.P.forEach((p) => p.colors.forEach((c) => palette.set(c.n, c.hex)));
  $('[data-f="cor"]').innerHTML = [...palette].map(([n, h]) => `<button style="background:${h}" aria-pressed="${S.cor.has(n)}" aria-label="${n}" title="${n}" data-v="${n}"></button>`).join('');
  $('[data-f="tam"]').innerHTML = ['P', 'M', 'G'].map((s) => `<button aria-pressed="${S.tam.has(s)}" data-v="${s}">${s}</button>`).join('');
  ['cor', 'tam'].forEach((k) => $(`[data-f="${k}"]`).addEventListener('click', (e) => {
    const b = e.target.closest('[data-v]'); if (!b) return;
    const v = b.dataset.v;
    S[k].has(v) ? S[k].delete(v) : S[k].add(v);
    b.setAttribute('aria-pressed', S[k].has(v));
    sync();
  }));
  const price = $('[data-price]');
  price.value = S.max;
  const paintPrice = () => {
    price.style.setProperty('--p', ((price.value - price.min) / (price.max - price.min)) * 100 + '%');
    $('[data-price-out]').textContent = +price.value >= +price.max ? 'Qualquer preço' : `Até ${brl(+price.value)}`;
  };
  price.addEventListener('input', () => { S.max = +price.value; paintPrice(); sync(); });
  paintPrice();
  const sortSel = $('[data-sort]');
  sortSel.value = S.sort;
  sortSel.addEventListener('change', () => { S.sort = sortSel.value; sync(); });

  // Densidade da grade
  const results = $('[data-results]');
  $$('[data-d]').forEach((b) => b.addEventListener('click', () => {
    $$('[data-d]').forEach((x) => x.setAttribute('aria-pressed', x === b));
    results.className = `grid results d${b.dataset.d}`;
  }));

  // Painel de filtros: lateral no computador, gaveta no celular
  const shop = $('[data-shop]');
  const panel = $('[data-filters]');
  const toggle = $('[data-filter-toggle]');
  let scrim;
  const mobileFilters = () => matchMedia('(max-width: 980px)').matches;
  const setLabel = () => {
    const open = mobileFilters() ? panel.classList.contains('is-open') : !shop.classList.contains('no-side');
    $('[data-filter-label]').textContent = mobileFilters() ? 'Filtrar' : open ? 'Ocultar filtros' : 'Mostrar filtros';
    toggle.setAttribute('aria-expanded', open);
  };
  const closeSheet = () => { panel.classList.remove('is-open'); if (scrim) { scrim.remove(); scrim = null; } document.body.style.overflow = ''; setLabel(); };
  toggle.addEventListener('click', () => {
    if (mobileFilters()) {
      panel.classList.add('is-open');
      scrim = document.createElement('div'); scrim.className = 'f-scrim'; scrim.onclick = closeSheet; document.body.append(scrim);
      document.body.style.overflow = 'hidden';
      setTimeout(() => $('[data-filter-close]', panel).focus(), 100);
    } else shop.classList.toggle('no-side');
    setLabel();
  });
  $$('[data-filter-close]').forEach((b) => b.addEventListener('click', closeSheet));
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && panel.classList.contains('is-open')) closeSheet(); });
  addEventListener('resize', setLabel);
  setLabel();

  // Limpar
  const clear = () => {
    ['cat', 'col', 'mom', 'cor', 'tam', 'fab'].forEach((k) => S[k].clear());
    S.max = 380; S.q = '';
    price.value = 380; paintPrice();
    $$('.filters input[type=checkbox]').forEach((i) => (i.checked = false));
    $$('.filters [aria-pressed]').forEach((b) => b.setAttribute('aria-pressed', false));
    $$('[data-pill]').forEach((x) => x.setAttribute('aria-current', x.dataset.pill === ''));
    sync();
  };
  $$('[data-clear]').forEach((b) => b.addEventListener('click', clear));

  // Filtro e ordenação
  function list() {
    let L = S.q ? find(S.q) : D.P.slice();
    L = L.filter((p) =>
      (!S.cat.size || S.cat.has(p.cat)) &&
      (!S.col.size || p.col.some((k) => S.col.has(k))) &&
      (!S.mom.size || p.mom.some((k) => S.mom.has(k))) &&
      (!S.fab.size || S.fab.has(p.fab)) &&
      (!S.cor.size || p.colors.some((c) => S.cor.has(c.n))) &&
      (!S.tam.size || p.sizes.some((s) => S.tam.has(s))) &&
      p.price <= S.max);
    const by = {
      low: (a, b) => a.price - b.price,
      high: (a, b) => b.price - a.price,
      az: (a, b) => a.name.localeCompare(b.name, 'pt-BR'),
      new: (a, b) => b.col.includes('lancamentos') - a.col.includes('lancamentos'),
    }[S.sort];
    return by ? L.sort(by) : L;
  }
  function render() {
    const L = list();
    // Mostra a foto da cor filtrada
    results.innerHTML = L.map((p) => {
      const ci = S.cor.size ? Math.max(0, p.colors.findIndex((c) => S.cor.has(c.n))) : 0;
      return card(p, { ci });
    }).join('');
    $('[data-empty]').hidden = L.length > 0;
    const n = L.length;
    $('[data-count]').textContent = `${n} ${n === 1 ? 'peça' : 'peças'}`;
    $('[data-see]').textContent = `Ver ${n} ${n === 1 ? 'peça' : 'peças'}`;
    // Filtros ativos
    const chips = [];
    const name = { cat: (v) => D.CATS[v].n, col: (v) => D.COLS[v].n, mom: (v) => D.MOM[v], fab: (v) => D.FAB[v].nome, cor: (v) => v, tam: (v) => `Tamanho ${v}` };
    Object.keys(name).forEach((k) => S[k].forEach((v) => chips.push(`<button data-rm-k="${k}" data-rm-v="${v}" aria-label="Remover filtro ${name[k](v)}">${name[k](v)}${X}</button>`)));
    if (S.max < 380) chips.push(`<button data-rm-k="max" aria-label="Remover filtro de preço">Até ${brl(S.max)}${X}</button>`);
    if (S.q) chips.push(`<button data-rm-k="q" aria-label="Remover busca">“${S.q}”${X}</button>`);
    if (chips.length) chips.push('<button class="clear" data-clear-all>Limpar tudo</button>');
    $('[data-active]').innerHTML = chips.join('');
    const nf = chips.length ? chips.length - 1 : 0;
    $('[data-filter-n]').hidden = !nf; $('[data-filter-n]').textContent = nf;
    heading();
  }
  $('[data-active]').addEventListener('click', (e) => {
    if (e.target.closest('[data-clear-all]')) { clear(); return; }
    const b = e.target.closest('[data-rm-k]'); if (!b) return;
    const k = b.dataset.rmK, v = b.dataset.rmV;
    if (k === 'max') { S.max = 380; price.value = 380; paintPrice(); }
    else if (k === 'q') S.q = '';
    else {
      S[k].delete(v);
      const inp = $(`[data-f="${k}"] input[value="${v}"]`); if (inp) inp.checked = false;
      const btn = $(`[data-f="${k}"] [data-v="${v}"]`); if (btn) btn.setAttribute('aria-pressed', false);
    }
    sync();
  });
  function sync() {
    const u = new URLSearchParams();
    ['cat', 'col', 'mom', 'cor', 'tam', 'fab'].forEach((k) => S[k].forEach((v) => u.append(k, v)));
    if (S.max < 380) u.set('max', S.max);
    if (S.q) u.set('q', S.q);
    if (S.sort !== 'rel') u.set('ordem', S.sort);
    history.replaceState(null, '', `loja.html${u.toString() ? '?' + u : ''}`);
    $$('[data-f="cat"] input').forEach((i) => (i.checked = S.cat.has(i.value)));
    render();
  }
  if (isMobile()) $$('[data-d]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.d === '2'));
  render();
})();

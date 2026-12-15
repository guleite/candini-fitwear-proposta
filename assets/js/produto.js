/* Página de produto */
(() => {
  const { $, $$, brl, inst, bySlug, card, rail, stars, cart, modal, seen, isMobile, esc, ic, D } = window.CF;
  const params = new URLSearchParams(location.search);
  const p = bySlug(params.get('p')) || D.P[0];
  let ci = Math.min(Math.max(0, +params.get('cor') || 0), p.colors.length - 1);
  let size = null, qty = 1, gi = 0;
  seen.add(p.slug);
  document.title = `${p.name} | Candini Fitwear`;

  /* ---------- Migalhas e textos ---------- */
  $('[data-crumbs]').innerHTML = `<a href="index.html">Início</a><span aria-hidden="true">/</span><a href="loja.html?cat=${p.cat}">${D.CATS[p.cat].n}</a><span aria-hidden="true">/</span><span>${p.name}</span>`;
  $('[data-name]').textContent = p.name;
  $('[data-sub]').textContent = p.sub;
  $('[data-price]').innerHTML = `<strong>${brl(p.price)}</strong>${p.compare ? `<s>${brl(p.compare)}</s>` : ''}`;
  $('[data-inst]').textContent = inst(p.price);
  $('[data-desc]').textContent = p.desc;
  const off = p.compare ? Math.round((1 - p.price / p.compare) * 100) : 0;
  $('[data-stage-tag]').innerHTML = `${p.badge ? `<span class="tag${p.badge === 'Pulse' ? ' tag-pulse' : ''}">${p.badge}</span>` : ''}${off ? `<span class="tag tag-sale">−${off}%</span>` : ''}`;

  /* ---------- Galeria ---------- */
  const track = $('[data-track]');
  const thumbs = $('[data-thumbs]');
  const dots = $('[data-dots]');
  const stage = $('[data-stage]');
  function gallery() {
    const c = p.colors[ci];
    const imgs = c.imgs;
    track.innerHTML = imgs.map((s, i) => `<img src="${s}" alt="${p.name} na cor ${c.n}, foto ${i + 1} de ${imgs.length}" ${i ? 'loading="lazy"' : ''} draggable="false">`).join('');
    thumbs.innerHTML = imgs.map((s, i) => `<button aria-label="Ver foto ${i + 1}" aria-current="${i === 0}" data-gi="${i}"><img src="${s}" alt=""></button>`).join('');
    dots.innerHTML = imgs.map((_, i) => `<i class="${i ? '' : 'on'}"></i>`).join('');
    $('.stage-nav', stage).hidden = imgs.length < 2;
    gi = 0; track.scrollLeft = 0; show(0);
  }
  function show(i) {
    const n = track.children.length;
    gi = (i + n) % n;
    stage.classList.remove('is-zoom');
    if (!isMobile()) track.style.transform = `translateX(${-gi * 100}%)`;
    else track.scrollTo({ left: gi * track.clientWidth, behavior: 'smooth' });
    $$('img', track).forEach((im, j) => im.classList.toggle('is-cur', j === gi));
    $$('button', thumbs).forEach((b, j) => b.setAttribute('aria-current', j === gi));
    $$('i', dots).forEach((d, j) => d.classList.toggle('on', j === gi));
  }
  thumbs.addEventListener('click', (e) => { const b = e.target.closest('[data-gi]'); if (b) show(+b.dataset.gi); });
  $('[data-g-prev]').addEventListener('click', (e) => { e.stopPropagation(); show(gi - 1); });
  $('[data-g-next]').addEventListener('click', (e) => { e.stopPropagation(); show(gi + 1); });
  track.addEventListener('scroll', () => {
    if (!isMobile()) return;
    const i = Math.round(track.scrollLeft / track.clientWidth);
    $$('i', dots).forEach((d, j) => d.classList.toggle('on', j === i));
    gi = i;
  }, { passive: true });
  // Zoom com o cursor
  stage.addEventListener('click', (e) => {
    if (isMobile() || e.target.closest('.stage-nav')) return;
    stage.classList.toggle('is-zoom');
    zoomAt(e);
  });
  const zoomAt = (e) => {
    const im = $('img.is-cur', track); if (!im) return;
    const r = stage.getBoundingClientRect();
    im.style.transformOrigin = `${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`;
  };
  stage.addEventListener('mousemove', (e) => { if (stage.classList.contains('is-zoom')) zoomAt(e); });
  stage.addEventListener('mouseleave', () => stage.classList.remove('is-zoom'));
  addEventListener('keydown', (e) => {
    if (e.target.closest('input, textarea, select') || !document.querySelector('[data-quiz]').hidden) return;
    if (e.key === 'ArrowRight') show(gi + 1);
    if (e.key === 'ArrowLeft') show(gi - 1);
  });

  /* ---------- Cor e tamanho ---------- */
  const colorsBox = $('[data-colors]');
  colorsBox.innerHTML = p.colors.map((c, i) => `<button role="radio" aria-checked="${i === ci}" aria-label="${c.n}" data-ci="${i}"><img src="${c.imgs[0]}" alt=""><span>${c.n}</span></button>`).join('');
  colorsBox.addEventListener('click', (e) => {
    const b = e.target.closest('[data-ci]'); if (!b) return;
    ci = +b.dataset.ci;
    $$('[data-ci]', colorsBox).forEach((x) => x.setAttribute('aria-checked', x === b));
    history.replaceState(null, '', `produto.html?p=${p.slug}${ci ? `&cor=${ci}` : ''}${location.hash}`);
    paintChoice(); gallery();
  });
  const sizesBox = $('[data-sizes]');
  sizesBox.innerHTML = p.sizes.map((s) => `<label class="size-opt"><input type="radio" name="tam" value="${s}"><span>${s}</span></label>`).join('');
  sizesBox.addEventListener('change', (e) => { size = e.target.value; $('[data-size-hint]').textContent = ''; paintChoice(); });
  const setSize = (s) => { const r = $(`input[value="${s}"]`, sizesBox); if (r) { r.checked = true; size = s; $('[data-size-hint]').textContent = ''; paintChoice(); } };
  function paintChoice() {
    const c = p.colors[ci];
    $('[data-color-name]').textContent = c.n;
    $('[data-size-name]').textContent = size || '';
    $('[data-sb-img]').src = c.imgs[0];
    $('[data-sb-name]').textContent = p.name;
    $('[data-sb-meta]').textContent = `${c.n}${size ? `, ${size}` : ''}, ${brl(p.price)}`;
    $('[data-wa-product]').dataset.context = `Peça que vi no site: ${p.name}, cor ${c.n}${size ? `, tamanho ${size}` : ''}`;
  }

  /* ---------- Quantidade e sacola ---------- */
  $$('[data-q]').forEach((b) => b.addEventListener('click', () => { qty = Math.max(1, Math.min(10, qty + +b.dataset.q)); $('[data-qty]').textContent = qty; }));
  const add = () => {
    if (!size) {
      $('[data-size-hint]').textContent = 'Escolha um tamanho para continuar.';
      $('[data-size-pick]').scrollIntoView({ behavior: 'smooth', block: 'center' });
      sizesBox.animate([{ transform: 'translateX(0)' }, { transform: 'translateX(-8px)' }, { transform: 'translateX(8px)' }, { transform: 'translateX(0)' }], { duration: 350 });
      return;
    }
    cart.add(p.slug, ci, size, qty);
  };
  $('[data-add]').addEventListener('click', add);
  $('[data-sb-add]').addEventListener('click', add);

  // Barra fixa aparece quando o botão principal sai da tela
  const sticky = $('[data-sticky]');
  new IntersectionObserver(([en]) => {
    const on = !en.isIntersecting && en.boundingClientRect.top < 0;
    sticky.classList.toggle('is-on', on);
    sticky.setAttribute('aria-hidden', !on);
    $('[data-sb-add]').tabIndex = on ? 0 : -1;
    document.body.classList.toggle('has-sticky', on);
  }).observe($('[data-buy-row]'));

  /* ---------- Frete (simulação) ---------- */
  const cep = $('#cep');
  cep.addEventListener('input', () => { const d = cep.value.replace(/\D/g, '').slice(0, 8); cep.value = d.length > 5 ? `${d.slice(0, 5)}-${d.slice(5)}` : d; });
  $('[data-ship]').addEventListener('submit', (e) => {
    e.preventDefault();
    const d = cep.value.replace(/\D/g, '');
    const out = $('[data-ship-out]');
    out.hidden = false;
    if (d.length !== 8) { out.innerHTML = '<li style="color:var(--erro);font-weight:700;border:0">Digite um CEP com 8 números.</li>'; $('[data-ship-note]').hidden = true; return; }
    const go = d.startsWith('74') || d.startsWith('75');
    out.innerHTML = `
      <li><b>Entrega padrão</b><span>${go ? '1 a 2' : '4 a 8'} dias úteis</span><b>${go ? 'R$ 12,90' : 'R$ 24,90'}</b></li>
      <li><b>Entrega expressa</b><span>${go ? 'No mesmo dia' : '2 a 4'} ${go ? '' : 'dias úteis'}</span><b>${go ? 'R$ 19,90' : 'R$ 39,90'}</b></li>
      ${go ? '<li><b>Retirar na loja do Setor Marista</b><span>Pronto em 2 horas</span><b>Grátis</b></li>' : ''}`;
    $('[data-ship-note]').hidden = false;
  });

  /* ---------- Especificações ---------- */
  const f = D.FAB[p.fab];
  const meter = `<span class="meter" style="margin:0;justify-content:inherit"><ol aria-label="${f.compressao} de 5" style="list-style:none;padding:0;display:flex;gap:5px">${[1, 2, 3, 4, 5].map((n) => `<li style="width:26px;height:7px;border-radius:4px;background:${n <= f.compressao ? 'var(--roxo)' : 'var(--linha)'}"></li>`).join('')}</ol></span>`;
  const rows = [
    ['Tecido', `${f.nome}. ${f.resumo}`],
    ['Compressão', meter],
    ['Indicado para', f.indicacao],
    ['Composição', p.fab === 'wind' ? 'Poliéster' : 'Poliamida e elastano'],
    ['Cintura', ['blusas'].includes(p.cat) ? 'Não se aplica' : 'Alta'],
    ['Tamanhos', p.sizes.join(', ')],
    ['Produção', 'Própria, em Goiânia (GO)'],
  ];
  $('[data-spec]').innerHTML = `<tbody>${rows.map(([k, v]) => `<tr><th scope="row">${k}</th><td>${v}</td></tr>`).join('')}</tbody>`;

  /* ---------- Medidas e calculadora ---------- */
  const TABLE = { P: [82, 88, 64, 69, 92, 98], M: [89, 94, 70, 74, 99, 104], G: [95, 100, 75, 80, 105, 110] };
  $('[data-size-table] tbody').innerHTML = Object.entries(TABLE).map(([s, v]) => `<tr data-row="${s}"><th scope="row">${s}</th><td>${v[0]} a ${v[1]}</td><td>${v[2]} a ${v[3]}</td><td>${v[4]} a ${v[5]}</td></tr>`).join('');
  const MEAS = [['busto', 'Busto', 78, 106, 90], ['cintura', 'Cintura', 60, 86, 70], ['quadril', 'Quadril', 88, 116, 100]];
  const LIM = { busto: [88, 94, 100], cintura: [69, 74, 80], quadril: [98, 104, 110] };
  const SZ = ['P', 'M', 'G'];
  function calc(box, out, note, sync) {
    box.innerHTML = MEAS.map(([k, n, mn, mx, v]) => `<label class="range"><span>${n}<output data-o="${k}">${v} cm</output></span><input type="range" min="${mn}" max="${mx}" value="${v}" data-m="${k}"></label>`).join('');
    const run = () => {
      const idx = $$('[data-m]', box).map((r) => {
        r.style.setProperty('--p', ((r.value - r.min) / (r.max - r.min)) * 100 + '%');
        $(`[data-o="${r.dataset.m}"]`, box).textContent = r.value + ' cm';
        const i = LIM[r.dataset.m].findIndex((l) => +r.value <= l);
        return i === -1 ? 3 : i;
      });
      const hi = Math.max(...idx), lo = Math.min(...idx);
      if (hi === 3) { out.textContent = 'GG'; note.textContent = 'Suas medidas passam do G. Fale com a gente no WhatsApp: indicamos a melhor peça para você.'; sync && sync(null); return null; }
      out.textContent = SZ[hi];
      note.textContent = hi === lo ? 'Suas medidas estão todas no mesmo tamanho.' : `Você fica entre ${SZ[lo]} e ${SZ[hi]}. ${SZ[hi]} veste com mais conforto; ${SZ[lo]}, com mais compressão.`;
      sync && sync(SZ[hi]);
      return SZ[hi];
    };
    box.addEventListener('input', run);
    return run;
  }
  const mark = (s) => $$('[data-row]').forEach((r) => r.classList.toggle('is-mine', r.dataset.row === s));
  calc($('[data-ranges]'), $('[data-size-result]'), $('[data-size-note]'), mark)();
  const sizeModal = modal($('[data-size-modal]'));
  let modalSize = 'M';
  const runModal = calc($('[data-ranges-modal]'), $('[data-size-result-modal]'), $('[data-size-note-modal]'), (s) => { modalSize = s; $('[data-size-apply]').disabled = !s; });
  runModal();
  $('[data-size-open]').addEventListener('click', sizeModal.open);
  $('[data-size-apply]').addEventListener('click', () => { if (modalSize) setSize(modalSize); sizeModal.close(); });

  /* ---------- Avaliações (exemplo) ---------- */
  const seed = [...p.slug].reduce((a, ch) => a + ch.charCodeAt(0), 0);
  const revs = D.REV.map((r, i) => D.REV[(i + seed) % D.REV.length]).slice(0, 6 + (seed % 4)).map((r, i) => ({ ...r, id: i, dias: 3 + ((i * 7 + seed) % 40) }));
  const mediaOf = (r) => {
    if (r.video) return { t: 'video', src: `video/review-${r.video}.mp4`, poster: `video/review-${r.video}.jpg` };
    if (r.foto === undefined) return null;
    const allImgs = p.colors.flatMap((c) => c.imgs);
    return { t: 'img', src: allImgs[(r.foto * 3 + 1 + seed) % allImgs.length] };
  };
  const avg = revs.reduce((s, r) => s + r.nota, 0) / revs.length;
  const dist = [5, 4, 3, 2, 1].map((n) => revs.filter((r) => r.nota === n).length);
  const fitPos = revs.filter((r) => r.fit === 'Veste bem').length / revs.length;
  const avgTxt = avg.toFixed(1).replace('.', ',');
  $('[data-rating]').innerHTML = `${stars(avg)}<span>${avgTxt} de 5, ${revs.length} avaliações</span>`;
  $('[data-rev-sum]').innerHTML = `
    <div class="rev-avg"><strong>${avgTxt}</strong>${stars(avg)}<p>${revs.length} avaliações, ${revs.filter((r) => r.video || r.foto !== undefined).length} com foto ou vídeo</p></div>
    <ul class="rev-bars">${dist.map((c, i) => `<li><span>${5 - i} estrelas</span><i style="--w:${(c / revs.length) * 100}%"></i><span>${c}</span></li>`).join('')}</ul>
    <div class="fit"><p>Como veste</p><div class="fit-scale"><i style="left:${50 + (1 - fitPos) * 30}%"></i></div><div class="fit-labels"><span>Pequeno</span><span>Veste bem</span><span>Grande</span></div></div>`;
  const ugc = revs.filter((r) => r.video || r.foto !== undefined);
  $('[data-ugc]').innerHTML = ugc.map((r) => {
    const m = mediaOf(r);
    return `<button class="${m.t === 'video' ? 'is-video' : ''}" data-media="${r.id}" aria-label="${m.t === 'video' ? 'Vídeo' : 'Foto'} de ${r.nome}"><img src="${m.t === 'video' ? m.poster : m.src}" alt="" loading="lazy">${m.t === 'video' ? '<span class="dur">0:07</span>' : ''}</button>`;
  }).join('');
  let filter = 'all', shown = 4;
  const liked = new Set();
  function renderRevs() {
    const L = revs.filter((r) => filter === 'all' || (filter === 'media' ? r.video || r.foto !== undefined : r.nota === 5));
    $('[data-rev-list]').innerHTML = L.slice(0, shown).map((r) => {
      const m = mediaOf(r);
      return `<li class="rev">
        <div class="rev-who"><strong>${esc(r.nome)}</strong><p>${esc(r.cidade)}</p>
          <dl><dt>Tamanho</dt><dd>${r.tam}</dd><dt>Altura</dt><dd>${r.alt}</dd><dt>Caimento</dt><dd>${r.fit}</dd></dl></div>
        <div class="rev-body">${stars(r.nota)}<h3>${esc(r.titulo)}</h3><p>${esc(r.txt)}</p>
          ${m ? `<div class="rev-media"><button class="${m.t === 'video' ? 'is-video' : ''}" data-media="${r.id}" aria-label="Abrir ${m.t === 'video' ? 'vídeo' : 'foto'} da avaliação"><img src="${m.t === 'video' ? m.poster : m.src}" alt="" loading="lazy"></button></div>` : ''}
          <p class="rev-help">Há ${r.dias} dias. Esta avaliação ajudou? <button aria-pressed="${liked.has(r.id)}" data-like="${r.id}">Sim${liked.has(r.id) ? ', obrigada' : ''}</button></p>
        </div></li>`;
    }).join('') + (L.length > shown ? `<li class="rev-more"><button class="btn btn-line" data-more>Ver mais ${L.length - shown} avaliações</button></li>` : '');
  }
  $$('[data-rev-tabs] button').forEach((b) => b.addEventListener('click', () => {
    $$('[data-rev-tabs] button').forEach((x) => x.setAttribute('aria-selected', x === b));
    filter = b.dataset.rf; shown = 4; renderRevs();
  }));
  document.addEventListener('click', (e) => {
    if (e.target.closest('[data-more]')) { shown += 4; renderRevs(); return; }
    const lk = e.target.closest('[data-like]');
    if (lk) { const id = +lk.dataset.like; liked.has(id) ? liked.delete(id) : liked.add(id); renderRevs(); return; }
    const md = e.target.closest('[data-media]');
    if (md) openMedia(revs[+md.dataset.media]);
  });
  renderRevs();

  // Tela cheia
  const lb = $('[data-lightbox]');
  let lbLast;
  function openMedia(r) {
    const m = mediaOf(r);
    lbLast = document.activeElement;
    $('[data-lb-media]').innerHTML = m.t === 'video' ? `<video src="${m.src}" poster="${m.poster}" controls autoplay playsinline loop></video>` : `<img src="${m.src}" alt="Foto enviada por ${esc(r.nome)}">`;
    $('[data-lb-cap]').textContent = `${r.nome}, ${r.cidade}. “${r.titulo}”`;
    lb.hidden = false; document.body.style.overflow = 'hidden';
    setTimeout(() => $('.lightbox-x', lb).focus(), 50);
  }
  const closeLb = () => { const v = $('video', lb); if (v) v.pause(); lb.hidden = true; document.body.style.overflow = ''; lbLast && lbLast.focus(); };
  $$('[data-lb-close]').forEach((b) => b.addEventListener('click', closeLb));
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && !lb.hidden) closeLb(); });

  // Escrever avaliação
  const rw = modal($('[data-review-modal]'));
  $('[data-rw-product]').textContent = p.name;
  $('[data-star-input]').innerHTML = [5, 4, 3, 2, 1].map((n) => `<input type="radio" name="nota" id="st${n}" value="${n}"><label for="st${n}" aria-label="${n} ${n === 1 ? 'estrela' : 'estrelas'}">${ic.star}</label>`).join('');
  $('[data-write]').addEventListener('click', () => {
    $('[data-review-form]').hidden = false; $('[data-review-ok]').hidden = true;
    rw.open();
  });
  $('[data-upload]').addEventListener('change', (e) => {
    $('[data-upload-list]').innerHTML = [...e.target.files].slice(0, 5).map((fl) => {
      const u = URL.createObjectURL(fl);
      return fl.type.startsWith('video') ? `<video src="${u}" muted></video>` : `<img src="${u}" alt="">`;
    }).join('');
  });
  $('[data-review-form]').addEventListener('submit', (e) => {
    e.preventDefault();
    const fm = e.currentTarget;
    const err = $('[data-rw-error]');
    if (!fm.querySelector('[name="nota"]:checked')) { err.textContent = 'Escolha de 1 a 5 estrelas.'; return; }
    const bad = [...fm.querySelectorAll('[required]')].find((i) => !i.value.trim());
    if (bad) { err.textContent = 'Preencha nome, título e avaliação.'; bad.focus(); return; }
    err.textContent = '';
    fm.hidden = true; fm.reset(); $('[data-upload-list]').innerHTML = '';
    $('[data-review-ok]').hidden = false;
    $('[data-review-ok] h2').focus();
  });

  /* ---------- Relacionados e vistos ---------- */
  const rel = D.P.filter((x) => x.slug !== p.slug && (x.cat === p.cat || x.col.some((k) => p.col.includes(k)) || x.fab === p.fab)).slice(0, 8);
  $('[data-related]').innerHTML = rel.map((x) => card(x)).join('');
  rail($('[data-related]'), $('[data-rel-prev]'), $('[data-rel-next]'));
  const vis = seen.get().filter((s) => s !== p.slug).map(bySlug).filter(Boolean);
  if (vis.length) { $('[data-seen-wrap]').hidden = false; $('[data-seen]').innerHTML = vis.map((x) => card(x, { sub: false })).join(''); }

  paintChoice();
  gallery();
  if (params.get('tam')) setSize(params.get('tam'));
})();

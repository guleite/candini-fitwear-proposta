/* Revenda, sobre e ajuda */
(() => {
  const { $, $$, brl, reduce, D } = window.CF;
  const fill = (r) => r.style.setProperty('--p', ((r.value - r.min) / (r.max - r.min)) * 100 + '%');

  /* ---------- Revenda: calculadora de margem ---------- */
  const mg = $('[data-mg]');
  if (mg) {
    const avg = D.P.reduce((s, p) => s + p.price, 0) / D.P.length;
    const run = () => {
      const order = +mg.value;
      const retail = order / 0.55;
      fill(mg);
      $('[data-mg-order]').textContent = brl(order);
      $('[data-mg-retail]').textContent = brl(retail);
      $('[data-mg-pcs]').textContent = `~${Math.round(retail / avg)}`;
      $('[data-mg-gain]').textContent = brl(retail - order);
    };
    mg.addEventListener('input', run);
    run();
  }

  /* ---------- Revenda: pilha de depoimentos (arraste ou setas) ---------- */
  const stack = $('[data-stack]');
  if (stack) {
    const cards = $$('.q-card', stack);
    let top = 0;
    const paint = () => {
      cards.forEach((c, i) => {
        const pos = (i - top + cards.length) % cards.length;
        c.dataset.pos = Math.min(pos, 3);
        c.setAttribute('aria-hidden', pos !== 0);
      });
      $('[data-q-count]').textContent = `${top + 1} de ${cards.length}`;
    };
    const go = (d) => {
      const cur = cards[top];
      if (d > 0 && !reduce) {
        cur.classList.add('is-out');
        setTimeout(() => cur.classList.remove('is-out'), 450);
      }
      top = (top + d + cards.length) % cards.length;
      paint();
    };
    $('[data-q-next]').addEventListener('click', () => go(1));
    $('[data-q-prev]').addEventListener('click', () => go(-1));
    // Arrastar o card da frente
    let x0 = null, dx = 0;
    stack.addEventListener('pointerdown', (e) => { const c = e.target.closest('.q-card'); if (!c || c !== cards[top]) return; x0 = e.clientX; dx = 0; c.setPointerCapture(e.pointerId); c.style.transition = 'none'; });
    stack.addEventListener('pointermove', (e) => { if (x0 === null) return; dx = e.clientX - x0; cards[top].style.transform = `translateX(${dx}px) rotate(${dx / 30}deg)`; });
    const end = () => {
      if (x0 === null) return;
      const c = cards[top];
      c.style.transition = ''; c.style.transform = '';
      x0 = null;
      if (Math.abs(dx) > 80) go(1);
    };
    stack.addEventListener('pointerup', end);
    stack.addEventListener('pointercancel', end);
    paint();
  }

  /* ---------- Sobre: tecidos ---------- */
  const fab = $('[data-fabrics]');
  if (fab) {
    const IMG = { moove: 'img/conforto-legging-fitness-feminina-candini-900.webp', wonder: 'img/alta-compressao-short-fitness-feminino-candini-900.webp', wave: 'img/pecas-atemporais-macacao-fitness-feminino-candini-900.webp' };
    fab.innerHTML = Object.entries(IMG).map(([k, img]) => {
      const f = D.FAB[k];
      const n = D.P.filter((p) => p.fab === k).length;
      return `<article class="fab-card">
        <figure><img src="${img}" alt="Peça Candini em tecido ${f.nome}" loading="lazy"></figure>
        <h3>${f.nome}</h3>
        <p>${f.resumo}</p>
        <div class="meter"><span>Compressão</span><ol aria-label="${f.compressao} de 5">${[1, 2, 3, 4, 5].map((i) => `<li class="${i <= f.compressao ? 'on' : ''}"></li>`).join('')}</ol></div>
        <p style="margin-top:10px"><b style="color:var(--tinta)">Ideal para:</b> ${f.indicacao}</p>
        <a class="link" style="display:inline-block;margin-top:12px;font-weight:700" href="loja.html?fab=${k}">Ver ${n} ${n === 1 ? 'peça' : 'peças'} em ${f.nome}</a>
      </article>`;
    }).join('');
  }

  /* ---------- Ajuda: medidas ---------- */
  const tb = $('[data-help-table]');
  if (tb) {
    const TABLE = { P: [82, 88, 64, 69, 92, 98], M: [89, 94, 70, 74, 99, 104], G: [95, 100, 75, 80, 105, 110] };
    tb.innerHTML = Object.entries(TABLE).map(([s, v]) => `<tr data-row="${s}"><th scope="row">${s}</th><td>${v[0]} a ${v[1]}</td><td>${v[2]} a ${v[3]}</td><td>${v[4]} a ${v[5]}</td></tr>`).join('');
    const MEAS = [['busto', 'Busto', 78, 106, 90], ['cintura', 'Cintura', 60, 86, 70], ['quadril', 'Quadril', 88, 116, 100]];
    const LIM = { busto: [88, 94, 100], cintura: [69, 74, 80], quadril: [98, 104, 110] };
    const SZ = ['P', 'M', 'G'];
    const box = $('[data-help-ranges]');
    box.innerHTML = MEAS.map(([k, n, mn, mx, v]) => `<label class="range"><span>${n}<output data-o="${k}">${v} cm</output></span><input type="range" min="${mn}" max="${mx}" value="${v}" data-m="${k}"></label>`).join('');
    const run = () => {
      const idx = $$('[data-m]', box).map((r) => {
        fill(r);
        $(`[data-o="${r.dataset.m}"]`, box).textContent = r.value + ' cm';
        const i = LIM[r.dataset.m].findIndex((l) => +r.value <= l);
        return i === -1 ? 3 : i;
      });
      const hi = Math.max(...idx), lo = Math.min(...idx);
      const out = $('[data-help-size]'), note = $('[data-help-note]'), shop = $('[data-help-shop]');
      if (hi === 3) {
        out.textContent = 'GG'; note.textContent = 'Suas medidas passam do G. Fale com a gente no WhatsApp: indicamos a melhor peça para você.';
        shop.href = 'loja.html'; shop.textContent = 'Ver todas as peças';
      } else {
        out.textContent = SZ[hi];
        note.textContent = hi === lo ? 'Suas medidas estão todas no mesmo tamanho.' : `Você fica entre ${SZ[lo]} e ${SZ[hi]}. ${SZ[hi]} veste com mais conforto; ${SZ[lo]}, com mais compressão.`;
        shop.href = `loja.html?tam=${SZ[hi]}`; shop.textContent = `Ver peças no tamanho ${SZ[hi]}`;
      }
      $$('[data-row]').forEach((r) => r.classList.toggle('is-mine', r.dataset.row === out.textContent));
    };
    box.addEventListener('input', run);
    run();
  }

  /* ---------- Ajuda: menu lateral acompanha a rolagem ---------- */
  const nav = $('[data-help-nav]');
  if (nav) {
    const links = $$('a', nav);
    const io = new IntersectionObserver((ens) => {
      ens.forEach((en) => {
        if (!en.isIntersecting) return;
        links.forEach((a) => a.setAttribute('aria-current', a.getAttribute('href') === `#${en.target.id}`));
      });
    }, { rootMargin: '-30% 0px -60% 0px' });
    links.forEach((a) => { const s = $(a.getAttribute('href')); if (s) io.observe(s); });
  }
})();

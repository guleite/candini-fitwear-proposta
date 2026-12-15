/* Sacola e checkout compartilham o cálculo de frete e cupom */
(() => {
  const { $, brl, inst, url, card, rail, cart, D } = window.CF;
  const ORDER = 'candini-pedido';
  const state = (() => { try { return JSON.parse(sessionStorage.getItem(ORDER)) || {}; } catch (e) { return {}; } })();
  const save = () => { try { sessionStorage.setItem(ORDER, JSON.stringify(state)); } catch (e) {} };
  const COUPONS = { TESTE10: 0.1 };
  const shipFor = (cep) => {
    const d = (cep || '').replace(/\D/g, '');
    if (d.length !== 8) return null;
    const go = d.startsWith('74') || d.startsWith('75');
    return go
      ? [{ id: 'padrao', n: 'Entrega padrão', t: '1 a 2 dias úteis', v: 12.9 }, { id: 'expressa', n: 'Entrega expressa', t: 'No mesmo dia', v: 19.9 }, { id: 'retirada', n: 'Retirar na loja do Setor Marista', t: 'Pronto em 2 horas', v: 0 }]
      : [{ id: 'padrao', n: 'Entrega padrão', t: '4 a 8 dias úteis', v: 24.9 }, { id: 'expressa', n: 'Entrega expressa', t: '2 a 4 dias úteis', v: 39.9 }];
  };
  const totals = () => {
    const sub = cart.subtotal();
    const disc = state.coupon ? sub * (COUPONS[state.coupon] || 0) : 0;
    const opts = shipFor(state.cep);
    const ship = opts ? (opts.find((o) => o.id === state.ship) || opts[0]) : null;
    return { sub, disc, ship, total: sub - disc + (ship ? ship.v : 0) };
  };
  const maskCep = (inp) => inp.addEventListener('input', () => { const d = inp.value.replace(/\D/g, '').slice(0, 8); inp.value = d.length > 5 ? `${d.slice(0, 5)}-${d.slice(5)}` : d; });
  window.CFOrder = { state, save, totals, shipFor, maskCep, COUPONS };

  if (document.body.dataset.page !== 'sacola') return;

  const list = $('[data-bag-list]');
  function render() {
    const lines = cart.lines();
    $('[data-bag]').hidden = !lines.length;
    $('[data-bag-empty]').hidden = !!lines.length;
    const n = cart.count();
    $('[data-bag-sub]').textContent = n ? `${n} ${n === 1 ? 'peça' : 'peças'} separadas para você.` : '';
    list.innerHTML = lines.map((l) => `
      <li class="bag-item">
        <a href="${url(l.p, l.ci)}" tabindex="-1" aria-hidden="true"><img src="${l.c.imgs[0]}" alt=""></a>
        <div>
          <h2><a href="${url(l.p, l.ci)}">${l.p.name}</a></h2>
          <p class="ci-meta">${l.c.n}</p>
          <div class="bag-edit">
            <label class="sr-only" for="sz-${l.key}">Tamanho</label>
            <select id="sz-${l.key}" data-size-of="${l.key}">${l.p.sizes.map((s) => `<option ${s === l.size ? 'selected' : ''}>${s}</option>`).join('')}</select>
            <div class="qty"><button data-qty="-1" data-key="${l.key}" aria-label="Diminuir quantidade">−</button><span>${l.qty}</span><button data-qty="1" data-key="${l.key}" aria-label="Aumentar quantidade">+</button></div>
          </div>
        </div>
        <div class="bag-price"><strong>${brl(l.total)}</strong>${l.qty > 1 ? `<span class="form-note" style="margin:0">${brl(l.p.price)} cada</span>` : ''}<button class="ci-rm" data-rm="${l.key}">Remover</button></div>
      </li>`).join('');
    const t = totals();
    $('[data-s-sub]').textContent = brl(t.sub);
    $('[data-s-disc-row]').hidden = !t.disc;
    $('[data-s-disc]').textContent = `− ${brl(t.disc)}`;
    $('[data-s-ship]').textContent = t.ship ? (t.ship.v ? brl(t.ship.v) : 'Grátis') : 'Calcule abaixo';
    $('[data-s-total]').textContent = brl(t.total);
    $('[data-s-inst]').textContent = t.total ? inst(t.total) : '';
  }
  // Trocar o tamanho de uma peça
  list.addEventListener('change', (e) => {
    const sel = e.target.closest('[data-size-of]'); if (!sel) return;
    const it = cart.items.find((i) => i.key === sel.dataset.sizeOf); if (!it) return;
    const nk = `${it.slug}|${it.ci}|${sel.value}`;
    const dup = cart.items.find((i) => i.key === nk);
    if (dup) { dup.qty += it.qty; cart.items = cart.items.filter((i) => i !== it); }
    else Object.assign(it, { key: nk, size: sel.value });
    cart.save();
  });
  document.addEventListener('cart:change', render);

  const cep = $('#bagCep');
  maskCep(cep);
  if (state.cep) cep.value = state.cep;
  $('[data-cep-form]').addEventListener('submit', (e) => {
    e.preventDefault();
    if (!shipFor(cep.value)) { $('[data-coupon-msg]').className = 'coupon-msg bad'; $('[data-coupon-msg]').textContent = 'Digite um CEP com 8 números.'; return; }
    state.cep = cep.value; state.ship = null; save();
    $('[data-coupon-msg]').textContent = '';
    render();
  });
  const cp = $('#bagCoupon');
  if (state.coupon) cp.value = state.coupon;
  $('[data-coupon-form]').addEventListener('submit', (e) => {
    e.preventDefault();
    const code = cp.value.trim().toUpperCase();
    const msg = $('[data-coupon-msg]');
    if (COUPONS[code]) { state.coupon = code; msg.className = 'coupon-msg ok'; msg.textContent = `Cupom ${code} aplicado: ${COUPONS[code] * 100}% de desconto.`; }
    else { state.coupon = null; msg.className = 'coupon-msg bad'; msg.textContent = code ? 'Esse cupom não existe ou já expirou.' : 'Digite um cupom.'; }
    save(); render();
  });
  // Pedido pelo WhatsApp
  $('[data-bag-wa]').addEventListener('click', () => {
    const t = totals();
    const txt = ['Olá! Quero fechar este pedido do site:', ...cart.lines().map((l) => `- ${l.qty}x ${l.p.name}, ${l.c.n}, tamanho ${l.size}: ${brl(l.total)}`), `Subtotal: ${brl(t.sub)}`, state.cep ? `CEP: ${state.cep}` : ''].filter(Boolean).join('\n');
    window.open(`https://wa.me/${D.WA}?text=${encodeURIComponent(txt)}`, '_blank', 'noopener');
  });

  // Sugestões: peças que não estão na sacola
  const inBag = new Set(cart.items.map((i) => i.slug));
  $('[data-sug]').innerHTML = D.P.filter((p) => !inBag.has(p.slug)).slice(0, 8).map((p) => card(p)).join('');
  rail($('[data-sug]'), $('[data-sug-prev]'), $('[data-sug-next]'));
  render();
})();

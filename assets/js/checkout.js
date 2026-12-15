/* Checkout em três passos (demonstração, sem dados de pagamento) */
(() => {
  const { $, $$, brl, inst, cart } = window.CF;
  const { state, save, totals, shipFor, maskCep } = window.CFOrder;
  const panels = $$('[data-step]');
  const steps = $$('[data-steps] li');
  let cur = 0;

  if (!cart.count()) { $('[data-co]').hidden = true; $('[data-co-empty]').hidden = false; return; }

  function summary() {
    $('[data-mini]').innerHTML = cart.lines().map((l) => `<li><img src="${l.c.imgs[0]}" alt=""><div><b>${l.p.name}</b><span>${l.c.n}, ${l.size}, ${l.qty} un.</span></div><b>${brl(l.total)}</b></li>`).join('');
    const t = totals();
    $('[data-s-sub]').textContent = brl(t.sub);
    $('[data-s-disc-row]').hidden = !t.disc;
    $('[data-s-disc]').textContent = `− ${brl(t.disc)}`;
    $('[data-s-ship]').textContent = t.ship ? (t.ship.v ? brl(t.ship.v) : 'Grátis') : 'A calcular';
    $('[data-s-total]').textContent = brl(t.total);
    $('[data-s-inst]').textContent = inst(t.total);
    $('[data-pay-inst]').textContent = `Em até 6x de ${brl(Math.round(t.total * 18.7695) / 100)}`;
  }
  function go(i) {
    panels[cur].hidden = true;
    cur = i;
    panels[cur].hidden = false;
    steps.forEach((s, j) => { s.classList.toggle('is-on', j === cur); s.classList.toggle('is-done', j < cur); });
    panels[cur].querySelector('h2').setAttribute('tabindex', '-1');
    panels[cur].querySelector('h2').focus();
    scrollTo({ top: 0, behavior: 'smooth' });
  }
  const check = (form) => {
    const err = $('[data-err]', form);
    const bad = [...form.querySelectorAll('[required]')].find((i) => !i.value.trim() || (i.type === 'email' && !/^\S+@\S+\.\S+$/.test(i.value)));
    if (bad) { err.textContent = `Confira o campo ${bad.labels[0].textContent.toLowerCase()}.`; bad.focus(); return false; }
    err.textContent = ''; return true;
  };

  // Passo 1
  const tel = $('#coTel');
  tel.addEventListener('input', () => {
    const d = tel.value.replace(/\D/g, '').slice(0, 11);
    tel.value = d.length > 6 ? `(${d.slice(0, 2)}) ${d.slice(2, d.length - 4)}-${d.slice(-4)}` : d.length > 2 ? `(${d.slice(0, 2)}) ${d.slice(2)}` : d;
  });
  panels[0].addEventListener('submit', (e) => { e.preventDefault(); if (check(e.currentTarget)) go(1); });

  // Passo 2: opções de frete aparecem com o CEP
  const cep = $('#coCep');
  maskCep(cep);
  const box = $('[data-ship-choice]');
  function ships() {
    const opts = shipFor(cep.value);
    if (!opts) { box.innerHTML = '<p class="form-note">Digite o CEP para ver as opções.</p>'; return; }
    state.cep = cep.value;
    if (!opts.find((o) => o.id === state.ship)) state.ship = opts[0].id;
    save();
    box.innerHTML = opts.map((o) => `<label><input type="radio" name="frete" value="${o.id}" ${o.id === state.ship ? 'checked' : ''}><div><strong>${o.n}</strong><span>${o.t}</span></div><em>${o.v ? brl(o.v) : 'Grátis'}</em></label>`).join('');
    summary();
  }
  cep.addEventListener('input', ships);
  box.addEventListener('change', (e) => { state.ship = e.target.value; save(); summary(); });
  if (state.cep) { cep.value = state.cep; ships(); }
  panels[1].addEventListener('submit', (e) => {
    e.preventDefault();
    if (!check(e.currentTarget)) return;
    if (!shipFor(cep.value)) { $('[data-err]', panels[1]).textContent = 'Digite um CEP com 8 números.'; cep.focus(); return; }
    go(2);
  });
  $$('[data-back]').forEach((b) => b.addEventListener('click', () => go(cur - 1)));

  // Passo 3
  panels[2].addEventListener('submit', (e) => {
    e.preventDefault();
    const pay = $('[name="pag"]:checked').value;
    const t = totals();
    const nome = $('#coNome').value.trim().split(' ')[0];
    const num = `CF${String(Date.now()).slice(-6)}`;
    panels[2].hidden = true;
    $('[data-steps]').hidden = true;
    $('[data-done]').hidden = false;
    $('[data-done-title]').textContent = `Obrigada, ${nome}! Pedido ${num} confirmado.`;
    $('[data-done-txt]').textContent = `Total de ${brl(t.total)}, pagamento por ${pay === 'Pix' ? pay : pay.toLowerCase()}. Você receberia agora a confirmação por e-mail e o código de rastreio quando a peça sair.`;
    $('[data-done-title]').focus();
    cart.clear();
    sessionStorage.removeItem('candini-pedido');
  });

  summary();
})();

/* Candini Fitwear — núcleo compartilhado: cabeçalho, rodapé, sacola, busca e formulário de WhatsApp */
(() => {
  document.documentElement.classList.add('js');
  const D = window.CANDINI;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isMobile = () => matchMedia('(max-width: 820px)').matches;
  const brl = (v) => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  // Parcelamento igual ao da loja atual (6x no cartão)
  const inst = (v) => `ou 6x de ${brl(Math.round(v * 18.7695) / 100)} no cartão`;
  const bySlug = (s) => D.P.find((p) => p.slug === s);
  const url = (p, ci) => `produto.html?p=${p.slug}${ci ? `&cor=${ci}` : ''}`;
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const ic = {
    x: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>',
    search: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg>',
    pin: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>',
    bag: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 8h14l-1.2 12H6.2z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>',
    menu: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 7h18M3 12h18M3 17h18"/></svg>',
    down: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>',
    left: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>',
    right: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>',
    info: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/></svg>',
    star: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.8l2.8 5.9 6.4.8-4.7 4.4 1.2 6.4L12 17.2l-5.7 3.1 1.2-6.4-4.7-4.4 6.4-.8z"/></svg>',
    insta: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r=".8"/></svg>',
    wa: '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 3a13 13 0 0 0-11.2 19.6L3 29l6.6-1.7A13 13 0 1 0 16 3zm0 23.6c-2 0-4-.6-5.7-1.6l-.4-.2-3.9 1 1-3.8-.3-.4A10.6 10.6 0 1 1 16 26.6zm5.8-7.9c-.3-.2-1.9-.9-2.2-1s-.5-.2-.7.2-.8 1-1 1.2-.4.2-.7 0a8.7 8.7 0 0 1-4.3-3.8c-.3-.6.3-.5 1-1.7.1-.2 0-.4 0-.6l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6a1.2 1.2 0 0 0-.9.4 3.7 3.7 0 0 0-1.1 2.7 6.4 6.4 0 0 0 1.3 3.4 14.6 14.6 0 0 0 5.6 5c2.1.9 2.9 1 4 .8a3.4 3.4 0 0 0 2.2-1.6 2.8 2.8 0 0 0 .2-1.6c-.1-.2-.3-.3-.6-.4z"/></svg>',
  };
  const stars = (n) => `<span class="stars" aria-label="${n} de 5 estrelas">${[1, 2, 3, 4, 5].map((i) => (i <= Math.round(n) ? ic.star : ic.star.replace('<path', '<path opacity=".25"'))).join('')}</span>`;
  const page = document.body.dataset.page || '';
  const cur = (k) => (page === k ? ' aria-current="page"' : '');

  /* ---------- Cabeçalho, menus e busca ---------- */
  const catLinks = Object.entries(D.CATS).map(([k, c]) => `<li><a href="loja.html?cat=${k}">${c.n}</a></li>`).join('');
  const colLinks = Object.entries(D.COLS).map(([k, c]) => `<li><a href="loja.html?col=${k}">${c.n}</a></li>`).join('');
  const top = `
<a class="skip" href="#conteudo">Pular para o conteúdo</a>
<div class="topbar" aria-label="Avisos da loja">
  <div class="topbar-rotator" data-rotator>
    <p class="is-on">Envio para todo o Brasil</p>
    <p>Parcele em até 6x no cartão</p>
    <p>Atendimento no WhatsApp de segunda a sábado</p>
    <p>Revenda com descontos a partir de 45%</p>
  </div>
</div>
<header class="header" data-header>
  <div class="header-in">
    <button class="icon-btn menu-btn" aria-label="Abrir menu" aria-expanded="false" data-menu-open>${ic.menu}</button>
    <nav class="nav" aria-label="Principal">
      <div class="nav-drop" data-drop>
        <button aria-expanded="false" aria-controls="megaLoja">Loja ${ic.down}</button>
        <div class="mega" id="megaLoja">
          <div><h3>Peças</h3><ul>${catLinks}<li><a href="loja.html">Ver tudo</a></li></ul></div>
          <div><h3>Coleções</h3><ul>${colLinks}</ul></div>
          <a class="mega-feature" href="loja.html?col=lancamentos"><img src="img/prod/conjunto-move/carmim-2-2.webp" alt="" loading="lazy"><span>Conjunto Move em 6 cores</span></a>
        </div>
      </div>
      <a href="loja.html?col=lancamentos">Lançamentos</a>
      <a href="loja.html?col=pulse">Pulse</a>
      <a href="loja.html?col=sale">Sale</a>
      <a href="revenda.html"${cur('revenda')}>Revenda</a>
    </nav>
    <a class="logo" href="index.html" aria-label="Candini Fitwear, página inicial">
      <img src="img/logo.png" alt="Candini" width="175" height="53">
    </a>
    <div class="header-actions">
      <button class="icon-btn" aria-label="Buscar" data-search-open>${ic.search}</button>
      <a class="icon-btn hide-sm" href="sobre.html#lojas" aria-label="Nossas lojas">${ic.pin}</a>
      <button class="icon-btn" aria-label="Abrir sacola" data-cart-open>${ic.bag}<span class="cart-count" data-cart-count>0</span></button>
    </div>
  </div>
</header>
<div class="drawer drawer-left" data-menu hidden>
  <div class="drawer-backdrop" data-menu-close></div>
  <nav class="drawer-panel" aria-label="Menu">
    <button class="icon-btn drawer-x" aria-label="Fechar menu" data-menu-close>${ic.x}</button>
    <a href="loja.html">Toda a loja</a>
    <a href="loja.html?col=lancamentos">Lançamentos</a>
    <a href="loja.html?cat=conjuntos-calca">Conjuntos com calça</a>
    <a href="loja.html?cat=conjuntos-short">Conjuntos com short</a>
    <a href="loja.html?cat=macaquinhos">Macaquinhos e macacões</a>
    <a href="loja.html?col=pulse">Coleção Pulse</a>
    <a href="loja.html?col=sale">Sale</a>
    <a href="revenda.html">Quero revender</a>
    <a href="sobre.html">Sobre a Candini</a>
    <a href="ajuda.html">Ajuda e guia de medidas</a>
    <button class="btn btn-wa" data-open-form data-menu-close>Falar no WhatsApp</button>
  </nav>
</div>
<div class="search" data-search hidden>
  <div class="search-backdrop" data-search-close></div>
  <div class="search-panel" role="dialog" aria-label="Buscar produtos">
    <form action="loja.html" data-search-form>
      <label for="searchInput" class="sr-only">Buscar</label>
      <input id="searchInput" name="q" type="search" placeholder="Busque por peça ou cor" autocomplete="off">
    </form>
    <ul class="search-results" data-search-results></ul>
    <button class="icon-btn search-x" aria-label="Fechar busca" data-search-close>${ic.x}</button>
  </div>
</div>`;

  const bottom = `
<section class="news" aria-labelledby="newsTitle">
  <div class="wrap news-in">
    <div>
      <h2 id="newsTitle">Lançamentos chegam primeiro aqui</h2>
      <p>Novas cores, reposições e convites para as nossas lojas, direto no seu e-mail.</p>
    </div>
    <div>
      <form class="news-form" data-news novalidate>
        <label for="newsEmail" class="sr-only">Seu e-mail</label>
        <input id="newsEmail" type="email" required placeholder="Seu melhor e-mail" autocomplete="email">
        <button class="btn btn-solid">Quero receber</button>
      </form>
      <p class="news-ok" data-news-ok hidden>Pronto! Você vai receber as novidades da Candini.</p>
    </div>
  </div>
</section>
<footer class="footer">
  <div class="wrap footer-in">
    <div class="f-brand">
      <img src="img/logo.png" alt="Candini" width="150" height="45">
      <p>Moda fitness feminina com produção própria em Goiânia desde 2022.</p>
      <div class="f-social"><a href="https://www.instagram.com/usecandini/" target="_blank" rel="noopener" aria-label="Instagram da Candini">${ic.insta}</a></div>
    </div>
    <div class="f-col">
      <h3>Loja</h3>
      ${Object.entries(D.CATS).map(([k, c]) => `<a href="loja.html?cat=${k}">${c.n}</a>`).join('')}
      <a href="loja.html?col=pulse">Coleção Pulse</a>
    </div>
    <div class="f-col">
      <h3>Candini</h3>
      <a href="sobre.html">Sobre a marca</a>
      <a href="sobre.html#lojas">Nossas lojas</a>
      <a href="revenda.html">Seja revendedora</a>
      <a href="sobre.html#tecidos">Nossos tecidos</a>
    </div>
    <div class="f-col">
      <h3>Ajuda</h3>
      <a href="ajuda.html#medidas">Guia de medidas</a>
      <a href="ajuda.html#trocas">Trocas e devoluções</a>
      <a href="ajuda.html#entregas">Entregas</a>
      <a href="ajuda.html#perguntas">Perguntas frequentes</a>
      <button class="f-link" data-open-form>Fale conosco</button>
    </div>
    <div class="f-col">
      <h3>Atendimento</h3>
      <p>WhatsApp (62) 9366-8617</p>
      <p>sac@candinifitwear.com.br</p>
      <p>Segunda a sexta, 9h às 18h<br>Sábado, 8h às 13h</p>
      <ul class="pay" aria-label="Formas de pagamento"><li>Pix</li><li>Visa</li><li>Mastercard</li><li>Elo</li><li>Boleto</li></ul>
    </div>
  </div>
  <div class="wrap f-legal">
    <p>© 2026 Candini Fitwear. CANDINI ECOMMERCE LTDA, CNPJ 68.379.008/0001-44</p>
    <p>Proposta de loja Nuvemshop, tema Ipanema, por Concept Agência</p>
  </div>
</footer>
<button class="wa-float" data-open-form aria-label="Falar com a Candini no WhatsApp">${ic.wa}<span>Fale com a gente</span></button>
<div class="drawer drawer-right" data-cart hidden>
  <div class="drawer-backdrop" data-cart-close></div>
  <aside class="drawer-panel cart-panel" aria-label="Sacola">
    <div class="cart-head">
      <h2>Sua sacola</h2>
      <button class="icon-btn" aria-label="Fechar sacola" data-cart-close>${ic.x}</button>
    </div>
    <ul class="cart-items" data-cart-items></ul>
    <p class="cart-empty" data-cart-empty>Sua sacola está vazia. Que tal começar pelos lançamentos?</p>
    <div class="cart-foot" data-cart-foot>
      <p class="cart-total"><span>Subtotal</span><strong data-cart-total>R$ 0,00</strong></p>
      <p class="cart-inst" data-cart-inst></p>
      <a class="btn btn-solid btn-block" href="checkout.html">Finalizar compra</a>
      <a class="btn btn-line btn-block" href="sacola.html">Ver sacola completa</a>
    </div>
  </aside>
</div>
${quizHTML()}
<div class="toast" data-toast role="status" aria-live="polite"></div>`;

  function quizHTML() {
    const big = (name, items) => items.map(([v, s]) => `<label class="opt"><input type="radio" name="${name}" value="${v}"><span class="opt-in"><strong>${v}</strong>${s ? `<small>${s}</small>` : ''}</span></label>`).join('');
    const chips = (name, type, items) => items.map((v) => `<label class="opt"><input type="${type}" name="${name}" value="${v}"><span class="opt-in">${v}</span></label>`).join('');
    return `
<div class="quiz" data-quiz hidden>
  <div class="quiz-backdrop" data-quiz-close></div>
  <div class="quiz-panel" role="dialog" aria-modal="true" aria-labelledby="quizTitle">
    <button class="icon-btn quiz-x" aria-label="Fechar formulário" data-quiz-close>${ic.x}</button>
    <aside class="rings" aria-hidden="true">
      <svg class="rings-svg" viewBox="0 0 220 220">
        <g class="ring-tracks"><circle cx="110" cy="110" r="96"/><circle cx="110" cy="110" r="78"/><circle cx="110" cy="110" r="60"/><circle cx="110" cy="110" r="42"/></g>
        <g><circle class="rb rb1" cx="110" cy="110" r="96" pathLength="100"/><circle class="rb rb2" cx="110" cy="110" r="78" pathLength="100"/><circle class="rb rb3" cx="110" cy="110" r="60" pathLength="100"/><circle class="rb rb4" cx="110" cy="110" r="42" pathLength="100"/></g>
        <path class="ring-check" d="M94 111l11 11 22-24" pathLength="100"/>
      </svg>
      <div class="rings-meta"><p class="rings-phase" data-phase>Aquecimento</p><p class="rings-step" data-phase-step>Etapa 1 de 4</p></div>
    </aside>
    <div class="quiz-body">
      <form data-quiz-form novalidate>
        <fieldset class="q-step is-on" data-step="1">
          <legend id="quizTitle" class="q-title">Como a Candini pode te ajudar hoje?</legend>
          <div class="q-options">
            <label class="opt"><input type="radio" name="perfil" value="cliente"><span class="opt-in"><strong>Quero comprar para mim</strong><small>Ajuda com peças, cores e tamanhos</small></span></label>
            <label class="opt"><input type="radio" name="perfil" value="revenda"><span class="opt-in"><strong>Quero revender Candini</strong><small>Catálogo com preços de atacado</small></span></label>
            <label class="opt"><input type="radio" name="perfil" value="pedido"><span class="opt-in"><strong>Já comprei e tenho uma dúvida</strong><small>Trocas, entrega ou acompanhamento</small></span></label>
          </div>
        </fieldset>
        <fieldset class="q-step" data-step="2" data-branch="cliente">
          <legend class="q-title">O que te move?</legend>
          <p class="q-help">Escolha quantas quiser.</p>
          <div class="q-options q-chips">${chips('move', 'checkbox', ['Musculação', 'Corrida', 'Yoga e pilates', 'Dança e funcional', 'Dia a dia'])}</div>
          <p class="q-error" data-error></p>
        </fieldset>
        <fieldset class="q-step" data-step="2" data-branch="revenda">
          <legend class="q-title">Onde você vende hoje?</legend>
          <div class="q-options">${big('canal', [['Loja física'], ['Loja online'], ['Instagram e WhatsApp'], ['Ainda vou começar']])}</div>
        </fieldset>
        <fieldset class="q-step" data-step="2" data-branch="pedido">
          <legend class="q-title">Sobre o que é a sua dúvida?</legend>
          <div class="q-options">${big('duvida', [['Troca ou devolução'], ['Acompanhar entrega'], ['Tamanho da peça'], ['Outro assunto']])}</div>
        </fieldset>
        <fieldset class="q-step" data-step="3" data-branch="cliente">
          <legend class="q-title">Qual peça e qual tamanho?</legend>
          <div class="q-options q-chips">${chips('peca', 'radio', ['Conjunto com calça', 'Conjunto com short', 'Macaquinho', 'Macacão', 'Blusa ou jaqueta'])}</div>
          <div class="q-sizes" role="radiogroup" aria-label="Tamanho">
            ${['P', 'M', 'G', 'Não sei'].map((s) => `<label class="size-opt"><input type="radio" name="tamanho" value="${s}"><span>${s}</span></label>`).join('')}
          </div>
          <p class="q-error" data-error></p>
        </fieldset>
        <fieldset class="q-step" data-step="3" data-branch="revenda">
          <legend class="q-title">Quanto pensa investir no primeiro pedido?</legend>
          <div class="q-options">${big('invest', [['R$ 1.500 a R$ 3.000'], ['R$ 3.000 a R$ 6.000'], ['Acima de R$ 6.000'], ['Ainda não sei']])}</div>
        </fieldset>
        <fieldset class="q-step" data-step="3" data-branch="pedido">
          <legend class="q-title">Tem o número do pedido em mãos?</legend>
          <p class="q-help">Ajuda a gente a responder mais rápido. Pode deixar em branco.</p>
          <div class="field"><label for="qPedido">Número do pedido</label><input id="qPedido" name="numpedido" type="text" inputmode="numeric" placeholder="Ex.: 10234"></div>
        </fieldset>
        <fieldset class="q-step" data-step="4">
          <legend class="q-title">Para quem a gente responde?</legend>
          <div class="field"><label for="qNome">Seu nome</label><input id="qNome" name="nome" type="text" autocomplete="given-name" placeholder="Como prefere ser chamada"></div>
          <div class="field"><label for="qZap">WhatsApp com DDD</label><input id="qZap" name="zap" type="tel" autocomplete="tel" inputmode="tel" placeholder="(62) 90000-0000"></div>
          <div class="field"><label for="qCidade">Cidade e estado</label><input id="qCidade" name="cidade" type="text" autocomplete="address-level2" placeholder="Ex.: Goiânia, GO"></div>
          <p class="q-error" data-error></p>
        </fieldset>
        <div class="q-nav">
          <button type="button" class="btn btn-line" data-q-back>Voltar</button>
          <button type="button" class="btn btn-solid" data-q-next>Continuar</button>
        </div>
      </form>
      <div class="q-done" data-q-done hidden>
        <h2 class="q-title" tabindex="-1" data-done-title>Tudo certo!</h2>
        <p class="q-help" data-done-text>Abrimos o WhatsApp da Candini com as suas respostas. Se a conversa não apareceu, toque no botão abaixo.</p>
        <div class="q-done-actions">
          <a class="btn btn-wa" data-wa-link href="#" target="_blank" rel="noopener">${ic.wa.replace('<svg', '<svg style="fill:currentColor;stroke:none"')}Abrir o WhatsApp novamente</a>
          <button class="btn btn-line" data-q-restart>Refazer formulário</button>
        </div>
      </div>
    </div>
  </div>
</div>`;
  }

  const topSlot = $('[data-shell-top]');
  const bottomSlot = $('[data-shell-bottom]');
  if (topSlot) topSlot.outerHTML = top;
  if (bottomSlot) bottomSlot.outerHTML = bottom;

  /* ---------- Toast ---------- */
  const toastEl = $('[data-toast]');
  let toastT;
  const toast = (msg, action) => {
    toastEl.innerHTML = `<span>${msg}</span>${action ? `<a href="#" data-toast-act>${action.label}</a>` : ''}`;
    if (action) $('[data-toast-act]', toastEl).onclick = (e) => { e.preventDefault(); action.fn(); toastEl.classList.remove('is-on'); };
    toastEl.classList.add('is-on');
    clearTimeout(toastT);
    toastT = setTimeout(() => toastEl.classList.remove('is-on'), 3600);
  };

  /* ---------- Barra de avisos ---------- */
  const msgs = $$('[data-rotator] p');
  let mi = 0;
  if (!reduce) setInterval(() => {
    const c = msgs[mi];
    c.classList.remove('is-on'); c.classList.add('is-out');
    setTimeout(() => c.classList.remove('is-out'), 650);
    mi = (mi + 1) % msgs.length;
    msgs[mi].classList.add('is-on');
  }, 3800);

  /* ---------- Cabeçalho ---------- */
  const header = $('[data-header]');
  addEventListener('scroll', () => header.classList.toggle('is-scrolled', scrollY > 10), { passive: true });
  const drop = $('[data-drop]');
  let dropT;
  const setDrop = (on) => { drop.classList.toggle('is-open', on); $('button', drop).setAttribute('aria-expanded', on); };
  drop.addEventListener('mouseenter', () => { clearTimeout(dropT); setDrop(true); });
  drop.addEventListener('mouseleave', () => { dropT = setTimeout(() => setDrop(false), 180); });
  $('button', drop).addEventListener('click', () => setDrop(!drop.classList.contains('is-open')));
  drop.addEventListener('focusout', (e) => { if (!drop.contains(e.relatedTarget)) setDrop(false); });

  /* ---------- Drawers ---------- */
  function drawer(el, openSel, closeSel) {
    let last;
    const open = () => {
      last = document.activeElement;
      el.hidden = false;
      requestAnimationFrame(() => el.classList.add('is-open'));
      document.body.style.overflow = 'hidden';
      setTimeout(() => (el.querySelector('button, a') || el).focus(), 60);
    };
    const close = () => {
      if (!el.classList.contains('is-open')) return;
      el.classList.remove('is-open');
      document.body.style.overflow = '';
      setTimeout(() => { el.hidden = true; }, 450);
      last && last.focus && last.focus();
    };
    document.addEventListener('click', (e) => { if (e.target.closest(openSel)) open(); });
    $$(closeSel, el).forEach((b) => b.addEventListener('click', close));
    addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
    return { open, close };
  }
  const menu = drawer($('[data-menu]'), '[data-menu-open]', '[data-menu-close]');
  const cartDrawer = drawer($('[data-cart]'), '[data-cart-open]', '[data-cart-close]');

  /* ---------- Sacola (guardada no navegador) ---------- */
  const KEY = 'candini-sacola';
  const cart = {
    items: (() => { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { return []; } })(),
    save() { try { localStorage.setItem(KEY, JSON.stringify(this.items)); } catch (e) {} render(); document.dispatchEvent(new CustomEvent('cart:change')); },
    add(slug, ci = 0, size = 'M', qty = 1) {
      const p = bySlug(slug); if (!p) return;
      const key = `${slug}|${ci}|${size}`;
      const f = this.items.find((i) => i.key === key);
      if (f) f.qty += qty; else this.items.push({ key, slug, ci, size, qty });
      this.save();
      const cnt = $('[data-cart-count]');
      cnt.classList.remove('bump'); void cnt.offsetWidth; cnt.classList.add('bump');
      toast(`${p.name}, ${p.colors[ci].n}, ${size} foi para a sacola`, { label: 'Ver sacola', fn: cartDrawer.open });
    },
    setQty(key, q) {
      const i = this.items.find((x) => x.key === key); if (!i) return;
      i.qty = q; if (i.qty <= 0) this.items = this.items.filter((x) => x !== i);
      this.save();
    },
    remove(key) { this.items = this.items.filter((x) => x.key !== key); this.save(); },
    clear() { this.items = []; this.save(); },
    lines() { return this.items.map((i) => { const p = bySlug(i.slug); return p && { ...i, p, c: p.colors[i.ci] || p.colors[0], total: p.price * i.qty }; }).filter(Boolean); },
    subtotal() { return this.lines().reduce((s, l) => s + l.total, 0); },
    count() { return this.items.reduce((s, i) => s + i.qty, 0); },
  };
  const lineHTML = (l) => `
    <li class="ci">
      <a href="${url(l.p, l.ci)}"><img src="${l.c.imgs[0]}" alt=""></a>
      <div>
        <a class="ci-name" href="${url(l.p, l.ci)}">${l.p.name}</a>
        <p class="ci-meta">${l.c.n}, tamanho ${l.size}</p>
        <div class="qty"><button data-qty="-1" data-key="${l.key}" aria-label="Diminuir quantidade">−</button><span>${l.qty}</span><button data-qty="1" data-key="${l.key}" aria-label="Aumentar quantidade">+</button></div>
      </div>
      <div><p class="ci-price">${brl(l.total)}</p><button class="ci-rm" data-rm="${l.key}">Remover</button></div>
    </li>`;
  function render() {
    const lines = cart.lines();
    $('[data-cart-items]').innerHTML = lines.map(lineHTML).join('');
    const total = cart.subtotal();
    $('[data-cart-total]').textContent = brl(total);
    $('[data-cart-inst]').textContent = total ? inst(total) : '';
    $('[data-cart-empty]').hidden = lines.length > 0;
    $('[data-cart-foot]').hidden = lines.length === 0;
    const cnt = $('[data-cart-count]');
    cnt.textContent = cart.count();
    cnt.classList.toggle('has', cart.count() > 0);
  }
  document.addEventListener('click', (e) => {
    const q = e.target.closest('[data-qty]');
    if (q) { const i = cart.items.find((x) => x.key === q.dataset.key); if (i) cart.setQty(i.key, i.qty + +q.dataset.qty); return; }
    const rm = e.target.closest('[data-rm]');
    if (rm) cart.remove(rm.dataset.rm);
  });
  render();

  /* ---------- Card de produto ---------- */
  function card(p, o = {}) {
    const ci = o.ci || 0;
    const c = p.colors[ci];
    const second = c.imgs[1] || (p.colors[ci + 1] || p.colors[0]).imgs[0];
    const off = p.compare ? Math.round((1 - p.price / p.compare) * 100) : 0;
    const shown = p.colors.slice(0, 5);
    return `
    <article class="card" data-card="${p.slug}" data-ci="${ci}">
      <div class="card-frame">
        <a class="card-media" href="${url(p, ci)}" tabindex="-1" aria-hidden="true">
          <img class="img-a" src="${c.imgs[0]}" alt="" loading="lazy">
          ${second !== c.imgs[0] ? `<img class="img-b" src="${second}" alt="" loading="lazy">` : ''}
        </a>
        <div class="card-tags">${p.badge ? `<span class="tag${p.badge === 'Pulse' ? ' tag-pulse' : ''}">${p.badge}</span>` : ''}${off ? `<span class="tag tag-sale">−${off}%</span>` : ''}</div>
        <div class="card-quick"><p>Adicionar à sacola</p><div>${p.sizes.map((s) => `<button data-quick="${s}" aria-label="Adicionar ${p.name} tamanho ${s}">${s}</button>`).join('')}</div></div>
      </div>
      <h3 class="card-name"><a href="${url(p, ci)}">${p.name}</a></h3>
      ${o.sub === false ? '' : `<p class="card-sub">${p.sub}</p>`}
      <p class="price"><strong>${brl(p.price)}</strong>${p.compare ? `<s>${brl(p.compare)}</s>` : ''}</p>
      <p class="inst">${inst(p.price)}</p>
      <div class="sw-row">${shown.map((x, i) => `<button class="sw" style="background:${x.hex}" aria-label="Cor ${x.n}" aria-pressed="${i === ci}" data-sw="${i}"></button>`).join('')}${p.colors.length > 5 ? `<span class="sw-more">+${p.colors.length - 5}</span>` : ''}</div>
    </article>`;
  }
  document.addEventListener('click', (e) => {
    const sw = e.target.closest('.card [data-sw]');
    if (sw) {
      const el = sw.closest('.card');
      const p = bySlug(el.dataset.card);
      const ci = +sw.dataset.sw;
      const c = p.colors[ci];
      el.dataset.ci = ci;
      const a = $('.img-a', el), b = $('.img-b', el);
      a.src = c.imgs[0];
      if (b) b.src = c.imgs[1] || c.imgs[0];
      $$('a', el).forEach((x) => (x.href = url(p, ci)));
      $$('[data-sw]', el).forEach((x) => x.setAttribute('aria-pressed', x === sw));
      return;
    }
    const qk = e.target.closest('.card [data-quick]');
    if (qk) { const el = qk.closest('.card'); cart.add(el.dataset.card, +el.dataset.ci, qk.dataset.quick); }
  });

  /* ---------- Trilhos com setas ---------- */
  function rail(track, prev, next) {
    const step = () => track.clientWidth * .8;
    const upd = () => {
      if (!prev) return;
      prev.disabled = track.scrollLeft < 8;
      next.disabled = track.scrollLeft + track.clientWidth > track.scrollWidth - 8;
    };
    prev && prev.addEventListener('click', () => track.scrollBy({ left: -step(), behavior: 'smooth' }));
    next && next.addEventListener('click', () => track.scrollBy({ left: step(), behavior: 'smooth' }));
    track.addEventListener('scroll', upd, { passive: true });
    addEventListener('resize', upd);
    setTimeout(upd, 100);
  }

  /* ---------- Busca ---------- */
  const search = $('[data-search]');
  const sInput = $('#searchInput');
  const sRes = $('[data-search-results]');
  const norm = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  const find = (q) => {
    const n = norm(q.trim());
    return D.P.filter((p) => !n || norm([p.name, p.sub, D.CATS[p.cat].n, ...p.colors.map((c) => c.n), ...p.col.map((k) => D.COLS[k].n)].join(' ')).includes(n));
  };
  const renderSearch = () => {
    const q = sInput.value;
    const items = find(q);
    sRes.innerHTML = items.length
      ? items.slice(0, 9).map((p) => {
        const ci = Math.max(0, p.colors.findIndex((c) => q && norm(c.n).includes(norm(q.trim()))));
        return `<li><a href="${url(p, ci)}"><img src="${p.colors[ci].imgs[0]}" alt=""><span><strong>${p.name}</strong><span>${brl(p.price)}</span></span></a></li>`;
      }).join('')
      : '<li class="search-empty">Nenhuma peça com esse nome. Tente “conjunto” ou uma cor, como “celeste”.</li>';
  };
  const closeSearch = () => { search.hidden = true; document.body.style.overflow = ''; };
  document.addEventListener('click', (e) => { if (e.target.closest('[data-search-open]')) { search.hidden = false; renderSearch(); sInput.focus(); } });
  $$('[data-search-close]').forEach((b) => b.addEventListener('click', closeSearch));
  sInput.addEventListener('input', renderSearch);
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && !search.hidden) closeSearch(); });

  /* ---------- Newsletter ---------- */
  $('[data-news]').addEventListener('submit', (e) => {
    e.preventDefault();
    const f = e.currentTarget;
    const i = $('input', f);
    if (!i.checkValidity()) { i.setCustomValidity(''); f.reportValidity(); return; }
    f.hidden = true; $('[data-news-ok]').hidden = false;
  });

  /* ---------- Vistos recentemente ---------- */
  const seen = {
    get() { try { return JSON.parse(localStorage.getItem('candini-vistos')) || []; } catch (e) { return []; } },
    add(slug) { const l = [slug, ...this.get().filter((s) => s !== slug)].slice(0, 8); try { localStorage.setItem('candini-vistos', JSON.stringify(l)); } catch (e) {} },
  };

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
  let step = 1, lastFocus, context = '';

  const perfil = () => (form.querySelector('input[name="perfil"]:checked') || {}).value;
  const currentFs = () => $$('.q-step', form).find((fs) => +fs.dataset.step === step && (!fs.dataset.branch || fs.dataset.branch === perfil()));
  const paintRings = (n) => bars.forEach((b, i) => { b.classList.toggle('is-full', i < n); b.classList.toggle('is-part', i === n && n < 4); });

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
  $('#qZap').addEventListener('input', (e) => {
    const d = e.target.value.replace(/\D/g, '').slice(0, 11);
    let o = d;
    if (d.length > 2) o = `(${d.slice(0, 2)}) ${d.slice(2)}`;
    if (d.length > 6) o = `(${d.slice(0, 2)}) ${d.slice(2, d.length - 4)}-${d.slice(-4)}`;
    e.target.value = o;
  });
  form.addEventListener('change', (e) => {
    const t = e.target;
    if (t.type !== 'radio') return;
    if (step === 3 && perfil() === 'cliente') {
      const fs = currentFs();
      if (fs.querySelector('input[name="peca"]:checked') && fs.querySelector('input[name="tamanho"]:checked')) setTimeout(next, 420);
      return;
    }
    if (['perfil', 'canal', 'duvida', 'invest'].includes(t.name)) setTimeout(next, 420);
  });
  function next() { if (!validate()) return; if (step < 4) show(step + 1); else finish(); }
  btnNext.addEventListener('click', next);
  btnBack.addEventListener('click', () => step > 1 && show(step - 1, true));
  form.addEventListener('keydown', (e) => { if (e.key === 'Enter' && e.target.tagName === 'INPUT' && !['radio', 'checkbox'].includes(e.target.type)) { e.preventDefault(); next(); } });

  function buildMessage() {
    const fd = new FormData(form);
    const p = fd.get('perfil');
    const L = ['Olá, Candini! Vim pelo site e preenchi o formulário.', ''];
    L.push(`Nome: ${fd.get('nome').trim()}`, `Cidade: ${fd.get('cidade').trim()}`, `WhatsApp: ${fd.get('zap')}`);
    if (p === 'cliente') L.push('Quero: comprar para mim', `O que me move: ${fd.getAll('move').join(', ')}`, `Peça: ${fd.get('peca')}`, `Tamanho: ${fd.get('tamanho')}`);
    else if (p === 'revenda') L.push('Quero: revender Candini', `Onde vendo: ${fd.get('canal')}`, `Investimento no primeiro pedido: ${fd.get('invest')}`);
    else { L.push('Quero: tirar uma dúvida sobre um pedido', `Assunto: ${fd.get('duvida')}`); if (fd.get('numpedido')) L.push(`Número do pedido: ${fd.get('numpedido')}`); }
    if (context) L.push('', context);
    return L.join('\n');
  }
  function finish() {
    const link = `https://wa.me/${D.WA}?text=${encodeURIComponent(buildMessage())}`;
    $('[data-wa-link]').href = link;
    window.open(link, '_blank', 'noopener');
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
  function openQuiz(preset, ctx = '') {
    lastFocus = document.activeElement;
    context = ctx;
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
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-open-form]');
    if (b) { if (b.closest('[data-menu]')) menu.close(); openQuiz(b.dataset.profile, b.dataset.context || ''); }
  });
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

  /* ---------- Modal genérico ---------- */
  function modal(el) {
    let last;
    const open = () => { last = document.activeElement; el.hidden = false; document.body.style.overflow = 'hidden'; setTimeout(() => ($('[data-modal-close]', el) || el).focus(), 50); };
    const close = () => { el.hidden = true; document.body.style.overflow = ''; last && last.focus && last.focus(); };
    $$('[data-modal-close]', el).forEach((b) => b.addEventListener('click', close));
    addEventListener('keydown', (e) => { if (e.key === 'Escape' && !el.hidden) close(); });
    return { open, close };
  }

  /* ---------- Revelação suave ao rolar (uma vez por bloco) ---------- */
  const io = 'IntersectionObserver' in window && !reduce ? new IntersectionObserver((ens) => ens.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); } }), { rootMargin: '0px 0px -10% 0px' }) : null;
  const reveal = (els) => els.forEach((el) => (io ? io.observe(el) : el.classList.add('is-in')));

  window.CF = { $, $$, reduce, isMobile, brl, inst, bySlug, url, esc, ic, stars, card, cart, cartDrawer, toast, openQuiz, modal, rail, find, seen, reveal, D };
})();

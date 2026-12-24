/* =====================================================================
   Millu Bordados: comportamento da página
   ===================================================================== */
(function () {
  const M = window.MILLU;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduz = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const brl = n => n.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  const zap = msg => `https://wa.me/${M.whatsapp}?text=${encodeURIComponent(msg)}`;
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  // sem zoom de pinça: o Safari do iPhone ignora o "user-scalable=no", então a trava vai aqui também
  ['gesturestart', 'gesturechange'].forEach(t => document.addEventListener(t, e => e.preventDefault(), { passive: false }));

  // ------------------------------------------------------------ logo: a E (a logo nova do arco-íris) é a principal;
  // ?logo=a|b|c|d no link mostra as opções antigas (página logos.html)
  const pedida = (new URLSearchParams(location.search).get('logo') || '').toLowerCase();
  const variante = ['a', 'b', 'c', 'd', 'e'].includes(pedida) ? pedida : 'e';
  const noBastidor = variante === 'b' || variante === 'd';
  $$('[data-logo]').forEach(el => MilluLogo.mount(el, { variante, animar: false }));

  // ------------------------------------------------------------ links fixos
  $$('[data-zap]').forEach(a => (a.href = zap(a.dataset.zap)));
  ['linkInsta', 'linkInsta2'].forEach(id => { const a = $('#' + id); if (a) a.href = M.instagram; });
  ['linkCatalogoZap', 'linkCatalogo2'].forEach(id => { const a = $('#' + id); if (a) a.href = M.catalogoWhats; });
  $('#zapTexto').textContent = M.whatsappTexto;
  $$('[data-fundadora]').forEach(b => (b.textContent = M.fundadora));
  $('#ano').textContent = new Date().getFullYear();

  // ------------------------------------------------------------ título palavra por palavra
  const titulo = $('#titulo');
  (function separar() {
    const partes = [];
    titulo.childNodes.forEach(n => {
      if (n.nodeType === 3) n.textContent.split(/(\s+)/).forEach(t => partes.push(t.trim() ? `<span class="palavra">${esc(t)}</span>` : t));
      else partes.push(`<span class="palavra">${n.outerHTML}</span>`);
    });
    titulo.innerHTML = partes.join('');
    $$('.palavra', titulo).forEach((p, i) => (p.style.transitionDelay = (0.08 + i * 0.07).toFixed(2) + 's'));
  })();

  // ------------------------------------------------------------ revelar ao rolar
  let revelando = false;
  function iniciarRevelar() {
    if (revelando) return; revelando = true;
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('on'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px', threshold: .08 });
    $$('.rv').forEach(el => io.observe(el));
    titulo.classList.add('pronto');
  }

  // ------------------------------------------------------------ topo
  const topo = $('#topo'), zapFlut = $('#zapFlut');
  const aoRolar = () => {
    const y = scrollY;
    topo.classList.toggle('rolou', y > 8);
    zapFlut.classList.toggle('on', y > 520 && !document.body.classList.contains('abrindo'));
  };
  addEventListener('scroll', aoRolar, { passive: true });
  const hamb = $('.hamb');
  hamb.addEventListener('click', () => {
    const on = document.body.classList.toggle('menu-aberto');
    hamb.setAttribute('aria-expanded', on);
    hamb.setAttribute('aria-label', on ? 'Fechar o menu' : 'Abrir o menu');
  });
  $$('.gaveta a').forEach(a => a.addEventListener('click', () => { document.body.classList.remove('menu-aberto'); hamb.setAttribute('aria-expanded', false); }));

  // ------------------------------------------------------------ topo: arco de fotos + bastidor
  const HERO = [
    { nome: 'Cecília', cor: '#A887CC', motivo: 'laco', foto: 'img/cat/cecilia.jpg', leg: 'Kit lilás' },
    { nome: 'Theo', cor: '#1E8A69', motivo: 'coroa', foto: 'img/cat/theo-a.jpg', leg: 'Kit verde bandeira' },
    { nome: 'Serena', cor: '#C9A04F', motivo: 'flor', foto: 'img/cat/serena.jpg', leg: 'Kit amarelo' },
    { nome: 'Anthony', cor: '#AF7745', motivo: 'estrela', foto: 'img/cat/anthony-a.jpg', leg: 'Kit branco' },
    { nome: 'Lara', cor: '#C8283F', motivo: 'ns', foto: 'img/cat/lara.jpg', leg: 'Kit vermelho com Nossa Senhora' },
    { nome: 'João Gustavo', cor: '#4E7EC2', motivo: 'urso', foto: 'img/cat/joao-gustavo.jpg', leg: 'Kit azul claro' }
  ];
  const arco = $('#arco'), legenda = $('#arcoLegenda');
  HERO.forEach((h, i) => {
    const img = new Image();
    img.alt = `${h.leg}, com o nome ${h.nome} bordado`;
    img.decoding = 'async';
    if (i > 0) img.loading = 'lazy';
    img.src = h.foto;
    if (i === 0) img.classList.add('on');
    arco.insertBefore(img, legenda);
  });
  legenda.textContent = HERO[0].leg;
  const bastidorEl = $('#bastidor');
  const bastidor = MilluAtelie.iniciarBastidor(bastidorEl, HERO);
  bastidorEl.addEventListener('bordou', e => {
    const i = HERO.indexOf(e.detail);
    $$('img', arco).forEach((im, k) => im.classList.toggle('on', k === i));
    legenda.textContent = e.detail.leg;
  });

  // ------------------------------------------------------------ abertura
  const abertura = $('#abertura');
  let abriu = false;
  function terminarAbertura() {
    if (abriu) return; abriu = true;
    document.body.classList.remove('abrindo');
    abertura.classList.add('sai');
    setTimeout(() => abertura.remove(), 1050);
    setTimeout(() => { iniciarRevelar(); bastidor && bastidor.comecar(); aoRolar(); }, 250);
  }
  // a logo abre o site toda vez que alguém entra (pedido do Breno)
  const caixaLogo = $('#abLogo');
  if (noBastidor) caixaLogo.classList.add('v-b');
  if (variante === 'e') caixaLogo.classList.add('v-e');
  if (reduz) {
    // celular com "reduzir movimento": a logo aparece pronta, sem se desenhar
    MilluLogo.mount(caixaLogo, { variante, animar: false });
    abertura.classList.add('frase');
    $('.ab-pular').addEventListener('click', terminarAbertura);
    setTimeout(terminarAbertura, 1800);
  } else {
    const ctl = MilluLogo.mount(caixaLogo, {
      variante, animar: true,
      aoTerminar: () => { abertura.classList.add('frase'); setTimeout(terminarAbertura, 1000); }
    });
    setTimeout(() => abertura.classList.add('frase'), Math.max(600, (ctl.duracao || 3000) * .72));
    $('.ab-pular').addEventListener('click', () => { ctl.finish && ctl.finish(); terminarAbertura(); });
    setTimeout(terminarAbertura, 8000); // segurança
  }

  // ------------------------------------------------------------ faixa
  const frases = ['Bordado com o nome do bebê', 'Kits completos de tricô', 'Até 6x sem juros', 'Desconto no Pix', 'Envio para o Brasil e o exterior', 'Tamanho único P', 'Feito com amor em Minas'];
  const bloco = frases.map(f => `<span>${f} <i>✿</i></span>`).join('');
  $('#faixa').innerHTML = bloco + bloco;

  // ------------------------------------------------------------ catálogo
  const catNome = { menina: 'Kit menina', menino: 'Kit menino', romper: 'Romper', body: 'Body', manta: 'Manta', naninha: 'Naninha', touca: 'Touquinha', sapatinho: 'Sapatinho' };
  // foto: nome de arquivo (img/cat/...) ou endereço completo (foto enviada pelo painel)
  const fotoURL = (f, mini) => /^https?:/.test(f) ? f : `img/cat/${mini ? 'm/' : ''}${f}.jpg`;
  const filtros = $('#filtros'), vitrine = $('#vitrine');
  let catAtual = 'todos';
  function desenharVitrine() {
    const usadas = new Set(M.produtos.map(p => p.cat));
    const cats = M.categorias.filter(c => c.id === 'todos' || usadas.has(c.id));
    if (!cats.some(c => c.id === catAtual)) catAtual = 'todos';
    filtros.innerHTML = cats.map(c => `<button type="button" data-cat="${c.id}" aria-pressed="${c.id === catAtual}">${c.nome}</button>`).join('');
    vitrine.innerHTML = M.produtos.map((p, i) => {
      const desc = p.de && p.preco ? Math.round((1 - p.preco / p.de) * 100) : 0;
      return `<a class="prod rv" href="#p-${p.id}" data-id="${p.id}" data-cat="${p.cat}" style="transition-delay:${(i % 4) * .07}s"${catAtual === 'todos' || catAtual === p.cat ? '' : ' hidden'}>
        <span class="foto"><img src="${fotoURL(p.fotos[0], true)}" alt="${esc(p.nome)}" loading="lazy" width="560" height="700">
          ${desc >= 3 ? `<span class="desc">-${desc}%</span>` : ''}
          ${p.naFoto ? `<span class="na-foto">na foto: <em>${esc(p.naFoto)}</em></span>` : ''}</span>
        <span class="info"><span class="cat">${catNome[p.cat] || ''}</span><h3>${esc(p.nome)}</h3>
          <span class="preco"><b>${p.preco ? brl(p.preco) : 'Consulte'}</b>${p.de ? `<s>${brl(p.de)}</s>` : ''}</span>
          ${p.parcelas && p.preco ? `<span class="parc">${p.parcelas}x de ${brl(p.preco / p.parcelas)} sem juros</span>` : '<span class="parc">Desconto no Pix</span>'}</span>
      </a>`;
    }).join('');
  }
  desenharVitrine();
  filtros.addEventListener('click', e => {
    const b = e.target.closest('[data-cat]'); if (!b) return;
    $$('button', filtros).forEach(x => x.setAttribute('aria-pressed', x === b));
    catAtual = b.dataset.cat;
    $$('.prod', vitrine).forEach(card => {
      const mostra = catAtual === 'todos' || card.dataset.cat === catAtual;
      card.hidden = !mostra;
      if (mostra) card.classList.add('on');
    });
  });

  // ------------------------------------------------------------ catálogo online (painel da Millu)
  // o site abre com o catálogo de js/dados.js; se o catálogo online responder, ele substitui
  // (só as peças ativas). Se o serviço estiver fora do ar, fica o de dados.js.
  // catálogo: 1º o painel da loja (Supabase); se falhar, a cópia diária guardada no próprio site; se falhar, o dados.js
  function aplicarCatalogo(linhas) {
    if (!Array.isArray(linhas) || !linhas.length) return false;
    const lista = linhas.map(l => Object.assign({}, l.dados, { id: l.id })).filter(p => p.fotos && p.fotos.length && p.nome);
    if (!lista.length) return false;
    M.produtos = lista;
    desenharVitrine();
    $$('.prod', vitrine).forEach(c => c.classList.add('on'));
    if (location.hash.startsWith('#p-') && !fichaAberta) { const p = M.produtos.find(x => '#p-' + x.id === location.hash); if (p) abrirFicha(p, false); }
    return true;
  }
  function buscar(url, opcoes) {
    const ctrl = new AbortController(); setTimeout(() => ctrl.abort(), 6000);
    return fetch(url, Object.assign({ signal: ctrl.signal }, opcoes)).then(r => (r.ok ? r.json() : Promise.reject(r.status)));
  }
  function carregarOnline() {
    if (!M.online || !M.online.url) return;
    buscar(`${M.online.url}/rest/v1/produtos?select=id,dados&ativo=eq.true&order=ordem.asc`, {
      headers: { apikey: M.online.chave, Authorization: `Bearer ${M.online.chave}` }
    }).then(linhas => { if (!aplicarCatalogo(linhas)) throw 0; })
      .catch(() => buscar('js/catalogo-reserva.json', { cache: 'no-cache' }).then(aplicarCatalogo).catch(() => {}));
  }

  // ------------------------------------------------------------ ficha do produto
  const ficha = $('#ficha'), trilho = $('#fichaTrilho'), pontos = $('#fichaPontos'), info = $('#fichaInfo');
  let fichaAberta = null;
  function msgPedido(p, nome) {
    return `Olá, Millu! 😊 Vim pelo site e tenho interesse no *${p.nome}*${p.preco ? ` (${brl(p.preco)})` : ''}.` +
      (nome ? `\nNome para bordar: *${nome}*` : '') + '\nPode me passar o prazo e o frete?';
  }
  function abrirFicha(p, empurrar = true) {
    fichaAberta = p;
    trilho.innerHTML = p.fotos.map((f, i) => `<img src="${fotoURL(f)}" alt="${esc(p.nome)}${i ? ', detalhe' : ''}">`).join('');
    trilho.scrollLeft = 0;
    pontos.innerHTML = p.fotos.length > 1 ? p.fotos.map((_, i) => `<button type="button" aria-label="Foto ${i + 1}" class="${i ? '' : 'on'}"></button>`).join('') : '';
    const kit = p.cat === 'menina' || p.cat === 'menino';
    info.innerHTML = `
      <p class="kicker">${catNome[p.cat]}</p>
      <h3 id="fichaTitulo">${esc(p.nome)}</h3>
      <div><div class="preco" style="padding-top:0"><b>${p.preco ? brl(p.preco) : 'Consulte'}</b>${p.de ? `<s>${brl(p.de)}</s>` : ''}</div>
        ${p.parcelas && p.preco ? `<p class="parc">ou ${p.parcelas}x de ${brl(p.preco / p.parcelas)} sem juros no cartão</p>` : ''}</div>
      <div class="selos-mini"><span>Desconto no Pix</span><span>Brasil e exterior</span>${kit || p.cat === 'romper' ? '<span>Tamanho único P</span>' : ''}</div>
      <div><h4 style="margin:0 0 10px">${kit ? 'O que vem no kit' : 'O que vem'}</h4><ul class="itens">${p.itens.map(i => `<li>${esc(i)}</li>`).join('')}</ul></div>
      ${p.detalhes ? `<ul class="itens">${p.detalhes.map(i => `<li>${esc(i)}</li>`).join('')}</ul>` : ''}
      ${p.nota ? `<p class="miudo">${esc(p.nota)}</p>` : ''}
      <div class="ficha-nome">
        <label for="fichaNome">Nome para bordar <span style="font-weight:600;color:var(--ink-3)">(opcional)</span></label>
        <input id="fichaNome" type="text" maxlength="18" autocomplete="off" autocapitalize="words" spellcheck="false" placeholder="Ex.: ${esc(p.naFoto || 'Helena')}" enterkeyhint="done">
        <div class="previa" aria-hidden="true"></div>
      </div>
      <div class="ficha-acoes">
        <a class="btn btn-zap" id="fichaPedir" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" fill="currentColor"><use href="#i-zap"/></svg>Pedir no WhatsApp</a>
        ${p.atelie ? '<button class="btn btn-sec" type="button" id="fichaAtelie">Ver o nome bordado nesta peça</button>' : ''}
      </div>
      <p class="ficha-nota">O frete e o prazo são confirmados no WhatsApp. <a href="#frete" id="fichaFrete">Ver estimativa de frete</a></p>`;
    const campo = $('#fichaNome', info), previa = $('.previa', info), pedir = $('#fichaPedir', info);
    const atualizar = () => { const n = campo.value.trim(); previa.textContent = n; pedir.href = zap(msgPedido(p, n)); };
    campo.addEventListener('input', atualizar);
    campo.addEventListener('keydown', e => { if (e.key === 'Enter') campo.blur(); });
    atualizar();
    const btnAt = $('#fichaAtelie', info);
    if (btnAt) btnAt.addEventListener('click', () => {
      const nome = campo.value.trim();
      fecharFicha();
      atelie && atelie.aplicar(Object.assign({}, p.atelie, nome ? { nome } : {}));
      setTimeout(() => $('#atelie').scrollIntoView({ behavior: reduz ? 'auto' : 'smooth' }), 60);
    });
    $('#fichaFrete', info).addEventListener('click', e => { e.preventDefault(); fecharFicha(); setTimeout(() => $('#frete').scrollIntoView({ behavior: reduz ? 'auto' : 'smooth' }), 60); });
    ficha.classList.add('on');
    document.documentElement.style.overflow = 'hidden';
    if (empurrar) history.pushState({ ficha: p.id }, '', '#p-' + p.id);
    setTimeout(() => $('.ficha-fechar').focus({ preventScroll: true }), 50);
  }
  function fecharFicha(mexerHistorico = true) {
    if (!fichaAberta) return;
    fichaAberta = null;
    ficha.classList.remove('on');
    document.documentElement.style.overflow = '';
    if (mexerHistorico && location.hash.startsWith('#p-')) history.replaceState(null, '', location.pathname + location.search);
  }
  vitrine.addEventListener('click', e => {
    const a = e.target.closest('.prod'); if (!a) return;
    e.preventDefault();
    const p = M.produtos.find(x => x.id === a.dataset.id);
    if (p) abrirFicha(p);
  });
  ficha.addEventListener('click', e => { if (e.target.closest('[data-fechar]')) fecharFicha(); });
  carregarOnline();
  trilho.addEventListener('scroll', () => {
    const i = Math.round(trilho.scrollLeft / trilho.clientWidth);
    $$('button', pontos).forEach((b, k) => b.classList.toggle('on', k === i));
  }, { passive: true });
  pontos.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    const i = $$('button', pontos).indexOf(b);
    trilho.scrollTo({ left: i * trilho.clientWidth, behavior: 'smooth' });
  });
  addEventListener('popstate', () => {
    if (location.hash.startsWith('#p-')) { const p = M.produtos.find(x => '#p-' + x.id === location.hash); if (p && !fichaAberta) abrirFicha(p, false); }
    else if (fichaAberta) fecharFicha(false);
  });
  addEventListener('keydown', e => { if (e.key === 'Escape') { fecharFicha(); fecharStory(); } });
  if (location.hash.startsWith('#p-')) {
    const p = M.produtos.find(x => '#p-' + x.id === location.hash);
    if (p) setTimeout(() => abrirFicha(p, false), 400);
  }

  // ------------------------------------------------------------ ateliê
  const atelie = MilluAtelie.iniciarAtelie($('#atelieApp'));
  MilluAtelie.atual = atelie;

  // ------------------------------------------------------------ stories
  const story = $('#story'), sBarras = $('#storyBarras'), sImg = $('#storyImg'), sLeg = $('#storyLeg');
  $('#bolinhas').innerHTML = M.stories.map(s => `<button class="bolinha" type="button" data-story="${s.id}"><span class="anel"><img src="${s.capa}" alt="" loading="lazy"></span>${s.titulo}</button>`).join('');
  $('#storyAv').innerHTML = '';
  MilluLogo.mount($('#storyAv'), { variante: (noBastidor || variante === 'e') ? variante : 'a', animar: false });
  let sAtual = null, sIdx = 0, sT0 = 0, sRaf = 0, sPausa = false, sPausaEm = 0;
  const DUR = 4800;
  function linkDestaque(s) {
    const mapa = { clientes: M.destaques.clientes, mimos: M.destaques.entregas, bastidores: M.destaques.premio };
    return mapa[s.id] || M.instagram;
  }
  function mostrarSlide() {
    const s = sAtual, it = s.itens[sIdx];
    sImg.src = it.img; sImg.alt = it.txt;
    $('#storyTitulo').textContent = s.titulo;
    const ultimo = sIdx === s.itens.length - 1;
    sLeg.innerHTML = esc(it.txt) + (ultimo ? `<br><a class="btn btn-sec btn-peq" href="${linkDestaque(s)}" target="_blank" rel="noopener">Ver mais no Instagram</a>` : '');
    sBarras.innerHTML = s.itens.map((_, i) => `<i><b style="width:${i < sIdx ? 100 : 0}%"></b></i>`).join('');
    sT0 = performance.now();
    const prox = s.itens[sIdx + 1]; if (prox) { const pi = new Image(); pi.src = prox.img; }
  }
  function tick(now) {
    if (!sAtual) return;
    if (!sPausa) {
      const p = Math.min(1, (now - sT0) / DUR);
      const b = sBarras.children[sIdx] && sBarras.children[sIdx].firstChild;
      if (b) b.style.width = (p * 100).toFixed(1) + '%';
      if (p >= 1) { avancar(1); }
    }
    sRaf = requestAnimationFrame(tick);
  }
  function avancar(d) {
    const s = sAtual; if (!s) return;
    const n = sIdx + d;
    if (n < 0) { sIdx = 0; mostrarSlide(); return; }
    if (n >= s.itens.length) {
      const gi = M.stories.indexOf(s);
      if (gi < M.stories.length - 1) { sAtual = M.stories[gi + 1]; sIdx = 0; mostrarSlide(); } else fecharStory();
      return;
    }
    sIdx = n; mostrarSlide();
  }
  function abrirStory(id, i = 0) {
    sAtual = M.stories.find(s => s.id === id) || M.stories[0]; sIdx = i;
    story.classList.add('on');
    document.documentElement.style.overflow = 'hidden';
    mostrarSlide();
    cancelAnimationFrame(sRaf); sRaf = requestAnimationFrame(tick);
  }
  function fecharStory() {
    if (!sAtual) return;
    sAtual = null; cancelAnimationFrame(sRaf);
    story.classList.remove('on');
    document.documentElement.style.overflow = '';
  }
  $('#bolinhas').addEventListener('click', e => { const b = e.target.closest('[data-story]'); if (b) abrirStory(b.dataset.story); });
  $('#mural').addEventListener('click', e => { const f = e.target.closest('[data-story]'); if (f) abrirStory(f.dataset.story, +f.dataset.i); });
  $('.story-fechar').addEventListener('click', fecharStory);
  // toque rápido navega; segurar pausa; arrastar para baixo fecha
  let tX = 0, tY = 0, tT = 0;
  const tela = $('.story-tela');
  tela.addEventListener('pointerdown', e => {
    if (e.target.closest('a,.story-fechar')) return;
    tX = e.clientX; tY = e.clientY; tT = performance.now(); sPausa = true; sPausaEm = tT;
  });
  tela.addEventListener('pointerup', e => {
    if (e.target.closest('a,.story-fechar')) return;
    const dt = performance.now() - tT, dy = e.clientY - tY;
    sT0 += performance.now() - sPausaEm; sPausa = false;
    if (dy > 90) { fecharStory(); return; }
    if (dt < 260) { const r = tela.getBoundingClientRect(); avancar(e.clientX - r.left < r.width * .35 ? -1 : 1); }
  });
  tela.addEventListener('pointercancel', () => { sPausa = false; });
  story.addEventListener('click', e => { if (e.target === story) fecharStory(); });
  addEventListener('keydown', e => { if (!sAtual) return; if (e.key === 'ArrowRight') avancar(1); if (e.key === 'ArrowLeft') avancar(-1); });

  // ------------------------------------------------------------ frete
  let regiaoUsada = null;
  $$('.alterna [data-onde]').forEach(b => b.addEventListener('click', () => {
    $$('.alterna [data-onde]').forEach(x => x.setAttribute('aria-pressed', x === b));
    $$('[data-painel-onde]').forEach(p => (p.hidden = p.dataset.painelOnde !== b.dataset.onde));
  }));
  const pais = $('#pais'), btnPais = $('#btnPais');
  pais.innerHTML = M.paises.map(p => `<option>${p}</option>`).join('');
  const atualizarPais = () => { btnPais.href = zap(`Olá, Millu! 😊 Moro em ${pais.value === 'Outro país' ? '(meu país)' : pais.value} e quero uma cotação de frete internacional para um kit.`); };
  pais.addEventListener('change', atualizarPais); atualizarPais();
  const cep = $('#cep'), resFrete = $('#resFrete');
  cep.addEventListener('input', () => {
    const d = cep.value.replace(/\D/g, '').slice(0, 8);
    cep.value = d.length > 5 ? d.slice(0, 5) + '-' + d.slice(5) : d;
  });
  $('#formCep').addEventListener('submit', async e => {
    e.preventDefault();
    const d = cep.value.replace(/\D/g, '');
    resFrete.classList.add('on');
    if (d.length !== 8) { resFrete.innerHTML = '<p class="erro">Digite os 8 números do CEP.</p>'; return; }
    resFrete.innerHTML = '<p class="miudo">Calculando…</p>';
    let dados = null;
    try { const r = await fetch(`https://viacep.com.br/ws/${d}/json/`); dados = await r.json(); } catch (er) { dados = null; }
    if (!dados || dados.erro) { resFrete.innerHTML = '<p class="erro">Não achamos esse CEP. Confira os números e tente de novo.</p>'; return; }
    const reg = Object.values(M.frete).find(r => r.ufs.includes(dados.uf));
    if (!reg) { resFrete.innerHTML = '<p class="erro">Não conseguimos estimar esse CEP. Fale com a Millu no WhatsApp.</p>'; return; }
    regiaoUsada = reg;
    const faixa = ([a, b]) => `${brl(a).replace(',00', '')} a ${brl(b).replace(',00', '')}`;
    resFrete.innerHTML = `
      <p class="res-cidade">Para ${esc(dados.localidade)}/${esc(dados.uf)} <span class="miudo">(${esc(reg.regiao)})</span></p>
      <div class="res-op"><div><b>PAC</b><span>${reg.pacDias[0]} a ${reg.pacDias[1]} dias úteis</span></div><strong>${faixa(reg.pac)}</strong></div>
      <div class="res-op"><div><b>SEDEX</b><span>${reg.sedexDias[0]} a ${reg.sedexDias[1]} dias úteis</span></div><strong>${faixa(reg.sedex)}</strong></div>
      <a class="btn btn-zap btn-peq" target="_blank" rel="noopener" href="${zap(`Olá, Millu! 😊 Quero saber o frete exato de um kit para o CEP ${cep.value} (${dados.localidade}/${dados.uf}).`)}"><svg viewBox="0 0 24 24" fill="currentColor"><use href="#i-zap"/></svg>Pedir o valor exato</a>`;
    if (dpp.value) calcularPrazo(); // refaz a contagem com o prazo de entrega da região
  });

  // ------------------------------------------------------------ quanto falta para o bebê chegar? (contagem ao vivo)
  // Em vez de uma data-limite (que dá margem para deixar para depois), mostra quanto falta para o parto,
  // a semana da gestação e o que acontece se a pessoa pedir HOJE.
  const dpp = $('#dpp'), resPrazo = $('#resPrazo');
  const hoje = new Date(); hoje.setHours(12, 0, 0, 0);
  const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  dpp.min = iso(hoje);
  const max = new Date(hoje); max.setDate(max.getDate() + 300); dpp.max = iso(max);
  // dias úteis: pula fim de semana e feriados nacionais (fixos + Carnaval, Sexta-feira Santa e Corpus Christi)
  const pascoa = a => {
    const b = a % 19, c = Math.floor(a / 100), d = a % 100, e = Math.floor(c / 4), f = c % 4, g = Math.floor((c + 8) / 25), h = Math.floor((c - g + 1) / 3);
    const i = (19 * b + c - e - h + 15) % 30, k = Math.floor(d / 4), l = d % 4, m = (32 + 2 * f + 2 * k - i - l) % 7, n = Math.floor((b + 11 * i + 22 * m) / 451);
    return new Date(a, Math.floor((i + m - 7 * n + 114) / 31) - 1, ((i + m - 7 * n + 114) % 31) + 1, 12);
  };
  const feriados = new Set();
  [hoje.getFullYear(), hoje.getFullYear() + 1].forEach(a => {
    ['01-01', '04-21', '05-01', '09-07', '10-12', '11-02', '11-15', '11-20', '12-25'].forEach(md => feriados.add(`${a}-${md}`));
    const p = pascoa(a);
    [-48, -47, -2, 60].forEach(k => { const x = new Date(p); x.setDate(x.getDate() + k); feriados.add(iso(x)); });
  });
  const util = d => d.getDay() !== 0 && d.getDay() !== 6 && !feriados.has(iso(d));
  const maisUteis = (d, n) => { const r = new Date(d); let k = 0; while (k < n) { r.setDate(r.getDate() + 1); if (util(r)) k++; } return r; };
  const dataBR = d => `${d.getDate() === 1 ? '1º' : d.getDate()} de ${d.toLocaleDateString('pt-BR', { month: 'long' })}`;
  const dois = n => String(n).padStart(2, '0');
  function notaPrazo() {
    $('#notaPrazo').textContent = `Datas aproximadas: cerca de ${M.producaoDiasUteis} dias úteis de produção (a Millu confirma no pedido) mais o prazo de entrega` +
      (regiaoUsada ? ` para ${regiaoUsada.regiao}.` : ' (calcule o frete para usar o prazo da sua região).');
  }
  notaPrazo();
  let relogio = 0;
  function calcularPrazo() {
    clearInterval(relogio);
    resPrazo.classList.add('on');
    resPrazo.classList.remove('cheio', 'urgente');
    if (!dpp.value) { resPrazo.innerHTML = '<p class="erro">Escolha a data prevista do parto.</p>'; return; }
    const parto = new Date(dpp.value + 'T12:00:00');
    if (isNaN(parto) || parto < hoje) { resPrazo.innerHTML = '<p class="erro">Escolha uma data a partir de hoje.</p>'; return; }
    notaPrazo();
    const alvo = new Date(dpp.value + 'T00:00:00').getTime();
    const entrega = regiaoUsada ? regiaoUsada.pacDias[1] : 10;
    const pronto = maisUteis(hoje, M.producaoDiasUteis);
    const emCasa = maisUteis(pronto, entrega);
    const ideal = new Date(parto); ideal.setDate(ideal.getDate() - M.folgaAntesDoParto);
    const nivel = emCasa > parto ? 'tarde' : emCasa > ideal ? 'apertado' : 'ok';
    const gest = 280 - Math.round((parto - hoje) / 864e5); // dias de gestação hoje (40 semanas = 280 dias)
    const sem = Math.floor(gest / 7), dd = gest % 7;
    const restam = Math.max(0, Math.floor((alvo - Date.now()) / 864e5));
    const link = zap(`Olá, Millu! 😊 O bebê está previsto para ${parto.toLocaleDateString('pt-BR')} e quero garantir o kit agora!`);
    const botao = txt => `<a class="btn btn-zap" target="_blank" rel="noopener" href="${link}"><svg viewBox="0 0 24 24" fill="currentColor"><use href="#i-zap"/></svg>${txt}</a>`;
    let html = `
      <p class="cont-rot"><i class="vivo"></i>Faltam</p>
      <span class="sr">Faltam ${restam} dias para a chegada do bebê.</span>
      <div class="contagem" aria-hidden="true">
        <div><b data-u="d">${restam}</b><span>dias</span></div><div><b data-u="h">00</b><span>horas</span></div><div><b data-u="m">00</b><span>min</span></div><div><b data-u="s">00</b><span>seg</span></div>
      </div>
      <p class="cont-sub">para a chegada do bebê ♡ <b>${dataBR(parto)}</b></p>`;
    if (gest >= 0) html += `
      <div class="gestacao">
        <div class="gest-topo"><span>Gestação</span><b>${sem} semana${sem === 1 ? '' : 's'}${dd ? ` e ${dd} dia${dd > 1 ? 's' : ''}` : ''}</b></div>
        <div class="gest-barra"><i style="--p:${Math.min(100, gest / 2.8).toFixed(1)}%"></i></div>
      </div>`;
    if (nivel === 'ok') html += `
      <p class="cont-pedir"><b>Pedindo hoje</b>, fica assim:</p>
      <div class="linha-tempo">
        <div class="lt-item" style="--c:var(--rosa)"><div><b>Pedido e nome do bebê</b><span>hoje, ${dataBR(hoje)}</span></div></div>
        <div class="lt-item" style="--c:var(--lilas)"><div><b>Bordado pronto</b><span>por volta de ${dataBR(pronto)}</span></div></div>
        <div class="lt-item" style="--c:var(--azul)"><div><b>Kit em casa</b><span>por volta de ${dataBR(emCasa)}</span></div></div>
        <div class="lt-item" style="--c:var(--ouro)"><div><b>Chegada do bebê</b><span>${dataBR(parto)} ♡</span></div></div>
      </div>
      ${botao('Garantir o meu kit agora')}
      <p class="cont-nota">Cada kit é bordado sob encomenda, com o nome do bebê. Quanto antes o pedido, mais tranquila a espera.</p>`;
    else html += `
      <div class="alerta"><b>${nivel === 'tarde' ? 'Corra!' : 'Está em cima da hora!'}</b> ${nivel === 'tarde'
        ? `Pelo prazo normal, pedindo hoje o kit chegaria por volta de ${dataBR(emCasa)}, depois da data prevista. Chame a Millu agora para ver se ainda dá tempo.`
        : `Pedindo hoje, o kit chega por volta de ${dataBR(emCasa)}, bem pertinho do parto. Chame a Millu agora para garantir o seu.`}</div>
      ${botao(nivel === 'tarde' ? 'Falar com a Millu agora' : 'Garantir o meu kit agora')}`;
    resPrazo.innerHTML = html;
    resPrazo.classList.toggle('urgente', nivel !== 'ok');
    const u = k => $(`[data-u="${k}"]`, resPrazo);
    const cd = u('d'), ch = u('h'), cm = u('m'), cs = u('s');
    const tique = () => {
      const t = Math.max(0, Math.floor((alvo - Date.now()) / 1000));
      cd.textContent = Math.floor(t / 86400);
      ch.textContent = dois(Math.floor(t / 3600) % 24);
      cm.textContent = dois(Math.floor(t / 60) % 60);
      cs.textContent = dois(t % 60);
    };
    tique(); relogio = setInterval(tique, 1000);
    requestAnimationFrame(() => requestAnimationFrame(() => resPrazo.classList.add('cheio')));
  }
  $('#formDpp').addEventListener('submit', e => { e.preventDefault(); calcularPrazo(); });
  dpp.addEventListener('change', () => { if (dpp.value && +dpp.value.slice(0, 4) >= hoje.getFullYear()) calcularPrazo(); });

  // ------------------------------------------------------------ dúvidas: abre uma por vez
  $$('.duvidas-lista details').forEach(d => d.addEventListener('toggle', () => {
    if (d.open) $$('.duvidas-lista details').forEach(o => { if (o !== d) o.open = false; });
  }));

  // ------------------------------------------------------------ nome Millu (Mil + Lu)
  const origem = $('#nomeOrigem');
  new IntersectionObserver((es, io) => es.forEach(e => { if (e.isIntersecting) { setTimeout(() => origem.classList.add('on'), 500); io.disconnect(); } }), { threshold: .6 }).observe(origem);

  // ------------------------------------------------------------ corações subindo na chamada final
  const cor = $('#coracoes');
  if (!reduz) cor.innerHTML = Array.from({ length: 16 }, (_, i) => `<i style="left:${(i * 6.3 + (i % 3) * 2) % 100}%;font-size:${12 + (i * 7) % 18}px;animation-duration:${7 + (i * 5) % 7}s;animation-delay:${-(i * 1.3) % 9}s">♥</i>`).join('');
})();

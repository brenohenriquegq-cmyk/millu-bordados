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

  // ------------------------------------------------------------ logo escolhida (?logo=a|b|c)
  const pedida = (new URLSearchParams(location.search).get('logo') || '').toLowerCase();
  if (['a', 'b', 'c'].includes(pedida)) sessionStorage.setItem('millu-logo', pedida);
  const variante = ['a', 'b', 'c'].includes(pedida) ? pedida : (sessionStorage.getItem('millu-logo') || 'a');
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
  if (sessionStorage.getItem('millu-abertura') || reduz) {
    abertura.remove(); abriu = true;
    document.body.classList.remove('abrindo');
    iniciarRevelar(); bastidor && bastidor.comecar();
  } else {
    sessionStorage.setItem('millu-abertura', '1');
    const caixa = $('#abLogo');
    if (variante === 'b') caixa.classList.add('v-b');
    const ctl = MilluLogo.mount(caixa, {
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
  const catNome = { menina: 'Kit menina', menino: 'Kit menino', romper: 'Romper', naninha: 'Naninha', touca: 'Touquinha', sapatinho: 'Sapatinho' };
  const filtros = $('#filtros'), vitrine = $('#vitrine');
  filtros.innerHTML = M.categorias.map((c, i) => `<button type="button" data-cat="${c.id}" aria-pressed="${i === 0}">${c.nome}</button>`).join('');
  vitrine.innerHTML = M.produtos.map((p, i) => {
    const desc = p.de ? Math.round((1 - p.preco / p.de) * 100) : 0;
    return `<a class="prod rv" href="#p-${p.id}" data-id="${p.id}" data-cat="${p.cat}" style="transition-delay:${(i % 4) * .07}s">
      <span class="foto"><img src="img/cat/m/${p.fotos[0]}.jpg" alt="${esc(p.nome)}" loading="lazy" width="560" height="700">
        ${desc >= 3 ? `<span class="desc">-${desc}%</span>` : ''}
        ${p.naFoto ? `<span class="na-foto">na foto: <em>${esc(p.naFoto)}</em></span>` : ''}</span>
      <span class="info"><span class="cat">${catNome[p.cat]}</span><h3>${esc(p.nome)}</h3>
        <span class="preco"><b>${brl(p.preco)}</b>${p.de ? `<s>${brl(p.de)}</s>` : ''}</span>
        ${p.parcelas ? `<span class="parc">${p.parcelas}x de ${brl(p.preco / p.parcelas)} sem juros</span>` : '<span class="parc">Desconto no Pix</span>'}</span>
    </a>`;
  }).join('');
  filtros.addEventListener('click', e => {
    const b = e.target.closest('[data-cat]'); if (!b) return;
    $$('button', filtros).forEach(x => x.setAttribute('aria-pressed', x === b));
    const cat = b.dataset.cat;
    $$('.prod', vitrine).forEach(card => {
      const mostra = cat === 'todos' || card.dataset.cat === cat;
      card.hidden = !mostra;
      if (mostra) card.classList.add('on');
    });
  });

  // ------------------------------------------------------------ ficha do produto
  const ficha = $('#ficha'), trilho = $('#fichaTrilho'), pontos = $('#fichaPontos'), info = $('#fichaInfo');
  let fichaAberta = null;
  function msgPedido(p, nome) {
    return `Olá, Millu! 😊 Vim pelo site e tenho interesse no *${p.nome}* (${brl(p.preco)}).` +
      (nome ? `\nNome para bordar: *${nome}*` : '') + '\nPode me passar o prazo e o frete?';
  }
  function abrirFicha(p, empurrar = true) {
    fichaAberta = p;
    trilho.innerHTML = p.fotos.map((f, i) => `<img src="img/cat/${f}.jpg" alt="${esc(p.nome)}${i ? ', detalhe' : ''}">`).join('');
    trilho.scrollLeft = 0;
    pontos.innerHTML = p.fotos.length > 1 ? p.fotos.map((_, i) => `<button type="button" aria-label="Foto ${i + 1}" class="${i ? '' : 'on'}"></button>`).join('') : '';
    const kit = p.cat === 'menina' || p.cat === 'menino';
    info.innerHTML = `
      <p class="kicker">${catNome[p.cat]}</p>
      <h3 id="fichaTitulo">${esc(p.nome)}</h3>
      <div><div class="preco" style="padding-top:0"><b>${brl(p.preco)}</b>${p.de ? `<s>${brl(p.de)}</s>` : ''}</div>
        ${p.parcelas ? `<p class="parc">ou ${p.parcelas}x de ${brl(p.preco / p.parcelas)} sem juros no cartão</p>` : ''}</div>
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
  MilluLogo.mount($('#storyAv'), { variante: variante === 'b' ? 'b' : 'a', animar: false });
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
  });

  // ------------------------------------------------------------ vai chegar a tempo?
  const dpp = $('#dpp'), resPrazo = $('#resPrazo');
  const hoje = new Date(); hoje.setHours(12, 0, 0, 0);
  const iso = d => d.toISOString().slice(0, 10);
  dpp.min = iso(hoje);
  const max = new Date(hoje); max.setDate(max.getDate() + 300); dpp.max = iso(max);
  $('#notaPrazo').textContent = `Conta feita com cerca de ${M.producaoDiasUteis} dias úteis de produção (a Millu confirma no pedido) mais o prazo de entrega, para o kit estar em casa por volta da 36ª semana.`;
  const menosUteis = (d, n) => { const r = new Date(d); let k = 0; while (k < n) { r.setDate(r.getDate() - 1); const w = r.getDay(); if (w !== 0 && w !== 6) k++; } return r; };
  const dataBR = d => d.toLocaleDateString('pt-BR', { day: '2-digit', month: 'long' });
  const semana = d => d.toLocaleDateString('pt-BR', { weekday: 'long' });
  $('#formDpp').addEventListener('submit', e => {
    e.preventDefault();
    resPrazo.classList.add('on');
    if (!dpp.value) { resPrazo.innerHTML = '<p class="erro">Escolha a data prevista do parto.</p>'; return; }
    const parto = new Date(dpp.value + 'T12:00:00');
    const emCasa = new Date(parto); emCasa.setDate(emCasa.getDate() - M.folgaAntesDoParto);
    const entrega = regiaoUsada ? regiaoUsada.pacDias[1] : 10;
    const pronto = menosUteis(emCasa, entrega);
    const pedir = menosUteis(pronto, M.producaoDiasUteis);
    const apertado = pedir < hoje;
    resPrazo.innerHTML = apertado
      ? `<p class="destaque-data">Está apertadinho!</p><p>Pelo prazo padrão, o ideal seria ter pedido até ${dataBR(pedir)}. Mas fale com a Millu agora: ela vê com você o que dá para fazer.</p>
         <a class="btn btn-zap btn-peq" target="_blank" rel="noopener" href="${zap(`Olá, Millu! 😊 Meu bebê está previsto para ${parto.toLocaleDateString('pt-BR')}. Ainda dá tempo de fazer um kit?`)}"><svg viewBox="0 0 24 24" fill="currentColor"><use href="#i-zap"/></svg>Perguntar à Millu</a>`
      : `<p class="miudo" style="margin:0">Faça o seu pedido até</p><p class="destaque-data">${semana(pedir)}, ${dataBR(pedir)}</p>
         <div class="linha-tempo">
           <div class="lt-item" style="--c:var(--rosa)"><div><b>Pedido e nome do bebê</b><span>até ${dataBR(pedir)}</span></div></div>
           <div class="lt-item" style="--c:var(--lilas)"><div><b>Bordado pronto</b><span>até ${dataBR(pronto)}</span></div></div>
           <div class="lt-item" style="--c:var(--azul)"><div><b>Kit em casa</b><span>até ${dataBR(emCasa)}${regiaoUsada ? '' : ' (entrega de até 10 dias úteis)'}</span></div></div>
           <div class="lt-item" style="--c:var(--ouro)"><div><b>Chegada do bebê</b><span>${dataBR(parto)} ♡</span></div></div>
         </div>`;
  });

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

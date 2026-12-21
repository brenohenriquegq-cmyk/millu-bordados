/* =====================================================================
   Ateliê virtual: o nome do bebê "bordado" em cima das peças de verdade.
   Também monta o bastidor do topo do site (nomes se bordando sozinhos).
   ===================================================================== */
(function () {
  const M = window.MILLU, B = window.MilluBordadinhos;
  const NS = 'http://www.w3.org/2000/svg';
  const reduz = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let uidN = 0;

  // ---------------------------------------------------------------- bases
  // posições medidas nas fotos originais (onde a Millu borda de verdade)
  const BASES = [
    { id: 'gola-vermelha', titulo: 'Body com gola de renda', curto: 'Gola renda', img: 'img/atelie/gola-vermelha.jpg', w: 719, h: 900,
      nome: { x: 224, y: 291, ang: 51.5, larg: 152, fs: 60 }, motivo: { x: 530, y: 386, ang: 0, tam: 102 },
      zoom: [70, 66, 580], linha: 'vermelho', thumb: '22% 26%' },
    { id: 'gola-verde', titulo: 'Body com gola de menino', curto: 'Gola menino', img: 'img/atelie/gola-verde.jpg', w: 704, h: 900,
      nome: { x: 256, y: 285, ang: 54.5, larg: 160, fs: 52 }, motivo: { x: 452, y: 334, ang: -6, tam: 90 },
      zoom: [86, 50, 540], linha: 'esmeralda', thumb: '30% 26%' },
    { id: 'gola-lilas', titulo: 'Body com gola de picô', curto: 'Gola picô', img: 'img/atelie/gola-lilas.jpg', w: 706, h: 900,
      nome: { x: 216, y: 259, ang: 57.5, larg: 142, fs: 56 }, motivo: { x: 521, y: 300, ang: -8, tam: 88 },
      zoom: [96, 30, 560], linha: 'lilas', thumb: '24% 24%' },
    { id: 'touca', titulo: 'Touquinha com luvinhas', curto: 'Touquinha', img: 'img/atelie/touca.jpg', w: 716, h: 900,
      nome: { x: 386, y: 374, ang: -3, larg: 300, fs: 84, xComMotivo: 344, largComMotivo: 228 }, motivo: { x: 532, y: 369, ang: 0, tam: 76 },
      zoom: [106, 120, 520], linha: 'esmeralda', thumb: '50% 40%' },
    { id: 'manta', titulo: 'Manta de tricô', curto: 'Manta', manta: true, w: 800, h: 800,
      nome: { x: 400, y: 452, ang: -2, larg: 600, fs: 150, ySemMotivo: 408 }, motivo: { x: 400, y: 262, ang: 0, tam: 140 },
      zoom: [100, 104, 600], linha: 'branco' }
  ];
  const baseDe = id => BASES.find(b => b.id === id) || BASES[0];
  const fonteDe = id => M.fontes.find(f => f.id === id) || M.fontes[0];
  const linhaDe = id => M.linhas.find(l => l.id === id) || M.linhas[0];
  const mantaDe = id => M.mantas.find(m => m.id === id) || M.mantas[0];

  // ---------------------------------------------------------------- cores
  const rgb = h => { const n = parseInt(h.slice(1), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; };
  const dist = (a, b) => { const x = rgb(a), y = rgb(b); return Math.hypot(x[0] - y[0], x[1] - y[1], x[2] - y[2]); };
  const lum = h => { const c = rgb(h); return (c[0] * .3 + c[1] * .59 + c[2] * .11) / 255; };

  // ---------------------------------------------------------------- filtros
  // o "bordado": borda levemente irregular, relevo de linha (luz e brilho) e sombra de contato
  function defsBordado(u) {
    return `
      <filter id="${u}fio" x="-20%" y="-35%" width="140%" height="170%" color-interpolation-filters="sRGB">
        <feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="1" seed="4" result="r"/>
        <feDisplacementMap class="f-desl" in="SourceGraphic" in2="r" scale="1" xChannelSelector="R" yChannelSelector="G" result="d"/>
        <feTurbulence type="fractalNoise" baseFrequency=".035 .8" numOctaves="2" seed="21" result="tx"/>
        <feColorMatrix in="tx" type="matrix" values=".33 .33 .33 0 0  .33 .33 .33 0 0  .33 .33 .33 0 0  0 0 0 0 1" result="txg"/>
        <feComposite in="d" in2="txg" operator="arithmetic" k1=".42" k2=".8" k3="0" k4="0" result="dt"/>
        <feGaussianBlur class="f-alt" in="d" stdDeviation=".9" result="alt"/>
        <feDiffuseLighting class="f-sup" in="alt" surfaceScale="1.7" diffuseConstant="1.1" lighting-color="#fff" result="dif"><feDistantLight class="luz" azimuth="225" elevation="60"/></feDiffuseLighting>
        <feComposite in="dt" in2="dif" operator="arithmetic" k1="1" k2="0" k3="0" k4="0" result="som"/>
        <feSpecularLighting class="f-sup" in="alt" surfaceScale="1.7" specularConstant=".5" specularExponent="15" lighting-color="#fff" result="esp"><feDistantLight class="luz" azimuth="225" elevation="60"/></feSpecularLighting>
        <feComposite in="esp" in2="d" operator="in" result="esp2"/>
        <feComposite in="som" in2="esp2" operator="arithmetic" k1="0" k2="1" k3=".45" k4="0" result="luzf"/>
        <feGaussianBlur class="f-suave" in="luzf" stdDeviation=".35" result="suave"/>
        <feGaussianBlur class="f-sb" in="SourceAlpha" stdDeviation="1" result="s1"/>
        <feOffset class="f-so" in="s1" dx=".5" dy=".9" result="s2"/>
        <feComponentTransfer in="s2" result="s3"><feFuncA type="linear" slope=".24"/></feComponentTransfer>
        <feMerge><feMergeNode in="s3"/><feMergeNode in="suave"/></feMerge>
      </filter>
      <filter id="${u}fioM" x="-15%" y="-15%" width="130%" height="130%" color-interpolation-filters="sRGB">
        <feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="1" seed="9" result="r"/>
        <feDisplacementMap in="SourceGraphic" in2="r" scale=".9" xChannelSelector="R" yChannelSelector="G" result="d"/>
        <feTurbulence type="fractalNoise" baseFrequency=".05 .9" numOctaves="2" seed="23" result="tx"/>
        <feColorMatrix in="tx" type="matrix" values=".33 .33 .33 0 0  .33 .33 .33 0 0  .33 .33 .33 0 0  0 0 0 0 1" result="txg"/>
        <feComposite in="d" in2="txg" operator="arithmetic" k1=".46" k2=".78" k3="0" k4="0" result="dt"/>
        <feGaussianBlur in="d" stdDeviation="1.1" result="alt"/>
        <feDiffuseLighting in="alt" surfaceScale="1.8" diffuseConstant="1.1" lighting-color="#fff" result="dif"><feDistantLight class="luzM" azimuth="225" elevation="60"/></feDiffuseLighting>
        <feComposite in="dt" in2="dif" operator="arithmetic" k1="1" k2="0" k3="0" k4="0" result="som"/>
        <feSpecularLighting in="alt" surfaceScale="1.8" specularConstant=".45" specularExponent="15" lighting-color="#fff" result="esp"><feDistantLight class="luzM" azimuth="225" elevation="60"/></feSpecularLighting>
        <feComposite in="esp" in2="d" operator="in" result="esp2"/>
        <feComposite in="som" in2="esp2" operator="arithmetic" k1="0" k2="1" k3=".4" k4="0" result="luzf"/>
        <feGaussianBlur in="luzf" stdDeviation=".4" result="suave"/>
        <feGaussianBlur in="SourceAlpha" stdDeviation="1.1" result="s1"/>
        <feOffset in="s1" dx=".6" dy="1" result="s2"/>
        <feComponentTransfer in="s2" result="s3"><feFuncA type="linear" slope=".22"/></feComponentTransfer>
        <feMerge><feMergeNode in="s3"/><feMergeNode in="suave"/></feMerge>
      </filter>
      <filter id="${u}somAg" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="1.6"/></filter>
      <linearGradient id="${u}prata" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#8E97AA"/><stop offset=".4" stop-color="#F4F6FA"/><stop offset=".62" stop-color="#C5CBD6"/><stop offset="1" stop-color="#7C8597"/>
      </linearGradient>
      <pattern id="${u}cetim" width="2" height="2" patternUnits="userSpaceOnUse" patternTransform="rotate(-38)">
        <rect class="c1" width="2" height="2" fill="#C8283F"/><rect class="c2" width=".8" height="2" fill="#E25A6E"/>
      </pattern>
      <mask id="${u}mNome" maskUnits="userSpaceOnUse" x="-3000" y="-3000" width="6000" height="6000">
        <polygon class="frente" points="0,0 0,0 0,0 0,0" fill="#fff"/>
      </mask>
      <mask id="${u}mMotivo" maskUnits="userSpaceOnUse" x="-3000" y="-3000" width="6000" height="6000">
        <circle class="roda" cx="50" cy="50" r="0" fill="#fff"/>
      </mask>`;
  }

  function agulhaSVG(u) {
    return `<g class="agulha" opacity="0">
        <path class="fio-solto" d="" fill="none" stroke-linecap="round"/>
        <g class="ag-corpo">
          <path class="ag-sombra" d="" fill="rgba(40,30,30,.38)" filter="url(#${u}somAg)"/>
          <path class="ag-haste" d="" fill="url(#${u}prata)" stroke="#6F788B" stroke-width=".35"/>
          <ellipse class="ag-olho" rx="0" ry="0" fill="#F4F1EC" stroke="#6F788B" stroke-width=".3"/>
        </g>
      </g>`;
  }

  // ---------------------------------------------------------------- tricô da manta
  // desenha o tricô em tons de cinza uma vez; depois só tinge com a cor escolhida
  let tricoCinza = null;
  const tingidos = {};
  function gerarTricoCinza() {
    if (tricoCinza) return tricoCinza;
    const T = 1200, k = T / 800;
    const cv = document.createElement('canvas'); cv.width = cv.height = T;
    const g = cv.getContext('2d', { willReadFrequently: true });
    g.fillStyle = '#5c5c5c'; g.fillRect(0, 0, T, T);
    const sw = 13 * k, rh = 10.4 * k;
    // um ponto (V) desenhado uma vez
    const sp = document.createElement('canvas');
    const spw = Math.ceil(sw * 1.25), sph = Math.ceil(rh * 2.1);
    sp.width = spw; sp.height = sph;
    const s = sp.getContext('2d');
    [-1, 1].forEach(dir => {
      s.save();
      s.translate(spw / 2 + dir * sw * .23, sph / 2);
      s.rotate(dir * .5);
      const gr = s.createLinearGradient(-sw * .3, 0, sw * .3, 0);
      gr.addColorStop(0, '#7d7d7d'); gr.addColorStop(.38, '#e9e9e9'); gr.addColorStop(.55, '#ffffff'); gr.addColorStop(1, '#8c8c8c');
      s.fillStyle = gr; s.beginPath(); s.ellipse(0, 0, sw * .29, rh * .83, 0, 0, Math.PI * 2); s.fill();
      const g2 = s.createLinearGradient(0, -rh * .83, 0, rh * .83);
      g2.addColorStop(0, 'rgba(0,0,0,.3)'); g2.addColorStop(.28, 'rgba(0,0,0,0)'); g2.addColorStop(.75, 'rgba(0,0,0,0)'); g2.addColorStop(1, 'rgba(0,0,0,.34)');
      s.fillStyle = g2; s.fill();
      s.restore();
    });
    // furinhos do ponto rendado (faixa em zigue-zague perto da barra)
    const furos = [];
    for (let i = -1; i < 800 / 26 + 2; i++) {
      const x = i * 26 + 13, d = Math.abs(((i % 4) + 4) % 4 - 2) * 13;
      furos.push([x * k, (600 + d) * k], [x * k, (640 + d) * k]);
    }
    const perto = (x, y) => furos.some(([fx, fy]) => Math.abs(fx - x) < sw * .5 && Math.abs(fy - y) < rh * .55);
    let semente = 7;
    const rnd = () => ((semente = (semente * 16807) % 2147483647) / 2147483647);
    for (let r = -1; r * rh < T + rh; r++) {
      const y = r * rh;
      if (y > 736 * k) break;
      for (let c = -1; c * sw < T + sw; c++) {
        const x = c * sw + sw / 2;
        if (perto(x, y)) continue;
        g.globalAlpha = .86 + rnd() * .14;
        g.drawImage(sp, x - spw / 2 + (rnd() - .5) * .8, y - sph / 2 + (rnd() - .5) * .8);
      }
    }
    g.globalAlpha = 1;
    furos.forEach(([x, y]) => {
      const gr = g.createRadialGradient(x, y, 0, x, y, sw * .6);
      gr.addColorStop(0, '#2e2e2e'); gr.addColorStop(.5, '#3c3c3c'); gr.addColorStop(.72, '#bdbdbd'); gr.addColorStop(.88, '#f0f0f0'); gr.addColorStop(1, 'rgba(230,230,230,0)');
      g.fillStyle = gr; g.beginPath(); g.ellipse(x, y, sw * .55, rh * .62, 0, 0, Math.PI * 2); g.fill();
    });
    // barra em ponto tricô (gominhos deitados)
    for (let r = 0; r < 7; r++) {
      const y = (744 + r * 9) * k;
      for (let c = -1; c * sw < T + sw; c++) {
        const x = c * sw + (r % 2 ? sw / 2 : 0);
        const gr = g.createLinearGradient(0, y - 4 * k, 0, y + 4 * k);
        gr.addColorStop(0, '#6a6a6a'); gr.addColorStop(.45, '#f4f4f4'); gr.addColorStop(1, '#7a7a7a');
        g.fillStyle = gr; g.beginPath(); g.ellipse(x, y, sw * .52, 4.2 * k, 0, 0, Math.PI * 2); g.fill();
      }
    }
    // luz de janela vindo do alto à esquerda + dobra suave
    g.globalCompositeOperation = 'multiply';
    const luz = g.createRadialGradient(T * .25, T * .15, T * .1, T * .4, T * .4, T * .95);
    luz.addColorStop(0, '#ffffff'); luz.addColorStop(1, '#bdbdbd');
    g.fillStyle = luz; g.fillRect(0, 0, T, T);
    const dobra = g.createLinearGradient(0, T * .2, T, T * .75);
    dobra.addColorStop(0, '#ffffff'); dobra.addColorStop(.62, '#ffffff'); dobra.addColorStop(.7, '#d9d9d9'); dobra.addColorStop(.78, '#ffffff'); dobra.addColorStop(1, '#ffffff');
    g.fillStyle = dobra; g.fillRect(0, 0, T, T);
    g.globalCompositeOperation = 'source-over';
    tricoCinza = cv;
    return cv;
  }
  function mantaURL(cor) {
    if (tingidos[cor]) return Promise.resolve(tingidos[cor]);
    const cv = gerarTricoCinza();
    const T = cv.width;
    const out = document.createElement('canvas'); out.width = out.height = T;
    const o = out.getContext('2d');
    const src = cv.getContext('2d', { willReadFrequently: true }).getImageData(0, 0, T, T);
    const d = src.data, [r, gg, b] = rgb(cor);
    const escuro = lum(cor) < .35;
    for (let i = 0; i < d.length; i += 4) {
      const v = d[i] / 255;
      // cor clara: multiplica; cor escura: ganha brilho nos fios
      const m = escuro ? v * 1.05 + .1 + Math.max(0, v - .75) * 1.1 : v + .1;
      d[i] = Math.min(255, r * m); d[i + 1] = Math.min(255, gg * m); d[i + 2] = Math.min(255, b * m);
    }
    o.putImageData(src, 0, 0);
    return new Promise(res => out.toBlob(bl => { tingidos[cor] = URL.createObjectURL(bl); res(tingidos[cor]); }, 'image/jpeg', .9));
  }

  // ---------------------------------------------------------------- motor de bordado (palco)
  function criarPalco(svg, u) {
    const P = {
      svg, u,
      img: svg.querySelector('.foto'),
      gNome: svg.querySelector('.g-nome'), gNomeIn: svg.querySelector('.g-nome-in'), texto: svg.querySelector('.g-nome text'),
      gMotivo: svg.querySelector('.g-motivo'), gMotivoIn: svg.querySelector('.g-motivo-in'),
      agulha: svg.querySelector('.agulha'), frente: svg.querySelector(`#${u}mNome .frente`), roda: svg.querySelector(`#${u}mMotivo .roda`),
      cetim: svg.querySelector(`#${u}cetim`), anim: null, caixa: null, fs: 40
    };
    return P;
  }

  // escreve o nome no palco e devolve a caixa (em coordenadas locais do nome)
  function escreverNome(P, { nome, fonte, cor, fs, larg }) {
    const f = fonteDe(fonte);
    const t = P.texto;
    t.textContent = nome || ' ';
    t.setAttribute('font-family', `'${f.familia}', cursive`);
    t.setAttribute('font-weight', f.grosso || 400);
    t.setAttribute('font-size', 100);
    t.setAttribute('x', 0); t.setAttribute('y', 0);
    let w100 = 0;
    try { w100 = t.getComputedTextLength(); } catch (e) { w100 = 0; }
    let tam = fs * f.escala;
    if (w100 > 0) tam = Math.min(tam, larg * 100 / w100);
    t.setAttribute('font-size', tam.toFixed(2));
    t.setAttribute('y', (tam * (.3 + (f.ajusteY || 0))).toFixed(2));
    const peso = Math.max(.35, tam * (f.peso || 0));
    t.setAttribute('stroke-width', f.peso ? peso.toFixed(2) : 0);
    // cetim: listrinhas na escala da letra
    const per = Math.max(1.2, tam * .042);
    P.cetim.setAttribute('width', per); P.cetim.setAttribute('height', per);
    const r1 = P.cetim.querySelector('.c1'), r2 = P.cetim.querySelector('.c2');
    r1.setAttribute('width', per); r1.setAttribute('height', per); r2.setAttribute('height', per); r2.setAttribute('width', (per * .42).toFixed(2));
    r1.setAttribute('fill', cor);
    const claro = lum(cor) > .8;
    r2.setAttribute('fill', claro ? B.tom(cor, .95) : B.tom(cor, 1.1));
    P.fs = tam;
    ajustarFiltro(P, tam);
    let bb; try { bb = t.getBBox(); } catch (e) { bb = { x: -larg / 2, y: -tam * .5, width: larg, height: tam * .9 }; }
    P.caixa = bb;
    return bb;
  }

  function luzRelativa(P, ang, angM) {
    P.svg.querySelectorAll('.luz').forEach(l => l.setAttribute('azimuth', (225 - ang).toFixed(1)));
    P.svg.querySelectorAll('.luzM').forEach(l => l.setAttribute('azimuth', (225 - (angM || 0)).toFixed(1)));
  }
  // relevo proporcional ao tamanho da letra (gola pequena x manta grande)
  function ajustarFiltro(P, fs) {
    const q = P.svg;
    const k = fs / 46;
    q.querySelector('.f-desl').setAttribute('scale', (.9 * Math.min(1.6, k)).toFixed(2));
    q.querySelector('.f-alt').setAttribute('stdDeviation', (.85 * k).toFixed(2));
    q.querySelectorAll('.f-sup').forEach(e => e.setAttribute('surfaceScale', (1.55 + .5 * Math.min(2.5, k)).toFixed(2)));
    q.querySelector('.f-suave').setAttribute('stdDeviation', (.3 * Math.min(1.8, k)).toFixed(2));
    q.querySelector('.f-sb').setAttribute('stdDeviation', (.9 * k).toFixed(2));
    const so = q.querySelector('.f-so'); so.setAttribute('dx', (.45 * k).toFixed(2)); so.setAttribute('dy', (.85 * k).toFixed(2));
  }

  // agulha posicionada (coordenadas locais do nome)
  function porAgulha(P, x, y, cor, visivel, trás) {
    const a = P.agulha;
    if (!visivel) { a.setAttribute('opacity', 0); return; }
    a.setAttribute('opacity', 1);
    const L = P.fs * 1.25, w = Math.max(1.1, P.fs * .055);
    const corpo = a.querySelector('.ag-corpo');
    corpo.setAttribute('transform', `translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(-58)`);
    const haste = `M0 0 L${(L * .16).toFixed(2)} ${(-w / 2).toFixed(2)} L${L.toFixed(2)} ${(-w / 2).toFixed(2)} Q${(L + w * .7).toFixed(2)} 0 ${L.toFixed(2)} ${(w / 2).toFixed(2)} L${(L * .16).toFixed(2)} ${(w / 2).toFixed(2)} Z`;
    a.querySelector('.ag-haste').setAttribute('d', haste);
    a.querySelector('.ag-sombra').setAttribute('d', haste);
    a.querySelector('.ag-sombra').setAttribute('transform', `translate(${(P.fs * .09).toFixed(2)} ${(P.fs * .05).toFixed(2)})`);
    const olho = a.querySelector('.ag-olho');
    olho.setAttribute('cx', (L * .88).toFixed(2)); olho.setAttribute('cy', 0); olho.setAttribute('rx', (L * .055).toFixed(2)); olho.setAttribute('ry', (w * .2).toFixed(2));
    // linha saindo do olho da agulha e voltando para o último ponto
    const rad = -58 * Math.PI / 180;
    const ex = x + Math.cos(rad) * L * .88, ey = y + Math.sin(rad) * L * .88;
    const fio = a.querySelector('.fio-solto');
    fio.setAttribute('d', `M${ex.toFixed(2)} ${ey.toFixed(2)} Q${(ex + P.fs * .1).toFixed(2)} ${(y + P.fs * .35).toFixed(2)} ${trás[0].toFixed(2)} ${trás[1].toFixed(2)}`);
    fio.setAttribute('stroke', cor);
    fio.setAttribute('stroke-width', Math.max(.6, P.fs * .022).toFixed(2));
  }

  function pararAnim(P) {
    if (P.anim) { cancelAnimationFrame(P.anim.raf); P.anim = null; }
    P.gNomeIn.removeAttribute('mask');
    P.gMotivoIn.removeAttribute('mask');
    P.gMotivoIn.removeAttribute('transform');
    porAgulha(P, 0, 0, '#000', false);
  }

  // borda o nome (e depois o desenho) com a agulha
  function costurar(P, { cor, soMotivo, rapido, aoFim }) {
    pararAnim(P);
    if (reduz) { aoFim && aoFim(); return; }
    const bb = P.caixa || { x: -50, y: -20, width: 100, height: 40 };
    const pad = P.fs * .5, incl = bb.height * .32;
    const x0 = bb.x - pad - incl, x1 = bb.x + bb.width + pad + incl;
    const topo = bb.y - pad, base = bb.y + bb.height + pad, meio = bb.y + bb.height * .62;
    const letras = Math.max(3, (P.texto.textContent || '').length);
    const durNome = soMotivo ? 0 : (rapido ? 850 : Math.min(2600, 900 + letras * 150));
    const temMotivo = P.gMotivoIn.childElementCount > 0;
    const durMotivo = temMotivo ? 1100 : 0;
    const geo = [...P.gMotivoIn.querySelectorAll('path,circle,ellipse,rect,polygon,line')];
    const comLinha = geo.filter(e => e.getAttribute('stroke') && e.getAttribute('stroke') !== 'none' || (e.closest('[stroke]') && e.closest('[stroke]').getAttribute('stroke') !== 'none' && !e.getAttribute('fill')));
    const tamanhos = new Map();
    comLinha.forEach(e => { let L = 0; try { L = e.getTotalLength(); } catch (er) { L = 0; } if (L > 0) tamanhos.set(e, L); });
    if (!soMotivo) P.gNomeIn.setAttribute('mask', `url(#${P.u}mNome)`);
    if (temMotivo) {
      P.gMotivoIn.setAttribute('mask', `url(#${P.u}mMotivo)`);
      P.roda.setAttribute('r', 0);
      tamanhos.forEach((L, e) => { e.style.strokeDasharray = `${L} ${L + 2}`; e.style.strokeDashoffset = L; });
      geo.forEach(e => (e.style.fillOpacity = 0));
    }
    const t0 = performance.now();
    const ease = t => (t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2) * .4 + t * .6;
    function quadro(now) {
      const t = now - t0;
      if (!soMotivo) {
        const p = Math.min(1, t / durNome);
        const fx = x0 + (x1 - x0) * ease(p);
        P.frente.setAttribute('points', `${x0 - 10},${topo} ${(fx + incl / 2).toFixed(2)},${topo} ${(fx - incl / 2).toFixed(2)},${base} ${x0 - 10},${base}`);
        const fase = t / 1000 * 2 * Math.PI * 4.2;
        const bob = Math.sin(fase) * bb.height * .2;
        const ativo = p < 1;
        porAgulha(P, fx - incl * .1, meio - bb.height * .18 + bob, cor, ativo, [fx - P.fs * .45, meio + bb.height * .05]);
      }
      if (temMotivo) {
        const pm = Math.max(0, Math.min(1, (t - durNome + 120) / durMotivo));
        P.roda.setAttribute('r', (pm > 0 ? 18 + 90 * pm : 0).toFixed(1));
        const pl = Math.min(1, pm / .62), pf = Math.max(0, Math.min(1, (pm - .35) / .65));
        tamanhos.forEach((L, e) => (e.style.strokeDashoffset = (L * (1 - pl)).toFixed(2)));
        geo.forEach(e => (e.style.fillOpacity = pf.toFixed(3)));
        const s = pm < 1 ? .86 + .14 * (1 - Math.pow(1 - pm, 3)) + Math.sin(pm * Math.PI) * .05 : 1;
        P.gMotivoIn.setAttribute('transform', `translate(50 50) scale(${s.toFixed(4)}) translate(-50 -50)`);
      }
      if (t < durNome + durMotivo + 140) P.anim.raf = requestAnimationFrame(quadro);
      else {
        tamanhos.forEach((L, e) => { e.style.strokeDasharray = ''; e.style.strokeDashoffset = ''; });
        geo.forEach(e => (e.style.fillOpacity = ''));
        pararAnim(P);
        aoFim && aoFim();
      }
    }
    P.anim = { raf: requestAnimationFrame(quadro) };
  }

  function svgPalco(u, larguraImg, alturaImg) {
    return `<svg class="at-svg" viewBox="0 0 ${larguraImg} ${alturaImg}" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Prévia do nome bordado na peça">
      <defs>${defsBordado(u)}</defs>
      <image class="foto" x="0" y="0" width="${larguraImg}" height="${alturaImg}" preserveAspectRatio="none" href=""/>
      <g class="g-motivo"><g class="g-motivo-in" filter="url(#${u}fioM)"></g></g>
      <g class="g-nome"><g class="g-nome-in"><g filter="url(#${u}fio)"><text text-anchor="middle" fill="url(#${u}cetim)" stroke="url(#${u}cetim)" stroke-linejoin="round" paint-order="stroke"></text></g></g>${agulhaSVG(u)}</g>
    </svg>`;
  }

  // ---------------------------------------------------------------- Ateliê
  function iniciarAtelie(raiz) {
    if (!raiz) return null;
    const u = 'at' + (++uidN) + '-';
    const est = { base: 'gola-vermelha', nome: 'Helena', fonte: 'classica', linha: 'vermelho', motivo: 'ns', manta: 'rosa', perto: true };
    const palcoEl = raiz.querySelector('.at-palco');
    palcoEl.insertAdjacentHTML('afterbegin', svgPalco(u, 719, 900));
    const P = criarPalco(palcoEl.querySelector('svg'), u);
    const $ = s => raiz.querySelector(s);
    const campo = $('#atNome');
    let vista = null, animVista = null, jaBordou = false;

    // -------- controles
    const gradePecas = $('[data-painel="peca"] .at-pecas');
    gradePecas.innerHTML = BASES.map(b => `<button type="button" class="at-peca" data-base="${b.id}" aria-pressed="false">
        <span class="at-peca-img"${b.img ? ` style="background-image:url(${b.img});background-position:${b.thumb}"` : ''}></span>
        <span>${b.curto}</span></button>`).join('');
    const gradeMantas = $('.at-mantas');
    gradeMantas.innerHTML = M.mantas.map(m => `<button type="button" class="at-cor" data-manta="${m.id}" style="--c:${m.cor}" title="${m.nome}" aria-label="Manta ${m.nome}"></button>`).join('');
    $('.at-fontes').innerHTML = M.fontes.map(f => `<button type="button" class="at-fonte" data-fonte="${f.id}" aria-pressed="false">
        <b style="font-family:'${f.familia}',cursive;font-weight:${f.grosso || 400}">Helena</b><small>${f.nome}</small></button>`).join('');
    $('.at-linhas').innerHTML = M.linhas.map(l => `<button type="button" class="at-cor at-carretel" data-linha="${l.id}" style="--c:${l.cor}" title="${l.nome}" aria-label="Linha ${l.nome}"></button>`).join('');
    $('.at-motivos').innerHTML = B.LISTA.map(m => `<button type="button" class="at-motivo" data-motivo="${m.id}" aria-pressed="false">
        <svg viewBox="0 0 100 100" aria-hidden="true">${m.id === 'nenhum' ? '<path d="M28 50 H72" stroke="#B9B2C4" stroke-width="5" stroke-linecap="round" stroke-dasharray="2 9"/>' : m.desenho('#E07C9C', 'A', 'Great Vibes')}</svg>
        <small>${m.nome}</small></button>`).join('');

    // abas
    raiz.querySelectorAll('.at-abas [data-aba]').forEach(b => b.addEventListener('click', () => {
      raiz.querySelectorAll('.at-abas [data-aba]').forEach(x => x.setAttribute('aria-selected', x === b));
      raiz.querySelectorAll('[data-painel]').forEach(p => (p.hidden = p.dataset.painel !== b.dataset.aba));
    }));

    function marcar() {
      raiz.querySelectorAll('[data-base]').forEach(b => b.setAttribute('aria-pressed', b.dataset.base === est.base));
      raiz.querySelectorAll('[data-fonte]').forEach(b => b.setAttribute('aria-pressed', b.dataset.fonte === est.fonte));
      raiz.querySelectorAll('[data-linha]').forEach(b => b.setAttribute('aria-pressed', b.dataset.linha === est.linha));
      raiz.querySelectorAll('[data-motivo]').forEach(b => b.setAttribute('aria-pressed', b.dataset.motivo === est.motivo));
      raiz.querySelectorAll('[data-manta]').forEach(b => b.setAttribute('aria-pressed', b.dataset.manta === est.manta));
      $('.at-mantas-box').hidden = est.base !== 'manta';
      $('.at-linha-nome').textContent = linhaDe(est.linha).nome;
      $('.at-manta-nome').textContent = mantaDe(est.manta).nome;
      const nomeVisivel = est.nome.trim() || 'Helena';
      raiz.querySelectorAll('.at-fonte b').forEach(b => (b.textContent = nomeVisivel));
      const b = baseDe(est.base);
      $('.at-etiqueta').textContent = b.manta ? `${b.titulo} · ${mantaDe(est.manta).nome.toLowerCase()}` : b.titulo;
      const mot = B.porId(est.motivo);
      $('.at-resumo').innerHTML = `<b>${esc(nomeVisivel)}</b> · letra ${fonteDe(est.fonte).nome.toLowerCase()} · linha ${linhaDe(est.linha).nome.toLowerCase()}${est.motivo !== 'nenhum' ? ' · ' + mot.nome.toLowerCase() : ''}`;
      atualizarPedido();
    }
    const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

    function corFundo() { const b = baseDe(est.base); return b.manta ? mantaDe(est.manta).cor : '#F6F4F1'; }
    // se a linha some no fundo (branco no branco, vermelho na manta vermelha), troca pela sugestão da peça
    function garantirContraste() {
      const b = baseDe(est.base);
      const c = linhaDe(est.linha).cor;
      if (dist(c, corFundo()) < 70) est.linha = b.manta ? mantaDe(est.manta).linha : b.linha;
    }

    function desenhar() {
      const b = baseDe(est.base);
      const cor = linhaDe(est.linha).cor;
      // foto ou manta
      if (b.manta) mantaURL(mantaDe(est.manta).cor).then(url => { if (est.base === 'manta') P.img.setAttribute('href', url); });
      else P.img.setAttribute('href', b.img);
      P.img.setAttribute('width', b.w); P.img.setAttribute('height', b.h);
      // nome
      const temMotivo = est.motivo !== 'nenhum';
      const n = b.nome;
      const nx = temMotivo && n.xComMotivo ? n.xComMotivo : n.x;
      const ny = !temMotivo && n.ySemMotivo ? n.ySemMotivo : n.y;
      const larg = temMotivo && n.largComMotivo ? n.largComMotivo : n.larg;
      P.gNome.setAttribute('transform', `translate(${nx} ${ny}) rotate(${n.ang})`);
      luzRelativa(P, n.ang, b.motivo.ang);
      escreverNome(P, { nome: est.nome.trim() || 'Helena', fonte: est.fonte, cor, fs: n.fs, larg });
      // desenho
      const mot = B.porId(est.motivo);
      const fam = fonteDe(est.fonte).familia;
      const ini = (est.nome.trim() || 'H').charAt(0).toUpperCase();
      const m = b.motivo;
      P.gMotivo.setAttribute('transform', `translate(${m.x - m.tam / 2} ${m.y - m.tam / 2}) rotate(${m.ang} ${m.tam / 2} ${m.tam / 2}) scale(${m.tam / 100})`);
      P.gMotivoIn.innerHTML = mot.desenho(cor, ini, fam);
      marcar();
    }

    // -------- vista (perto / peça inteira)
    function caixaVista() {
      const b = baseDe(est.base);
      if (est.perto) return b.zoom;
      const lado = Math.min(b.w, b.h);
      return [(b.w - lado) / 2, (b.h - lado) / 2, lado];
    }
    function irVista(animar) {
      const alvo = caixaVista();
      if (!vista || !animar || reduz) { vista = alvo.slice(); aplicarVista(); return; }
      const de = vista.slice(), t0 = performance.now(), dur = 700;
      cancelAnimationFrame(animVista);
      const passo = now => {
        const p = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - p, 3);
        vista = de.map((v, i) => v + (alvo[i] - v) * e);
        aplicarVista();
        if (p < 1) animVista = requestAnimationFrame(passo);
      };
      animVista = requestAnimationFrame(passo);
    }
    function aplicarVista() { P.svg.setAttribute('viewBox', `${vista[0].toFixed(1)} ${vista[1].toFixed(1)} ${vista[2].toFixed(1)} ${vista[2].toFixed(1)}`); }
    $('.at-zoom').addEventListener('click', e => {
      est.perto = !est.perto;
      e.currentTarget.querySelector('span').textContent = est.perto ? 'Ver a peça inteira' : 'Aproximar';
      irVista(true);
    });

    // -------- pedido pelo WhatsApp
    function atualizarPedido() {
      const b = baseDe(est.base), mot = B.porId(est.motivo);
      const linhas = [
        'Olá, Millu! 😊 Montei um bordado no Ateliê do site:',
        `• Nome: *${est.nome.trim() || '(vou decidir)'}*`,
        `• Peça: ${b.manta ? `Manta de tricô (${mantaDe(est.manta).nome.toLowerCase()})` : b.titulo}`,
        `• Letra: ${fonteDe(est.fonte).nome}`,
        `• Cor da linha: ${linhaDe(est.linha).nome} (ou a que combinar com a saída)`,
        `• Bordadinho: ${est.motivo === 'nenhum' ? 'só o nome' : mot.nome}`,
        '', 'Pode me ajudar a escolher o kit e fazer o pedido?'
      ];
      $('#atPedir').href = `https://wa.me/${M.whatsapp}?text=${encodeURIComponent(linhas.join('\n'))}`;
    }

    // -------- eventos
    const bordar = (opcoes = {}) => costurar(P, Object.assign({ cor: linhaDe(est.linha).cor }, opcoes));
    gradePecas.addEventListener('click', e => {
      const b = e.target.closest('[data-base]'); if (!b) return;
      est.base = b.dataset.base; garantirContraste(); desenhar(); irVista(false); bordar();
    });
    gradeMantas.addEventListener('click', e => {
      const b = e.target.closest('[data-manta]'); if (!b) return;
      est.manta = b.dataset.manta; est.linha = mantaDe(est.manta).linha; desenhar();
    });
    $('.at-fontes').addEventListener('click', e => {
      const b = e.target.closest('[data-fonte]'); if (!b) return;
      est.fonte = b.dataset.fonte; desenhar(); bordar({ rapido: true });
    });
    $('.at-linhas').addEventListener('click', e => {
      const b = e.target.closest('[data-linha]'); if (!b) return;
      est.linha = b.dataset.linha; desenhar();
      if (dist(linhaDe(est.linha).cor, corFundo()) < 70) aviso('Essa linha quase some nessa peça. Que tal outra cor?');
    });
    $('.at-motivos').addEventListener('click', e => {
      const b = e.target.closest('[data-motivo]'); if (!b) return;
      est.motivo = b.dataset.motivo; desenhar(); if (est.motivo !== 'nenhum') bordar({ soMotivo: true });
    });
    let digitando;
    campo.addEventListener('input', () => {
      est.nome = campo.value.replace(/[<>{}]/g, '').slice(0, 18);
      pararAnim(P); desenhar();
      clearTimeout(digitando);
      digitando = setTimeout(() => est.nome.trim() && bordar({ rapido: true }), 900);
    });
    campo.addEventListener('focus', () => { if (!campo.dataset.mexeu) { campo.select(); campo.dataset.mexeu = 1; } });
    campo.addEventListener('keydown', e => { if (e.key === 'Enter') campo.blur(); });
    $('.at-denovo').addEventListener('click', () => bordar());

    let avisoT;
    function aviso(txt) {
      const a = $('.at-aviso'); a.textContent = txt; a.classList.add('on');
      clearTimeout(avisoT); avisoT = setTimeout(() => a.classList.remove('on'), 2600);
    }

    // começa quando aparece na tela
    function primeiraVez() {
      if (jaBordou) return; jaBordou = true;
      bordar();
    }
    const carregar = () => Promise.all(M.fontes.map(f => document.fonts.load(`${f.grosso || 400} 40px "${f.familia}"`).catch(() => null)));
    desenhar(); irVista(false);
    carregar().then(() => desenhar());
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => desenhar());
    const io = new IntersectionObserver(es => es.forEach(en => {
      if (en.isIntersecting) { io.disconnect(); carregar().then(() => { desenhar(); setTimeout(primeiraVez, 350); }); }
    }), { threshold: .35 });
    io.observe(palcoEl);
    // pré-carrega as fotos das peças e o tricô quando o ateliê se aproxima
    const pre = new IntersectionObserver(es => es.forEach(en => {
      if (en.isIntersecting) {
        pre.disconnect();
        BASES.forEach(b => { if (b.img) { const i = new Image(); i.src = b.img; } });
        setTimeout(() => mantaURL(mantaDe(est.manta).cor).then(url => {
          const t = raiz.querySelector('[data-base="manta"] .at-peca-img'); if (t) t.style.backgroundImage = `url(${url})`;
        }), 600);
      }
    }), { rootMargin: '900px 0px' });
    pre.observe(raiz);

    return {
      aplicar(cfg = {}) {
        if (cfg.base) est.base = cfg.base;
        if (cfg.cor) est.manta = cfg.cor;
        est.motivo = cfg.motivo || 'nenhum';
        if (cfg.linha) est.linha = cfg.linha;
        else est.linha = est.base === 'manta' ? mantaDe(est.manta).linha : baseDe(est.base).linha;
        if (cfg.nome) { est.nome = cfg.nome.slice(0, 18); campo.value = est.nome; campo.dataset.mexeu = 1; }
        garantirContraste(); desenhar(); irVista(false);
        jaBordou = true;
        setTimeout(() => bordar(), 650);
      },
      estado: () => Object.assign({}, est)
    };
  }

  // ---------------------------------------------------------------- bastidor do topo
  function iniciarBastidor(el, nomes) {
    if (!el) return null;
    const u = 'bs' + (++uidN) + '-';
    el.innerHTML = `<svg class="bs-svg" viewBox="0 0 300 300" role="img" aria-label="Nome sendo bordado no bastidor">
      <defs>${defsBordado(u)}
        <radialGradient id="${u}linho" cx=".42" cy=".38" r=".7"><stop offset="0" stop-color="#FFFDF9"/><stop offset=".75" stop-color="#F7F0E6"/><stop offset="1" stop-color="#E8DCCB"/></radialGradient>
        <filter id="${u}trama" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".9 .25" numOctaves="2" seed="3" result="t"/>
          <feColorMatrix in="t" values="0 0 0 0 .5  0 0 0 0 .42  0 0 0 0 .34  0 0 0 .5 -.16"/><feComposite in2="SourceGraphic" operator="in"/></filter>
        <linearGradient id="${u}mad" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F0D7B2"/><stop offset=".45" stop-color="#D6AD7B"/><stop offset="1" stop-color="#AE7C4C"/></linearGradient>
        <linearGradient id="${u}mad2" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F5E3C8"/><stop offset=".5" stop-color="#DDB688"/><stop offset="1" stop-color="#BB8B5A"/></linearGradient>
        <clipPath id="${u}aro"><circle cx="150" cy="150" r="124"/></clipPath>
      </defs>
      <circle cx="150" cy="153" r="142" fill="rgba(70,45,30,.16)" filter="url(#${u}somAg)"/>
      <circle cx="150" cy="150" r="140" fill="url(#${u}mad)"/>
      <circle cx="150" cy="150" r="132" fill="url(#${u}mad2)"/>
      <g clip-path="url(#${u}aro)"><circle cx="150" cy="150" r="124" fill="url(#${u}linho)"/><rect x="20" y="20" width="260" height="260" fill="#000" filter="url(#${u}trama)"/></g>
      <circle cx="150" cy="150" r="124" fill="none" stroke="rgba(120,85,50,.35)" stroke-width="2"/>
      <circle cx="150" cy="150" r="112" fill="none" stroke="#E8A4B8" stroke-width="1.6" stroke-dasharray="5 5" stroke-linecap="round"/>
      <g transform="translate(150 12)"><rect x="-13" y="-2" width="26" height="16" rx="4" fill="url(#${u}mad)"/><rect x="-19" y="3" width="38" height="7" rx="3.5" fill="#B8955C"/><circle cx="-22" cy="6.5" r="5" fill="#D6B677"/><circle cx="22" cy="6.5" r="5" fill="#D6B677"/></g>
      <image class="foto" href="" width="0" height="0"/>
      <g class="g-motivo" transform="translate(126 74) scale(.48)"><g class="g-motivo-in" filter="url(#${u}fioM)"></g></g>
      <g class="g-nome" transform="translate(150 168) rotate(-4)"><g class="g-nome-in"><g filter="url(#${u}fio)"><text text-anchor="middle" fill="url(#${u}cetim)" stroke="url(#${u}cetim)" stroke-linejoin="round" paint-order="stroke"></text></g></g>${agulhaSVG(u)}</g>
    </svg>`;
    const P = criarPalco(el.querySelector('svg'), u);
    luzRelativa(P, -4);
    let i = 0, parado = false;
    function um() {
      if (parado) return;
      const n = nomes[i % nomes.length]; i++;
      const cor = n.cor;
      escreverNome(P, { nome: n.nome, fonte: n.fonte || 'classica', cor, fs: 60, larg: 196 });
      const mot = B.porId(n.motivo || 'nenhum');
      P.gMotivoIn.innerHTML = mot.desenho(cor, n.nome.charAt(0), 'Great Vibes');
      costurar(P, { cor, aoFim: () => setTimeout(um, 2300) });
      el.dispatchEvent(new CustomEvent('bordou', { detail: n }));
    }
    const comecar = () => document.fonts.load('400 40px "Great Vibes"').catch(() => null).then(um);
    return { comecar, parar: () => { parado = true; pararAnim(P); } };
  }

  window.MilluAtelie = { iniciarAtelie, iniciarBastidor, BASES };
})();

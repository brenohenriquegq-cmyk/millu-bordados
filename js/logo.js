/* =====================================================================
   Logo da Millu: 4 opções, todas feitas sobre o vetor da logo original
   (a D, mistura da B com a C, é a escolhida e abre o site).
   MilluLogo.mount(elemento, { variante:'a'|'b'|'c'|'d', animar:true, aoTerminar })
   ===================================================================== */
(function () {
  const D = window.MILLU_LOGO_DATA;
  let uid = 0;
  const reduz = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const VARIANTES = {
    a: { nome: 'Clássica', desc: 'A logo de vocês, fiel ao desenho original, em azul-marinho com o coração rosa. A agulha entra, a linha desenha o coração (o pingo do “i”) e o nome se escreve.' },
    b: { nome: 'Bordada no bastidor', desc: 'A mesma logo como um bordado de verdade: linha em relevo sobre linho, dentro de um bastidor. Vira selo, foto de perfil e etiqueta.' },
    c: { nome: 'Menino & Menina', desc: 'O nome em degradê rosa e azul, com uma agulhinha que borda cada letra na hora, e “BORDADOS” em letras modernas.' },
    d: { nome: 'Bastidor Menino & Menina', desc: 'A escolhida: o bordado em relevo no bastidor da B, com o “millu” bordado no degradê rosa, lilás e azul da C.' }
  };

  // agulha: polígono fino em volta dela (para pintar de prata só a agulha)
  const AGULHA_POLY = '31.7,120.7 37.9,127.3 163,11.6 156.9,5';

  const ease = {
    out: t => 1 - Math.pow(1 - t, 3),
    inOut: t => (t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2),
    escrita: t => (t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2) * .35 + t * .65,
    mola: t => 1 + 2.2 * Math.pow(t - 1, 3) + 1.2 * Math.pow(t - 1, 2)
  };

  function defsBase(u, cores) {
    return `
      <linearGradient id="${u}prata" x1="0" y1="1" x2="1" y2="0">
        <stop offset="0" stop-color="#7E879C"/><stop offset=".45" stop-color="#EEF1F6"/><stop offset=".6" stop-color="#C9CFDB"/><stop offset="1" stop-color="#8F98AD"/>
      </linearGradient>
      <clipPath id="${u}soAgulha"><polygon points="${AGULHA_POLY}"/></clipPath>
      <mask id="${u}semAgulha" maskUnits="userSpaceOnUse" x="-20" y="-20" width="580" height="400">
        <rect x="-20" y="-20" width="580" height="400" fill="#fff"/><polygon points="${AGULHA_POLY}" fill="#000"/>
      </mask>
      <mask id="${u}mAg" maskUnits="userSpaceOnUse" x="-20" y="-20" width="580" height="400"><path class="pen" data-pen="agulha" d="${D.cAgulha}" fill="none" stroke="#fff" stroke-width="16" stroke-linecap="round"/></mask>
      <mask id="${u}mLi" maskUnits="userSpaceOnUse" x="-20" y="-20" width="580" height="400"><path class="pen" data-pen="linha" d="${D.cLinha}" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/><circle data-pen-olho cx="154" cy="15" r="0" fill="#fff"/></mask>
      <mask id="${u}mLe" maskUnits="userSpaceOnUse" x="-20" y="-20" width="580" height="400"><path class="pen" data-pen="letras" d="${D.cLetras}" fill="none" stroke="#fff" stroke-width="25" stroke-linecap="round" stroke-linejoin="round"/></mask>
      <mask id="${u}mBo" maskUnits="userSpaceOnUse" x="-20" y="-20" width="580" height="400"><rect data-wipe x="96" y="278" width="0" height="72" fill="#fff"/></mask>`;
  }

  // corpo da logo (agulha, linha+coração, letras, "bordados")
  function corpo(u, o) {
    const m = (id) => (o.animar ? ` mask="url(#${u}${id})"` : '');
    const bordados = o.bordadosModerno
      ? `<g${m('mBo')}><text x="274" y="326" text-anchor="middle" font-family="Nunito, sans-serif" font-weight="800" font-size="25" letter-spacing="13" fill="${o.corBordados}">BORDADOS</text>
           <path d="M120 318 H150 M386 318 H416" stroke="${o.corLinha}" stroke-width="2.2" stroke-dasharray="4 4" stroke-linecap="round"/></g>`
      : `<g${m('mBo')}><path d="${D.bordados}" fill="${o.corBordados}" fill-rule="evenodd"${o.filtroB ? ` filter="url(#${u}emb)"` : ''}/></g>`;
    return `
      <g${m('mAg')}><path d="${D.agulha}" fill="url(#${u}prata)" fill-rule="evenodd" clip-path="url(#${u}soAgulha)"/></g>
      <g${m('mLi')}><path d="${D.agulha}" fill="${o.corLinha}" fill-rule="evenodd" mask="url(#${u}semAgulha)"${o.filtro ? ` filter="url(#${u}emb)"` : ''}/></g>
      <g${m('mLe')}><path d="${D.letras}" fill="${o.corLetras}" fill-rule="evenodd"${o.filtro ? ` filter="url(#${u}${o.filtroLetras || 'emb'})"` : ''}/></g>
      ${bordados}`;
  }

  function svgA(u, o) {
    return `<svg class="millu-logo v-a" viewBox="0 0 535 346" role="img" aria-label="Millu Bordados">
      <defs>${defsBase(u)}</defs>
      ${corpo(u, Object.assign({ corLetras: o.tinta || '#2C3150', corLinha: o.rosa || '#E07C9C', corBordados: o.tinta2 || '#4A4F6E' }, o))}
    </svg>`;
  }

  function svgC(u, o) {
    return `<svg class="millu-logo v-c" viewBox="0 0 535 346" role="img" aria-label="Millu Bordados">
      <defs>${defsBase(u)}
        <linearGradient id="${u}deg" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="535" y2="0">
          <stop offset="0" stop-color="#E9849F"/><stop offset=".45" stop-color="#B99AD6"/><stop offset="1" stop-color="#6FA2D9"/>
        </linearGradient>
        <linearGradient id="${u}ouro" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#E7C47E"/><stop offset="1" stop-color="#B98C3F"/></linearGradient>
      </defs>
      ${corpo(u, Object.assign({ corLetras: `url(#${u}deg)`, corLinha: `url(#${u}ouro)`, corBordados: o.tinta || '#2C3150', bordadosModerno: true }, o))}
      ${o.animar ? `<g class="agulhinha" opacity="0"><path d="M-26 0 L10 0" stroke="url(#${u}prata)" stroke-width="3.2" stroke-linecap="round"/><path d="M10 0 L13 0" stroke="#8F98AD" stroke-width="2.4" stroke-linecap="round"/><ellipse cx="6" cy="0" rx="3.2" ry="1.1" fill="none" stroke="#7E879C" stroke-width=".9"/><path d="M5 0 C-4 6 -14 8 -26 6" stroke="url(#${u}ouro)" stroke-width="1.6" fill="none" stroke-linecap="round"/></g>` : ''}
    </svg>`;
  }

  // B = bordada no bastidor; com "mista" vira a D: o mesmo bordado, mas o "millu" no degradê da C
  function svgB(u, o, mista) {
    const cx = 300, cy = 312;
    return `<svg class="millu-logo ${mista ? 'v-d' : 'v-b'}" viewBox="0 0 600 640" role="img" aria-label="Millu Bordados">
      <defs>${defsBase(u)}
        <linearGradient id="${u}madeira" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#EDD3AE"/><stop offset=".35" stop-color="#D4AC7C"/><stop offset=".7" stop-color="#C0925F"/><stop offset="1" stop-color="#A9784A"/>
        </linearGradient>
        <linearGradient id="${u}madeira2" x1="1" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#F3DFC2"/><stop offset=".5" stop-color="#D8B285"/><stop offset="1" stop-color="#B98A59"/>
        </linearGradient>
        <radialGradient id="${u}tecido" cx=".5" cy=".45" r=".55">
          <stop offset="0" stop-color="#FFFDF9"/><stop offset=".8" stop-color="#F8F1E6"/><stop offset="1" stop-color="#E9DCC8"/>
        </radialGradient>
        <filter id="${u}linho" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency=".95 .22" numOctaves="2" seed="7" result="t"/>
          <feColorMatrix in="t" values="0 0 0 0 .45  0 0 0 0 .37  0 0 0 0 .28  0 0 0 .55 -.18" result="t2"/>
          <feComposite in="t2" in2="SourceGraphic" operator="in"/>
        </filter>
        <filter id="${u}emb" x="-4%" y="-6%" width="108%" height="116%" color-interpolation-filters="sRGB">
          <feGaussianBlur in="SourceAlpha" stdDeviation="1.5" result="b"/>
          <feSpecularLighting in="b" surfaceScale="3.2" specularConstant=".85" specularExponent="18" lighting-color="#ffffff" result="s"><feDistantLight azimuth="225" elevation="50"/></feSpecularLighting>
          <feComposite in="s" in2="SourceAlpha" operator="in" result="s2"/>
          <feComposite in="SourceGraphic" in2="s2" operator="arithmetic" k1="0" k2="1" k3=".6" k4="0" result="lit"/>
          <feGaussianBlur in="SourceAlpha" stdDeviation="1.3" result="sh"/>
          <feOffset in="sh" dx=".8" dy="1.8" result="sh2"/>
          <feComponentTransfer in="sh2" result="sh3"><feFuncA type="linear" slope=".38"/></feComponentTransfer>
          <feMerge><feMergeNode in="sh3"/><feMergeNode in="lit"/></feMerge>
        </filter>
        <pattern id="${u}cetimTinta" width="2.6" height="2.6" patternUnits="userSpaceOnUse" patternTransform="rotate(-58)">
          <rect width="2.6" height="2.6" fill="#323C68"/><rect width="1.1" height="2.6" fill="#47538A"/>
        </pattern>
        <pattern id="${u}cetimRosa" width="2.2" height="2.2" patternUnits="userSpaceOnUse" patternTransform="rotate(-40)">
          <rect width="2.2" height="2.2" fill="#DD7495"/><rect width=".9" height="2.2" fill="#F0A3BB"/>
        </pattern>${mista ? `
        <linearGradient id="${u}deg" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="535" y2="0">
          <stop offset="0" stop-color="#E9849F"/><stop offset=".45" stop-color="#B99AD6"/><stop offset="1" stop-color="#6FA2D9"/>
        </linearGradient>
        <pattern id="${u}riscas" width="2.6" height="2.6" patternUnits="userSpaceOnUse" patternTransform="rotate(-58)">
          <rect width="1.1" height="2.6" fill="#fff" fill-opacity=".17"/><rect x="1.4" width=".9" height="2.6" fill="#2C3150" fill-opacity=".07"/>
        </pattern>
        <filter id="${u}embC" x="-4%" y="-6%" width="108%" height="116%" color-interpolation-filters="sRGB">
          <feGaussianBlur in="SourceAlpha" stdDeviation="1.5" result="b"/>
          <feSpecularLighting in="b" surfaceScale="3.4" specularConstant=".9" specularExponent="38" lighting-color="#ffffff" result="s"><feDistantLight azimuth="225" elevation="50"/></feSpecularLighting>
          <feComposite in="s" in2="SourceAlpha" operator="in" result="s2"/>
          <feComposite in="SourceGraphic" in2="s2" operator="arithmetic" k1="0" k2="1" k3=".55" k4="0" result="lit"/>
          <feGaussianBlur in="SourceAlpha" stdDeviation="1.3" result="sh"/>
          <feOffset in="sh" dx=".8" dy="1.8" result="sh2"/>
          <feComponentTransfer in="sh2" result="sh3"><feFuncA type="linear" slope=".42"/></feComponentTransfer>
          <feMerge><feMergeNode in="sh3"/><feMergeNode in="lit"/></feMerge>
        </filter>
        <pattern id="${u}cetimDeg" width="535" height="346" patternUnits="userSpaceOnUse">
          <rect width="535" height="346" fill="url(#${u}deg)"/><rect width="535" height="346" fill="url(#${u}riscas)"/>
        </pattern>` : ''}
        <filter id="${u}sombra" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="7"/></filter>
        <clipPath id="${u}aro"><circle cx="${cx}" cy="${cy}" r="252"/></clipPath>
        <mask id="${u}mPonto" maskUnits="userSpaceOnUse" x="0" y="0" width="600" height="640"><circle data-ponto cx="${cx}" cy="${cy}" r="232" fill="none" stroke="#fff" stroke-width="8" transform="rotate(-90 ${cx} ${cy})"/></mask>
      </defs>
      <g class="lg-aro">
        <circle cx="${cx}" cy="${cy + 7}" r="280" fill="rgba(60,40,25,.18)" filter="url(#${u}sombra)"/>
        <circle cx="${cx}" cy="${cy}" r="276" fill="url(#${u}madeira)"/>
        <circle cx="${cx}" cy="${cy}" r="266" fill="url(#${u}madeira2)"/>
        <g clip-path="url(#${u}aro)">
          <circle cx="${cx}" cy="${cy}" r="252" fill="url(#${u}tecido)"/>
          <rect x="40" y="50" width="520" height="520" fill="#000" filter="url(#${u}linho)"/>
        </g>
        <circle cx="${cx}" cy="${cy}" r="252" fill="none" stroke="rgba(120,85,50,.35)" stroke-width="3"/>
        <circle cx="${cx}" cy="${cy}" r="262" fill="none" stroke="rgba(255,255,255,.45)" stroke-width="1.5"/>
        <g transform="translate(${cx} 30)">
          <rect x="-24" y="-4" width="48" height="30" rx="6" fill="url(#${u}madeira)"/>
          <rect x="-34" y="4" width="68" height="12" rx="6" fill="#B8955C"/>
          <circle cx="-40" cy="10" r="9" fill="#D6B677"/><circle cx="-40" cy="10" r="4" fill="#A9863F"/>
          <circle cx="40" cy="10" r="9" fill="#D6B677"/><circle cx="40" cy="10" r="4" fill="#A9863F"/>
        </g>
        <circle cx="${cx}" cy="${cy}" r="232" fill="none" stroke="#E8A4B8" stroke-width="2.4" stroke-dasharray="7 7" stroke-linecap="round"${o.animar ? ` mask="url(#${u}mPonto)"` : ''}/>
      </g>
      <g transform="translate(${cx - 535 * .78 / 2} ${cy - 346 * .78 / 2 - 8}) scale(.78)">
        ${corpo(u, Object.assign({ corLetras: mista ? `url(#${u}cetimDeg)` : `url(#${u}cetimTinta)`, filtroLetras: mista ? 'embC' : 'emb', corLinha: `url(#${u}cetimRosa)`, corBordados: '#3A4470', filtro: true, filtroB: true }, o))}
      </g>
    </svg>`;
  }

  function mount(el, opcoes) {
    const o = Object.assign({ variante: 'a', animar: true }, opcoes || {});
    if (reduz) o.animar = false;
    const u = 'ml' + (++uid) + '-';
    const fab = { a: svgA, b: svgB, c: svgC, d: (u, op) => svgB(u, op, true) }[o.variante] || svgA;
    el.innerHTML = fab(u, o);
    const svg = el.querySelector('svg');
    const ctl = { svg, replay: () => mount(el, opcoes), finish: () => {} };
    if (!o.animar) { o.aoTerminar && o.aoTerminar(); return ctl; }

    const pens = {};
    svg.querySelectorAll('[data-pen]').forEach(p => { const L = p.getTotalLength(); p.style.strokeDasharray = L + ' ' + (L + 10); p.style.strokeDashoffset = L; pens[p.dataset.pen] = { el: p, L }; });
    const olho = svg.querySelector('[data-pen-olho]');
    const wipe = svg.querySelector('[data-wipe]');
    const ponto = svg.querySelector('[data-ponto]');
    let pontoL = 0; if (ponto) { pontoL = 2 * Math.PI * 232; ponto.style.strokeDasharray = pontoL; ponto.style.strokeDashoffset = pontoL; }
    const bast = svg.querySelector('.lg-aro');
    const agulhinha = svg.querySelector('.agulhinha');

    const atraso = (o.variante === 'b' || o.variante === 'd') ? 900 : 0;
    const T = {
      bastidor: [0, 800], ponto: [350, 1300],
      agulha: [atraso + 0, 520], linha: [atraso + 380, 950], letras: [atraso + 1150, o.variante === 'c' ? 2300 : 1750], bordados: [atraso + (o.variante === 'c' ? 3300 : 2750), 650]
    };
    const fim = T.bordados[0] + T.bordados[1] + 120;
    const prog = (t, [s, d]) => Math.max(0, Math.min(1, (t - s) / d));
    let t0 = null, parado = false;

    function quadro(now) {
      if (parado) return;
      if (t0 === null) t0 = now;
      const t = now - t0;
      if (bast) {
        const p = ease.mola(prog(t, T.bastidor));
        bast.style.transformOrigin = '300px 312px';
        bast.style.transform = `scale(${.82 + .18 * p}) rotate(${(1 - p) * -14}deg)`;
        bast.style.opacity = Math.min(1, prog(t, T.bastidor) * 2.5);
      }
      if (ponto) ponto.style.strokeDashoffset = pontoL * (1 - ease.inOut(prog(t, T.ponto)));
      const pa = ease.out(prog(t, T.agulha));
      pens.agulha.el.style.strokeDashoffset = pens.agulha.L * (1 - pa);
      const pl = ease.inOut(prog(t, T.linha));
      pens.linha.el.style.strokeDashoffset = pens.linha.L * (1 - pl);
      if (olho) olho.setAttribute('r', pl > 0 ? 7 : 0);
      const pe = ease.escrita(prog(t, T.letras));
      pens.letras.el.style.strokeDashoffset = pens.letras.L * (1 - pe);
      if (agulhinha) {
        const ativo = pe > 0 && pe < 1;
        agulhinha.setAttribute('opacity', ativo ? 1 : 0);
        if (ativo) {
          const L = pens.letras.L * pe, a = pens.letras.el.getPointAtLength(Math.max(0, L - 2)), b = pens.letras.el.getPointAtLength(L);
          const ang = Math.atan2(b.y - a.y, b.x - a.x) * 180 / Math.PI;
          agulhinha.setAttribute('transform', `translate(${b.x} ${b.y}) rotate(${ang})`);
        }
      }
      if (wipe) wipe.setAttribute('width', 350 * ease.out(prog(t, T.bordados)));
      if (t < fim) requestAnimationFrame(quadro);
      else { tirarMascaras(); o.aoTerminar && o.aoTerminar(); }
    }
    function tirarMascaras() {
      // ao terminar, deixa a logo "limpa" (sem máscaras) para ficar nítida e leve
      Object.values(pens).forEach(p => (p.el.style.strokeDashoffset = 0));
      if (wipe) wipe.setAttribute('width', 400);
      if (ponto) ponto.style.strokeDashoffset = 0;
      if (agulhinha) agulhinha.setAttribute('opacity', 0);
      if (bast) { bast.style.transform = 'none'; bast.style.opacity = 1; }
    }
    ctl.finish = () => { parado = true; tirarMascaras(); o.aoTerminar && o.aoTerminar(); };
    ctl.duracao = fim;
    requestAnimationFrame(quadro);
    return ctl;
  }

  window.MilluLogo = { mount, VARIANTES };
})();

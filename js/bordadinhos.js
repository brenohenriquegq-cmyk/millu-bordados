/* =====================================================================
   Bordadinhos: os desenhos que podem ir junto com o nome.
   Cada desenho vive numa caixa 100 x 100 e recebe a cor da linha (c).
   ===================================================================== */
(function () {
  function tom(hex, f) {
    const n = parseInt(hex.slice(1), 16);
    const r = Math.round(Math.min(255, ((n >> 16) & 255) * f));
    const g = Math.round(Math.min(255, ((n >> 8) & 255) * f));
    const b = Math.round(Math.min(255, (n & 255) * f));
    return '#' + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
  }
  // linha clara demais (branco, pérola) ganha contorno cinza-claro para aparecer
  function contorno(c) {
    const n = parseInt(c.slice(1), 16);
    const lum = (((n >> 16) & 255) * .3 + ((n >> 8) & 255) * .59 + (n & 255) * .11) / 255;
    return lum > .86 ? '#C9C3BA' : tom(c, .78);
  }
  const olho = (x, y, r = 2.9) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#33261E"/><circle cx="${x + r * .32}" cy="${y - r * .36}" r="${r * .32}" fill="#fff"/>`;

  const LISTA = [
    { id: 'nenhum', nome: 'Só o nome', desenho: () => '' },

    { id: 'coracao', nome: 'Coração', desenho: c => `
      <path d="M50 85 C46 81 17 62 13 42 C9 26 20 14 33 14 C41 14 47 19 50 26 C53 19 59 14 67 14 C80 14 91 26 87 42 C83 62 54 81 50 85 Z" fill="${c}" stroke="${contorno(c)}" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M29 26 C23 30 21 37 23 44" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="3.2" stroke-linecap="round"/>` },

    { id: 'estrela', nome: 'Estrela', desenho: () => `
      <path d="M50 12 L60.6 37.4 L88 39.6 L67.1 57.6 L73.5 84.4 L50 70 L26.5 84.4 L32.9 57.6 L12 39.6 L39.4 37.4 Z" fill="#EBC76C" stroke="#CFA243" stroke-width="4" stroke-linejoin="round"/>
      <path d="M50 22 L57 40 M42 41 L28 43" fill="none" stroke="#FFF3CF" stroke-opacity=".8" stroke-width="2.4" stroke-linecap="round"/>` },

    { id: 'lua', nome: 'Lua', desenho: () => `
      <path d="M41.3 20.3 A34 34 0 1 0 77 68 A30 30 0 0 1 41.3 20.3 Z" fill="#EFD388" stroke="#CFA54A" stroke-width="2.4" stroke-linejoin="round"/>
      <path d="M27 55 Q31 59 35 55" fill="none" stroke="#7A5A2E" stroke-width="2" stroke-linecap="round"/>
      <circle cx="31" cy="64" r="3.6" fill="#F3A9A9" opacity=".75"/>
      <path d="M78 14 Q79 22 86 23 Q79 24 78 32 Q77 24 70 23 Q77 22 78 14 Z" fill="#EFD388" stroke="#CFA54A" stroke-width="1.4" stroke-linejoin="round"/>
      <path d="M88 38 Q88.6 42.4 92.5 43 Q88.6 43.6 88 48 Q87.4 43.6 83.5 43 Q87.4 42.4 88 38 Z" fill="#EFD388" stroke="#CFA54A" stroke-width="1.1" stroke-linejoin="round"/>` },

    { id: 'coroa', nome: 'Coroa', desenho: () => `
      <path d="M20 70 L15 33 L33 50 L50 22 L67 50 L85 33 L80 70 Z" fill="#E8C266" stroke="#C3973A" stroke-width="2.6" stroke-linejoin="round"/>
      <rect x="19" y="66" width="62" height="15" rx="3.5" fill="#E2B655" stroke="#C3973A" stroke-width="2.4"/>
      <circle cx="15" cy="31" r="5.2" fill="#FFF9EF" stroke="#D8C7A4" stroke-width="1.6"/>
      <circle cx="50" cy="19" r="5.6" fill="#FFF9EF" stroke="#D8C7A4" stroke-width="1.6"/>
      <circle cx="85" cy="31" r="5.2" fill="#FFF9EF" stroke="#D8C7A4" stroke-width="1.6"/>
      <circle cx="35" cy="73.5" r="3.6" fill="#F2A3BA"/><circle cx="50" cy="73.5" r="3.6" fill="#9DC0EA"/><circle cx="65" cy="73.5" r="3.6" fill="#F2A3BA"/>
      <path d="M26 60 L23 40" fill="none" stroke="#FFF1C8" stroke-opacity=".8" stroke-width="2.2" stroke-linecap="round"/>` },

    { id: 'laco', nome: 'Laço', desenho: c => `
      <path d="M50 49 C40 33 17 27 14 41 C11 56 35 60 50 49 Z" fill="${c}" stroke="${contorno(c)}" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M50 49 C60 33 83 27 86 41 C89 56 65 60 50 49 Z" fill="${c}" stroke="${contorno(c)}" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M47 53 C43 64 37 74 30 84 L40 86 C45 75 49 64 50.5 55 Z" fill="${c}" stroke="${contorno(c)}" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M53 53 C57 64 63 74 70 84 L60 86 C55 75 51 64 49.5 55 Z" fill="${c}" stroke="${contorno(c)}" stroke-width="2.2" stroke-linejoin="round"/>
      <ellipse cx="50" cy="50" rx="7.5" ry="8.5" fill="${c}" stroke="${contorno(c)}" stroke-width="2.2"/>
      <path d="M22 41 C30 43 38 46 44 49 M78 41 C70 43 62 46 56 49" fill="none" stroke="${contorno(c)}" stroke-opacity=".6" stroke-width="1.6" stroke-linecap="round"/>` },

    { id: 'ns', nome: 'Nossa Senhora', desenho: c => `
      <g fill="none" stroke="${c}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
        <path d="M41 15 L43 6 L46.5 11 L50 4 L53.5 11 L57 6 L59 15 Z"/>
        <path d="M39.5 24 Q50 13 60.5 24"/>
        <ellipse cx="50" cy="25" rx="5" ry="6"/>
        <path d="M39.5 24 C36 37 30 60 23 87 Q50 95 77 87 C70 60 64 37 60.5 24"/>
        <path d="M45 34 L40.5 88 M55 34 L59.5 88"/>
        <path d="M46.5 44 L50 37 L53.5 44 Z"/>
        <path d="M30.5 68 c3 -5 9 -3 7 2 c-2 3 -6 2 -4 -1"/>
        <path d="M69.5 68 c-3 -5 -9 -3 -7 2 c2 3 6 2 4 -1"/>
        <path d="M34 52 c2 -3 6 -2 5 1 M66 52 c-2 -3 -6 -2 -5 1"/>
        <path d="M27 93 Q37 99 50 96 Q63 99 73 93"/>
      </g>` },

    { id: 'leao', nome: 'Leãozinho', desenho: () => {
      let juba = '';
      for (let k = 0; k < 12; k++) { const a = k * Math.PI / 6; juba += `<circle cx="${(50 + 33 * Math.cos(a)).toFixed(1)}" cy="${(51 + 33 * Math.sin(a)).toFixed(1)}" r="12.5" fill="#D9924A" stroke="#B4712E" stroke-width="1.6"/>`; }
      return `${juba}<circle cx="50" cy="51" r="34" fill="#D9924A"/>
        <circle cx="33" cy="32" r="7.5" fill="#EBB878" stroke="#C88C48" stroke-width="1.5"/><circle cx="67" cy="32" r="7.5" fill="#EBB878" stroke="#C88C48" stroke-width="1.5"/>
        <circle cx="33" cy="32" r="3.6" fill="#F7DFB4"/><circle cx="67" cy="32" r="3.6" fill="#F7DFB4"/>
        <circle cx="50" cy="52" r="24.5" fill="#F7DFB4" stroke="#D6B07A" stroke-width="1.6"/>
        ${olho(42, 49)}${olho(58, 49)}
        <circle cx="37" cy="59" r="3.8" fill="#F3A49C" opacity=".6"/><circle cx="63" cy="59" r="3.8" fill="#F3A49C" opacity=".6"/>
        <ellipse cx="50" cy="60" rx="9.5" ry="6.8" fill="#FFF3DF"/>
        <path d="M46.3 56.2 Q50 54.3 53.7 56.2 Q51.6 59.8 50 60.2 Q48.4 59.8 46.3 56.2 Z" fill="#7B4E35"/>
        <path d="M50 60.2 V62.6 M50 62.6 Q47 65.6 44.4 63.6 M50 62.6 Q53 65.6 55.6 63.6" fill="none" stroke="#7B4E35" stroke-width="1.5" stroke-linecap="round"/>`;
    } },

    { id: 'urso', nome: 'Ursinho', desenho: c => `
      <circle cx="27" cy="27" r="12.5" fill="#BB835A" stroke="#976242" stroke-width="1.6"/><circle cx="73" cy="27" r="12.5" fill="#BB835A" stroke="#976242" stroke-width="1.6"/>
      <circle cx="27" cy="27" r="6.2" fill="#EBC9A6"/><circle cx="73" cy="27" r="6.2" fill="#EBC9A6"/>
      <circle cx="50" cy="54" r="31" fill="#C99266" stroke="#A3714A" stroke-width="1.6"/>
      ${olho(39, 50, 3.1)}${olho(61, 50, 3.1)}
      <circle cx="32" cy="62" r="4.4" fill="#F0A39B" opacity=".5"/><circle cx="68" cy="62" r="4.4" fill="#F0A39B" opacity=".5"/>
      <ellipse cx="50" cy="65" rx="14" ry="10.5" fill="#F1DBC0"/>
      <ellipse cx="50" cy="60.5" rx="5.2" ry="3.8" fill="#4A3024"/>
      <path d="M50 64 V67.5 M50 67.5 Q46 71 43 68.6 M50 67.5 Q54 71 57 68.6" fill="none" stroke="#4A3024" stroke-width="1.5" stroke-linecap="round"/>
      <path d="M50 90 L39 84 L39 96 Z M50 90 L61 84 L61 96 Z" fill="${c}" stroke="${contorno(c)}" stroke-width="1.6" stroke-linejoin="round"/>
      <circle cx="50" cy="90" r="3" fill="${c}" stroke="${contorno(c)}" stroke-width="1.4"/>` },

    { id: 'coelho', nome: 'Coelhinho', desenho: c => `
      <ellipse cx="38" cy="27" rx="9.5" ry="22" transform="rotate(-13 38 27)" fill="#FCFAF7" stroke="#CFC5BC" stroke-width="1.6"/>
      <ellipse cx="62" cy="27" rx="9.5" ry="22" transform="rotate(13 62 27)" fill="#FCFAF7" stroke="#CFC5BC" stroke-width="1.6"/>
      <ellipse cx="38" cy="28" rx="4.6" ry="15" transform="rotate(-13 38 28)" fill="#F7BCCB"/>
      <ellipse cx="62" cy="28" rx="4.6" ry="15" transform="rotate(13 62 28)" fill="#F7BCCB"/>
      <circle cx="50" cy="63" r="27" fill="#FCFAF7" stroke="#CFC5BC" stroke-width="1.6"/>
      ${olho(41, 61, 2.9)}${olho(59, 61, 2.9)}
      <circle cx="35" cy="70" r="4.2" fill="#F7BCCB" opacity=".75"/><circle cx="65" cy="70" r="4.2" fill="#F7BCCB" opacity=".75"/>
      <path d="M47 67.5 L53 67.5 L50 71 Z" fill="#EC8FA8" stroke="#EC8FA8" stroke-width="1.4" stroke-linejoin="round"/>
      <path d="M50 71 Q47 74.6 44.4 72.4 M50 71 Q53 74.6 55.6 72.4" fill="none" stroke="#8C6F65" stroke-width="1.4" stroke-linecap="round"/>
      <path d="M50 41 L42 36 L42 46 Z M50 41 L58 36 L58 46 Z" fill="${c}" stroke="${contorno(c)}" stroke-width="1.4" stroke-linejoin="round"/>
      <circle cx="50" cy="41" r="2.6" fill="${c}" stroke="${contorno(c)}" stroke-width="1.2"/>` },

    { id: 'elefante', nome: 'Elefantinho', desenho: () => `
      <circle cx="25" cy="45" r="19" fill="#A9BCD9" stroke="#8399BD" stroke-width="1.6"/><circle cx="75" cy="45" r="19" fill="#A9BCD9" stroke="#8399BD" stroke-width="1.6"/>
      <circle cx="25" cy="46" r="12" fill="#F4C4CF"/><circle cx="75" cy="46" r="12" fill="#F4C4CF"/>
      <circle cx="50" cy="46" r="23.5" fill="#B9CAE3" stroke="#8399BD" stroke-width="1.6"/>
      <path d="M44 57 C43.5 71 46 81 56 83 C60.5 83.6 63 80.6 61.6 77.4 C54.6 76.4 54.6 68 56.4 57 Z" fill="#B9CAE3" stroke="#8399BD" stroke-width="1.6" stroke-linejoin="round"/>
      ${olho(42, 43, 2.8)}${olho(58, 43, 2.8)}
      <circle cx="37" cy="53" r="3.6" fill="#F4A9B8" opacity=".7"/><circle cx="63" cy="53" r="3.6" fill="#F4A9B8" opacity=".7"/>
      <path d="M46 23.5 q2 -6 4 0 q2 -6 4 0" fill="none" stroke="#8399BD" stroke-width="1.6" stroke-linecap="round"/>` },

    { id: 'cereja', nome: 'Cerejinha', desenho: () => `
      <path d="M53 15 C49 31 39 45 32 58 M53 15 C57 31 63 44 67 54" fill="none" stroke="#6E8F4E" stroke-width="3" stroke-linecap="round"/>
      <path d="M53 15 C63 6 77 8 83 16 C73 23 61 23 53 15 Z" fill="#8FBA6B" stroke="#6E8F4E" stroke-width="1.6" stroke-linejoin="round"/>
      <path d="M56 15 C64 15 71 15.6 78 16.4" fill="none" stroke="#6E8F4E" stroke-width="1.1" stroke-linecap="round"/>
      <circle cx="32" cy="71" r="15" fill="#D63D50" stroke="#B02A3D" stroke-width="1.6"/>
      <circle cx="67" cy="67" r="15" fill="#D63D50" stroke="#B02A3D" stroke-width="1.6"/>
      <ellipse cx="26.5" cy="65" rx="3.4" ry="5" transform="rotate(30 26.5 65)" fill="#fff" opacity=".55"/>
      <ellipse cx="61.5" cy="61" rx="3.4" ry="5" transform="rotate(30 61.5 61)" fill="#fff" opacity=".55"/>` },

    { id: 'flor', nome: 'Florzinha', desenho: () => {
      let p = '';
      for (let k = 0; k < 5; k++) { const a = k * 72, r = a * Math.PI / 180; p += `<ellipse cx="${(50 + 16 * Math.sin(r)).toFixed(1)}" cy="${(44 - 16 * Math.cos(r)).toFixed(1)}" rx="11" ry="17" transform="rotate(${a} ${(50 + 16 * Math.sin(r)).toFixed(1)} ${(44 - 16 * Math.cos(r)).toFixed(1)})" fill="#F8B6C8" stroke="#E58BA5" stroke-width="1.6"/>`; }
      return `<path d="M50 60 Q51 76 46 92" fill="none" stroke="#7FAF5F" stroke-width="2.8" stroke-linecap="round"/>
        <path d="M48.6 77 C38 70 30 74 27 81 C36 85 44 83 48.6 77 Z" fill="#9CC77D" stroke="#7FAF5F" stroke-width="1.5" stroke-linejoin="round"/>
        ${p}<circle cx="50" cy="44" r="9.5" fill="#F6CF5E" stroke="#E0AE38" stroke-width="1.6"/>
        <circle cx="47" cy="41" r="1.4" fill="#fff" opacity=".8"/>`;
    } },

    { id: 'monograma', nome: 'Inicial', desenho: (c, ini, fam) => {
      let folhas = '';
      for (let k = 0; k < 9; k++) {
        // ramo da esquerda, de baixo (105°) até o alto (228°); o da direita é o espelho
        const fi = 105 + k / 8 * 123, a = fi * Math.PI / 180;
        const x = 50 + 38 * Math.cos(a), y = 54 + 38 * Math.sin(a);
        const r = fi + (k % 2 ? 35 : -35);
        folhas += `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="3.4" ry="7" transform="rotate(${r.toFixed(0)} ${x.toFixed(1)} ${y.toFixed(1)})" fill="#9DBEA6" stroke="#73987D" stroke-width="1.1"/>`;
        const x2 = 100 - x;
        folhas += `<ellipse cx="${x2.toFixed(1)}" cy="${y.toFixed(1)}" rx="3.4" ry="7" transform="rotate(${(-r).toFixed(0)} ${x2.toFixed(1)} ${y.toFixed(1)})" fill="#9DBEA6" stroke="#73987D" stroke-width="1.1"/>`;
      }
      return `<path d="M44 91 A38 38 0 0 1 22 26 M56 91 A38 38 0 0 0 78 26" fill="none" stroke="#73987D" stroke-width="1.6" stroke-linecap="round"/>
        ${folhas}
        <circle cx="19" cy="44" r="2.6" fill="#F4A9BE"/><circle cx="81" cy="44" r="2.6" fill="#F4A9BE"/><circle cx="24" cy="74" r="2.4" fill="#A9C8EC"/><circle cx="76" cy="74" r="2.4" fill="#A9C8EC"/>
        <path d="M50 92 L42 87 L42 97 Z M50 92 L58 87 L58 97 Z" fill="${c}" stroke="${contorno(c)}" stroke-width="1.3" stroke-linejoin="round"/>
        <text x="50" y="66" text-anchor="middle" font-family="'${fam || 'Great Vibes'}', cursive" font-size="50" fill="${c}" stroke="${contorno(c)}" stroke-width=".6">${ini || 'M'}</text>`;
    } }
  ];

  window.MilluBordadinhos = { LISTA, tom, contorno, porId: id => LISTA.find(m => m.id === id) || LISTA[0] };
})();

/* Painel da Millu: entrar com e-mail e senha, mostrar/esconder peças, editar e subir fotos.
   Os dados ficam no Supabase (tabela "produtos", fotos no balde "fotos"). */
(function () {
  'use strict';
  const M = window.MILLU || {};
  const $ = s => document.querySelector(s);
  const LOJA = 'millubordados@gmail.com';

  try { MilluLogo.mount($('[data-logo]'), { variante: 'e', animar: false }); } catch (e) {}

  const telas = { entrar: $('#telaEntrar'), senha: $('#telaSenha'), catalogo: $('#telaCatalogo') };
  function mostrar(qual) {
    Object.entries(telas).forEach(([k, el]) => { el.hidden = k !== qual; });
    $('#topoAcoes').hidden = qual !== 'catalogo';
  }
  let tAviso;
  function aviso(txt) {
    const el = $('#aviso'); el.textContent = txt; el.classList.add('on');
    clearTimeout(tAviso); tAviso = setTimeout(() => el.classList.remove('on'), 2600);
  }

  if (!M.online || !M.online.url || !window.supabase) {
    mostrar('entrar');
    $('#formEntrar').querySelector('button').disabled = true;
    $('#msgEntrar').textContent = 'O painel ainda não está ligado. Fale com o Breno.';
    return;
  }
  const sb = window.supabase.createClient(M.online.url, M.online.chave, { auth: { persistSession: true, detectSessionInUrl: true } });

  /* ---------- entrar / sair / senha ---------- */
  $('#email').value = LOJA;
  $('#formEntrar').addEventListener('submit', async ev => {
    ev.preventDefault();
    const bt = ev.target.querySelector('button'), msg = $('#msgEntrar');
    bt.disabled = true; msg.className = 'msg'; msg.textContent = 'Entrando…';
    const { error } = await sb.auth.signInWithPassword({ email: $('#email').value.trim(), password: $('#senha').value });
    bt.disabled = false;
    if (error) {
      msg.textContent = /confirm/i.test(error.message) ? 'Confirme o e-mail primeiro (veja a caixa de entrada da loja).'
        : 'E-mail ou senha não conferem. Tente de novo ou toque em “Esqueci minha senha”.';
      return;
    }
    msg.textContent = '';
  });
  $('#esqueci').addEventListener('click', async () => {
    const email = $('#email').value.trim() || LOJA, msg = $('#msgEntrar');
    msg.className = 'msg'; msg.textContent = 'Enviando…';
    const { error } = await sb.auth.resetPasswordForEmail(email, { redirectTo: location.origin + location.pathname });
    if (error) { msg.textContent = 'Não deu para enviar agora. Tente de novo em alguns minutos.'; return; }
    msg.className = 'msg ok'; msg.textContent = 'Pronto! Abra o e-mail da loja e toque no link para criar a senha nova.';
  });
  $('#formSenha').addEventListener('submit', async ev => {
    ev.preventDefault();
    const msg = $('#msgSenha');
    const { error } = await sb.auth.updateUser({ password: $('#novaSenha').value });
    if (error) { msg.textContent = 'Não deu para salvar. Use pelo menos 8 caracteres.'; return; }
    aviso('Senha nova salva!');
    abrirCatalogo();
  });
  $('#sair').addEventListener('click', async () => { await sb.auth.signOut(); });

  let modoSenha = /type=recovery/.test(location.hash);
  sb.auth.onAuthStateChange((evento, sessao) => {
    if (evento === 'PASSWORD_RECOVERY') { modoSenha = true; mostrar('senha'); return; }
    if (modoSenha && sessao) { mostrar('senha'); return; }
    if (sessao) abrirCatalogo(); else mostrar('entrar');
  });

  /* ---------- catálogo ---------- */
  let pecas = [], filtro = 'todas', aberto = false;
  const cats = (M.categorias || []).filter(c => c.id !== 'todos');
  const catNome = id => (cats.find(c => c.id === id) || { nome: id || '—' }).nome;
  const fotoURL = (f, mini) => /^https?:/.test(f) ? f : `../img/cat/${mini ? 'm/' : ''}${f}.jpg`;
  const reais = v => v == null || v === '' ? '' : Number(v).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  const temPreco = p => typeof p.dados.preco === 'number' && p.dados.preco > 0;
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  async function abrirCatalogo() {
    modoSenha = false;
    if (location.hash) history.replaceState(null, '', location.pathname);
    mostrar('catalogo');
    if (aberto) return;
    aberto = true;
    await carregar();
  }
  async function carregar() {
    $('#grade').innerHTML = '<p class="vazio">Carregando as peças…</p>';
    const { data, error } = await sb.from('produtos').select('*').order('ordem', { ascending: true });
    if (error) { $('#grade').innerHTML = '<p class="vazio">Não deu para carregar. Confira a internet e recarregue a página.</p>'; aberto = false; return; }
    pecas = data;
    desenhar();
  }
  function desenhar() {
    const q = $('#busca').value.trim().toLowerCase();
    const conta = { todas: pecas.length, ativas: 0, desativadas: 0, semPreco: 0 };
    pecas.forEach(p => { p.ativo ? conta.ativas++ : conta.desativadas++; if (!temPreco(p)) conta.semPreco++; });
    document.querySelectorAll('#abas button').forEach(b => { b.querySelector('i').textContent = conta[b.dataset.f]; });
    const lista = pecas.filter(p => {
      if (filtro === 'ativas' && !p.ativo) return false;
      if (filtro === 'desativadas' && p.ativo) return false;
      if (filtro === 'semPreco' && temPreco(p)) return false;
      if (q && !`${p.dados.nome} ${catNome(p.dados.cat)} ${p.dados.naFoto || ''} ${p.dados.numeroTabela || ''}`.toLowerCase().includes(q)) return false;
      return true;
    });
    $('#grade').innerHTML = lista.length ? lista.map(p => {
      const d = p.dados, f = (d.fotos || [])[0];
      return `<article class="peca${p.ativo ? '' : ' fora'}" data-id="${esc(p.id)}">
        <button class="peca-foto" type="button" data-editar>${f ? `<img src="${esc(fotoURL(f, true))}" alt="" loading="lazy">` : ''}${d.numeroTabela ? `<span class="num">nº ${d.numeroTabela}</span>` : ''}</button>
        <div class="peca-info">
          <span class="cat">${esc(catNome(d.cat))}</span>
          <h3>${esc(d.nome)}</h3>
          ${temPreco(p) ? `<span class="preco">${reais(d.preco)}${d.de ? `<s>${reais(d.de)}</s>` : ''}</span>` : '<span class="preco falta">Falta o preço</span>'}
          <button class="alterna ${p.ativo ? 'on' : 'off'}" type="button" data-alternar>${p.ativo ? 'No site' : 'Fora do site'}</button>
        </div></article>`;
    }).join('') : '<p class="vazio">Nenhuma peça aqui.</p>';
  }
  $('#abas').addEventListener('click', ev => {
    const b = ev.target.closest('button'); if (!b) return;
    filtro = b.dataset.f;
    document.querySelectorAll('#abas button').forEach(x => x.setAttribute('aria-pressed', x === b));
    desenhar();
  });
  $('#busca').addEventListener('input', desenhar);
  $('#grade').addEventListener('click', async ev => {
    const card = ev.target.closest('.peca'); if (!card) return;
    const p = pecas.find(x => x.id === card.dataset.id);
    if (ev.target.closest('[data-editar]')) return abrirEditor(p);
    const bt = ev.target.closest('[data-alternar]'); if (!bt) return;
    const novo = !p.ativo;
    if (novo && !temPreco(p)) { aviso('Coloque o preço antes de mostrar no site.'); return abrirEditor(p); }
    bt.disabled = true;
    const { error } = await sb.from('produtos').update({ ativo: novo, atualizado: new Date().toISOString() }).eq('id', p.id);
    bt.disabled = false;
    if (error) return aviso('Não deu para salvar. Tente de novo.');
    p.ativo = novo; desenhar();
    aviso(novo ? 'Pronto: a peça já aparece no site.' : 'Pronto: a peça saiu do site.');
  });

  /* ---------- editor ---------- */
  const ed = $('#editor');
  let atual = null, fotosEd = [], subindo = 0;
  $('#edCat').innerHTML = cats.map(c => `<option value="${c.id}">${esc(c.nome)}</option>`).join('');
  const numero = s => { const t = String(s || '').trim().replace(/[R$\s]/g, ''); if (!t) return null; const n = Number(t.includes(',') ? t.replace(/\./g, '').replace(',', '.') : t); return isFinite(n) && n > 0 ? Math.round(n * 100) / 100 : NaN; };
  const paraCampo = v => v == null ? '' : String(v).replace('.', ',');
  const linhas = s => s.split('\n').map(x => x.trim()).filter(Boolean);

  function abrirEditor(p) {
    atual = p || null;
    const d = p ? p.dados : { cat: (cats[0] || {}).id, fotos: [] };
    $('#edTitulo').textContent = p ? 'Editar peça' : 'Nova peça';
    $('#edNome').value = d.nome || '';
    $('#edCat').value = d.cat || '';
    $('#edNaFoto').value = d.naFoto || '';
    $('#edPreco').value = paraCampo(d.preco);
    $('#edDe').value = paraCampo(d.de);
    $('#edParcelas').value = d.parcelas || '';
    $('#edItens').value = (d.itens || []).join('\n');
    $('#edDetalhes').value = (d.detalhes || []).join('\n');
    $('#edNota').value = d.nota || '';
    $('#edAtivo').checked = p ? p.ativo : false;
    $('#edApagar').hidden = !p;
    $('#msgPeca').textContent = '';
    fotosEd = (d.fotos || []).slice();
    desenharFotos();
    ed.hidden = false; document.body.style.overflow = 'hidden';
    setTimeout(() => $('#edNome').focus(), 50);
  }
  function fecharEditor() { ed.hidden = true; document.body.style.overflow = ''; atual = null; }
  ed.addEventListener('click', ev => { if (ev.target.closest('[data-fechar]')) fecharEditor(); });
  document.addEventListener('keydown', ev => { if (ev.key === 'Escape' && !ed.hidden) fecharEditor(); });

  function desenharFotos() {
    $('#edFotos').innerHTML = fotosEd.map((f, i) => `<figure><img src="${esc(fotoURL(f, true))}" alt="">
      <button type="button" class="tira" data-tira="${i}" aria-label="Tirar foto">✕</button>
      ${i ? `<button type="button" class="capa" data-capa="${i}">virar capa</button>` : ''}</figure>`).join('')
      + (subindo ? '<figure class="carregando">subindo…</figure>'.repeat(subindo) : '');
  }
  $('#edFotos').addEventListener('click', ev => {
    const t = ev.target.closest('[data-tira]'), c = ev.target.closest('[data-capa]');
    if (t) { fotosEd.splice(+t.dataset.tira, 1); desenharFotos(); }
    if (c) { const [f] = fotosEd.splice(+c.dataset.capa, 1); fotosEd.unshift(f); desenharFotos(); }
  });

  // reduz a foto no próprio aparelho (máx. 1350 px de altura) antes de subir
  function reduzir(arquivo) {
    return new Promise((ok, falha) => {
      const img = new Image(), url = URL.createObjectURL(arquivo);
      img.onload = () => {
        const esc = Math.min(1, 1350 / img.height, 1080 / img.width);
        const c = document.createElement('canvas');
        c.width = Math.round(img.width * esc); c.height = Math.round(img.height * esc);
        c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
        URL.revokeObjectURL(url);
        c.toBlob(b => b ? ok(b) : falha(new Error('foto')), 'image/jpeg', 0.86);
      };
      img.onerror = () => { URL.revokeObjectURL(url); falha(new Error('foto')); };
      img.src = url;
    });
  }
  $('#edArquivo').addEventListener('change', async ev => {
    const arquivos = [...ev.target.files]; ev.target.value = '';
    for (const arq of arquivos) {
      subindo++; desenharFotos();
      try {
        const blob = await reduzir(arq);
        const nome = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}.jpg`;
        const { error } = await sb.storage.from('fotos').upload(nome, blob, { contentType: 'image/jpeg', cacheControl: '31536000' });
        if (error) throw error;
        fotosEd.push(sb.storage.from('fotos').getPublicUrl(nome).data.publicUrl);
      } catch (e) { aviso('Uma foto não subiu. Tente de novo.'); }
      subindo--; desenharFotos();
    }
  });

  $('#formPeca').addEventListener('submit', async ev => {
    ev.preventDefault();
    const msg = $('#msgPeca'); msg.className = 'msg';
    if (subindo) { msg.textContent = 'Espere as fotos terminarem de subir.'; return; }
    const preco = numero($('#edPreco').value), de = numero($('#edDe').value);
    const parc = $('#edParcelas').value.trim() ? parseInt($('#edParcelas').value, 10) : null;
    if (Number.isNaN(preco) || Number.isNaN(de)) { msg.textContent = 'Confira o preço: use só números, como 149,90.'; return; }
    if (parc != null && !(parc >= 1 && parc <= 12)) { msg.textContent = 'Parcelas: de 1 a 12.'; return; }
    if (de != null && preco != null && de <= preco) { msg.textContent = 'O preço “de” precisa ser maior que o preço.'; return; }
    if (!fotosEd.length) { msg.textContent = 'Coloque pelo menos uma foto.'; return; }
    const ativo = $('#edAtivo').checked;
    if (ativo && preco == null) { msg.textContent = 'Para mostrar no site, coloque o preço.'; return; }

    const base = atual ? Object.assign({}, atual.dados) : {};
    const d = Object.assign(base, {
      nome: $('#edNome').value.trim(), cat: $('#edCat').value, fotos: fotosEd.slice(),
      itens: linhas($('#edItens').value)
    });
    const opc = { naFoto: $('#edNaFoto').value.trim(), preco, de, parcelas: parc, detalhes: linhas($('#edDetalhes').value), nota: $('#edNota').value.trim() };
    Object.entries(opc).forEach(([k, v]) => { if (v == null || v === '' || (Array.isArray(v) && !v.length)) delete d[k]; else d[k] = v; });

    const bt = $('#edSalvar'); bt.disabled = true; msg.textContent = 'Salvando…';
    let resp;
    if (atual) {
      resp = await sb.from('produtos').update({ dados: d, ativo, atualizado: new Date().toISOString() }).eq('id', atual.id).select().single();
    } else {
      const id = 'peca-' + Date.now().toString(36);
      const ordem = pecas.reduce((m, p) => Math.max(m, p.ordem || 0), 0) + 1;
      resp = await sb.from('produtos').insert({ id, dados: d, ativo, ordem }).select().single();
    }
    bt.disabled = false;
    if (resp.error) { msg.textContent = 'Não deu para salvar. Confira a internet e tente de novo.'; return; }
    if (atual) Object.assign(atual, resp.data); else pecas.push(resp.data);
    fecharEditor(); desenhar();
    aviso(ativo ? 'Salvo! Já está no site.' : 'Salvo! (fora do site)');
  });

  $('#edApagar').addEventListener('click', async () => {
    if (!atual) return;
    if (!confirm(`Apagar “${atual.dados.nome}” de vez?\n\nSe quiser só esconder do site, use “Fora do site”.`)) return;
    const { error } = await sb.from('produtos').delete().eq('id', atual.id);
    if (error) return aviso('Não deu para apagar. Tente de novo.');
    pecas = pecas.filter(p => p !== atual);
    fecharEditor(); desenhar(); aviso('Peça apagada.');
  });
  $('#nova').addEventListener('click', () => abrirEditor(null));
})();

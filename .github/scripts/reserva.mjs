// Roda todo dia no GitHub: usa o Supabase (para ele não dormir) e guarda no site
// uma cópia do catálogo ativo e das fotos subidas pelo painel.
import fs from 'node:fs';
import path from 'node:path';

const fonte = fs.readFileSync('js/dados.js', 'utf8');
const url = (fonte.match(/online:\s*\{\s*url:\s*"([^"]+)"/) || [])[1];
const chave = (fonte.match(/online:\s*\{[^}]*chave:\s*"([^"]+)"/) || [])[1];
if (!url || !chave) { console.log('sem configuração online'); process.exit(0); }

const H = { apikey: chave, Authorization: `Bearer ${chave}` };
let linhas;
for (let tentativa = 1; tentativa <= 3; tentativa++) {
  try {
    const r = await fetch(`${url}/rest/v1/produtos?select=id,dados&ativo=eq.true&order=ordem.asc`, { headers: H });
    if (!r.ok) throw new Error('status ' + r.status);
    linhas = await r.json();
    break;
  } catch (e) {
    console.log(`tentativa ${tentativa} falhou: ${e.message}`);
    if (tentativa === 3) { console.log('Supabase não respondeu; a cópia antiga continua valendo.'); process.exit(1); }
    await new Promise(ok => setTimeout(ok, tentativa * 20000));
  }
}
if (!Array.isArray(linhas) || !linhas.length) { console.log('catálogo vazio; cópia antiga mantida'); process.exit(0); }

const PUB = '/storage/v1/object/public/fotos/';
for (const l of linhas) {
  const fotos = l.dados.fotos || [];
  for (let i = 0; i < fotos.length; i++) {
    const f = fotos[i];
    if (typeof f !== 'string' || !f.includes(PUB)) continue;
    const nome = path.basename(f.split('?')[0]).replace(/\.[a-z]+$/i, '').replace(/[^a-zA-Z0-9_-]/g, '');
    const destino = `img/cat/online/${nome}.jpg`, mini = `img/cat/m/online/${nome}.jpg`;
    if (!fs.existsSync(destino)) {
      const r = await fetch(f);
      if (!r.ok) { console.log('foto não baixou:', nome); continue; }
      const buf = Buffer.from(await r.arrayBuffer());
      fs.mkdirSync(path.dirname(destino), { recursive: true });
      fs.mkdirSync(path.dirname(mini), { recursive: true });
      fs.writeFileSync(destino, buf); fs.writeFileSync(mini, buf);
      console.log('foto guardada:', nome);
    }
    fotos[i] = `online/${nome}`;
  }
}
fs.writeFileSync('js/catalogo-reserva.json', JSON.stringify(linhas, null, 1) + '\n');
fs.writeFileSync('js/ultima-checagem.txt', new Date().toISOString().slice(0, 10) + '\n');
console.log(`cópia salva: ${linhas.length} peças ativas`);

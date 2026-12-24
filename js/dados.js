/* =====================================================================
   DADOS DA LOJA: tudo o que a Millu pode querer trocar fica aqui.
   Preços e descrições copiados do catálogo do WhatsApp da loja (dez/2026).
   ===================================================================== */
window.MILLU = {
  fundadora: 'Lady', // CONFIRMAR o nome com a loja
  whatsapp: '5531995844965',
  whatsappTexto: '(31) 99584-4965',
  instagram: 'https://www.instagram.com/millubordados/',
  catalogoWhats: 'https://wa.me/c/553195844965',
  origemUF: 'MG',

  // prazo de produção do bordado, em dias úteis (CONFIRMAR COM A LOJA)
  producaoDiasUteis: 10,
  // a peça deve estar em casa este número de dias antes da data prevista (≈ 36 semanas)
  folgaAntesDoParto: 28,

  // frete ESTIMADO para 1 kit (~600 g) saindo de MG; o valor exato é confirmado no WhatsApp
  frete: {
    local:    { regiao: 'Minas Gerais',              ufs: ['MG'],                                     pac: [18, 26], pacDias: [3, 6],   sedex: [24, 34], sedexDias: [1, 3] },
    sudeste:  { regiao: 'Sudeste',                   ufs: ['SP', 'RJ', 'ES'],                         pac: [24, 34], pacDias: [4, 8],   sedex: [34, 50], sedexDias: [2, 4] },
    proximos: { regiao: 'Sul, Centro-Oeste e Bahia', ufs: ['PR', 'SC', 'RS', 'GO', 'DF', 'MT', 'MS', 'BA'], pac: [28, 40], pacDias: [6, 10], sedex: [45, 68], sedexDias: [2, 5] },
    nordeste: { regiao: 'Nordeste',                  ufs: ['SE', 'AL', 'PE', 'PB', 'RN', 'CE', 'PI', 'MA'], pac: [32, 46], pacDias: [8, 13], sedex: [55, 82], sedexDias: [3, 6] },
    norte:    { regiao: 'Norte',                     ufs: ['TO', 'PA', 'AP', 'AM', 'RR', 'AC', 'RO'],  pac: [38, 56], pacDias: [10, 16], sedex: [65, 98], sedexDias: [4, 8] }
  },

  paises: ['Portugal', 'Estados Unidos', 'Japão', 'Itália', 'Espanha', 'Reino Unido', 'Irlanda', 'França', 'Alemanha', 'Suíça', 'Canadá', 'Austrália', 'Argentina', 'Paraguai', 'Outro país'],

  // links diretos dos destaques do Instagram (abrir o destaque no app > ⋯ > Copiar link e colar aqui)
  destaques: { clientes: '', entregas: '', premio: '' },

  // ---------------- Ateliê virtual ----------------
  fontes: [
    { id: 'classica', nome: 'Clássica', familia: 'Great Vibes', escala: 1, peso: .034, ajusteY: .06 },
    { id: 'delicada', nome: 'Delicada', familia: 'Allura', escala: 1.04, peso: .04, ajusteY: .05 },
    { id: 'fininha', nome: 'Fininha', familia: 'Sacramento', escala: 1.08, peso: .05, ajusteY: .04 },
    { id: 'moderna', nome: 'Moderna', familia: 'Yellowtail', escala: .86, peso: .012, ajusteY: .03 },
    { id: 'redonda', nome: 'Redondinha', familia: 'Dancing Script', escala: .84, peso: .01, ajusteY: .02, grosso: 700 }
  ],
  linhas: [
    { id: 'branco', nome: 'Branco', cor: '#FBFAF6' },
    { id: 'rosa', nome: 'Rosa bebê', cor: '#F29DB4' },
    { id: 'rosa-antigo', nome: 'Rosa antigo', cor: '#D4889A' },
    { id: 'vermelho', nome: 'Vermelho', cor: '#C8283F' },
    { id: 'lilas', nome: 'Lilás', cor: '#A887CC' },
    { id: 'azul', nome: 'Azul bebê', cor: '#86B2E3' },
    { id: 'serenata', nome: 'Azul serenata', cor: '#4E7EC2' },
    { id: 'marinho', nome: 'Azul-marinho', cor: '#28335F' },
    { id: 'salvia', nome: 'Verde sálvia', cor: '#7FA58A' },
    { id: 'esmeralda', nome: 'Verde esmeralda', cor: '#1E8A69' },
    { id: 'dourado', nome: 'Dourado', cor: '#C9A04F' },
    { id: 'caramelo', nome: 'Caramelo', cor: '#AF7745' },
    { id: 'cinza', nome: 'Cinza', cor: '#8E949E' }
  ],
  mantas: [
    { id: 'branco', nome: 'Branca', cor: '#F3F0EA', linha: 'dourado' },
    { id: 'rosa', nome: 'Rosa', cor: '#F1C1CE', linha: 'branco' },
    { id: 'lilas', nome: 'Lilás', cor: '#AC8DAF', linha: 'branco' },
    { id: 'azul', nome: 'Azul claro', cor: '#8CCFD2', linha: 'branco' },
    { id: 'bandeira', nome: 'Verde bandeira', cor: '#1F6A50', linha: 'branco' },
    { id: 'verde', nome: 'Verde claro', cor: '#AECCB8', linha: 'branco' },
    { id: 'amarelo', nome: 'Amarela', cor: '#F2DE8C', linha: 'branco' },
    { id: 'vermelho', nome: 'Vermelha', cor: '#C1253B', linha: 'branco' },
    { id: 'areia', nome: 'Areia', cor: '#D8C0A0', linha: 'branco' },
    { id: 'marinho', nome: 'Marinho', cor: '#2E3B66', linha: 'branco' }
  ],

  // catálogo online (painel da loja em /painel). A chave abaixo é PÚBLICA por natureza: só lê as peças ativas.
  online: { url: "https://moudfhpisyurbkfcofdl.supabase.co", chave: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im1vdWRmaHBpc3l1cmJrZmNvZmRsIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTgwNjM4MDcsImV4cCI6MjExMzYzOTgwN30.oQ6wcTKAaTIAB8F76HjxYK2rIEvKpvyhTq6EC7JvMb8" },

  categorias: [
    { id: 'todos', nome: 'Todos' },
    { id: 'menina', nome: 'Kits menina' },
    { id: 'menino', nome: 'Kits menino' },
    { id: 'body', nome: 'Bodies' },
    { id: 'romper', nome: 'Rompers' },
    { id: 'manta', nome: 'Mantas' },
    { id: 'naninha', nome: 'Naninhas' },
    { id: 'touca', naFoto: 'João', nome: 'Touquinhas' },
    { id: 'sapatinho', nome: 'Sapatinhos' }
  ],

  produtos: [
    // ---------- kits menina ----------
    { id: 'kit-lara', naFoto: 'Lara', cat: 'menina', nome: 'Kit 4 Peças · Vermelho com Nossa Senhora', preco: 408, de: 453, parcelas: 6,
      itens: ['Manta bordada com nome, frase e Nossa Senhora', 'Macacão', 'Body bordado com nome e detalhe de Nossa Senhora'],
      nota: 'Bordado da manta: “Cubra-me com seu manto de amor!”', fotos: ['lara', 'lara-gola'], atelie: { base: 'gola-vermelha', motivo: 'ns' } },
    { id: 'kit-laura', naFoto: 'Laura', cat: 'menina', nome: 'Kit 3 Peças · Vermelho', preco: 339, de: 384, parcelas: 6,
      itens: ['Manta bordada com nome', 'Macacão', 'Body bordado com nome'], fotos: ['laura'], atelie: { base: 'gola-vermelha' } },
    { id: 'kit-cecilia', naFoto: 'Cecília', cat: 'menina', nome: 'Kit 4 Peças · Lilás', preco: 339, de: 368, parcelas: 6,
      itens: ['Manta bordada', 'Vestido', 'Meia-calça', 'Body'], nota: 'Com nome na manta e na gola do body', fotos: ['cecilia', 'cecilia-gola', 'cecilia-manta'], atelie: { base: 'gola-lilas' } },
    { id: 'kit-serena', naFoto: 'Serena', cat: 'menina', nome: 'Kit 5 Peças · Amarelo', preco: 339, de: 399, parcelas: 6,
      itens: ['Manta', 'Vestido', 'Casaquinho', 'Meia-calça', 'Body bordado'], nota: 'Com nome na manta e na gola do body', fotos: ['serena', 'serena-manta'], atelie: { base: 'manta', cor: 'amarelo' } },
    { id: 'kit-catarina', naFoto: 'Catarina', cat: 'menina', nome: 'Kit 4 Peças · Xadrez', preco: 289, de: 368, parcelas: 6,
      itens: ['Manta bordada', 'Vestido', 'Meia-calça', 'Body bordado'], fotos: ['catarina'], atelie: { base: 'gola-vermelha', motivo: 'cereja' } },
    // ---------- kits menino ----------
    { id: 'kit-theo', naFoto: 'Theo', cat: 'menino', nome: 'Kit 4 Peças · Verde Bandeira', preco: 339, de: 368, parcelas: 6,
      itens: ['Manta bordada com nome', 'Salopete', 'Casaquinho', 'Body bordado com nome'], nota: 'Com nome na manta e na gola do body', fotos: ['theo-a'], atelie: { base: 'manta', cor: 'bandeira' } },
    { id: 'kit-anthony', naFoto: 'Anthony', cat: 'menino', nome: 'Kit 5 Peças · Branco', preco: 349, de: 432, parcelas: 6,
      itens: ['Manta bordada', 'Jardineira', 'Casaquinho', 'Touca tricô', 'Body bordado'], fotos: ['anthony-a'], atelie: { base: 'manta', cor: 'branco', linha: 'dourado' } },
    { id: 'kit-joao-gustavo', naFoto: 'João Gustavo', cat: 'menino', nome: 'Kit 4 Peças · Azul Claro', preco: 339, de: 383, parcelas: 6,
      itens: ['Manta bordada com nome', 'Salopete', 'Casaquinho', 'Body bordado com nome'], nota: 'Com nome na manta e na gola do body', fotos: ['joao-gustavo'], atelie: { base: 'manta', cor: 'azul' } },
    { id: 'kit-noah', naFoto: 'Noah', cat: 'menino', nome: 'Kit 4 Peças · Vermelho com Areia', preco: 349, de: 383, parcelas: 6,
      itens: ['Manta bordada', 'Salopete', 'Casaquinho', 'Body'], nota: 'Com nome na manta e na gola do body', fotos: ['noah'], atelie: { base: 'manta', cor: 'vermelho', motivo: 'urso' } },
    { id: 'kit-ravi', naFoto: 'Ravi', cat: 'menino', nome: 'Kit 4 Peças · Vermelho Listrado', preco: 299, de: 368, parcelas: 6,
      itens: ['Manta bordada', 'Calça', 'Casaquinho', 'Body bordado'], fotos: ['ravi-a'], atelie: { base: 'manta', cor: 'vermelho' } },
    { id: 'kit-gabriel', naFoto: 'Gabriel', cat: 'menino', nome: 'Kit 4 Peças · Vermelho', preco: 289, de: 368, parcelas: 6,
      itens: ['Manta', 'Calça', 'Casaquinho', 'Body'], nota: 'Com nome na manta e na gola do body', fotos: ['gabriel'], atelie: { base: 'manta', cor: 'vermelho' } },
    // ---------- rompers ----------
    { id: 'romper-body-verde', naFoto: 'Francisco', cat: 'romper', nome: 'Kit Romper + Body · Verde Claro', preco: 161.9, de: 179.9, parcelas: 3,
      itens: ['Romper verde claro', 'Body bordado com nome e detalhe'], detalhes: ['Modelinho curto', 'Tricô atemporal hipoalergênico'], fotos: ['francisco', 'francisco-gola'], atelie: { base: 'gola-verde', motivo: 'leao' } },
    { id: 'romper-body-vermelho', naFoto: 'Helena', cat: 'romper', nome: 'Kit Romper + Body Bordado · Vermelho', preco: 161.9, de: 179.9, parcelas: 3,
      itens: ['Romper vermelho', 'Body bordado com nome e detalhe'], detalhes: ['Modelinho curto', 'Tricô atemporal hipoalergênico'], fotos: ['helena', 'helena-gola'], atelie: { base: 'gola-vermelha', motivo: 'ns' } },
    { id: 'romper-verde', naFoto: 'Miguel', cat: 'romper', nome: 'Romper · Verde Claro', preco: 89.9, de: 99.9, parcelas: 2,
      itens: ['1 romper bordado com nome'], detalhes: ['Modelinho curto', 'Tricô atemporal hipoalergênico'], fotos: ['miguel-a'] },
    { id: 'romper-rosa', naFoto: 'Sofia', cat: 'romper', nome: 'Romper · Rosa', preco: 89.9, de: 99.9, parcelas: 2,
      itens: ['1 romper bordado com nome'], detalhes: ['Modelinho curto', 'Tricô atemporal hipoalergênico'], fotos: ['sofia'] },
    { id: 'romper-vermelho', naFoto: 'Luna', cat: 'romper', nome: 'Romper · Vermelho', preco: 89.9, de: 99.9, parcelas: 2,
      itens: ['1 romper bordado com nome'], detalhes: ['Modelinho curto', 'Tricô atemporal hipoalergênico'], fotos: ['luna'] },
    // ---------- naninhas ----------
    { id: 'naninha-leao', naFoto: 'Miguel', cat: 'naninha', nome: 'Naninha Leão', preco: 123.9, de: 129.9,
      itens: ['1 naninha com o nome bordado'], detalhes: ['Cabecinha: 10 cm aprox.', 'Altura: 30 cm aprox.', 'O valor já inclui o nome bordado'], fotos: ['naninha-leao'] },
    { id: 'naninha-boneca', naFoto: 'Maria Eduarda', cat: 'naninha', nome: 'Naninha Bonequinha', preco: 123.9, de: 129.9,
      itens: ['1 naninha com o nome bordado'], detalhes: ['Cabecinha: 10 cm aprox.', 'Altura: 30 cm aprox.', 'O valor já inclui o nome bordado'], fotos: ['naninha-boneca', 'naninha-eloa'] },
    // ---------- touquinhas ----------
    { id: 'touca', cat: 'touca', nome: 'Touca Personalizada com Luvinhas', preco: 49.9,
      itens: ['1 touca com o nome bordado', '1 par de luvinhas'], fotos: ['joao-touca', 'ayla-touca'], atelie: { base: 'touca' } },
    // ---------- sapatinhos ----------
    { id: 'sapatinho-rose', cat: 'sapatinho', nome: 'Kit Sapatinho com Tiarinha · Rosê', preco: 89.9,
      itens: ['1 sapatinho', '1 tiara'], detalhes: ['Modelo luxo', 'Para bebês de 0 a 3 meses'], fotos: ['sapatinho-rose'] },
    { id: 'sapatinho-rosa', cat: 'sapatinho', nome: 'Kit Sapatinho com Tiarinha · Rosa', preco: 89.9,
      itens: ['1 sapatinho', '1 tiarinha'], detalhes: ['Para bebês de 0 a 3 meses'], fotos: ['sapatinho-rosa'] },
    { id: 'sapatinho-vermelho', cat: 'sapatinho', nome: 'Kit Sapatinho com Tiarinha · Vermelho', preco: 89.9,
      itens: ['1 sapatinho', '1 tiara'], detalhes: ['Modelo luxo', 'Para bebês de 0 a 3 meses'], fotos: ['sapatinho-vermelho'] }
  ],

  // "stories" dentro do próprio site (abrem em tela cheia, como no Instagram)
  stories: [
    { id: 'clientes', titulo: 'Clientes', capa: 'img/davi.jpg', itens: [
      { img: 'img/casal.jpg', txt: 'O primeiro abraço em família' },
      { img: 'img/davi.jpg', txt: 'O Davi chegou ♡' },
      { img: 'img/oscar.jpg', txt: 'Oscarzinho, pronto para ir para casa' },
      { img: 'img/cat/yana.jpg', txt: 'O kit da Yana' } ] },
    { id: 'kits', titulo: 'Kits', capa: 'img/cat/m/theo-a.jpg', itens: [
      { img: 'img/cat/theo-a.jpg', txt: 'Theo · verde bandeira' },
      { img: 'img/cat/cecilia.jpg', txt: 'Cecília · lilás' },
      { img: 'img/cat/anthony-a.jpg', txt: 'Anthony · branco' },
      { img: 'img/cat/serena.jpg', txt: 'Serena · amarelo' },
      { img: 'img/cat/lucas.jpg', txt: 'Lucas · marinho' },
      { img: 'img/cat/lara.jpg', txt: 'Lara · com Nossa Senhora' } ] },
    { id: 'detalhes', titulo: 'Detalhes', capa: 'img/cat/m/lara-gola.jpg', itens: [
      { img: 'img/cat/lara-gola.jpg', txt: 'Gola com renda, pérolas e florzinhas' },
      { img: 'img/cat/francisco-gola.jpg', txt: 'O leãozinho do Francisco' },
      { img: 'img/cat/cecilia-manta.jpg', txt: 'O nome bordado na manta' },
      { img: 'img/cat/helena-gola.jpg', txt: 'Gola bordada com nome e Nossa Senhora' } ] },
    { id: 'bastidores', titulo: 'Bastidores', capa: 'img/cat/m/lady-atelie.jpg', itens: [
      { img: 'img/cat/lady-atelie.jpg', txt: 'O ateliê da Millu, linha por linha' },
      { img: 'img/cat/familia.jpg', txt: 'A família por trás da Millu' } ] },
    { id: 'mimos', titulo: 'Mimos', capa: 'img/cat/m/naninha-leao.jpg', itens: [
      { img: 'img/cat/naninha-leao.jpg', txt: 'Naninha Leão com nome' },
      { img: 'img/cat/naninha-boneca.jpg', txt: 'Naninha Bonequinha' },
      { img: 'img/cat/joao-touca.jpg', txt: 'Touquinha com luvinhas' },
      { img: 'img/cat/sapatinho-rose.jpg', txt: 'Sapatinho com tiarinha' } ] }
  ]
};

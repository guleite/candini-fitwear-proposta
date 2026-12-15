/* Catálogo da proposta Candini Fitwear.
   Fotos, cores e preços vêm da loja atual. Descrições e especificações
   técnicas são de exemplo e devem ser revisadas pela marca. */
window.CANDINI = (() => {
  const C = (n, hex, files) => ({ n, hex, files });
  const FAB = {
    moove: { nome: 'Moove', resumo: 'Conforto total e elasticidade na medida certa.', compressao: 3, indicacao: 'Treinos intensos e dia a dia ativo' },
    wonder: { nome: 'Wonder', resumo: 'Mais estruturado: modela e sustenta o corpo.', compressao: 4, indicacao: 'Musculação, crossfit e quem busca sustentação' },
    wave: { nome: 'Wave', resumo: 'Leve e fluido, com toque delicado.', compressao: 2, indicacao: 'Yoga, pilates e momentos de pausa' },
    wind: { nome: 'Corta-vento', resumo: 'Tecido leve que protege do vento e seca rápido.', compressao: 1, indicacao: 'Corrida ao ar livre e dias frios' },
  };

  const P = [
    { slug: 'conjunto-move', name: 'Conjunto Move', sub: 'Legging e top com cós em jacquard', cat: 'conjuntos-calca', col: ['lancamentos'], mom: ['treino', 'corrida'], price: 369.9, fab: 'wonder', badge: 'Lançamento',
      desc: 'Legging de cintura alta e top de sustentação média com o cós em jacquard Candini. Firme na medida, não marca e acompanha cada agachamento.',
      colors: [C('Ballerina', '#D69EA6', ['ballerina-1-2', 'ballerina-2-2', 'ballerina-3-2']), C('Blush', '#BC7D6C', ['blush-1-2', 'blush-2-2', 'blush-3-2', 'blush-4']), C('Carbox', '#484349', ['carbox-1-5', 'carbox-2-5', 'carbox-3-5', 'carbox-4-3']), C('Carmim', '#670010', ['carmim-1-2', 'carmim-2-2']), C('Marinho', '#262A57', ['img_0292', 'img_0294']), C('Preto', '#000000', ['img_0235', 'img_0295', 'img_0236', 'img_0237', 'img_0080'])] },
    { slug: 'conjunto-hype', name: 'Conjunto Hype', sub: 'Legging e top nadador com cós em jacquard', cat: 'conjuntos-calca', col: ['lancamentos'], mom: ['treino', 'corrida'], price: 369.9, fab: 'wonder', badge: 'Lançamento',
      desc: 'Top nadador com costas livres e legging de compressão com cós jacquard. Um conjunto para treinar pesado sem perder o estilo.',
      colors: [C('Ballerina', '#D69EA6', ['ballerina-3-1', 'ballerina-2-1', 'ballerina-1-1']), C('Blush', '#BC7D6C', ['blush-2-1', 'blush-3-1', 'blush-1-1']), C('Preto', '#000000', ['img_0077'])] },
    { slug: 'conjunto-mavi', name: 'Conjunto Mavi', sub: 'Legging e top de alcinha', cat: 'conjuntos-calca', col: ['lancamentos', 'maisvendidos'], mom: ['treino', 'diaadia'], price: 249.9, fab: 'moove',
      desc: 'Top de alcinha com bojo removível e legging de cintura alta. O básico que combina com tudo, em seis cores.',
      colors: [C('Marinho', '#262A57', ['marinho-1-8', 'marinho-2-8']), C('Celeste', '#7D92C8', ['celeste-1-8', 'celeste-2-8']), C('Coffe', '#3F2D26', ['coffe-1-6', 'coffe-2-6']), C('Desejo', '#A30120', ['desejo-1-5', 'desejo-2-6']), C('Preto', '#000000', ['preto-1-22', 'preto-2-22']), C('Satin', '#C3ADAC', ['satin-1-4', 'satin-2-4'])] },
    { slug: 'conjunto-short-mavi', name: 'Conjunto Short Mavi', sub: 'Short e top de alcinha', cat: 'conjuntos-short', col: ['lancamentos'], mom: ['treino', 'diaadia'], price: 229.9, fab: 'moove',
      desc: 'A versão short do Mavi: top de alcinha e short de cintura alta que não sobe durante o treino.',
      colors: [C('Celeste', '#7D92C8', ['celeste-1-9', 'celeste-2-9']), C('Coffe', '#3F2D26', ['coffe-1-7', 'coffe-2-7']), C('Marinho', '#262A57', ['marinho-2-9'])] },
    { slug: 'conjunto-ayla', name: 'Conjunto Ayla', sub: 'Legging e top tee', cat: 'conjuntos-calca', col: ['lancamentos'], mom: ['treino', 'diaadia'], price: 249.9, fab: 'moove',
      desc: 'Top tee cropped de manga curta e legging de cintura alta. Cobre mais, sustenta bem e vai do treino ao café.',
      colors: [C('Celeste', '#7D92C8', ['celeste-1-6', 'celeste-2-6']), C('Coffe', '#3F2D26', ['coffe-1-4', 'coffe-2-4']), C('Marinho', '#262A57', ['marinho-2-6'])] },
    { slug: 'conjunto-short-ayla', name: 'Conjunto Short Ayla', sub: 'Short e top tee', cat: 'conjuntos-short', col: ['lancamentos', 'maisvendidos'], mom: ['treino', 'diaadia'], price: 229.9, fab: 'moove',
      desc: 'Top tee cropped com short de cintura alta. Leve para os dias quentes de Goiânia, e de qualquer lugar.',
      colors: [C('Celeste', '#7D92C8', ['celeste-1-7', 'celeste-2-7', 'celeste-3-4']), C('Coffe', '#3F2D26', ['coffe-1-5', 'coffe-2-5', 'coffe-3-2']), C('Marinho', '#262A57', ['marinho-1-7'])] },
    { slug: 'macaquinho-dayana', name: 'Macaquinho Dayana', sub: 'Macaquinho de alça fina', cat: 'macaquinhos', col: ['lancamentos'], mom: ['treino', 'diaadia'], price: 219.9, fab: 'moove',
      desc: 'Macaquinho de alça fina com decote nas costas. Uma peça só, pronta para treinar e para sair.',
      colors: [C('Celeste', '#7D92C8', ['celeste-1-5', 'celeste-2-5']), C('Coffe', '#3F2D26', ['coffe-1-3', 'coffe-2-3', 'coffe-3-1']), C('Marinho', '#262A57', ['marinho-1-5'])] },
    { slug: 'conjunto-brasil', name: 'Conjunto Brasil', sub: 'Legging e top em cirrê', cat: 'conjuntos-calca', col: ['maisvendidos'], mom: ['treino'], price: 289.9, fab: 'wonder', badge: 'Edição Brasil',
      desc: 'Brilho de cirrê nas cores da bandeira, com recorte em V na cintura que alonga a silhueta.',
      colors: [C('Verde', '#0C8C03', ['verde-1-1', 'verde-2-1', 'verde-3-1', 'verde-4-1']), C('Amarelo', '#FEE001', ['cm-52', 'cm-48', 'cm-56', 'cm-51'])] },
    { slug: 'conjunto-manoela', name: 'Conjunto Manoela', sub: 'Legging e top com recorte nas costas', cat: 'conjuntos-calca', col: ['maisvendidos', 'sale'], mom: ['treino'], price: 259.9, compare: 289.9, fab: 'wonder',
      desc: 'Top com recorte nas costas e legging de compressão que empina sem apertar.',
      colors: [C('Atlantis', '#3CDD74', ['atlantis-1-3', 'atlantis-2-3', 'atlantis-3-1']), C('Marinho', '#262A57', ['marinho-1-4', 'marinho-2-4', 'marinho-3-4', 'marinho-4-2']), C('Preto', '#000000', ['preto-4-7'])] },
    { slug: 'conjunto-melissa', name: 'Conjunto Melissa', sub: 'Legging e top em cirrê', cat: 'conjuntos-calca', col: ['maisvendidos'], mom: ['treino'], price: 289.9, fab: 'wonder',
      desc: 'Cirrê de brilho suave com cós largo. Firme, opaco e confortável do aquecimento ao último set.',
      colors: [C('Carbox', '#484349', ['carbox-1-2', 'carbox-2-2', 'carbox-3-2', 'carbox-4-2']), C('Lavanda', '#A36CCE', ['lavanda-1-1', 'lavanda-2-1', 'lavanda-3-1', 'lavanda-4-1'])] },
    { slug: 'camiseta-maite', name: 'Camiseta Maité', sub: 'Camiseta com meio zíper e recortes', cat: 'blusas', col: ['lancamentos'], mom: ['diaadia', 'yoga'], price: 199.9, fab: 'wave',
      desc: 'Gola alta com meio zíper e recortes que acinturam. Combina com legging, saia ou jeans.',
      colors: [C('Blush', '#BC7D6C', ['blush-3', 'blush-2', 'blush-1']), C('Carbox', '#484349', ['carbox-2-3', 'carbox-1-3', 'carbox-3-3'])] },
    { slug: 'conjunto-athletic-pulse-motion', name: 'Conjunto Pulse Motion', sub: 'Conjunto de corrida com bolso', cat: 'conjuntos-short', col: ['pulse'], mom: ['corrida'], price: 289.9, fab: 'moove', badge: 'Pulse',
      desc: 'Bermuda com bolsos laterais para celular e top de costas cruzadas. Feito para o quilômetro dez.',
      colors: [C('Mango', '#D5482F', ['conjunto-athletic-pulse-motion-mango', 'conjunto-athletic-pulse-motion-mango-1', 'conjunto-athletic-pulse-motion-mango-2', 'conjunto-athletic-pulse-motion-mango-3']), C('Sensuale', '#561123', ['conjunto-athletic-pulse-motion-sensuale-1']), C('Branco', '#FFFFFF', ['conjunto-athletic-pulse-motion-branco', 'conjunto-athletic-pulse-motion-branco-1', 'conjunto-athletic-pulse-motion-branco-2', 'conjunto-athletic-pulse-motion-branco-3'])] },
    { slug: 'conjunto-de-short-duplo-pulse-pace', name: 'Conjunto Pulse Pace', sub: 'Short duplo de corrida e top', cat: 'conjuntos-short', col: ['pulse'], mom: ['corrida'], price: 299.9, fab: 'moove', badge: 'Pulse',
      desc: 'Short duplo com bermuda interna de compressão e top com abertura nas costas. Liberdade sem preocupação.',
      colors: [C('Capri', '#006EA1', ['img_7364', 'img_7365', 'img_7366', 'img_7370']), C('Sensuale', '#561123', ['conjunto-de-short-duplo-pulse-pace-sensuale-3']), C('Branco', '#FFFFFF', ['conjunto-de-short-duplo-pulse-pace-branco', 'conjunto-de-short-duplo-pulse-pace-branco-1', 'conjunto-de-short-duplo-pulse-pace-branco-2', 'conjunto-de-short-duplo-pulse-pace-branco-3'])] },
    { slug: 'jaqueta-pulse-wind', name: 'Jaqueta Pulse Wind', sub: 'Jaqueta corta-vento', cat: 'blusas', col: ['pulse'], mom: ['corrida', 'diaadia'], price: 229.9, fab: 'wind', badge: 'Pulse',
      desc: 'Corta-vento leve com elástico na barra e no punho. Dobra na mão e protege no treino das seis da manhã.',
      colors: [C('Areia', '#CEC0A1', ['jaqueta-pulse-wind-areia-1', 'jaqueta-pulse-wind-areia']), C('Sensuale', '#561123', ['jaqueta-pulse-wind-sensuale-2']), C('Branco', '#FFFFFF', ['img_1058', 'img_1059', 'img_1060', 'img_1061'])] },
    { slug: 'macaquinho-pulse-run', name: 'Macaquinho Pulse Run', sub: 'Macaquinho de corrida', cat: 'macaquinhos', col: ['pulse', 'sale'], mom: ['corrida'], price: 229.9, compare: 289.9, fab: 'moove', badge: 'Pulse',
      desc: 'Macaquinho com bolsos na bermuda e costas em tiras. Uma peça, zero ajuste durante a corrida.',
      colors: [C('Capri', '#006EA1', ['img_7325', 'img_7327', 'img_7328', 'tezza-4177']), C('Sensuale', '#561123', ['candini-macaquinho-pulse-run-preto-3']), C('Branco', '#FFFFFF', ['candini-macaquinho-pulse-run-branco', 'candini-macaquinho-pulse-run-branco-1', 'candini-macaquinho-pulse-run-branco-2', 'candini-macaquinho-pulse-run-branco-3'])] },
    { slug: 'macaquinho-layla', name: 'Macaquinho Layla', sub: 'Macaquinho frente única com vivo', cat: 'macaquinhos', col: ['sale'], mom: ['treino', 'diaadia'], price: 139.9, compare: 269.9, fab: 'moove',
      desc: 'Frente única com vivos contrastantes que desenham a silhueta.',
      colors: [C('Preto', '#000000', ['preto-3-4', 'preto-1-5'])] },
    { slug: 'macacao-helena', name: 'Macacão Helena', sub: 'Macacão longo de costas abertas', cat: 'macacoes', col: ['maisvendidos'], mom: ['yoga', 'diaadia'], price: 309.9, fab: 'wave',
      desc: 'Macacão longo de alcinha com costas abertas. Uma peça, elegância imediata.',
      colors: [C('Castanho', '#6B4632', ['castanho-1', 'img_0980'])] },
  ];
  P.forEach((p) => {
    p.sizes = ['P', 'M', 'G'];
    p.colors.forEach((c) => (c.imgs = c.files.map((f) => `img/prod/${p.slug}/${f}.webp`)));
  });

  const CATS = {
    'conjuntos-calca': { n: 'Conjuntos com calça', img: 'img/conjunto-legging-fitness-feminino-atacado-candini-720.webp', alt: 'img/prod/conjunto-mavi/celeste-1-8.webp' },
    'conjuntos-short': { n: 'Conjuntos com short', img: 'img/conjuntos-short-720.webp', alt: 'img/prod/conjunto-short-ayla/celeste-1-7.webp' },
    macaquinhos: { n: 'Macaquinhos', img: 'img/macaquinhos-720.webp', alt: 'img/prod/macaquinho-dayana/celeste-1-5.webp' },
    macacoes: { n: 'Macacões', img: 'img/macacao-fitness-feminino-atacado-candini-720.webp', alt: 'img/prod/macacao-helena/castanho-1.webp' },
    blusas: { n: 'Blusas e jaquetas', img: 'img/blusas-720.webp', alt: 'img/prod/camiseta-maite/blush-3.webp' },
  };
  const COLS = {
    lancamentos: { n: 'Lançamentos', txt: 'Peças da coleção nova, recém-saídas da nossa produção.' },
    pulse: { n: 'Coleção Pulse', txt: 'A linha de corrida da Candini: leve, com bolsos e cores para ser vista.' },
    maisvendidos: { n: 'Mais vendidos', txt: 'As peças que mais voltam para a sacola.' },
    sale: { n: 'Sale Candini', txt: 'Peças selecionadas com preço especial, enquanto durar o estoque.' },
  };
  const MOM = { treino: 'Treino', corrida: 'Corrida', yoga: 'Yoga e pilates', diaadia: 'Dia a dia' };

  // Avaliações ilustrativas (para demonstrar o recurso na proposta)
  const REV = [
    { nome: 'Juliana M.', cidade: 'Goiânia-GO', nota: 5, tam: 'M', alt: '1,65 m', fit: 'Veste bem', titulo: 'Não fica transparente nem no agachamento', txt: 'Fiz o teste do agachamento na frente do espelho e nada. O cós não enrola e o tecido segura sem apertar.', video: 3 },
    { nome: 'Camila R.', cidade: 'Brasília-DF', nota: 5, tam: 'P', alt: '1,58 m', fit: 'Veste bem', titulo: 'A cor é ainda mais bonita pessoalmente', txt: 'Comprei na dúvida e me apaixonei. Recebi em quatro dias, com uma cartinha linda.', foto: 0 },
    { nome: 'Fernanda S.', cidade: 'Uberlândia-MG', nota: 5, tam: 'G', alt: '1,70 m', fit: 'Veste bem', titulo: 'Valoriza muito o corpo', txt: 'Modela sem marcar e o top sustenta de verdade. Já quero outra cor.', video: 2 },
    { nome: 'Patrícia L.', cidade: 'Cuiabá-MT', nota: 4, tam: 'M', alt: '1,62 m', fit: 'Um pouco justo', titulo: 'Compressão forte, do jeito que eu gosto', txt: 'É bem firme. Se você prefere mais soltinho, vá um número acima. Para mim ficou perfeito.', foto: 1 },
    { nome: 'Larissa A.', cidade: 'Anápolis-GO', nota: 5, tam: 'P', alt: '1,60 m', fit: 'Veste bem', titulo: 'Uso para treinar e para sair', txt: 'Treino de manhã e vou direto para o trabalho com uma camisa por cima. Não amassa e é muito confortável.', video: 5 },
    { nome: 'Bruna T.', cidade: 'São Paulo-SP', nota: 5, tam: 'M', alt: '1,68 m', fit: 'Veste bem', titulo: 'Qualidade de marca grande', txt: 'Costura impecável, acabamento por dentro também. Lavei várias vezes e continua igual.' },
    { nome: 'Renata C.', cidade: 'Palmas-TO', nota: 5, tam: 'G', alt: '1,66 m', fit: 'Veste bem', titulo: 'Finalmente um short que não sobe', txt: 'Corri 8 km e não precisei ajustar nenhuma vez. Os bolsos seguram o celular.', video: 1 },
    { nome: 'Aline F.', cidade: 'Rio Verde-GO', nota: 5, tam: 'P', alt: '1,55 m', fit: 'Veste bem', titulo: 'Atendimento maravilhoso', txt: 'Tirei dúvida de tamanho pelo WhatsApp e acertaram em cheio. Virei cliente.' },
    { nome: 'Gabriela N.', cidade: 'Goiânia-GO', nota: 5, tam: 'M', alt: '1,63 m', fit: 'Veste bem', titulo: 'Amei o caimento', txt: 'Parece feita sob medida. A cintura alta segura a barriga sem incomodar.', video: 4 },
  ];

  return { P, CATS, COLS, MOM, FAB, REV, WA: '556293668617' };
})();

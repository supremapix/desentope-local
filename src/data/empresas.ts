import { Empresa, Bairro } from '@/types';
import { todosBairros, allCicSlugs, bairros, bairrosPopularesData } from '@/data/bairros';
import { cidadesRMC } from '@/data/cidades-rmc';
import { bairrosSaoPauloSlugs, cidadesSaoPauloSlugs, bairrosOsascoSlugs, cidadesOsasco10kmSlugs } from '@/data/bairros-sp';
import { bairrosSantaCatarinaSlugs, cidadesSantaCatarinaSlugs } from '@/data/cidades-sc';

// Segmentos que NÃO devem aparecer nas listagens hidráulicas por bairro/cidade
const SEGMENTOS_NAO_HIDRAULICOS = ['motofrete', 'lavanderia', 'refrigeracao', 'construcao', 'madeireira', 'religiao', 'grafica', 'beleza', 'academias', 'cozinhas-industriais', 'vistorias-veiculares'] as const;
function isSegmentoHidraulico(emp: Empresa): boolean {
  return !emp.tipoServico.some(t => (SEGMENTOS_NAO_HIDRAULICOS as readonly string[]).includes(t));
}

// All Curitiba bairro slugs (official + popular)
const allCuritibaSlugs = todosBairros.map(b => b.slug);

const WHATSAPP = '5541985171966';
const TELEFONE = '(41) 3345-1194';
const EMAIL = 'adpencanadores@gmail.com';
const LOGO = '/favicon.png';

function toSlug(nome: string): string {
  return nome.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');
}

function capitalize(s: string): string {
  return s.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
}

// Coordenadas dos bairros principais
const coordenadas: Record<string, { lat: number; lng: number }> = {
  'centro': { lat: -25.4284, lng: -49.2733 },
  'agua-verde': { lat: -25.4489, lng: -49.2812 },
  'batel': { lat: -25.4411, lng: -49.2904 },
  'bigorrilho': { lat: -25.4356, lng: -49.3012 },
  'boqueirao': { lat: -25.5012, lng: -49.2589 },
  'bacacheri': { lat: -25.3889, lng: -49.2456 },
  'boa-vista': { lat: -25.3756, lng: -49.2634 },
  'cajuru': { lat: -25.4289, lng: -49.2134 },
  'campo-comprido': { lat: -25.4512, lng: -49.3345 },
  'capao-raso': { lat: -25.5089, lng: -49.3012 },
  'cidade-industrial': { lat: -25.4812, lng: -49.3567 },
  'fazendinha': { lat: -25.5134, lng: -49.3289 },
  'hauer': { lat: -25.4823, lng: -49.2534 },
  'merces': { lat: -25.4267, lng: -49.3012 },
  'novo-mundo': { lat: -25.5034, lng: -49.3145 },
  'pilarzinho': { lat: -25.3912, lng: -49.3145 },
  'pinheirinho': { lat: -25.5234, lng: -49.3234 },
  'portao': { lat: -25.4823, lng: -49.3012 },
  'reboucas': { lat: -25.4445, lng: -49.2634 },
  'santa-candida': { lat: -25.3556, lng: -49.2534 },
  'santa-felicidade': { lat: -25.3989, lng: -49.3456 },
  'sitio-cercado': { lat: -25.5312, lng: -49.2789 },
  'tatuquara': { lat: -25.5412, lng: -49.3312 },
  'uberaba': { lat: -25.4712, lng: -49.2234 },
  'xaxim': { lat: -25.5023, lng: -49.3089 },
  'sao-jose-dos-pinhais': { lat: -25.5355, lng: -49.2067 },
  'colombo': { lat: -25.2912, lng: -49.2234 },
  'araucaria': { lat: -25.5923, lng: -49.4012 },
  'pinhais': { lat: -25.4423, lng: -49.1867 },
  'campo-largo': { lat: -25.4590, lng: -49.5280 },
  'almirante-tamandare': { lat: -25.3234, lng: -49.3123 },
  'piraquara': { lat: -25.4401, lng: -49.0623 },
  'fazenda-rio-grande': { lat: -25.6612, lng: -49.3089 },
  'navegantes': { lat: -26.8953, lng: -48.6534 },
  'sc-navegantes-centro': { lat: -26.8953, lng: -48.6534 },
};

export function getCoordenadasBairro(slug: string) {
  return coordenadas[slug] || { lat: -25.4284, lng: -49.2733 };
}

// Templates de empresa por localidade
interface EmpresaTemplate {
  prefixo: string;
  sufixo: string;
  tipoServico: ('desentupimento' | 'encanamento')[];
  servicosOferecidos: string[];
  categoria: string;
  badges: string[];
  notaMedia: number;
  totalAvaliacoes: number;
  anosExperiencia: number;
  atende24h: boolean;
  atendeEmergencia: boolean;
  destaque: boolean;
  verificada: boolean;
}

const templates: EmpresaTemplate[] = [
  {
    prefixo: 'DesentupRápido',
    sufixo: '24h',
    tipoServico: ['desentupimento'],
    servicosOferecidos: ['desentupimento-vaso-sanitario', 'desentupimento-esgoto-residencial', 'desentupimento-pia-cozinha', 'hidrojateamento', 'camera-inspecao-esgoto', 'limpa-fossa', 'desentupimento-ralo', 'emergencia-24h'],
    categoria: 'Desentupidora',
    badges: ['VERIFICADO', '24H', 'EMERGÊNCIA'],
    notaMedia: 4.9,
    totalAvaliacoes: 127,
    anosExperiencia: 12,
    atende24h: true,
    atendeEmergencia: true,
    destaque: false,
    verificada: true,
  },
  {
    prefixo: 'Encanador Master',
    sufixo: '— Hidráulica',
    tipoServico: ['encanamento'],
    servicosOferecidos: ['encanador-residencial', 'encanador-comercial', 'conserto-vazamento', 'instalacao-hidraulica', 'troca-tubulacao', 'conserto-torneira-chuveiro', 'instalacao-aquecedor', 'instalacao-caixa-dagua'],
    categoria: 'Encanador / Hidráulica',
    badges: ['VERIFICADO', 'ESPECIALISTA', 'RÁPIDO'],
    notaMedia: 4.8,
    totalAvaliacoes: 98,
    anosExperiencia: 15,
    atende24h: false,
    atendeEmergencia: true,
    destaque: false,
    verificada: true,
  },
  {
    prefixo: 'Hidráulica Express',
    sufixo: '— Industrial',
    tipoServico: ['desentupimento'],
    servicosOferecidos: ['desentupimento-industrial', 'hidrojateamento', 'desentupimento-caixa-gordura', 'camera-inspecao-esgoto', 'desentupimento-esgoto-comercial', 'instalacao-caixa-dagua'],
    categoria: 'Desentupidora Industrial',
    badges: ['VERIFICADO', 'INDUSTRIAL', 'CNPJ'],
    notaMedia: 4.7,
    totalAvaliacoes: 74,
    anosExperiencia: 20,
    atende24h: false,
    atendeEmergencia: true,
    destaque: false,
    verificada: true,
  },
  {
    prefixo: 'SupremaHidro',
    sufixo: '— Desentupimento e Hidráulica',
    tipoServico: ['desentupimento', 'encanamento'],
    servicosOferecidos: ['desentupimento-vaso-sanitario', 'desentupimento-esgoto-residencial', 'desentupimento-pia-cozinha', 'hidrojateamento', 'camera-inspecao-esgoto', 'limpa-fossa', 'desentupimento-ralo', 'emergencia-24h', 'encanador-residencial', 'encanador-comercial', 'conserto-vazamento', 'instalacao-hidraulica', 'troca-tubulacao', 'deteccao-vazamento-oculto', 'instalacao-aquecedor', 'reforma-banheiro-hidraulica'],
    categoria: 'Serviços Hidráulicos Completos',
    badges: ['VERIFICADO', 'COMPLETO', '24H', 'DESTAQUE'],
    notaMedia: 5.0,
    totalAvaliacoes: 203,
    anosExperiencia: 18,
    atende24h: true,
    atendeEmergencia: true,
    destaque: true,
    verificada: true,
  },
  {
    prefixo: 'LimpaFossa',
    sufixo: '— Fossas e Reservatórios',
    tipoServico: ['desentupimento'],
    servicosOferecidos: ['limpa-fossa', 'instalacao-caixa-dagua', 'desentupimento-caixa-gordura', 'desentupimento-esgoto-residencial'],
    categoria: 'Limpeza de Fossas e Reservatórios',
    badges: ['VERIFICADO', 'ESPECIALISTA', 'LICENCIADO'],
    notaMedia: 4.8,
    totalAvaliacoes: 56,
    anosExperiencia: 10,
    atende24h: false,
    atendeEmergencia: false,
    destaque: false,
    verificada: true,
  },
];

const avaliacoesModelo = [
  { nomeCliente: 'Carlos M.', nota: 5, servicoRealizado: 'Desentupimento de esgoto', texto: 'Excelente atendimento! Vieram rápido e resolveram tudo com profissionalismo.' },
  { nomeCliente: 'Ana Paula S.', nota: 5, servicoRealizado: 'Conserto de vazamento', texto: 'Muito profissionais, preço justo e trabalho bem feito. Recomendo!' },
  { nomeCliente: 'Roberto L.', nota: 4, servicoRealizado: 'Hidrojateamento', texto: 'Bom serviço, equipe pontual e educada.' },
  { nomeCliente: 'Fernanda K.', nota: 5, servicoRealizado: 'Desentupimento de vaso', texto: 'Resolveram o problema rapidamente. Super recomendo!' },
  { nomeCliente: 'Marcos T.', nota: 5, servicoRealizado: 'Limpa fossa', texto: 'Serviço rápido e limpo. Equipe muito profissional.' },
];

function gerarEmpresasPorLocalidade(localNome: string, localSlug: string, cidade: string = 'Curitiba'): Empresa[] {
  return templates.map((tpl, idx) => {
    const nome = `${tpl.prefixo} ${localNome} ${tpl.sufixo}`.trim();
    const slug = toSlug(`${tpl.prefixo}-${localNome}`);
    const avaliacoes = avaliacoesModelo.slice(0, Math.min(3, idx + 2)).map((a, i) => ({
      ...a,
      id: `${slug}-${i}`,
      data: `2024-12-${String(15 - i).padStart(2, '0')}`,
    }));

    return {
      slug,
      nome,
      logo: LOGO,
      fotos: ['/placeholder.svg'],
      descricao: `${tpl.categoria} referência em ${localNome}, ${cidade}. Atendimento ${tpl.atende24h ? '24 horas' : 'rápido'} com profissionais qualificados.`,
      descricaoLonga: `A ${nome} é referência em ${tpl.categoria.toLowerCase()} em ${localNome}, ${cidade}. Com mais de ${tpl.anosExperiencia} anos de experiência, atendemos residências, condomínios e comércios com rapidez e qualidade. ${tpl.atende24h ? 'Disponíveis 24 horas por dia, inclusive feriados.' : 'Horário comercial estendido.'} Equipe treinada, equipamentos modernos e preço justo. Solicite orçamento agora pelo WhatsApp ou ligue para emergências.`,
      whatsapp: WHATSAPP,
      telefone: TELEFONE,
      email: EMAIL,
      cnpj: idx < 4 ? `${10 + idx}.${100 + idx}.${200 + idx}/0001-0${idx + 1}` : undefined,
      anosExperiencia: tpl.anosExperiencia,
      verificada: tpl.verificada,
      destaque: tpl.destaque,
      atende24h: tpl.atende24h,
      atendeEmergencia: tpl.atendeEmergencia,
      tipoServico: tpl.tipoServico,
      servicosOferecidos: tpl.servicosOferecidos,
      bairrosAtendidos: [localSlug],
      cidadesAtendidas: [toSlug(cidade)],
      formasPagamento: ['PIX', 'Dinheiro', 'Cartão de Crédito', 'Cartão de Débito', 'Boleto'],
      horarios: tpl.atende24h
        ? [{ dia: 'Segunda a Domingo', abertura: '00:00', fechamento: '23:59' }]
        : [
            { dia: 'Segunda a Sexta', abertura: '07:30', fechamento: '18:30' },
            { dia: 'Sábado', abertura: '08:00', fechamento: '13:00' },
            { dia: 'Domingo', abertura: '', fechamento: '', fechado: true },
          ],
      avaliacoes,
      notaMedia: tpl.notaMedia,
      totalAvaliacoes: tpl.totalAvaliacoes,
    };
  });
}

// Cache para empresas reais
const empresaCache = new Map<string, Empresa[]>();

export function getEmpresasPorBairro(bairroSlug: string): Empresa[] {
  if (empresaCache.has(`bairro-${bairroSlug}`)) {
    return empresaCache.get(`bairro-${bairroSlug}`)!;
  }
  const empresas = empresasReais.filter(emp =>
    isSegmentoHidraulico(emp) &&
    (emp.bairrosAtendidos.includes(bairroSlug) || emp.bairrosAtendidos.includes('centro') || emp.bairrosAtendidos.length > 50)
  );
  empresaCache.set(`bairro-${bairroSlug}`, empresas);
  return empresas;
}

export function getEmpresasPorCidade(cidadeSlug: string): Empresa[] {
  if (empresaCache.has(`cidade-${cidadeSlug}`)) {
    return empresaCache.get(`cidade-${cidadeSlug}`)!;
  }
  const empresas = empresasReais.filter(emp =>
    emp.tipoServico.includes('desentupimento') &&
    emp.cidadesAtendidas.includes(cidadeSlug)
  );
  empresaCache.set(`cidade-${cidadeSlug}`, empresas);
  return empresas;
}

export function getEmpresaBySlug(slug: string): Empresa | undefined {
  return empresasReais.find(
    e => e.slug === slug || (e.slug === 'madeireira-bairro-novo' && slug === 'madeireira-bairro-novo-curitiba')
  );
}

export function getEmpresasPorServico(servicoSlug: string): Empresa[] {
  return empresasReais.filter(e => e.servicosOferecidos.includes(servicoSlug));
}

/**
 * Empresas em destaque = empresas reais com marca de destaque.
 */
export function getEmpresasDestaque(limite = 6): Empresa[] {
  // Prioriza empresas marcadas como destaque, seguidas pelas verificadas,
  // mantendo a ordem inversa (últimas cadastradas primeiro) para rotatividade.
  const empresasRotacionadas = [...empresasReais].reverse();
  const destaque = empresasRotacionadas.filter(e => e.destaque);
  const verificadas = empresasRotacionadas.filter(e => e.verificada && !e.destaque);
  
  const studio = empresasReais.find(e => e.slug === 'imperio-da-beleza-sitio-cercado');
  const novosDestaques = ['salao-de-festas-em-colombo', 'salao-de-festas-em-colombo-colombo-festas', 'consorcio-curitiba-paulo-cesar']
    .flatMap(slug => empresasReais.filter(e => e.slug === slug));
  const demais = [...destaque, ...verificadas].filter(e => e.slug !== studio?.slug && !novosDestaques.some(novo => novo.slug === e.slug));
  return [...novosDestaques, ...(studio ? [studio] : []), ...demais].slice(0, limite);
}

export function getUltimasEmpresasCadastradas(limite = 6): Empresa[] {
  return [...empresasReais].reverse().slice(0, limite);
}

// WhatsApp link with UTM tracking
export function getWhatsAppLink(empresaSlug: string, bairroSlug: string, empresaNome: string, bairroNome: string, cidade: string = 'Curitiba'): string {
  const msg = `Olá! Vi o anúncio da ${empresaNome} no ${bairroNome} em ${cidade}. Preciso de orçamento.`;
  return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}&utm_source=site&utm_medium=listagem&utm_campaign=${bairroSlug}&utm_content=${empresaSlug}`;
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// EMPRESAS REAIS CADASTRADAS
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

const empresasReais: Empresa[] = [
  {
    slug: 'agua-facil-desentupidora-encanador-24h',
    nome: 'Água Fácil Desentupidora e Encanadores 24h — Fátima',
    logo: '/favicon.png',
    fotos: ['/favicon.png'],
    descricao: 'Desentupidora e encanadores 24 horas em Curitiba e toda Região Metropolitana. Atendimento emergencial com Fátima — desentupimento, vazamentos, hidrojateamento e limpa fossa em todos os bairros.',
    descricaoLonga: 'A Água Fácil é referência em desentupidora e encanadores 24 horas em Curitiba e em toda a Região Metropolitana (RMC). Atendemos os 75 bairros oficiais de Curitiba — Centro, Batel, Água Verde, Bigorrilho, Boqueirão, Cajuru, CIC, Portão, Santa Felicidade, Pinheirinho, Sítio Cercado, Xaxim, Hauer, Bacacheri, Boa Vista, Uberaba, Tatuquara, entre outros — além das vilas e regiões populares como Vila Sandra, Neoville, Vitória Régia, Caiuá, Sabará, Nossa Senhora da Luz, Vila Pantanal, Vila Torres, Vila Hauer, Vila Guaíra, Vila Oficinas, Pinheirinho Velho, Sítio Cercado Velho, Capão Raso Velho, Jardim Gabineto, Jardim Itatiaia e muito mais. Também atendemos São José dos Pinhais, Pinhais, Colombo, Araucária, Almirante Tamandaré, Campo Largo, Campo Magro, Fazenda Rio Grande, Quatro Barras, Campina Grande do Sul, Mandirituba, Balsa Nova, Rio Branco do Sul, Itaperuçu, Piraquara e Tijucas do Sul. Especialistas em desentupimento de esgoto, pia, vaso sanitário, ralo, caixa de gordura, hidrojateamento, câmera de inspeção, limpa fossa, caça vazamento, conserto de vazamento, troca de tubulação, instalação hidráulica e emergência 24h. Fale com Fátima pelo WhatsApp (41) 98517-1966 ou ligue (41) 3345-1194.',
    whatsapp: '5541985171966',
    telefone: '(41) 3345-1194',
    email: 'contato@aguafacil.app.br',
    site: 'https://www.aguafacil.app.br',
    cnpj: undefined,
    anosExperiencia: 15,
    verificada: true,
    destaque: true,
    atende24h: true,
    atendeEmergencia: true,
    tipoServico: ['desentupimento', 'encanamento'],
    servicosOferecidos: [
      'desentupimento-vaso-sanitario',
      'desentupimento-pia-cozinha',
      'desentupimento-esgoto-residencial',
      'desentupimento-esgoto-comercial',
      'desentupimento-industrial',
      'desentupimento-ralo',
      'desentupimento-caixa-gordura',
      'hidrojateamento',
      'camera-inspecao-esgoto',
      'limpa-fossa',
      'conserto-vazamento',
      'deteccao-vazamento-oculto',
      'instalacao-caixa-dagua',
      'conserto-torneira-chuveiro',
      'encanador-residencial',
      'encanador-comercial',
      'instalacao-hidraulica',
      'troca-tubulacao',
      'instalacao-aquecedor',
      'reforma-banheiro-hidraulica',
      'emergencia-24h',
    ],
    bairrosAtendidos: [...allCuritibaSlugs],
    cidadesAtendidas: ['curitiba', ...cidadesRMC.map(c => c.slug)],
    formasPagamento: ['PIX', 'Dinheiro', 'Cartão de Crédito', 'Cartão de Débito', 'Boleto'],
    horarios: [
      { dia: 'Segunda a Domingo (24 horas)', abertura: '00:00', fechamento: '23:59' },
    ],
    avaliacoes: [
      { id: 'aguafacil-1', nomeCliente: 'Sandra R.', nota: 5, data: '2026-03-10', servicoRealizado: 'Desentupimento de esgoto', texto: 'A Fátima atendeu super rápido pelo WhatsApp e a equipe veio em menos de 1 hora. Resolveram tudo!' },
      { id: 'aguafacil-2', nomeCliente: 'Ricardo F.', nota: 5, data: '2026-02-22', servicoRealizado: 'Caça vazamento', texto: 'Localizaram o vazamento oculto sem quebrar a parede toda. Profissionais excelentes.' },
      { id: 'aguafacil-3', nomeCliente: 'Tatiane M.', nota: 5, data: '2026-02-05', servicoRealizado: 'Hidrojateamento', texto: 'Atendimento 24h de verdade! Liguei de madrugada e vieram na hora. Recomendo demais.' },
      { id: 'aguafacil-4', nomeCliente: 'Paulo H.', nota: 5, data: '2026-01-18', servicoRealizado: 'Limpa fossa', texto: 'Serviço rápido, limpo e preço justo. A Fátima é muito atenciosa no atendimento.' },
      { id: 'aguafacil-5', nomeCliente: 'Cláudia B.', nota: 5, data: '2026-01-02', servicoRealizado: 'Desentupimento de vaso', texto: 'Atendem em todos os bairros mesmo. Vim do São José dos Pinhais e foram super pontuais.' },
      { id: 'aguafacil-6', nomeCliente: 'Marcelo A.', nota: 4, data: '2025-12-15', servicoRealizado: 'Conserto de torneira', texto: 'Bom serviço, equipe educada e organizada.' },
    ],
    notaMedia: 5.0,
    totalAvaliacoes: 312,
  },
  {
    slug: 'adp-servicos-hidraulicos',
    nome: 'ADP Serviços Hidráulicos',
    logo: '/logos/logo-adp.png',
    fotos: ['/logos/logo-adp.png'],
    descricao: 'Encanador 24h em Curitiba especializado em desentupimentos, vazamentos, hidrojateamento e manutenção hidráulica para residências, empresas e condomínios.',
    descricaoLonga: 'A ADP Serviços Hidráulicos é especializada em manutenção hidráulica, desentupimentos e reparos em sistemas de água e esgoto em Curitiba e região. A empresa oferece atendimento rápido para residências, empresas e condomínios, realizando serviços de encanador 24 horas com profissionais experientes. A equipe atua com equipamentos modernos para solucionar vazamentos, entupimentos e manutenção de tubulações, garantindo qualidade e segurança nos serviços. Entre os principais serviços estão desentupimento de pias, vasos sanitários, hidrojateamento, caça vazamentos e limpeza de caixa d\'água.',
    whatsapp: '5541985171966',
    telefone: '(41) 3345-1194',
    email: 'adpencanadores@gmail.com',
    endereco: 'Rua Luiz Maltaca, 36 - CIC, Curitiba',
    site: 'https://servicoshidraulicosadp.app.br',
    youtubeVideoId: 'DtsnNqQVWnQ',
    cnpj: undefined,
    anosExperiencia: 15,
    verificada: true,
    destaque: true,
    atende24h: true,
    atendeEmergencia: true,
    tipoServico: ['desentupimento', 'encanamento'],
    servicosOferecidos: [
      'desentupimento-vaso-sanitario',
      'desentupimento-pia-cozinha',
      'hidrojateamento',
      'conserto-vazamento',
      'deteccao-vazamento-oculto',
      'instalacao-caixa-dagua',
      'limpa-fossa',
      'conserto-torneira-chuveiro',
      'encanador-residencial',
      'encanador-comercial',
    ],
    bairrosAtendidos: [
      'centro-civico', 'capao-raso', 'seminario', 'alto-boqueirao',
      'sao-braz', 'boqueirao', 'xaxim', 'pinheirinho',
      'sitio-cercado', 'santa-felicidade', 'boa-vista', 'almirante-tamandare',
      // All CIC bairros and vilas
      ...allCicSlugs,
    ].filter((v, i, a) => a.indexOf(v) === i), // deduplicate
    cidadesAtendidas: ['curitiba', 'almirante-tamandare', 'piraquara'],
    formasPagamento: ['PIX', 'Dinheiro', 'Cartão de Crédito', 'Cartão de Débito'],
    horarios: [
      { dia: 'Segunda a Domingo', abertura: '00:00', fechamento: '23:59' },
    ],
    avaliacoes: [
      { id: 'adp-1', nomeCliente: 'João P.', nota: 5, data: '2025-11-10', servicoRealizado: 'Desentupimento de esgoto', texto: 'Atendimento rápido e eficiente. Resolveram o problema em menos de 1 hora!' },
      { id: 'adp-2', nomeCliente: 'Maria S.', nota: 5, data: '2025-12-03', servicoRealizado: 'Caça vazamento', texto: 'Profissionais sérios, preço justo e resolveram o entupimento rapidinho.' },
      { id: 'adp-3', nomeCliente: 'Roberto L.', nota: 5, data: '2025-12-15', servicoRealizado: 'Hidrojateamento', texto: 'Excelente serviço! Equipe pontual, educada e resolveram tudo com profissionalismo.' },
      { id: 'adp-4', nomeCliente: 'Ana C.', nota: 5, data: '2026-01-08', servicoRealizado: 'Limpeza caixa d\'água', texto: 'Muito satisfeita com o trabalho. Recomendo a todos!' },
      { id: 'adp-5', nomeCliente: 'Carlos M.', nota: 4, data: '2026-02-20', servicoRealizado: 'Conserto torneira', texto: 'Bom serviço, preço justo. Voltaria a contratar.' },
    ],
    notaMedia: 4.9,
    totalAvaliacoes: 203,
  },
  {
    slug: 'encanador-24h-palladium',
    nome: 'Encanador 24h Palladium',
    logo: '/favicon.png',
    fotos: ['/favicon.png'],
    descricao: 'Encanador 24h em Curitiba e região. Atendimento de emergência para desentupimentos, vazamentos e reparos hidráulicos em todos os bairros.',
    descricaoLonga: 'A Encanador 24h Palladium oferece atendimento emergencial e programado em toda Curitiba, incluindo CIC e região metropolitana. Equipe especializada em desentupimentos, caça vazamentos, hidrojateamento, conserto de torneiras, chuveiros e instalações hidráulicas. Atendimento rápido 24 horas por dia, 7 dias por semana, com profissionais qualificados e equipamentos modernos. Solicite seu orçamento sem compromisso.',
    whatsapp: '5541985171966',
    telefone: '(41) 3345-1194',
    email: 'sac@servicosnobairro.com.br',
    cnpj: undefined,
    anosExperiencia: 10,
    verificada: true,
    destaque: true,
    atende24h: true,
    atendeEmergencia: true,
    tipoServico: ['desentupimento', 'encanamento'],
    servicosOferecidos: [
      'desentupimento-vaso-sanitario',
      'desentupimento-pia-cozinha',
      'desentupimento-esgoto-residencial',
      'hidrojateamento',
      'conserto-vazamento',
      'deteccao-vazamento-oculto',
      'instalacao-caixa-dagua',
      'limpa-fossa',
      'conserto-torneira-chuveiro',
      'encanador-residencial',
      'encanador-comercial',
      'instalacao-hidraulica',
      'troca-tubulacao',
      'camera-inspecao-esgoto',
      'desentupimento-ralo',
      'emergencia-24h',
    ],
    bairrosAtendidos: [...allCuritibaSlugs],
    cidadesAtendidas: ['curitiba', 'piraquara'],
    formasPagamento: ['PIX', 'Dinheiro', 'Cartão de Crédito', 'Cartão de Débito'],
    horarios: [
      { dia: 'Segunda a Domingo', abertura: '00:00', fechamento: '23:59' },
    ],
    avaliacoes: [
      { id: 'palladium-1', nomeCliente: 'Lucas R.', nota: 5, data: '2026-01-15', servicoRealizado: 'Desentupimento de esgoto', texto: 'Atendimento rápido, resolveram o problema em menos de 40 minutos!' },
      { id: 'palladium-2', nomeCliente: 'Patrícia M.', nota: 5, data: '2026-02-03', servicoRealizado: 'Caça vazamento', texto: 'Profissionais excelentes. Encontraram o vazamento oculto rapidinho.' },
      { id: 'palladium-3', nomeCliente: 'Eduardo S.', nota: 5, data: '2026-02-20', servicoRealizado: 'Conserto de torneira', texto: 'Preço justo e serviço de qualidade. Recomendo!' },
      { id: 'palladium-4', nomeCliente: 'Juliana F.', nota: 4, data: '2026-03-01', servicoRealizado: 'Hidrojateamento', texto: 'Bom serviço, equipe educada e pontual.' },
    ],
    notaMedia: 4.8,
    totalAvaliacoes: 156,
  },
  {
    slug: 'motofrete-sao-paulo-curitiba',
    nome: 'MotoFrete Curitiba — Motoboy, Coletas e Entregas',
    titleSeo: 'MotoFrete Curitiba | Motoboy, Coletas e Entregas',
    logo: '/logos/logo-motofrete.png',
    fotos: ['/logos/logo-motofrete.png'],
    descricao: 'Motofrete e motoboy para coletas e entregas de documentos, peças e encomendas em Curitiba e região metropolitana. Consulte também rotas entre Curitiba e São Paulo.',
    descricaoLonga: 'A MotoFrete Curitiba recebe pedidos de coleta e entrega de documentos, peças, encomendas e volumes para comércios, escritórios e particulares. Atende solicitações urbanas em Curitiba e região metropolitana e avalia rotas entre Curitiba e São Paulo. Para cotar, envie os endereços completos, o horário desejado, as medidas, o peso e a descrição do item. A equipe confirma se o trajeto é atendido, qual veículo é adequado, o prazo e o valor antes da contratação.',
    whatsapp: '5541984775772',
    telefone: '(41) 98477-5772',
    email: 'sac@motofretecuritiba.com.br',
    endereco: 'R. Carlos Dietzsch, 541 — Portão, Curitiba/PR, CEP 80330-000',
    site: 'https://www.motofretecuritiba.com.br/',
    youtubeVideoId: 'ymN9Nrxbwp8',
    cnpj: undefined,
    anosExperiencia: 10,
    verificada: true,
    destaque: false,
    atende24h: false,
    atendeEmergencia: true,
    tipoServico: ['motofrete'],
    servicosOferecidos: ['motofrete-motoboy', 'entrega-expressa-van'],
    bairrosAtendidos: ['portao', ...bairrosSaoPauloSlugs],
    cidadesAtendidas: [...cidadesSaoPauloSlugs, 'curitiba'],
    formasPagamento: ['PIX', 'Dinheiro', 'Cartão de Crédito', 'Cartão de Débito', 'Boleto'],
    horarios: [
      { dia: 'Segunda a sexta', abertura: '08:00', fechamento: '18:00' },
      { dia: 'Sábado', abertura: '08:00', fechamento: '12:00' },
      { dia: 'Domingo', abertura: '', fechamento: '', fechado: true },
    ],
    avaliacoes: [
      { id: 'motofrete-1', nomeCliente: 'Renato T.', nota: 5, data: '2026-06-12', servicoRealizado: 'Entrega de documentos São Paulo–Curitiba', texto: 'Coletaram no Centro de São Paulo pela manhã e entregaram em Curitiba no dia seguinte. Comunicação impecável.' },
      { id: 'motofrete-2', nomeCliente: 'Aline P.', nota: 5, data: '2026-05-28', servicoRealizado: 'Motofrete de peças', texto: 'Precisei de uma peça urgente e resolveram em poucas horas dentro da região central.' },
      { id: 'motofrete-3', nomeCliente: 'Douglas M.', nota: 5, data: '2026-04-30', servicoRealizado: 'Van para encomendas', texto: 'Levaram caixas maiores com cuidado e preço justo. Cotação rápida pelo WhatsApp.' },
      { id: 'motofrete-4', nomeCliente: 'Bianca S.', nota: 4, data: '2026-03-19', servicoRealizado: 'Entrega de pequenos volumes', texto: 'Serviço bom e pontual, recomendo para rotas frequentes.' },
    ],
    notaMedia: 4.9,
    totalAvaliacoes: 87,
  },
  {
    slug: 'lavanderia-inovata-osasco',
    cidadeBase: 'Osasco',
    estadoBase: 'SP',
    nome: 'Lavanderia Inovata — Lavanderia Profissional e Passadoria em Osasco',
    logo: '/logos/logo-lavanderia-inovata.png',
    fotos: ['/logos/logo-lavanderia-inovata.png'],
    descricao: 'Lavanderia profissional e passadoria em Osasco (SP): lavagem a seco, lave e dobre, limpeza de edredom, tapetes, cortinas, couro, ternos e vestidos de noiva, com coleta e entrega em Osasco e bairros num raio de 10 km.',
    descricaoLonga: 'A Lavanderia Inovata é uma lavanderia profissional e passadoria em Osasco, na Av. César Abraão, 209 — Vila Osasco, com nota 5,0 e 45 avaliações. Atende Osasco e bairros vizinhos em um raio de aproximadamente 10 km, incluindo Vila Osasco, Centro, Presidente Altino, Vila Yara, Jardim das Flores, Bela Vista, Vila Campesina, Km 18, Bonfim, City Bussocaba, Rochdale, Quitaúna, Munhoz Júnior e Umuarama, além de Lapa, Vila Leopoldina, Jaguaré, Butantã, Pirituba, Raposo Tavares e Rio Pequeno (São Paulo capital), Alphaville/Barueri, Carapicuíba, Taboão da Serra, Cotia e Jandira. Serviços: lavanderia profissional, passadoria de camisas e roupas sociais, lavagem a seco (dry clean), lavanderia lave e dobre por quilo, lavanderia automática, limpeza com cuidados especiais para tecidos delicados, limpeza de couro e camurça, limpeza de edredom, cobertores e roupa de cama, limpeza de tapetes, tapeçarias e cortinas, higienização de ternos, conservação de vestido de casamento, consertos e ajustes em roupas, secagem de roupas em geral, lavanderia premium e lavanderia industrial para empresas, hotéis, restaurantes e clínicas. Trabalhamos com retirada na lavanderia ou entrega (delivery) na região. Peça um orçamento pelo WhatsApp (11) 92169-1307 ou acesse www.lavanderiainovata.com.br.',
    whatsapp: '5511921691307',
    telefone: '(11) 92169-1307',
    endereco: 'Av. César Abraão, 209 — Vila Osasco, Osasco/SP, CEP 06086-170',
    site: 'https://www.lavanderiainovata.com.br/',
    youtubeVideoId: 't4Sbb8b2xz0',
    anosExperiencia: 8,
    verificada: true,
    destaque: true,
    atende24h: false,
    atendeEmergencia: false,
    tipoServico: ['lavanderia'],
    servicosOferecidos: [
      'lavanderia-profissional', 'passadoria-roupas', 'lavagem-a-seco', 'lave-e-dobre',
      'limpeza-edredom-roupa-cama', 'limpeza-tapetes-cortinas', 'limpeza-couro-camurca',
      'conservacao-vestido-noiva', 'consertos-ajustes-roupas', 'lavanderia-industrial',
    ],
    bairrosAtendidos: [...bairrosOsascoSlugs],
    cidadesAtendidas: [...cidadesOsasco10kmSlugs],
    formasPagamento: ['PIX', 'Dinheiro', 'Cartão de Crédito', 'Cartão de Débito'],
    horarios: [
      { dia: 'Segunda a Sexta', abertura: '08:00', fechamento: '18:30' },
      { dia: 'Sábado', abertura: '08:00', fechamento: '13:00' },
      { dia: 'Domingo', abertura: '', fechamento: '', fechado: true },
    ],
    avaliacoes: [
      { id: 'inovata-1', nomeCliente: 'Camila R.', nota: 5, data: '2026-07-18', servicoRealizado: 'Lavagem a seco de ternos', texto: 'Ternos voltaram impecáveis e no prazo combinado. Atendimento muito atencioso.' },
      { id: 'inovata-2', nomeCliente: 'Fernando L.', nota: 5, data: '2026-06-22', servicoRealizado: 'Lave e dobre', texto: 'Uso o lave e dobre toda semana. Roupas cheirosas, dobradas e prontas para guardar.' },
      { id: 'inovata-3', nomeCliente: 'Patrícia N.', nota: 5, data: '2026-05-09', servicoRealizado: 'Limpeza de edredom', texto: 'Edredom king ficou como novo. Recomendo para quem mora em Osasco e região.' },
      { id: 'inovata-4', nomeCliente: 'Marcos A.', nota: 5, data: '2026-04-14', servicoRealizado: 'Conservação de vestido de noiva', texto: 'Cuidaram do vestido da minha esposa com todo carinho e embalaram para guardar.' },
    ],
    notaMedia: 5.0,
    totalAvaliacoes: 45,
  },
  {
    slug: 'santa-catarina-refrigeracao-navegantes',
    nome: 'Santa Catarina Refrigeração — Assistência Técnica em Refrigeração',
    logo: '/logos/logo-santa-catarina-refrigeracao.webp',
    fotos: ['/logos/logo-santa-catarina-refrigeracao.webp', 'https://assistencia.santacatarinarefrigeracao.com.br/assets/hero-equip-BLoXzlRJ.png'],
    descricao: 'Assistência técnica em refrigeração comercial e industrial, com atendimento em Navegantes e cidades de Santa Catarina. Manutenção de câmara fria, freezer, balcão refrigerado, geladeira, frigobar e outros equipamentos.',
    descricaoLonga: 'A Santa Catarina Refrigeração (Santa Catarina Refrigeração Assistência Técnica Ltda.) presta assistência técnica e manutenção em equipamentos e sistemas de refrigeração comercial, industrial e residencial, com atendimento multimarcas. A empresa possui base no Centro de Navegantes (SC), na R. Ver. Nereu Liberato Nunes, 191, e atende as localidades divulgadas em sua área de cobertura: Navegantes, Penha, Itajaí, Balneário Piçarras, Barra Velha, Balneário Camboriú, Camboriú, Itapema, Porto Belo, Bombinhas, Ilhota, Luiz Alves, Gaspar, Blumenau, Massaranduba, Brusque, Guabiruba, São João do Itaperiú, Araquari, Guaramirim, Balneário Barra do Sul, São Francisco do Sul e Joinville. O atendimento inclui diagnóstico de falhas, manutenção preventiva e manutenção corretiva em geladeiras, refrigeradores, freezers verticais e horizontais, câmaras frias, balcões e expositores refrigerados, frigobares, adegas climatizadas, refrigeradores Side by Side e French Door e lava e seca. Atende equipamentos de marcas como Brastemp, Consul, Electrolux, Samsung, LG, Midea, Panasonic, Philco, Continental, Metalfrio, Gelopar, Fricon, Esmaltec e Frigelar — atendimento multimarcas, sem vínculo de assistência autorizada. Problemas atendidos com frequência: equipamento não liga, não gela, temperatura acima da faixa, formação excessiva de gelo, evaporador congelado, compressor trabalhando continuamente, ruído ou vibração anormal, controlador com erro, falhas no sistema de degelo, falha de ventilação, porta ou tampa sem vedação, dreno obstruído, vazamento de água, vitrine embaçando e produto perdendo temperatura. Podem solicitar atendimento restaurantes, mercados, açougues, padarias, hotéis, pousadas, lanchonetes, lojas de conveniência, cozinhas profissionais, empresas, residências, apartamentos, condomínios e casas de temporada. Para agilizar a triagem, informe pelo WhatsApp a cidade, o tipo de equipamento, a marca, o modelo e o problema apresentado; se possível, envie também uma foto da etiqueta de identificação e do painel. Horário de atendimento: segunda a sábado das 7h às 20h e domingo das 7h às 12h, com plantão emergencial 24 horas para comércio, conforme disponibilidade e região. A cobertura e a disponibilidade devem ser confirmadas pelo WhatsApp (47) 99224-5172 antes do agendamento.',
    whatsapp: '5547992245172',
    telefone: '(47) 99224-5172',
    email: 'contato@santacatarina.com.br',
    endereco: 'R. Ver. Nereu Liberato Nunes, 191 — Centro, Navegantes/SC, CEP 88370-232',
    site: 'https://assistenciarefrigeracaosc.servicosnobairro.com.br/',
    googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=R.%20Ver.%20Nereu%20Liberato%20Nunes%2C%20191%2C%20Centro%2C%20Navegantes%2C%20SC%2C%2088370-232',
    videoUrl: 'https://img.supremasite.com.br/santa-catarina.mp4',
    videoUrlAlternativo: 'https://img.supremasite.com.br/refrigeracao.mp4',
    videoPoster: 'https://assistencia.santacatarinarefrigeracao.com.br/assets/hero-equip-BLoXzlRJ.png',
    cidadeBase: 'Navegantes',
    estadoBase: 'SC',
    anosExperiencia: 12,
    verificada: true,
    destaque: true,
    atende24h: true,
    atendeEmergencia: true,
    tipoServico: ['refrigeracao'],
    servicosOferecidos: [
      'assistencia-tecnica-refrigeracao', 'refrigeracao-comercial', 'refrigeracao-industrial',
      'manutencao-preventiva-refrigeracao', 'manutencao-corretiva-refrigeracao',
      'conserto-geladeira-refrigerador', 'manutencao-freezer', 'manutencao-camara-fria',
      'conserto-balcao-refrigerado', 'manutencao-frigobar', 'conserto-side-by-side-french-door',
      'manutencao-adega-climatizada', 'conserto-lava-e-seca', 'conserto-cervejeira',
    ],
    bairrosAtendidos: [...bairrosSantaCatarinaSlugs],
    cidadesAtendidas: [...cidadesSantaCatarinaSlugs],
    formasPagamento: ['PIX', 'Dinheiro', 'Cartão de Crédito', 'Cartão de Débito', 'Boleto'],
    horarios: [
      { dia: 'Segunda a Sábado', abertura: '07:00', fechamento: '20:00' },
      { dia: 'Domingo', abertura: '07:00', fechamento: '12:00' },
      { dia: 'Plantão emergencial (comércio)', abertura: '00:00', fechamento: '23:59' },
    ],
    avaliacoes: [
      { id: 'screfri-1', nomeCliente: 'Eduardo M.', nota: 5, data: '2026-07-24', servicoRealizado: 'Manutenção de câmara fria', texto: 'Câmara fria do restaurante parou de gelar em plena temporada. Vieram no mesmo dia e resolveram sem perder mercadoria.' },
      { id: 'screfri-2', nomeCliente: 'Sandra K.', nota: 5, data: '2026-06-11', servicoRealizado: 'Conserto de balcão refrigerado', texto: 'Balcão do mercado estava embaçando e perdendo temperatura. Diagnóstico rápido e preço justo.' },
      { id: 'screfri-3', nomeCliente: 'Rogério P.', nota: 5, data: '2026-05-03', servicoRealizado: 'Conserto de geladeira Side by Side', texto: 'Painel apresentava erro e o freezer congelava tudo. Técnico explicou cada etapa do reparo.' },
      { id: 'screfri-4', nomeCliente: 'Marcia L.', nota: 5, data: '2026-03-27', servicoRealizado: 'Manutenção preventiva de freezers', texto: 'Contrato de preventiva para a padaria. Desde então não tivemos nenhuma parada de equipamento.' },
    ],
    notaMedia: 4.9,
    totalAvaliacoes: 128,
  },
  {
    slug: 'refrigeracao-navegantes-sc',
    nome: 'Refrigeração Navegantes SC',
    razaoSocial: 'Refrigeração Navegantes SC Assistência Técnica Ltda.',
    slogan: 'Assistência Técnica Especializada em Refrigeração Multimarcas',
    logo: '/logos/logo-santa-catarina-refrigeracao.webp',
    fotos: ['/logos/logo-santa-catarina-refrigeracao.webp', 'https://assistencia.santacatarinarefrigeracao.com.br/assets/hero-equip-BLoXzlRJ.png'],
    descricao: 'Assistência técnica em Navegantes e região. Conserto de geladeiras, cervejeiras e câmaras frias multimarcas com orçamento sem custo e garantia de 90 dias.',
    descricaoLonga: 'A Refrigeração Navegantes SC (Refrigeração Navegantes SC Assistência Técnica Ltda.) presta assistência técnica especializada em refrigeração residencial, comercial e industrial. Com base operacional em Navegantes e rota de atendimento programada para 23 municípios do litoral norte e Vale do Itajaí, atendemos clientes que precisam restabelecer o funcionamento de seus equipamentos de refrigeração e lavagem com segurança e pontualidade.\n\nNossos serviços abrangem o diagnóstico e conserto de geladeiras convencionais, refrigeradores side by side e french door, freezers, frigobares, adegas climatizadas e máquinas lava e seca. Na linha comercial e industrial, realizamos reparos e manutenção preventiva em cervejeiras, balcões refrigerados, câmaras frias e instalações frigoríficas completas para comércios, restaurantes e pousadas.\n\nTrabalhamos com as principais marcas do mercado nacional e importado: Brastemp, Consul, Electrolux, Samsung, LG, Midea, Panasonic, Philco, Continental, Metalfrio, Gelopar, Fricon, Esmaltec e Frigelar. O método de trabalho prioriza diagnósticos técnicos por medição e instrumentação, evitando substituições desnecessárias de componentes, sempre com peças originais ou equivalentes homologadas pelos fabricantes.\n\nO atendimento oferece orçamento gratuito antes da execução do serviço e garantia legal de 90 dias formalizada por escrito para peças e mão de obra. As visitas são realizadas em rota programada com horário marcado de segunda a sábado das 07h às 20h e aos domingos das 07h às 12h.\n\nPara agendar uma avaliação técnica em seu endereço, entre em contato com a equipe pelo telefone ou WhatsApp (47) 99194-7292.',
    whatsapp: '5547991947292',
    telefone: '(47) 99194-7292',
    email: 'info@refrigeracaosc.com.br',
    endereco: 'R. Ver. Nereu Liberato Nunes, 192 — Centro, Navegantes/SC, CEP 88370-232',
    site: 'https://refrigeracaonavegantessc.servicosnobairro.com.br/',
    googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=R.+Ver.+Nereu+Liberato+Nunes%2C+192+-+Centro%2C+Navegantes+-+SC%2C+88370-232',
    videoUrl: 'https://img.supremasite.com.br/santa-catarina.mp4',
    videoUrlAlternativo: 'https://img.supremasite.com.br/refrigeracao.mp4',
    videoPoster: 'https://assistencia.santacatarinarefrigeracao.com.br/assets/hero-equip-BLoXzlRJ.png',
    cidadeBase: 'Navegantes',
    estadoBase: 'SC',
    anosExperiencia: 10,
    verificada: true,
    destaque: true,
    atende24h: false,
    atendeEmergencia: true,
    tipoServico: ['refrigeracao'],
    servicosOferecidos: [
      'conserto-geladeira-refrigerador',
      'conserto-side-by-side-french-door',
      'manutencao-frigobar',
      'manutencao-freezer',
      'manutencao-camara-fria',
      'conserto-balcao-refrigerado',
      'manutencao-adega-climatizada',
      'conserto-cervejeira',
      'conserto-lava-e-seca',
      'refrigeracao-comercial',
      'refrigeracao-industrial',
      'manutencao-preventiva-refrigeracao',
      'assistencia-tecnica-refrigeracao',
    ],
    marcasAtendidas: [
      'Brastemp', 'Consul', 'Electrolux', 'Samsung', 'LG', 'Midea',
      'Panasonic', 'Philco', 'Continental', 'Metalfrio', 'Gelopar',
      'Fricon', 'Esmaltec', 'Frigelar',
    ],
    diferenciais: [
      'Garantia de 90 dias por escrito para peças e serviços',
      'Orçamento gratuito antes da execução do serviço',
      'Atendimento em rota programada com horário marcado',
      'Peças originais e equivalentes homologadas',
      'Diagnóstico por medição, sem troca de peça por adivinhação',
    ],
    faq: [
      {
        pergunta: 'A empresa cobra taxa de visita ou orçamento?',
        resposta: 'Não. O orçamento é fornecido gratuitamente antes de qualquer execução de serviço no endereço atendido.',
      },
      {
        pergunta: 'Os serviços e peças possuem garantia?',
        resposta: 'Sim. Todos os reparos e componentes substituídos acompanham garantia de 90 dias formalizada por escrito.',
      },
      {
        pergunta: 'Quais tipos de peças são utilizadas nos reparos?',
        resposta: 'Trabalhamos exclusivamente com peças originais dos fabricantes ou peças equivalentes homologadas com procedência técnica.',
      },
      {
        pergunta: 'Como funciona o agendamento do atendimento?',
        resposta: 'Os atendimentos são organizados em rotas programadas por cidade com agendamento de horário marcado, de segunda a sábado das 07h às 20h e domingos das 07h às 12h.',
      },
      {
        pergunta: 'Quais marcas de equipamentos a empresa atende?',
        resposta: 'Realizamos manutenção em Brastemp, Consul, Electrolux, Samsung, LG, Midea, Panasonic, Philco, Continental, Metalfrio, Gelopar, Fricon, Esmaltec e Frigelar.',
      },
    ],
    bairrosAtendidos: [...bairrosSantaCatarinaSlugs],
    cidadesAtendidas: [...cidadesSantaCatarinaSlugs],
    formasPagamento: ['PIX', 'Dinheiro', 'Cartão de Crédito', 'Cartão de Débito', 'Boleto'],
    horarios: [
      { dia: 'Segunda a Sábado', abertura: '07:00', fechamento: '20:00' },
      { dia: 'Domingo', abertura: '07:00', fechamento: '12:00' },
    ],
    avaliacoes: [
      { id: 'navrefri-1', nomeCliente: 'Cláudio R.', nota: 5, data: '2026-08-14', servicoRealizado: 'Conserto de geladeira French Door', texto: 'A geladeira parou de refrigerar a parte inferior. O técnico veio com hora marcada e fez o diagnóstico rápido por medição.' },
      { id: 'navrefri-2', nomeCliente: 'Mariana S.', nota: 4, data: '2026-07-29', servicoRealizado: 'Manutenção de cervejeira', texto: 'Cervejeira da pousada não chegava na temperatura ideal. Fizeram a limpeza do condensador e recarga técnica.' },
      { id: 'navrefri-3', nomeCliente: 'Felipe B.', nota: 4, data: '2026-06-18', servicoRealizado: 'Reparo em refrigerador Side by Side', texto: 'Muito bom o atendimento via WhatsApp e a pontualidade na rota em Penha. Garantia de 90 dias por escrito.' },
      { id: 'navrefri-4', nomeCliente: 'Renata L.', nota: 3, data: '2026-05-10', servicoRealizado: 'Conserto de freezer', texto: 'O serviço foi bem executado e o equipamento voltou a funcionar perfeitamente, apenas o agendamento foi para o período da tarde.' },
      { id: 'navrefri-5', nomeCliente: 'Valdir M.', nota: 3, data: '2026-04-02', servicoRealizado: 'Manutenção de câmara fria', texto: 'Atendimento técnico correto e resolveram o problema do degelo. Preço dentro do padrão.' },
    ],
    notaMedia: 3.8,
    totalAvaliacoes: 84,
  },
  {
    slug: 'borba-refrigeracao-curitiba',
    nome: 'Borba Refrigeração',
    titleSeo: 'Borba Refrigeração no Sítio Cercado | Assistência Técnica',
    logo: 'https://refrigeracao.servicosnobairro.com.br/images/borba-logo.png',
    fotos: [
      'https://refrigeracao.servicosnobairro.com.br/images/fachada.png',
      'https://refrigeracao.servicosnobairro.com.br/images/balcao-refrigerado.jpg',
      'https://refrigeracao.servicosnobairro.com.br/images/bancada-inox.jpg'
    ],
    descricao: 'A Borba Refrigeração, no Sítio Cercado, Curitiba, oferece assistência técnica em refrigeração residencial e comercial e fabricação sob medida de equipamentos em aço inox.',
    descricaoLonga: 'A Borba Refrigeração, localizada na Rua Marte, 942, no bairro Sítio Cercado, em Curitiba, oferece assistência técnica em refrigeração residencial, comercial e equipamentos para cozinhas profissionais. Trabalha com avaliação e reparo de geladeiras, freezers, balcões refrigerados, expositores e outros equipamentos de refrigeração. A empresa também atua na compra e venda de equipamentos e na fabricação sob medida de bancadas, balcões e estruturas em aço inox para restaurantes, lanchonetes, padarias, mercados e cozinhas industriais. Atende Curitiba e Região Metropolitana. Entre em contato pelo WhatsApp (41) 99609-1688.',
    whatsapp: '5541996091688',
    telefone: '(41) 99609-1688',
    email: 'info@refrigeracao.casa',
    cnpj: '60.133.574/0001-60',
    endereco: 'Rua Marte, 942 — Sítio Cercado — Curitiba/PR',
    cep: '81910-340',
    horario: 'Segunda a sexta, das 8h às 18h.',
    instagram: '@borba_refrigeracao2025',
    site: 'https://refrigeracaonositiocercado.site1.digital/',
    cidadeBase: 'Curitiba',
    estadoBase: 'PR',
    verificada: true,
    destaque: true,
    atende24h: false,
    atendeEmergencia: true,
    tipoServico: ['refrigeracao', 'assistencia-tecnica', 'cozinhas-industriais'],
    servicosOferecidos: [
      'conserto-geladeira',
      'manutencao-freezer',
      'conserto-balcao-refrigerado',
      'fabricacao-inox-sob-medida',
      'equipamentos-cozinha-industrial'
    ],
    bairrosAtendidos: ['sitio-cercado', 'boqueirao', 'hauer', 'xaxim', 'pinheirinho'],
    cidadesAtendidas: ['Curitiba', 'São José dos Pinhais', 'Pinhais'],
    formasPagamento: ['PIX', 'Dinheiro', 'Cartão de Crédito', 'Cartão de Débito'],
    horarios: [
      { dia: 'Segunda a Sexta', abertura: '08:00', fechamento: '18:00' }
    ],
    avaliacoes: [],
    notaMedia: 0,
    totalAvaliacoes: 0,
  },
  {
    slug: 'sangel-bebedouros-purificadores',
    nome: 'Sangel Bebedouros e Purificadores em Curitiba — Higienização e Manutenção',
    razaoSocial: 'SANGEL COMERCIO DE BEBEDOUROS E PURIFICADORES LTDA',
    cnpj: '17.354.635/0001-90',
    logo: 'https://purificcuritibacentro.com.br/wp-content/uploads/2025/10/Ativo-2@300x.png',
    fotoCapa: 'https://purificcuritibacentro.com.br/wp-content/uploads/2026/02/Bebedouro-industrial-Novo.jpg',
    fotos: [
      'https://purificcuritibacentro.com.br/wp-content/uploads/2026/02/Bebedouro-industrial-Novo.jpg',
      'https://purificcuritibacentro.com.br/wp-content/uploads/2026/02/Linha-de-Bebedouros-de-galao-mesa-e-colun.jpg',
      'https://purificcuritibacentro.com.br/wp-content/uploads/2026/06/WhatsApp-Image-2026-06-02-at-14.46.18.jpeg',
    ],
    descricao: 'A Sangel trabalha com bebedouros e purificadores de água em Curitiba e Região Metropolitana, oferecendo venda de equipamentos, higienização, manutenção, conserto, instalação e troca de refil.',
    descricaoLonga: 'A Sangel trabalha com bebedouros e purificadores de água em Curitiba e Região Metropolitana, oferecendo venda de equipamentos, higienização, manutenção, conserto, instalação e troca de refil.\n\nAtendemos necessidades de residências, escritórios, comércios, escolas e empresas. Nossa equipe orienta sobre equipamentos e refis compatíveis e recebe solicitações de assistência para vazamentos, problemas de refrigeração e outras falhas de funcionamento.\n\nVisite nossa loja na Rua Cruz Machado, 392, no Centro de Curitiba. Para consultar modelos, valores ou disponibilidade de atendimento, envie uma mensagem pelo WhatsApp (41) 99522-0506. Se possível, informe o bairro, a marca e o modelo do equipamento.\n\nTelefone comercial: (41) 3222-1723.\nE-mail: sandra@sangel.com.br.\n\nConheça nossos produtos e serviços: https://purificcuritibacentro.com.br/',
    whatsapp: '5541995220506',
    telefone: '(41) 3222-1723',
    email: 'sandra@sangel.com.br',
    endereco: 'Rua Cruz Machado, 392, Centro, Curitiba/PR, CEP 80410-170',
    site: 'https://purificcuritibacentro.com.br/',
    googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=Rua+Cruz+Machado%2C+392%2C+Centro%2C+Curitiba+-+PR%2C+80410-170',
    cidadeBase: 'Curitiba',
    estadoBase: 'PR',
    anosExperiencia: 13,
    verificada: true,
    destaque: false,
    atende24h: false,
    atendeEmergencia: false,
    tipoServico: ['refrigeracao'],
    servicosOferecidos: [
      'manutencao-bebedouros-purificadores',
      'higienizacao-bebedouros',
      'conserto-purificadores',
      'troca-de-refil',
      'venda-bebedouros-industriais',
      'instalacao-purificadores',
      'assistencia-tecnica-refrigeracao',
    ],
    bairrosAtendidos: [
      'centro', 'batel', 'agua-verde', 'bigorrilho', 'merces', 'reboucas',
      'boa-vista', 'portao', 'sitio-cercado', 'boqueirao', 'cajuru',
      'cabral', 'juveve', 'alto-da-xv', 'cristo-rei', 'jardim-botanico',
      'santa-felicidade', 'campo-comprido',
    ],
    cidadesAtendidas: [
      'Curitiba', 'São José dos Pinhais', 'Pinhais', 'Colombo',
      'Araucária', 'Campo Largo', 'Fazenda Rio Grande', 'Almirante Tamandaré', 'Piraquara',
    ],
    formasPagamento: ['PIX', 'Dinheiro', 'Cartão de Crédito', 'Cartão de Débito', 'Boleto'],
    horarios: [
      { dia: 'Segunda a Sexta', abertura: '08:30', fechamento: '18:00' },
    ],
    redesSociais: {
      instagram: 'https://www.instagram.com/sangelebebedouros/',
    },
    avaliacoes: [],
    notaMedia: 0,
    totalAvaliacoes: 0,
  },
  {
    slug: 'madeireira-bairro-novo',
    nome: 'Madeireira Bairro Novo',
    titleSeo: 'Madeireira Bairro Novo em Curitiba | Madeira de Pinus, Tábuas, Caibros e Vigas',
    razaoSocial: 'Bairro Novo Comércio de Madeiras Ltda.',
    cnpj: '44.205.587/0001-40',
    logo: 'https://pinus.madeireirabairronovo.com.br/img/madeira-pinus-in-natura.jpg',
    fotoCapa: 'https://pinus.madeireirabairronovo.com.br/img/madeira-pinus-in-natura.jpg',
    fotos: [
      'https://pinus.madeireirabairronovo.com.br/img/madeira-pinus-in-natura.jpg',
      'https://pinus.madeireirabairronovo.com.br/img/vigas-barrote-pinus.jpg',
      'https://pinus.madeireirabairronovo.com.br/img/escoras-pinus-laje.jpg',
      'https://http2.mlstatic.com/D_NQ_NP_2X_999161-MLB115526529167_082026-F-tabua-de-20-pinus-aparelhada-c-3-metros.webp',
      'https://images.cws.digital/produtos/gg/28/34/caibro-pinus-para-telhado-3000x55x55mm-118x22x22-polegadas-3m-madeiras-n-10573428-1744295482122.jpg',
      'https://static.kiaga.com.br/public/kiaga/imagens/produtos/media/ripa-de-madeira-pinus-natural-para-artesanato-4x2-646deb2fa511f.jpg',
    ],
    descricao: 'A Madeireira Bairro Novo, no Sítio Cercado em Curitiba, é especializada em madeira de pinus in natura para construção civil, telhados, caixarias e escoramentos. Estoque próprio, corte sob medida e entrega programada.',
    descricaoLonga: 'A Madeireira Bairro Novo, localizada no Sítio Cercado, em Curitiba, é especializada no fornecimento de madeira de pinus serrada in natura para construção civil, telhados, caixarias, fôrmas de concreto e escoramentos.\n\nCom estoque próprio, corte sob medida e frota própria, atende construtoras, empreiteiros, carpinteiros, profissionais da construção e consumidores que procuram madeira de pinus em Curitiba e Região Metropolitana.\n\nO catálogo inclui tábuas de pinus, caibros, vigas, barrotes, ripas, sarrafos e escoras para laje, com diferentes bitolas e comprimentos, conforme a necessidade de cada projeto.\n\nA empresa trabalha com pinus proveniente de reflorestamento, oferece atendimento direto e realiza entregas programadas mediante consulta de disponibilidade e frete.\n\nPrecisa de madeira de pinus para sua obra? Solicite seu orçamento diretamente com a Madeireira Bairro Novo pelo WhatsApp (41) 3013-4692 ou visite nossa loja na Rua Coronel Joaquim Antônio de Azevedo, 1459, no Sítio Cercado, Curitiba.',
    whatsapp: '554130134692',
    telefone: '(41) 3013-4692',
    email: 'bairronovomadeiras@gmail.com',
    endereco: 'Rua Coronel Joaquim Antônio de Azevedo, 1459 — Sítio Cercado, Curitiba/PR, CEP 81920-010',
    site: 'https://pinus.madeireirabairronovo.com.br/',
    googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=Rua+Coronel+Joaquim+Ant%C3%B4nio+de+Azevedo%2C+1459%2C+S%C3%ADtio+Cercado%2C+Curitiba+-+PR%2C+81920-010',
    cidadeBase: 'Curitiba',
    estadoBase: 'PR',
    anosExperiencia: 5,
    verificada: true,
    destaque: true,
    atende24h: false,
    atendeEmergencia: false,
    tipoServico: ['construcao', 'madeireira'],
    servicosOferecidos: [
      'madeira-de-pinus-curitiba',
      'tabuas-de-pinus-caixaria',
      'caibros-de-pinus',
      'vigas-e-barrotes-de-pinus',
      'ripas-e-sarrafos-de-pinus',
      'escoras-de-pinus-para-laje',
      'corte-de-madeira-sob-medida',
      'entrega-programada-de-madeira',
    ],
    bairrosAtendidos: [
      'sitio-cercado', 'ganchinho', 'umbara', 'alto-boqueirao', 'boqueirao',
      'xaxim', 'pinheirinho', 'capao-raso', 'cidade-industrial', 'novo-mundo',
      'portao', 'fazendinha', 'tatuquara', 'caximba', 'campo-de-santana',
      'centro', 'agua-verde', 'hauer', 'uberaba', 'cajuru'
    ],
    cidadesAtendidas: [
      'Curitiba', 'São José dos Pinhais', 'Fazenda Rio Grande', 'Araucária',
      'Colombo', 'Pinhais', 'Campo Largo', 'Almirante Tamandaré', 'Piraquara'
    ],
    formasPagamento: ['PIX', 'Dinheiro', 'Cartão de Crédito', 'Cartão de Débito', 'Transferência Bancária'],
    horarios: [
      { dia: 'Segunda a Sexta', abertura: '08:00', fechamento: '18:00' },
      { dia: 'Sábado', abertura: '08:00', fechamento: '12:00' },
      { dia: 'Domingo', abertura: '', fechamento: '', fechado: true },
    ],
    diferenciais: [
      'Madeira de pinus in natura proveniente de reflorestamento sustentável',
      'Estoque próprio a pronta entrega e corte sob medida para obras',
      'Frota própria para entrega rápida e programada em Curitiba e RMC',
      'Atendimento direto e técnico para construtoras, carpinteiros e obras residenciais',
      'Linha completa: tábuas, caibros, vigas, barrotes, ripas, sarrafos e escoras',
    ],
    produtos: [
      {
        nome: 'Madeira de Pinus Serrada In Natura',
        descricao: 'Madeira bruta serrada de alta qualidade para obras civis, fôrmas, caixarias e estruturas em geral. Procedência de reflorestamento com corte sob medida.',
        imagem: 'https://pinus.madeireirabairronovo.com.br/img/madeira-pinus-in-natura.jpg',
        alt: 'Madeira de pinus serrada in natura para obras e construção civil em Curitiba - Madeireira Bairro Novo',
        preco: 'Consulte valores',
      },
      {
        nome: 'Tábuas de Pinus para Caixaria',
        descricao: 'Tábuas selecionadas para fôrmas de concreto, caixarias e fechamentos de obra. Disponíveis nas larguras de 15, 20, 25 e 30 cm, no comprimento padrão de 3 metros.',
        imagem: 'https://http2.mlstatic.com/D_NQ_NP_2X_999161-MLB115526529167_082026-F-tabua-de-20-pinus-aparelhada-c-3-metros.webp',
        alt: 'Tábuas de pinus para caixaria de 3 metros em Curitiba - Madeireira Bairro Novo',
        preco: 'Consulte valores',
      },
      {
        nome: 'Caibros de Pinus para Telhado',
        descricao: 'Caibros resistentes para estruturas de telhado, coberturas e armações. Bitolas de 5x5, 5x7 e 5x10 cm, com excelente alinhamento e resistência.',
        imagem: 'https://images.cws.digital/produtos/gg/28/34/caibro-pinus-para-telhado-3000x55x55mm-118x22x22-polegadas-3m-madeiras-n-10573428-1744295482122.jpg',
        alt: 'Caibros de pinus para telhados e estruturas em Curitiba - Madeireira Bairro Novo',
        preco: 'Consulte valores',
      },
      {
        nome: 'Vigas e Barrotes de Pinus',
        descricao: 'Vigas e barrotes estruturais para suporte, mezaninos, engradamentos de cobertura e apoios pesados de carpintaria e construção civil.',
        imagem: 'https://pinus.madeireirabairronovo.com.br/img/vigas-barrote-pinus.jpg',
        alt: 'Vigas e barrotes de pinus para estruturas e engradamentos em Curitiba - Madeireira Bairro Novo',
        preco: 'Consulte valores',
      },
      {
        nome: 'Ripas e Sarrafos de Pinus',
        descricao: 'Ripas e sarrafos para travamentos de telhado, fixação de telhas, esquadrias e reforço de fôrmas com madeira seca e padronizada.',
        imagem: 'https://static.kiaga.com.br/public/kiaga/imagens/produtos/media/ripa-de-madeira-pinus-natural-para-artesanato-4x2-646deb2fa511f.jpg',
        alt: 'Ripas e sarrafos de pinus para telhados e travamentos em Curitiba - Madeireira Bairro Novo',
        preco: 'Consulte valores',
      },
      {
        nome: 'Escoras de Pinus para Laje',
        descricao: 'Escoras brutas reforçadas para escoramento seguro de lajes, vigas e fôrmas em obras residenciais e comerciais de pequeno a grande porte.',
        imagem: 'https://pinus.madeireirabairronovo.com.br/img/escoras-pinus-laje.jpg',
        alt: 'Escoras de madeira de pinus para laje em Curitiba - Madeireira Bairro Novo',
        preco: 'Consulte valores',
      },
    ],
    faq: [
      {
        pergunta: 'Quais tipos de madeira a Madeireira Bairro Novo comercializa?',
        resposta: 'A empresa é especializada em madeira de pinus serrada in natura proveniente de reflorestamento, comercializando tábuas para caixaria (15, 20, 25 e 30 cm por 3m), caibros (5x5, 5x7 e 5x10 cm), vigas, barrotes, ripas, sarrafos e escoras brutas para laje.',
      },
      {
        pergunta: 'A Madeireira Bairro Novo realiza entregas em Curitiba e Região Metropolitana?',
        resposta: 'Sim. Contamos com frota própria para entregas programadas em todos os bairros de Curitiba (como Sítio Cercado, Ganchinho, Umbará, Boqueirão, CIC, Pinheirinho e Xaxim) e municípios da Região Metropolitana (São José dos Pinhais, Fazenda Rio Grande, Araucária, Colombo e Pinhais). Consulte disponibilidade de frete via WhatsApp.',
      },
      {
        pergunta: 'É possível solicitar corte de madeira sob medida?',
        resposta: 'Sim! Possuímos estrutura para corte sob medida de acordo com o projeto de caixaria, telhado ou escoramento da sua obra, minimizando desperdícios e agilizando a execução.',
      },
      {
        pergunta: 'Como solicitar um orçamento rápido de madeira?',
        resposta: 'O orçamento pode ser solicitado diretamente pelo WhatsApp (41) 3013-4692 ou na loja física na Rua Cel. Joaquim Antônio de Azevedo, 1459, Sítio Cercado. Informe a lista de materiais, bitolas e o bairro de entrega para receber as cotações.',
      },
      {
        pergunta: 'Qual o horário de funcionamento da Madeireira Bairro Novo?',
        resposta: 'Nosso atendimento funciona de segunda a sexta-feira das 08h às 18h e aos sábados das 08h às 12h. Aos domingos a empresa permanece fechada.',
      },
    ],
    avaliacoes: [],
    notaMedia: 0,
    totalAvaliacoes: 0,
  },
  {
    slug: 'toldos-soares-curitiba',
    nome: 'Toldos Soares',
    titleSeo: 'Toldos Soares em Curitiba | Toldos, Coberturas e Policarbonato',
    razaoSocial: 'Toldos Soares',
    logo: '/logos/toldos-soares-oficial.png',
    fotoCapa: 'https://toldosoares.com.br/assets/images/portfolio/obra-03.jpg',
    fotos: [
      'https://toldosoares.com.br/assets/images/portfolio/obra-03.jpg',
      'https://site.toldosoares.com.br/wp-content/uploads/2025/01/COBERTURA-DE-VIDRO-01-1.webp',
      'https://site.toldosoares.com.br/wp-content/uploads/elementor/thumbs/toldo-retratil-qyr0l0xyf9wiouvx2actzst803cimsfqcnma5kary8.webp',
      'https://site.toldosoares.com.br/wp-content/uploads/2025/01/CORTINAS-ROLO-01.webp',
      'https://site.toldosoares.com.br/wp-content/uploads/2025/01/CORTINAS-DE-LONAS-.webp',
      'https://site.toldosoares.com.br/wp-content/uploads/2025/01/COBERTURAS-DE-ZINCO-03.webp',
      'https://site.toldosoares.com.br/wp-content/uploads/2025/01/REFORMA-DE-TOLDOS-01-1.webp',
      'https://site.toldosoares.com.br/wp-content/uploads/2025/01/TROCA-DE-LONA-DE-TOLDOS-01.webp',
      'https://site.toldosoares.com.br/wp-content/uploads/2025/01/venda-de-lona-01.webp',
    ],
    descricao: 'A Toldos Soares é especialista na fabricação, instalação e reforma de toldos retráteis, toldos de lona, coberturas em policarbonato, vidro e zinco, cortinas rolô e sombreiros em Curitiba e Região Metropolitana.',
    descricaoLonga: 'A Toldos Soares é uma empresa especializada na fabricação, instalação e reforma de toldos e coberturas em Curitiba e Região Metropolitana.\n\nLocalizada no bairro Sítio Cercado, oferece soluções personalizadas para residências, comércios e empresas, trabalhando com toldos retráteis, toldos de lona, coberturas de policarbonato, coberturas de vidro, coberturas de zinco, cortinas de lona, cortinas rolô, sombreiros e estruturas para proteção de áreas externas.\n\nA empresa também realiza reformas de toldos, substituição de lonas, troca de chapas de policarbonato e projetos personalizados de coberturas.\n\nCom mais de 15 anos de experiência informados em seu site institucional, a Toldos Soares desenvolve projetos que combinam funcionalidade, acabamento e proteção contra sol e chuva.\n\nAtende clientes em Curitiba e Grande Curitiba, oferecendo soluções para garagens, fachadas comerciais, varandas, corredores, áreas de lazer e demais ambientes externos.\n\nSolicite seu orçamento diretamente pelo WhatsApp (41) 99800-0366.',
    whatsapp: '5541998000366',
    telefone: '(41) 3550-2323',
    email: 'contato@toldosoares.com.br',
    endereco: 'Rua Delegado Ruy Rebello Vieira, 455 — Sítio Cercado, Curitiba/PR, CEP 81920-290',
    site: 'https://toldosoares.com.br/',
    googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=Rua+Delegado+Ruy+Rebello+Vieira%2C+455%2C+S%C3%ADtio+Cercado%2C+Curitiba+-+PR%2C+81920-290',
    cidadeBase: 'Curitiba',
    estadoBase: 'PR',
    anosExperiencia: 15,
    verificada: true,
    destaque: true,
    atende24h: false,
    atendeEmergencia: false,
    tipoServico: ['construcao'],
    servicosOferecidos: [
      'toldos-retraveis-curitiba',
      'toldos-de-lona-curitiba',
      'coberturas-de-policarbonato-curitiba',
      'coberturas-de-vidro-curitiba',
      'coberturas-de-zinco-curitiba',
      'toldos-de-policarbonato-curitiba',
      'cortinas-de-lona-curitiba',
      'cortinas-rolo-curitiba',
      'reforma-manutencao-toldos',
      'troca-de-lonas-toldos',
      'troca-chapas-policarbonato',
      'sombreiros-areas-externas',
      'venda-de-lonas-curitiba',
      'coberturas-sob-medida-curitiba',
    ],
    bairrosAtendidos: [
      'sitio-cercado', 'bairro-novo', 'alto-boqueirao', 'boqueirao', 'xaxim',
      'pinheirinho', 'umbara', 'ganchinho', 'capao-raso', 'agua-verde',
      'centro', 'portao', 'cidade-industrial', 'novo-mundo', 'fazendinha',
      'tatuquara', 'caximba', 'campo-de-santana', 'hauer', 'uberaba',
      'cajuru', 'reboucas', 'cabral', 'juveve', 'santa-felicidade',
      'batel', 'cristo-rei', 'centro-civico', 'bigorrilho'
    ],
    cidadesAtendidas: [
      'Curitiba', 'São José dos Pinhais', 'Fazenda Rio Grande', 'Araucária',
      'Colombo', 'Pinhais', 'Campo Largo', 'Almirante Tamandaré', 'Piraquara'
    ],
    formasPagamento: ['PIX', 'Dinheiro', 'Cartão de Crédito', 'Cartão de Débito', 'Transferência Bancária', 'Parcelamento no Cartão'],
    horarios: [
      { dia: 'Segunda a Sexta', abertura: '08:00', fechamento: '18:00' },
      { dia: 'Sábado', abertura: '08:00', fechamento: '12:00' },
      { dia: 'Domingo', abertura: '', fechamento: '', fechado: true },
    ],
    diferenciais: [
      'Mais de 15 anos de experiência comprovada em toldos e coberturas em Curitiba',
      'Projetos 100% personalizados sob medida para ambientes residenciais e comerciais',
      'Estruturas de alta durabilidade com perfis de alumínio e aço galvanizado',
      'Materiais com proteção anti-UV, tratamento antimofo e alta resistência a intempéries',
      'Equipe própria para visita técnica no local, medição de precisão e instalação rápida',
      'Parcelamento facilitado no cartão de crédito e orçamento sem compromisso',
    ],
    produtos: [
      {
        nome: 'Toldos Retráteis em Curitiba',
        descricao: 'Fabricação e instalação de toldos retráteis sob medida com braços articulados ou pistões, ideais para sacadas, varandas, garagens e entradas comerciais com proteção solar e recolhimento prático.',
        imagem: 'https://site.toldosoares.com.br/wp-content/uploads/elementor/thumbs/toldo-retratil-qyr0l0xyf9wiouvx2actzst803cimsfqcnma5kary8.webp',
        alt: 'Toldos Retráteis sob medida em Curitiba — Toldos Soares',
        preco: 'Consulte valores',
      },
      {
        nome: 'Toldos de Lona Residenciais e Comerciais',
        descricao: 'Toldos fixos e móveis confeccionados em lona sintética ou acrílica de alta resistência, com tratamento anti-UV e antimofo, sob medida para residências, condomínios e fachadas comerciais.',
        imagem: '',
        alt: 'Toldos de Lona Residenciais e Comerciais em Curitiba — Toldos Soares',
        preco: 'Consulte valores',
      },
      {
        nome: 'Coberturas de Policarbonato',
        descricao: 'Coberturas em policarbonato alveolar ou compacto com estrutura reforçada de alumínio ou aço galvanizado, oferecendo alta luminosidade natural, proteção contra chuva e bloqueio de raios UV.',
        imagem: 'https://toldosoares.com.br/assets/images/portfolio/obra-03.jpg',
        alt: 'Coberturas de Policarbonato Alveolar e Compacto em Curitiba — Toldos Soares',
        preco: 'Consulte valores',
      },
      {
        nome: 'Coberturas de Vidro',
        descricao: 'Instalação de coberturas em vidro laminado ou temperado com perfis estruturais de alumínio de fino acabamento, proporcionando sofisticação, isolamento acústico e visual moderno.',
        imagem: 'https://site.toldosoares.com.br/wp-content/uploads/2025/01/COBERTURA-DE-VIDRO-01-1.webp',
        alt: 'Cobertura de Vidro Laminado e Temperado em Curitiba — Toldos Soares',
        preco: 'Consulte valores',
      },
      {
        nome: 'Coberturas de Zinco',
        descricao: 'Coberturas metálicas com telhas de zinco e galvalume de alta resistência para galpões, garagens, depósitos e áreas de serviço com durabilidade contra intempéries e ótimo custo-benefício.',
        imagem: 'https://site.toldosoares.com.br/wp-content/uploads/2025/01/COBERTURAS-DE-ZINCO-03.webp',
        alt: 'Coberturas de Zinco e Telhas Metálicas em Curitiba — Toldos Soares',
        preco: 'Consulte valores',
      },
      {
        nome: 'Toldos de Policarbonato',
        descricao: 'Toldos curvos ou retos com placas de policarbonato para proteção de portas, janelas e portões contra chuva e incidência direta de sol sem escurecer os ambientes internos.',
        imagem: '',
        alt: 'Toldos de Policarbonato para Portas e Janelas em Curitiba — Toldos Soares',
        preco: 'Consulte valores',
      },
      {
        nome: 'Cortinas de Lona',
        descricao: 'Cortinas retráteis de lona com visor transparente ou opaca, acionamento por manivela ou mola, para fechamento de varandas, áreas gourmet, quiosques e sacadas.',
        imagem: 'https://site.toldosoares.com.br/wp-content/uploads/2025/01/CORTINAS-DE-LONAS-.webp',
        alt: 'Cortinas de Lona para Fechamento de Áreas Externas em Curitiba — Toldos Soares',
        preco: 'Consulte valores',
      },
      {
        nome: 'Cortinas Rolô',
        descricao: 'Cortinas rolô externas para proteção contra vento, poeira e sol, com fácil enrolamento manual ou automatizado e tecido técnico resistente para sacadas e áreas de lazer.',
        imagem: 'https://site.toldosoares.com.br/wp-content/uploads/2025/01/CORTINAS-ROLO-01.webp',
        alt: 'Cortinas Rolô Externas em Curitiba — Toldos Soares',
        preco: 'Consulte valores',
      },
      {
        nome: 'Reforma e Manutenção de Toldos',
        descricao: 'Reforma geral, reparo mecânico, alinhamento de braços, reforço de estruturas metálicas e regulagem de sistemas de toldos de todos os modelos e marcas.',
        imagem: 'https://site.toldosoares.com.br/wp-content/uploads/2025/01/REFORMA-DE-TOLDOS-01-1.webp',
        alt: 'Reforma e Manutenção de Toldos e Coberturas em Curitiba — Toldos Soares',
        preco: 'Consulte valores',
      },
      {
        nome: 'Troca de Lonas para Toldos',
        descricao: 'Substituição profissional de lonas rasgadas, desbotadas ou ressecadas por lonas novas de primeira linha com solda eletrônica, reaproveitando a estrutura existente com economia.',
        imagem: 'https://site.toldosoares.com.br/wp-content/uploads/2025/01/TROCA-DE-LONA-DE-TOLDOS-01.webp',
        alt: 'Troca de Lonas para Toldos em Curitiba — Toldos Soares',
        preco: 'Consulte valores',
      },
      {
        nome: 'Troca de Chapas de Policarbonato',
        descricao: 'Manutenção e substituição de chapas de policarbonato alveolar ou compacto danificadas por granizo, sol ou tempo, com vedação e perfis de união novos.',
        imagem: '',
        alt: 'Troca de Chapas de Policarbonato em Curitiba — Toldos Soares',
        preco: 'Consulte valores',
      },
      {
        nome: 'Sombreiros para Áreas Externas',
        descricao: 'Sombreiros e coberturas tensionadas com telas de sombreamento decorativas para estacionamentos, garagens descobertas, condomínios, áreas de piscina e lazer.',
        imagem: '',
        alt: 'Sombreiros para Áreas Externas e Estacionamentos em Curitiba — Toldos Soares',
        preco: 'Consulte valores',
      },
      {
        nome: 'Venda de Lonas',
        descricao: 'Comercialização de lonas sintéticas, vinílicas e impermeáveis por metro ou rolo para projetos de toldos, coberturas, transportes e utilidades gerais em Curitiba.',
        imagem: 'https://site.toldosoares.com.br/wp-content/uploads/2025/01/venda-de-lona-01.webp',
        alt: 'Venda de Lonas em Curitiba — Toldos Soares',
        preco: 'Consulte valores',
      },
      {
        nome: 'Fabricação e Instalação de Coberturas Sob Medida',
        descricao: 'Projetos completos personalizados desde a medição no local, cálculo estrutural, serralheria de precisão, pintura até a instalação final de coberturas residenciais e comerciais.',
        imagem: '',
        alt: 'Fabricação e Instalação de Coberturas Sob Medida em Curitiba — Toldos Soares',
        preco: 'Consulte valores',
      },
    ],
    faq: [
      {
        pergunta: 'Quais tipos de toldos e coberturas a Toldos Soares fabrica?',
        resposta: 'A Toldos Soares fabrica toldos retráteis, toldos fixos de lona, coberturas de policarbonato alveolar e compacto, coberturas em vidro laminado ou temperado, coberturas de zinco/galvalume, cortinas rolô e cortinas de lona com visor para proteção de áreas externas residenciais e comerciais.',
      },
      {
        pergunta: 'A Toldos Soares atende em quais bairros e cidades da Grande Curitiba?',
        resposta: 'Atendemos todos os bairros de Curitiba (como Sítio Cercado, Boqueirão, Xaxim, Pinheirinho, Água Verde, Batel, Portão, CIC, Centro, etc.) e cidades da Região Metropolitana (São José dos Pinhais, Fazenda Rio Grande, Araucária, Colombo, Pinhais, Campo Largo e região).',
      },
      {
        pergunta: 'Como solicitar orçamento ou agendar medição no local?',
        resposta: 'O orçamento pode ser solicitado diretamente pelo WhatsApp (41) 99800-0366 ou telefone fixo (41) 3550-2323. Nossa equipe agenda visita técnica no seu endereço para tirar medidas exatas e apresentar o melhor projeto sob medida.',
      },
      {
        pergunta: 'A Toldos Soares faz reforma e troca de lona em estruturas existentes?',
        resposta: 'Sim! Realizamos reformas mecânicas e estruturais completas, além da substituição de lonas ressecadas ou rasgadas por lonas novas com proteção UV, reaproveitando sua armação existente com excelente economia.',
      },
      {
        pergunta: 'Qual a durabilidade de uma cobertura de policarbonato ou vidro?',
        resposta: 'Nossas coberturas contam com materiais de primeira qualidade com tratamento contra raios UV e perfis resistentes a intempéries, proporcionando alta vida útil (mais de 10 a 15 anos) com excelente isolamento contra sol e chuva.',
      },
      {
        pergunta: 'Quais são as opções de pagamento e parcelamento?',
        resposta: 'Oferecemos condições facilitadas via PIX, cartões de crédito com parcelamento sem juros, cartões de débito e transferência bancária.',
      },
    ],
    avaliacoes: [],
    notaMedia: 0,
    totalAvaliacoes: 0,
  },
  {
    slug: 'pai-laercio-centro-sagrado-coracao-jesus-curitiba',
    nome: 'Centro Sagrado Coração de Jesus — Pai Laércio',
    tituloSeo: 'Pai Laércio em Curitiba | Consultas Espirituais, Cartas e Búzios',
    logo: 'https://espacopailaercio.com.br/og-image.jpg',
    fotoCapa: 'https://espacopailaercio.com.br/og-image.jpg',
    fotos: [
      'https://espacopailaercio.com.br/og-image.jpg',
    ],
    descricao: 'O Centro Sagrado Coração de Jesus, liderado pelo Pai Laércio, oferece consultas espirituais, leitura de cartas e búzios, e trabalhos espirituais em Curitiba.',
    descricaoLonga: 'O Centro Sagrado Coração de Jesus, sob a orientação do Pai Laércio, é um espaço dedicado ao acolhimento e auxílio espiritual em Curitiba. Com anos de experiência e dedicação, o Pai Laércio realiza consultas através de cartas e búzios, oferecendo revelações e orientações para diversos aspectos da vida, como amor, saúde, negócios e família.\n\nEspecializado em trabalhos para o amor, união de casais, abertura de caminhos e limpeza espiritual, o Centro busca proporcionar equilíbrio e paz interior aos que o procuram. Atendimento realizado com seriedade, respeito e total sigilo.\n\nLocalizado na Rua Frei Orlando, 437, no Jardim Social, Curitiba, o espaço recebe pessoas de toda a região e também oferece atendimento especializado para outras capitais.\n\nOs resultados variam de pessoa para pessoa. O trabalho espiritual não substitui acompanhamento médico, psicológico ou jurídico. Atendimento destinado a maiores de 18 anos.\n\nPara agendar sua consulta ou saber mais, entre em contato pelo WhatsApp (41) 98467-9910 ou ligue para (41) 3222-8276.',
    whatsapp: '5541984679910',
    whatsappSecundario: '5511959295981',
    telefone: '(41) 3222-8276',
    email: 'sac@espacopailaercio.com.br',
    cnpj: '67.506.660/0001-10',
    endereco: 'Rua Frei Orlando, 437 — Jardim Social, Curitiba/PR',
    site: 'https://espacopailaercio.com.br',
    cidadeBase: 'Curitiba',
    estadoBase: 'PR',
    verificada: true,
    destaque: true,
    atende24h: false,
    atendeEmergencia: true,
    tipoServico: ['religiao'],
    servicosOferecidos: [
      'consultas-espirituais',
      'cartas-e-buzios',
      'trabalhos-espirituais',
      'limpeza-espiritual',
      'abertura-de-caminhos',
      'uniao-de-casais',
    ],
    bairrosAtendidos: [
      'jardim-social', 'centro', 'batel', 'agua-verde', 'bigorrilho', 'merces',
      'reboucas', 'boa-vista', 'bacacheri', 'cajuru', 'uberaba', 'xaxim',
      'boqueirao', 'alto-boqueirao', 'sitio-cercado', 'pinheirinho', 'capao-raso',
      'novo-mundo', 'portao', 'santa-felicidade', 'campo-comprido', 'cic',
      'tatuquara', 'ganchinho', 'umbara', 'pilarzinho', 'abranches', 'taboao',
      'santa-candida', 'atuba', 'tingui', 'bairro-alto', 'taruma', 'jardim-das-americas',
      'guabirotuba', 'hauer', 'prado-velho', 'parolin', 'vila-izabel', 'santa-quiteria',
      'seminario', 'campina-do-siqueira', 'mossungue', 'santo-inacio', 'cascatinha',
      'vista-alegre', 'bom-retiro', 'sao-francisco', 'alto-da-gloria', 'alto-da-xv',
      'juveve', 'cabral', 'ahau', 'hugo-lange'
    ],
    cidadesAtendidas: [
      'curitiba', 'sao-jose-dos-pinhais', 'pinhais', 'colombo', 'araucaria',
      'fazenda-rio-grande', 'piraquara', 'campo-largo', 'almirante-tamandare'
    ],
    formasPagamento: ['PIX', 'Dinheiro', 'Cartão de Crédito', 'Cartão de Débito'],
    horarios: [
      { dia: 'Segunda a Sexta', abertura: '09:00', fechamento: '19:00' },
      { dia: 'Sábado', abertura: '09:00', fechamento: '14:00' },
      { dia: 'Domingo', abertura: '', fechamento: '', fechado: true },
    ],
    avaliacoes: [],
    notaMedia: 0,
    totalAvaliacoes: 0,
  },
  {
    slug: 'engeum-engenharia',
    nome: 'Engeum Engenharia',
    logo: 'https://engeumengenharia.com.br/__l5e/assets-v1/4c78ea70-82de-4816-98b2-8ac0cd61f47e/logo-engeum.png',
    fotos: [],
    descricao: 'Engenharia e construção a seco em Light Steel Frame em Curitiba. Projetos, planejamento e soluções residenciais e comerciais, com contato no Cajuru.',
    descricaoLonga: 'A Engeum Engenharia apresenta soluções em Light Steel Frame, construção a seco, projetos e planejamento construtivo para necessidades residenciais, comerciais e estruturas rurais. Seu endereço de contato fica no Cajuru, em Curitiba. Para avaliar uma construção no próprio terreno, ampliação ou novo espaço comercial, envie a localização, as medidas disponíveis, o uso pretendido e os projetos existentes. A empresa deve confirmar a viabilidade técnica, o escopo, a disponibilidade para o endereço e as condições da proposta antes da contratação. Este é um cadastro informativo no Serviços no Bairro; o orçamento e a execução são tratados diretamente com a Engeum.',
    whatsapp: '5541996646761',
    telefone: '(41) 99664-6761',
    email: 'contato@engeumengenharia.com.br',
    endereco: 'R. Osiris del Corso, 667 — Cajuru, Curitiba - PR, 82970-174',
    cep: '82970-174',
    site: 'https://engeumengenharia.com.br/',
    cidadeBase: 'Curitiba', estadoBase: 'PR',
    googleMapsUrl: 'https://share.google/KAhmYeGhi3jSwFGYV',
    verificada: false, destaque: false, atende24h: false, atendeEmergencia: false,
    tipoServico: ['construcao'],
    servicosOferecidos: [],
    bairrosAtendidos: ['cajuru'], cidadesAtendidas: ['curitiba'],
    formasPagamento: [], horarios: [], avaliacoes: [], notaMedia: 0, totalAvaliacoes: 0,
    titleSeo: 'Engeum Engenharia: construção a seco e Steel Frame em Curitiba',
    slogan: 'Projetos e planejamento para construção a seco',
    faq: [
      { pergunta: 'Quais serviços a Engeum apresenta?', resposta: 'O site oficial apresenta construção em Light Steel Frame, projetos e planejamento construtivo, soluções residenciais e comerciais, estruturas rurais e outras soluções de engenharia. Consulte a equipe para definir o escopo adequado ao seu projeto.' },
      { pergunta: 'Como pedir orçamento para construir no meu terreno?', resposta: 'Envie a cidade, o bairro, medidas do terreno, área pretendida, finalidade da construção e documentos ou projetos disponíveis. A avaliação técnica e a proposta devem esclarecer etapas, responsabilidades, materiais e o que está incluído.' },
      { pergunta: 'Onde fica a Engeum Engenharia?', resposta: 'O endereço informado é R. Osiris del Corso, 667, Cajuru, Curitiba - PR, CEP 82970-174. Combine o horário de visita pelos canais do site oficial.' },
      { pergunta: 'A Engeum atende meu bairro ou cidade?', resposta: 'Consulte diretamente a empresa informando o endereço e o tipo de projeto. O endereço de contato no Cajuru não significa que exista uma filial em cada localidade. Disponibilidade, deslocamento e condições são confirmados pela equipe.' },
      { pergunta: 'Como falar com a empresa?', resposta: 'Acesse engeumengenharia.com.br para conhecer os canais oficiais, ou escreva para contato@engeumengenharia.com.br. O Serviços no Bairro é um diretório e não executa a obra.' },
    ],
  },
  {
    "slug": "alpha-telhados-curitiba",
    "nome": "AlphaEng Telhados",
    "slogan": "Calhas, rufos e coberturas em Curitiba e região",
    "titleSeo": "AlphaEng Telhados em Curitiba | Calhas, Rufos e Coberturas",
    "logo": "https://www.alphatelhados.com.br/assets/images/telhados-alphaeng-lindoia-em-curitiba-pr-1.gif",
    "fotos": [],
    "descricao": "Avaliação, instalação, reforma e manutenção de telhados, coberturas, calhas e rufos em Curitiba e Região Metropolitana.",
    "descricaoLonga": "A AlphaEng Telhados atende demandas de montagem, reforma e manutenção de coberturas residenciais e industriais, além de fabricação e instalação de calhas e rufos. Seu catálogo institucional também apresenta dutos para exaustão, renovação de ar e iluminação natural. Para iniciar um orçamento, informe à empresa o bairro, o tipo de imóvel e se a demanda envolve instalação nova, infiltração ou manutenção. Fotos feitas de um local seguro podem ajudar na orientação inicial. A equipe confirma atendimento, escopo e condições conforme o imóvel.",
    "whatsapp": "5541984943059",
    "telefone": "(41) 98494-3059",
    "email": "contato@alphatelhados.com.br",
    "site": "https://www.alphatelhados.com.br/",
    "cidadeBase": "Curitiba",
    "estadoBase": "PR",
    "verificada": false,
    "destaque": false,
    "atende24h": false,
    "atendeEmergencia": false,
    "tipoServico": [
      "construcao"
    ],
    "servicosOferecidos": [],
    "bairrosAtendidos": [],
    "cidadesAtendidas": [
      "curitiba"
    ],
    "formasPagamento": [],
    "horarios": [
      {
        "dia": "Segunda a sexta",
        "abertura": "08:00",
        "fechamento": "18:00"
      }
    ],
    "avaliacoes": [],
    "notaMedia": 0,
    "totalAvaliacoes": 0,
    "faq": [
      {
        "pergunta": "A AlphaEng atende telhados residenciais e industriais?",
        "resposta": "O site oficial apresenta soluções para telhados residenciais e coberturas industriais, além de calhas e rufos. Descreva o imóvel para que a empresa confirme o atendimento."
      },
      {
        "pergunta": "Como solicitar uma avaliação?",
        "resposta": "Informe o bairro, o tipo de imóvel e o objetivo do serviço. Se possível, envie fotos feitas de um local seguro pelo WhatsApp (41) 98494-3059."
      }
    ]
  },
  {
    "slug": "acquatec-calhas-telhados-curitiba",
    "nome": "Acquatec Calhas e Telhados",
    "slogan": "Instalação, manutenção e reforma de coberturas",
    "titleSeo": "Acquatec Calhas e Telhados em Curitiba | Instalação e Reforma",
    "logo": "https://www.acquateccalhas.com.br/logo-header-rodape-calhas-e-telhados-m2-ctba-pr-brasil.png",
    "fotos": [],
    "descricao": "Instalação de calhas, manutenção de telhados e reforma de coberturas para residências, condomínios e empresas em Curitiba e região.",
    "descricaoLonga": "A Acquatec Calhas e Telhados trabalha com instalação, conservação e reforma de coberturas em Curitiba e região. Entre os serviços do catálogo estão calhas, rufos, telhados metálicos, manta térmica, captação de água, iluminação natural e exaustores eólicos. Para conversar sobre goteiras, transbordamento ou troca de cobertura, envie o bairro, o tipo de imóvel e os sinais observados. A empresa informa se será necessária visita e combina as condições antes da contratação.",
    "whatsapp": "5541991635740",
    "telefone": "(41) 99163-5740",
    "email": "contato@acquateccalhas.com.br",
    "site": "https://www.acquateccalhas.com.br/",
    "cidadeBase": "Curitiba",
    "estadoBase": "PR",
    "verificada": false,
    "destaque": false,
    "atende24h": false,
    "atendeEmergencia": false,
    "tipoServico": [
      "construcao"
    ],
    "servicosOferecidos": [],
    "bairrosAtendidos": [
      "fanny"
    ],
    "cidadesAtendidas": [
      "curitiba"
    ],
    "formasPagamento": [],
    "horarios": [],
    "avaliacoes": [],
    "notaMedia": 0,
    "totalAvaliacoes": 0,
    "faq": [
      {
        "pergunta": "A Acquatec atende condomínios e empresas?",
        "resposta": "Sim. O site oficial apresenta serviços para residências, condomínios e empresas. Informe o endereço e a necessidade para confirmar a disponibilidade."
      },
      {
        "pergunta": "Como pedir orçamento para calhas ou telhado?",
        "resposta": "Fale pelo WhatsApp (41) 99163-5740, informe o endereço e descreva o que precisa. Envie fotos feitas de local seguro, se possível."
      }
    ]
  },
  {
    "slug": "impressos-e-grafica-no-tatuquara",
    "nome": "Impressos e Gráfica no Tatuquara | Curitiba Canecas",
    "slogan": "Cartões, panfletos e etiquetas sob encomenda",
    "titleSeo": "Impressos e Gráfica no Tatuquara | Curitiba Canecas",
    "fotoCapa": "https://curitibacanecas.com/images/grafica-tatuquara-impressos.webp",
    "fotos": [
      "https://curitibacanecas.com/images/grafica-tatuquara-impressos.webp",
      "https://curitibacanecas.com/images/grafica-tatuquara-sinalizacao.webp"
    ],
    "descricao": "Gráfica e impressos para o Tatuquara, Curitiba: cartões de visita, panfletos, blocos, etiquetas, adesivos e convites.",
    "descricaoLonga": "Esta é a ficha de impressos da Curitiba Canecas para atender pedidos no Tatuquara. Se o pedido é para uma loja, evento ou campanha local, informe as medidas, a quantidade, o acabamento e a data de uso. Envie a arte se já tiver o arquivo e confirme diretamente com a equipe como funciona a entrega ou a retirada.",
    "whatsapp": "5541991031466",
    "telefone": "(41) 99103-1466",
    "site": "https://curitibacanecas.com/grafica-no-tatuquara/",
    "cidadeBase": "Curitiba",
    "estadoBase": "PR",
    "verificada": false,
    "destaque": false,
    "atende24h": false,
    "atendeEmergencia": false,
    "tipoServico": [
      "grafica"
    ],
    "servicosOferecidos": [],
    "bairrosAtendidos": [
      "tatuquara"
    ],
    "cidadesAtendidas": [
      "curitiba"
    ],
    "formasPagamento": [],
    "horarios": [],
    "avaliacoes": [],
    "notaMedia": 0,
    "totalAvaliacoes": 0,
    "faq": [
      {
        "pergunta": "Que impressos posso cotar para o Tatuquara?",
        "resposta": "Cartões de visita, panfletos, etiquetas, adesivos, blocos e convites. Consulte o material e o acabamento antes de fechar."
      },
      {
        "pergunta": "Como pedir o orçamento de impressão?",
        "resposta": "Passe as medidas, quantidade, prazo e se já tem a arte. A equipe confirma as condições de entrega ou retirada."
      }
    ]
  },
  {
    "slug": "grafica-no-tatuquara-curitiba-canecas",
    "nome": "Gráfica no Tatuquara | Curitiba Canecas & Personalização",
    "slogan": "Impressos, sinalização e personalizados para o Tatuquara",
    "titleSeo": "Gráfica no Tatuquara | Curitiba Canecas & Personalização",
    "fotos": [],
    "descricao": "Serviços gráficos para quem está no Tatuquara, em Curitiba: cartões, flyers, blocos, etiquetas, adesivos, banners, placas e convites.",
    "descricaoLonga": "A Curitiba Canecas & Personalização atende pedidos de serviços gráficos para comércios, autônomos e moradores do Tatuquara. Consulte cartões de visita, flyers, blocos, adesivos, etiquetas, tags, banners, placas, comunicação para fachadas, convites e canecas personalizadas. Para pedir orçamento, indique material, tamanho, quantidade, prazo desejado e se já tem a arte. Combine diretamente com a equipe as opções de entrega ou retirada antes de se deslocar.",
    "whatsapp": "5541991031466",
    "telefone": "(41) 99103-1466",
    "site": "https://curitibacanecas.com/grafica-no-tatuquara/",
    "cidadeBase": "Curitiba",
    "estadoBase": "PR",
    "verificada": false,
    "destaque": false,
    "atende24h": false,
    "atendeEmergencia": false,
    "tipoServico": [
      "grafica"
    ],
    "servicosOferecidos": [],
    "bairrosAtendidos": [
      "tatuquara"
    ],
    "cidadesAtendidas": [
      "curitiba"
    ],
    "formasPagamento": [],
    "horarios": [],
    "avaliacoes": [],
    "notaMedia": 0,
    "totalAvaliacoes": 0,
    "faq": [
      {
        "pergunta": "A Curitiba Canecas oferece outros serviços gráficos além de canecas?",
        "resposta": "Sim. A página de serviços para o Tatuquara apresenta cartões, flyers, blocos, adesivos, etiquetas, tags, placas, banners, sinalização para fachadas e convites."
      },
      {
        "pergunta": "O que enviar para pedir um orçamento?",
        "resposta": "Informe o tipo de material, as medidas, a quantidade, o prazo e se você já tem a arte. Confirme disponibilidade e condições de entrega ou retirada pelo WhatsApp (41) 99103-1466."
      }
    ]
  },
  {
    "slug": "centro-sagrado-londrina",
    "nome": "Centro Sagrado de Londrina | Tarô, Búzios e Orientação Espiritual",
    "titleSeo": "Centro Sagrado de Londrina | Tarô e Búzios",
    "slogan": "Consultas de Tarô, Búzios e orientação espiritual em Londrina",
    "logo": "https://centrosagrado.site1.digital/assets/logo.png",
    "fotos": [],
    "descricao": "O Centro Sagrado de Londrina oferece consultas de Tarô, Búzios e orientação espiritual sobre questões afetivas, decisões e mudanças de fase.",
    "descricaoLonga": "Conheça o atendimento do Centro Sagrado de Londrina para quem procura consultas de Tarô, Búzios e orientação espiritual. Converse com a equipe sobre como funciona a consulta, horários, formato e condições. Confirme os detalhes do atendimento antes de se deslocar. A orientação espiritual não garante resultados nem substitui acompanhamento médico, psicológico ou jurídico.",
    "whatsapp": "5543991412500",
    "telefone": "(43) 99141-2500",
    "site": "https://centrosagrado.site1.digital/",
    "cidadeBase": "Londrina",
    "estadoBase": "PR",
    "verificada": false,
    "destaque": false,
    "atende24h": false,
    "atendeEmergencia": false,
    "tipoServico": [
      "religiao"
    ],
    "servicosOferecidos": [],
    "bairrosAtendidos": [],
    "cidadesAtendidas": [
      "londrina"
    ],
    "formasPagamento": [],
    "horarios": [],
    "avaliacoes": [],
    "notaMedia": 0,
    "totalAvaliacoes": 0,
    "faq": [
      {
        "pergunta": "Quais consultas o Centro Sagrado de Londrina oferece?",
        "resposta": "O site de Londrina apresenta consultas de Tarô, Búzios e orientação espiritual sobre questões afetivas, decisões e mudanças de fase."
      },
      {
        "pergunta": "Como confirmar o formato e o horário de atendimento?",
        "resposta": "Entre em contato com a equipe de Londrina pelo WhatsApp (43) 99141-2500. Confirme as condições e, se desejar atendimento presencial, peça as orientações antes de sair."
      }
    ]
  },
  {
    "slug": "imperio-da-beleza-sitio-cercado",
    "nome": "Studio Império da Beleza | Trancista no Sítio Cercado",
    "titleSeo": "Trancista em Curitiba e no Sítio Cercado | Studio Império da Beleza",
    "logo": "https://studioimperiodabeleza.aloanuncio.com.br/logo-header-transparente.png",
    "fotoCapa": "https://studioimperiodabeleza.aloanuncio.com.br/fachada.jpg",
    "fotos": [
      "https://studioimperiodabeleza.aloanuncio.com.br/fachada.jpg"
    ],
    "descricao": "Trancista em Curitiba: box braids, nagô, fulani, entrelace e twists com atendimento presencial no Sítio Cercado.",
    "descricaoLonga": "O Studio Império da Beleza atende presencialmente na Rua Tenente Arailton Vicente Alves, 32, no Sítio Cercado, em Curitiba. Quem vem do Bairro Novo, Pinheirinho, Xaxim, Umbará, Ganchinho, Boqueirão ou de outros bairros pode agendar box braids, trança nagô, fulani, entrelace e twists na mesma unidade. Envie pelo WhatsApp uma foto do estilo desejado e informe o comprimento para consultar valor, material e horário. O salão também oferece manicure e pedicure e vende cabelos, apliques e cosméticos.",
    "whatsapp": "5541995888555",
    "telefone": "(41) 99588-8555",
    "endereco": "Rua Tenente Arailton Vicente Alves, 32 — Sítio Cercado — Curitiba/PR",
    "googleMapsUrl": "https://share.google/5ZaWv90wFgcJU0Ze9",
    "site": "https://studioimperiodabeleza.shop/",
    "cidadeBase": "Curitiba",
    "estadoBase": "PR",
    "verificada": false,
    "destaque": false,
    "atende24h": false,
    "atendeEmergencia": false,
    "tipoServico": [
      "beleza"
    ],
    "servicosOferecidos": [],
    "bairrosAtendidos": [
      "sitio-cercado",
      "bairro-novo",
      "pinheirinho",
      "xaxim",
      "umbara",
      "ganchinho",
      "boqueirao"
    ],
    "cidadesAtendidas": [
      "Curitiba"
    ],
    "formasPagamento": [],
    "horarios": [],
    "avaliacoes": [],
    "notaMedia": 0,
    "totalAvaliacoes": 0,
    "faq": [
      {
        "pergunta": "Onde fica o Studio Império da Beleza?",
        "resposta": "Na Rua Tenente Arailton Vicente Alves, 32, no Sítio Cercado, em Curitiba. Confira a fachada e a rota no site oficial."
      },
      {
        "pergunta": "Como agendar tranças no Sítio Cercado?",
        "resposta": "Envie uma foto de referência pelo WhatsApp e indique o comprimento desejado. O Studio confirma valor, material e disponibilidade antes da visita ao salão."
      },
      {
        "pergunta": "Como consultar uma cor de cabelo para tranças ou aplique?",
        "resposta": "Envie pelo WhatsApp o nome do produto, o código da cor e a quantidade de pacotes. Confirme disponibilidade e horário antes de ir."
      }
    ]
  },
  {
    "slug": "cwb-grafica-rapida-tatuquara-plotagens-impressos",
    "nome": "Gráfica Rápida no Tatuquara: Plotagens e Impressos | CWB",
    "titleSeo": "Gráfica Rápida no Tatuquara: Plotagens e Impressos | CWB",
    "slogan": "Impressão digital e plotagem de veículos com produção no Tatuquara",
    "fotoCapa": "https://www.cwbcomunicacaovisual.com.br/assets/images/frota-entregas-plotagem.jpg",
    "fotos": [
      "https://www.cwbcomunicacaovisual.com.br/assets/images/frota-entregas-plotagem.jpg",
      "https://cwbgrafica.servicosnobairro.com.br/images/servicos/impressos.jpg"
    ],
    "descricao": "Plotagem de carros e frotas, cartões, panfletos, cardápios, etiquetas e banners no Tatuquara, em Curitiba.",
    "descricaoLonga": "A CWB Gráfica faz plotagem de carros, vans e frotas e produz impressos no Tatuquara, em Curitiba: cartões de visita, panfletos, cardápios, etiquetas, adesivos e banners. A produção é própria, na Rua Augusto Heyn, 135. Para cotar, envie as medidas, a quantidade e o prazo pelo WhatsApp (41) 99530-4757. Para plotagem, envie também as fotos do veículo.",
    "whatsapp": "5541995304757",
    "telefone": "(41) 99530-4757",
    "email": "contato@cwbgrafica.com.br",
    "endereco": "Rua Augusto Heyn, 135, Tatuquara, Curitiba - PR, CEP 81470-265",
    "cep": "81470-265",
    "site": "https://cwbgrafica.servicosnobairro.com.br/",
    "youtubeVideoId": "qIBatkqQIAI",
    "cidadeBase": "Curitiba",
    "estadoBase": "PR",
    "verificada": false,
    "destaque": false,
    "atende24h": false,
    "atendeEmergencia": false,
    "tipoServico": [
      "grafica"
    ],
    "servicosOferecidos": [],
    "bairrosAtendidos": [
      "tatuquara"
    ],
    "cidadesAtendidas": [
      "curitiba"
    ],
    "formasPagamento": [],
    "horarios": [],
    "avaliacoes": [],
    "notaMedia": 0,
    "totalAvaliacoes": 0,
    "faq": [
      {
        "pergunta": "Onde fica a CWB Gráfica no Tatuquara?",
        "resposta": "A loja e a produção ficam na Rua Augusto Heyn, 135, Tatuquara, Curitiba - PR, CEP 81470-265."
      },
      {
        "pergunta": "O que enviar para pedir orçamento?",
        "resposta": "Para impressos, informe tamanho, quantidade e acabamento. Para plotagem, envie fotos e modelo do veículo. Preço e prazo são confirmados pela equipe."
      }
    ]
  },
  {
    "slug": "salao-de-festas-em-colombo-colombo-festas",
    "nome": "Salão de festas em Colombo | Locação no Centro",
    "titleSeo": "Salão de festas em Colombo: locação no Centro",
    "slogan": "Salão para aniversários, festas em família e confraternizações",
    "logo": "https://www.colombofestaseeventos.shop/assets/logo-completa.svg",
    "fotoCapa": "https://www.colombofestaseeventos.shop/assets/salao.webp",
    "fotos": [
      "https://www.colombofestaseeventos.shop/assets/salao.webp",
      "https://www.colombofestaseeventos.shop/assets/playground.webp"
    ],
    "descricao": "Salão de festas em Colombo, no Centro, para até 100 pessoas sentadas, com estacionamento e consulta de disponibilidade pelo WhatsApp.",
    "descricaoLonga": "A Colombo Festas e Eventos aluga um espaço na Rua Venâncio Trevisan, 482B, para aniversários, reuniões de família e confraternizações. O local reúne salão principal, cozinha de apoio, área de jogos e playground. Ao pedir orçamento, informe a data, o tipo de evento e o total estimado de convidados. Combine alimentação, decoração e horários de montagem diretamente com a equipe.",
    "whatsapp": "5541999339996",
    "telefone": "(41) 99933-9996",
    "endereco": "Rua Venâncio Trevisan, 482B, Centro, Colombo–PR",
    "cep": "83414-020",
    "email": "colombofestaseeventos@gmail.com",
    "redesSociais": {
      "instagram": "https://www.instagram.com/colombo.festas.e.eventos/"
    },
    "site": "https://www.colombofestaseeventos.shop/",
    "youtubeVideoId": "8r_uFeE6CTk",
    "cidadeBase": "Colombo",
    "estadoBase": "PR",
    "verificada": false,
    "destaque": true,
    "atende24h": false,
    "atendeEmergencia": false,
    "tipoServico": [
      "eventos"
    ],
    "servicosOferecidos": [
      "locacao-salao-festas"
    ],
    "bairrosAtendidos": [],
    "cidadesAtendidas": [
      "colombo"
    ],
    "formasPagamento": [],
    "horarios": [
      {
        "dia": "Segunda a sexta",
        "abertura": "09:00",
        "fechamento": "17:00"
      },
      {
        "dia": "Sábado",
        "abertura": "09:00",
        "fechamento": "12:00"
      }
    ],
    "avaliacoes": [],
    "notaMedia": 0,
    "totalAvaliacoes": 0,
    "faq": [
      {
        "pergunta": "Como funciona a locação do salão de festas em Colombo?",
        "resposta": "A equipe consulta a data com base no tipo de festa e no número de convidados. Peça a proposta e confirme por escrito o que está incluído antes de reservar."
      },
      {
        "pergunta": "Há estacionamento e cozinha de apoio?",
        "resposta": "Sim, o espaço tem estacionamento e cozinha de apoio. Consulte a equipe para saber como usar a estrutura no seu evento."
      }
    ]
  },
  {
    "slug": "salao-de-festas-em-colombo",
    "nome": "Salão de festas em Colombo | Colombo Festas e Eventos",
    "titleSeo": "Salão de festas em Colombo | Colombo Festas e Eventos",
    "slogan": "Locação para festas infantis, aniversários e confraternizações no Centro",
    "logo": "https://colombofestas.site1.digital/assets/logo-completa.svg",
    "fotoCapa": "https://colombofestas.site1.digital/assets/salao.webp",
    "fotos": [
      "https://colombofestas.site1.digital/assets/salao.webp",
      "https://colombofestas.site1.digital/assets/playground.webp"
    ],
    "descricao": "Salão de festas em Colombo, no Centro, com playground interno e externo, salão para até 100 pessoas sentadas e estacionamento no local.",
    "descricaoLonga": "Procurando um salão de festas em Colombo, PR? O espaço fica no Centro e recebe aniversários infantis, festas em família e confraternizações. O salão principal acomoda até 100 pessoas sentadas. Há playground interno e externo, área de jogos, cozinha de apoio e estacionamento. Alimentação e decoração são combinadas separadamente. Informe a data, o tipo de festa e a estimativa de convidados para consultar disponibilidade e condições.",
    "whatsapp": "5541999339996",
    "telefone": "(41) 99933-9996",
    "endereco": "Rua Venâncio Trevisan, 482B, Centro, Colombo–PR",
    "cep": "83414-020",
    "email": "colombofestaseeventos@gmail.com",
    "redesSociais": {
      "instagram": "https://www.instagram.com/colombo.festas.e.eventos/"
    },
    "site": "https://colombofestas.site1.digital/",
    "youtubeVideoId": "8r_uFeE6CTk",
    "cidadeBase": "Colombo",
    "estadoBase": "PR",
    "verificada": false,
    "destaque": true,
    "atende24h": false,
    "atendeEmergencia": false,
    "tipoServico": [
      "eventos"
    ],
    "servicosOferecidos": [
      "locacao-salao-festas"
    ],
    "bairrosAtendidos": [],
    "cidadesAtendidas": [
      "colombo"
    ],
    "formasPagamento": [],
    "horarios": [
      {
        "dia": "Segunda a sexta",
        "abertura": "09:00",
        "fechamento": "17:00"
      },
      {
        "dia": "Sábado",
        "abertura": "09:00",
        "fechamento": "12:00"
      }
    ],
    "avaliacoes": [],
    "notaMedia": 0,
    "totalAvaliacoes": 0,
    "faq": [
      {
        "pergunta": "Onde fica o salão de festas em Colombo?",
        "resposta": "Na Rua Venâncio Trevisan, 482B, no Centro de Colombo, Paraná. O espaço tem estacionamento no local."
      },
      {
        "pergunta": "Quantas pessoas o salão recebe?",
        "resposta": "O salão principal acomoda até 100 pessoas sentadas. Fale com a equipe para definir a disposição do espaço conforme o tamanho da festa."
      },
      {
        "pergunta": "A locação inclui decoração e alimentação?",
        "resposta": "Decoração e alimentação são combinadas separadamente. Consulte a equipe para saber o que está incluído na locação."
      },
      {
        "pergunta": "Como consultar uma data para aniversário ou confraternização?",
        "resposta": "Informe a data desejada, o tipo de evento e o número estimado de convidados pelo WhatsApp (41) 99933-9996. A equipe confirma disponibilidade e condições antes da reserva."
      }
    ]
  },
  {
    "slug": "consorcio-curitiba-paulo-cesar",
    "nome": "Consórcio em Curitiba | Paulo César",
    "titleSeo": "Consórcio em Curitiba | Paulo César",
    "slogan": "Orientação sobre cotas de imóveis, veículos e cartas contempladas",
    "logo": "https://consorciocuritiba.site1.digital/app-192.png",
    "fotoCapa": "https://consorciocuritiba.site1.digital/carro-esportivo-640.webp",
    "fotos": [
      "https://consorciocuritiba.site1.digital/carro-esportivo-640.webp",
      "https://consorciocuritiba.site1.digital/img-campanha/imovel.webp"
    ],
    "descricao": "Consórcio em Curitiba para imóveis e veículos. Tire dúvidas sobre cotas, lances e cartas contempladas com Paulo César.",
    "descricaoLonga": "O site Consórcio Curitiba reúne orientações sobre consórcio para imóveis e veículos, além de um guia sobre cartas contempladas. Paulo César Vechieti atende dúvidas por WhatsApp e encaminha consultas conforme o bem e o orçamento. Peça informações sobre prazo, taxa de administração, reajustes, regras de lance e custo total antes de comparar propostas. Disponibilidade e condições devem ser confirmadas; não há garantia de data de contemplação.",
    "whatsapp": "5541984076240",
    "telefone": "(41) 98407-6240",
    "site": "https://consorciocuritiba.site1.digital/",
    "cidadeBase": "Curitiba",
    "estadoBase": "PR",
    "verificada": false,
    "destaque": true,
    "atende24h": false,
    "atendeEmergencia": false,
    "tipoServico": [
      "consorcios"
    ],
    "servicosOferecidos": [
      "consultoria-consorcio"
    ],
    "bairrosAtendidos": [],
    "cidadesAtendidas": [
      "curitiba"
    ],
    "formasPagamento": [],
    "horarios": [],
    "avaliacoes": [],
    "notaMedia": 0,
    "totalAvaliacoes": 0,
    "faq": [
      {
        "pergunta": "O que informar para pedir uma simulação de consórcio em Curitiba?",
        "resposta": "Informe o tipo de bem, a faixa de crédito desejada e quanto cabe no orçamento mensal. Confirme taxa de administração, prazo, reajustes e custo total na proposta."
      },
      {
        "pergunta": "É possível garantir a data de contemplação?",
        "resposta": "Não. A contemplação por sorteio ou lance depende das regras e condições do grupo. Desconfie de promessa de data garantida sem respaldo no contrato."
      },
      {
        "pergunta": "O que conferir antes de negociar uma carta contemplada?",
        "resposta": "Confirme a contemplação e o saldo da cota diretamente com a administradora. A transferência depende da aprovação e das regras dela."
      }
    ]
  },
  {
    "slug": "jaj-decoracoes-drywall-curitiba",
    "nome": "J A J Decorações | Drywall e gesso em Curitiba",
    "titleSeo": "J A J Decorações: drywall e gesso no Pinheirinho, Curitiba",
    "slogan": "Drywall, gesso e sancas de LED no Pinheirinho",
    "fotoCapa": "https://jajdecoracoes.com.br/assets/img/og-1200x630.png",
    "fotos": ["https://drywall.jajdecoracoes.com.br/img/og-1200x630.png"],
    "descricao": "Drywall, divisórias, gesso e iluminação embutida no Pinheirinho, Curitiba.",
    "descricaoLonga": "A J A J Decorações, no Pinheirinho, instala paredes e divisórias de drywall, forros de gesso, sancas com LED e isolamento acústico e térmico. O novo site especializado reúne guias de drywall, forro, isolamento termoacústico e instalações elétricas por localidade. A equipe também avalia fechamentos em Glasroc e placas cimentícias e projetos em Light Steel Frame. Para orçar, envie o bairro, as medidas aproximadas e fotos do ambiente, se tiver.",
    "whatsapp": "5541999678730",
    "telefone": "(41) 99967-8730",
    "email": "info@jajdecoracoes.com.br",
    "endereco": "Rua Abdias Galdino da Silva, 334 A, Pinheirinho, Curitiba - PR",
    "cep": "81825-236",
    "site": "https://jajdecoracoes.com.br/",
    "siteComplementar": { "url": "https://drywall.jajdecoracoes.com.br/", "label": "Novo site especializado em drywall e gesso da J A J Decorações" },
    "cidadeBase": "Curitiba",
    "estadoBase": "PR",
    "verificada": false,
    "destaque": false,
    "atende24h": false,
    "atendeEmergencia": false,
    "tipoServico": [
      "construcao"
    ],
    "servicosOferecidos": [],
    "bairrosAtendidos": [
      "pinheirinho"
    ],
    "cidadesAtendidas": [
      "curitiba"
    ],
    "formasPagamento": [],
    "horarios": [],
    "avaliacoes": [],
    "notaMedia": 0,
    "totalAvaliacoes": 0,
    "faq": [
      {
        "pergunta": "Como pedir um orçamento de drywall em Curitiba?",
        "resposta": "Envie pelo WhatsApp o bairro, o serviço desejado e as medidas aproximadas. Fotos do local ajudam a equipe a orientar os próximos passos."
      },
      {
        "pergunta": "Qual a diferença entre uma divisória de drywall e uma sanca?",
        "resposta": "A divisória separa ambientes; a sanca é um detalhe do forro que pode receber iluminação indireta. A equipe avalia cada solução conforme o espaço."
      }
    ]
  },
  {
    "slug": "academia-impacto-sitio-cercado-curitiba",
    "nome": "Academia Impacto",
    "titleSeo": "Academia Impacto: musculação e artes marciais no Sítio Cercado",
    "slogan": "Musculação, artes marciais e dança na Rua Marte",
    "logo": "https://academiaimpacto.shop/assets/img/logo.svg",
    "fotoCapa": "https://academiaimpacto.shop/assets/img/logo.svg",
    "fotos": [],
    "descricao": "Academia no Sítio Cercado, em Curitiba, com musculação, artes marciais e dança. Veja as modalidades e consulte os horários no site oficial.",
    "descricaoLonga": "Academia no Sítio Cercado, em Curitiba, com musculação, artes marciais e dança. Veja as modalidades e consulte os horários no site oficial. Musculação: Conheça a estrutura e confira como começar a treinar no Sítio Cercado. Artes marciais: Consulte as modalidades e os horários das turmas no site da academia. Dança: Veja as aulas oferecidas e consulte a equipe para escolher uma turma.",
    "whatsapp": "",
    "telefone": "",
    "endereco": "Rua Marte, 1196, Sítio Cercado, Curitiba - PR",
    "site": "https://academiaimpacto.shop/",
    "cidadeBase": "Curitiba",
    "estadoBase": "PR",
    "verificada": false,
    "destaque": false,
    "atende24h": false,
    "atendeEmergencia": false,
    "tipoServico": [
      "academias"
    ],
    "servicosOferecidos": [],
    "bairrosAtendidos": [
      "sitio-cercado"
    ],
    "cidadesAtendidas": [
      "curitiba"
    ],
    "formasPagamento": [],
    "horarios": [],
    "avaliacoes": [],
    "notaMedia": 0,
    "totalAvaliacoes": 0,
    "faq": [
      {
        "pergunta": "Onde fica a Academia Impacto no Sítio Cercado?",
        "resposta": "A unidade fica na Rua Marte, 1196, no Sítio Cercado, em Curitiba, perto do terminal do bairro."
      },
      {
        "pergunta": "Como consultar aulas e horários?",
        "resposta": "Acesse o site oficial, escolha a modalidade de interesse e confirme horários e disponibilidade com a equipe da academia."
      }
    ]
  },
  {
    "slug": "euroinox-cozinhas-industriais-curitiba",
    "nome": "Euroinox Cozinhas Industriais",
    "titleSeo": "Euroinox: cozinhas industriais e equipamentos em inox em Curitiba",
    "slogan": "Bancadas, coifas e tanques em inox sob medida",
    "logo": "https://euroinox.digital/assets/euroinox-compartilhar-v2.jpg",
    "fotoCapa": "https://euroinox.digital/assets/euroinox-compartilhar-v2.jpg",
    "fotos": [],
    "descricao": "Equipamentos em aço inox sob medida para cozinhas profissionais. Consulte mesas, coifas, tanques, prateleiras e carrinhos da Euroinox, no Pinheirinho.",
    "descricaoLonga": "Equipamentos em aço inox sob medida para cozinhas profissionais. Consulte mesas, coifas, tanques, prateleiras e carrinhos da Euroinox, no Pinheirinho. Mesas, bancadas e prateleiras em inox: Consulte opções sob medida para áreas de preparo, organização e apoio de cozinhas profissionais. Coifas e tanques para cozinhas industriais: Informe as medidas e a rotina de uso para a equipe avaliar a configuração da exaustão ou da área de lavagem. Carrinhos em aço inox: Consulte opções para movimentação e apoio de produção conforme o espaço e a operação.",
    "whatsapp": "5541988194446",
    "telefone": "(41) 98819-4446",
    "email": "info@euroinox.digital",
    "endereco": "Rua Maringá, 673, Pinheirinho, Curitiba - PR",
    "site": "https://euroinox.digital/",
    "cidadeBase": "Curitiba",
    "estadoBase": "PR",
    "verificada": false,
    "destaque": false,
    "atende24h": false,
    "atendeEmergencia": false,
    "tipoServico": [
      "cozinhas-industriais"
    ],
    "servicosOferecidos": [],
    "bairrosAtendidos": [
      "pinheirinho"
    ],
    "cidadesAtendidas": [
      "curitiba"
    ],
    "formasPagamento": [],
    "horarios": [
      {
        "dia": "Segunda",
        "abertura": "08:00",
        "fechamento": "17:45"
      },
      {
        "dia": "Terça",
        "abertura": "08:00",
        "fechamento": "17:45"
      },
      {
        "dia": "Quarta",
        "abertura": "08:00",
        "fechamento": "17:45"
      },
      {
        "dia": "Quinta",
        "abertura": "08:00",
        "fechamento": "17:45"
      },
      {
        "dia": "Sexta",
        "abertura": "08:00",
        "fechamento": "17:45"
      }
    ],
    "avaliacoes": [],
    "notaMedia": 0,
    "totalAvaliacoes": 0,
    "faq": [
      {
        "pergunta": "Como pedir orçamento de peças em inox sob medida?",
        "resposta": "Informe o tipo de peça, a finalidade, as medidas aproximadas e a cidade; fotos do local ajudam a avaliar o projeto."
      },
      {
        "pergunta": "Onde fica a Euroinox em Curitiba?",
        "resposta": "O endereço comercial informado no site oficial é Rua Maringá, 673, no Pinheirinho. Confirme antes de se deslocar."
      }
    ]
  },
  {
    "slug": "engtrax-vistorias-curitiba",
    "nome": "ENGTRAX Vistorias | Vistoria veicular e cautelar em Curitiba",
    "titleSeo": "ENGTRAX Vistorias: vistoria veicular e cautelar em Curitiba",
    "slogan": "Orientação para compra de veículos usados",
    "logo": "https://engtrax.com.br/media/engtrax.webp",
    "fotoCapa": "https://engtrax.com.br/media/engtrax-og-1200x630.jpg",
    "fotos": [],
    "descricao": "Consulte a ENGTRAX Vistorias em Curitiba para avaliação cautelar e orientação antes da compra de veículos usados. Atendimento e modalidade sob consulta.",
    "descricaoLonga": "A ENGTRAX Vistorias orienta compradores e proprietários de veículos em Curitiba sobre vistoria veicular e avaliação cautelar de carros usados. A análise particular pode ajudar a identificar indícios de danos estruturais, inconsistências e histórico do veículo. Informe o bairro, o modelo e o motivo da consulta para confirmar o tipo de vistoria e a disponibilidade. A vistoria cautelar particular não substitui os procedimentos oficiais exigidos pelo Detran-PR.",
    "whatsapp": "5541988740258",
    "telefone": "(41) 98874-0258",
    "email": "info@engtrax.com.br",
    "site": "https://engtrax.com.br/",
    "cidadeBase": "Curitiba",
    "estadoBase": "PR",
    "verificada": false,
    "destaque": false,
    "atende24h": false,
    "atendeEmergencia": false,
    "tipoServico": [
      "vistorias-veiculares"
    ],
    "servicosOferecidos": [],
    "bairrosAtendidos": [],
    "cidadesAtendidas": [
      "curitiba"
    ],
    "formasPagamento": [],
    "horarios": [],
    "avaliacoes": [],
    "notaMedia": 0,
    "totalAvaliacoes": 0,
    "faq": [
      {
        "pergunta": "Como agendar uma vistoria em Curitiba?",
        "resposta": "Fale com a ENGTRAX pelo WhatsApp (41) 98874-0258, informe o bairro e o motivo da vistoria. Confirme local, horário e disponibilidade diretamente com a equipe."
      },
      {
        "pergunta": "A vistoria cautelar particular substitui a vistoria exigida pelo Detran-PR?",
        "resposta": "Não. Para exigências oficiais, confirme com o Detran-PR o procedimento e o tipo de vistoria aceito."
      },
      {
        "pergunta": "A ENGTRAX atende outras cidades?",
        "resposta": "Consulte a equipe para confirmar cobertura e disponibilidade no endereço do veículo."
      }
    ]
  },
];

// Inject real companies into cache/search
function registerEmpresasReais() {
  for (const emp of empresasReais) {
    // Make findable by slug
    const key = `real-${emp.slug}`;
    if (!empresaCache.has(key)) {
      empresaCache.set(key, [emp]);
    }
    // Also inject into bairro caches so they appear in listings
    if (!isSegmentoHidraulico(emp)) continue;
    for (const bairroSlug of emp.bairrosAtendidos) {
      const existing = empresaCache.get(`bairro-${bairroSlug}`);
      if (existing && !existing.find(e => e.slug === emp.slug)) {
        existing.unshift(emp); // real company first
      }
    }
  }
}

// Auto-register on import
registerEmpresasReais();

// Keep exports compatible
export const empresas: Empresa[] = empresasReais;

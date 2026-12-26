export interface Bairro {
  slug: string;
  nome: string;
  regional: string;
  oficial: boolean;
  vizinhos: string[];
}

export interface CidadeRMC {
  slug: string;
  nome: string;
  distanciaKm: number;
  bairros?: string[];
}

export interface Servico {
  slug: string;
  nome: string;
  icone: string;
  categoria: 'desentupimento' | 'encanamento' | 'motofrete' | 'lavanderia' | 'refrigeracao' | 'construcao' | 'eventos' | 'consorcios';
  descricao: string;
  descricaoLonga?: string;
  precoMedio?: string;
}

export interface HorarioFuncionamento {
  dia: string;
  abertura: string;
  fechamento: string;
  fechado?: boolean;
}

export interface Avaliacao {
  id: string;
  nomeCliente: string;
  nota: number;
  data: string;
  servicoRealizado: string;
  texto: string;
  respostaEmpresa?: string;
}

export interface Empresa {
  slug: string;
  nome: string;
  logo?: string;
  fotoCapa?: string;
  fotos: string[];
  descricao: string;
  descricaoLonga: string;
  whatsapp: string;
  telefone: string;
  email?: string;
  cnpj?: string;
  endereco?: string;
  site?: string;
  siteComplementar?: { url: string; label: string };
  youtubeVideoId?: string;
  /** Vídeo hospedado (MP4) exibido no perfil quando não houver vídeo do YouTube. */
  videoUrl?: string;
  videoUrlAlternativo?: string;
  videoPoster?: string;
  /** Cidade/UF base da empresa, usada em SEO e breadcrumbs. */
  cidadeBase?: string;
  estadoBase?: string;
  googleMapsUrl?: string;
  anosExperiencia?: number;
  verificada: boolean;
  destaque: boolean;
  atende24h: boolean;
  atendeEmergencia: boolean;
  tipoServico: ('desentupimento' | 'encanamento' | 'motofrete' | 'lavanderia' | 'refrigeracao' | 'construcao' | 'madeireira' | 'assistencia-tecnica' | 'cozinhas-industriais' | 'grafica' | 'religiao' | 'beleza' | 'eventos' | 'consorcios' | 'academias' | 'vistorias-veiculares')[];
  servicosOferecidos: string[];
  bairrosAtendidos: string[];
  cidadesAtendidas: string[];
  formasPagamento: string[];
  horarios: HorarioFuncionamento[];
  avaliacoes: Avaliacao[];
  notaMedia: number;
  totalAvaliacoes: number;
  slogan?: string;
  titleSeo?: string;
  /** Campos legados presentes nos cadastros; ausência não implica valor padrão. */
  tituloSeo?: string;
  cep?: string;
  horario?: string;
  instagram?: string;
  razaoSocial?: string;
  marcasAtendidas?: string[];
  diferenciais?: string[];
  faq?: FAQItem[];
  produtos?: ProdutoItem[];
  redesSociais?: {
    instagram?: string;
    facebook?: string;
    youtube?: string;
    tiktok?: string;
    googleMeuNegocio?: string;
  };
}

export interface ProdutoItem {
  id?: string;
  nome: string;
  descricao: string;
  imagem: string;
  alt: string;
  preco?: string;
}

export interface FAQItem {
  pergunta: string;
  resposta: string;
}

export interface FAQCategoria {
  slug: string;
  nome: string;
  icone: string;
  perguntas: FAQItem[];
}

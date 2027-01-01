import { todosBairros } from './bairros';
import { fichasBairrosRMC } from './bairros-rmc';
import { cidadesRMC } from './cidades-rmc';
import { servicos } from './servicos';
import { landingPages } from './landing-pages';
import { empresas } from './empresas';
import { blogArtigos, blogCategorias } from './blog';
import { locaisInspecao } from './camera-inspecao';
import { hubsCuritiba } from './hubs-curitiba';

export const BASE_URL = 'https://www.servicosnobairro.com.br';

export interface SitemapEntry {
  path: string;
  changefreq?: 'always' | 'hourly' | 'daily' | 'weekly' | 'monthly' | 'yearly' | 'never';
  priority?: string;
  lastmod?: string;
}

/**
 * Última atualização das páginas trabalhadas na rotina de SEO (2026-12-05, 2026-12-07, 2026-12-09, 2026-12-11, 2026-12-14, 2026-12-16, 2026-12-18, 2026-12-21, 2026-12-23, 2026-12-25, 2026-12-28 e 2026-12-30).
 * O gerador emite <lastmod> só para os caminhos listados aqui.
 */
export const sitemapLastmod: Record<string, string> = {
  '/empresa/jaj-decoracoes-drywall-curitiba': '2026-12-26',
  '/empresa/engtrax-vistorias-curitiba': '2026-12-26',
  '/blog': '2026-12-30',
  '/blog/categoria/desentupimento': '2027-01-01',
  '/blog/categoria/encanamento': '2027-01-01',
  '/blog/categoria/manutencao-preventiva': '2027-01-01',
  '/blog/quanto-custa-desentupimento-curitiba': '2026-12-28',
  '/blog/como-desentupir-vaso-sanitario': '2026-12-28',
  '/blog/esgoto-voltando-pelo-ralo': '2026-12-28',
  '/blog/como-encontrar-vazamento-de-agua': '2026-12-28',
  '/blog/limpeza-caixa-de-gordura': '2026-12-28',
  '/blog/quando-trocar-tubulacao-antiga': '2026-12-30',
  '/blog/manutencao-preventiva-predial-hidraulica': '2026-12-30',
  '/blog/como-funciona-camera-de-inspecao-de-esgoto': '2026-12-30',
  '/blog/video-inspecao-ou-hidrojateamento': '2026-12-30',
  '/': '2026-12-05',
  '/servicos/desentupimento-vaso-sanitario': '2026-12-05',
  '/servicos/camera-inspecao-esgoto': '2026-12-05',
  '/servicos/desentupimento-esgoto-residencial': '2026-12-07',
  '/servicos/desentupimento-esgoto-comercial': '2026-12-07',
  '/servicos/limpa-fossa': '2026-12-07',
  '/servicos/guia-limpa-fossa': '2026-12-07',
  '/curitiba': '2026-12-09',
  '/curitiba/centro': '2026-12-09',
  '/curitiba/batel': '2026-12-09',
  '/curitiba/agua-verde': '2026-12-09',
  '/curitiba/portao': '2026-12-09',
  '/curitiba/pinheirinho': '2026-12-09',
  '/curitiba/boqueirao': '2026-12-09',
  '/curitiba/cajuru': '2026-12-09',
  '/curitiba/sitio-cercado': '2026-12-09',
  '/curitiba/santa-felicidade': '2026-12-09',
  '/curitiba/cidade-industrial': '2026-12-09',
  '/rmc/sao-jose-dos-pinhais': '2026-12-11',
  '/rmc/pinhais': '2026-12-11',
  '/rmc/colombo': '2026-12-11',
  '/categorias/mudancas/curitiba': '2026-12-14',
  '/categorias/transportes/curitiba': '2026-12-14',
  '/categorias/entregas/curitiba': '2026-12-14',
  '/rmc/araucaria': '2026-12-16',
  '/rmc/fazenda-rio-grande': '2026-12-16',
  '/rmc/almirante-tamandare': '2026-12-16',
  '/rmc/campo-largo': '2026-12-16',
  '/rmc/piraquara': '2026-12-16',
  '/rmc/campo-magro': '2026-12-18',
  '/rmc/quatro-barras': '2026-12-18',
  '/rmc/campina-grande-do-sul': '2026-12-18',
  '/rmc/mandirituba': '2026-12-18',
  '/rmc/itaperucu': '2026-12-21',
  '/rmc/contenda': '2026-12-21',
  '/rmc/balsa-nova': '2026-12-21',
  '/rmc/bocaiuva-do-sul': '2026-12-21',
  '/rmc/rio-branco-do-sul': '2026-12-21',
  '/rmc/tijucas-do-sul': '2026-12-23',
  '/rmc/agudos-do-sul': '2026-12-23',
  '/rmc/quitandinha': '2026-12-23',
  '/rmc/lapa': '2026-12-23',
  '/rmc/adrianopolis': '2026-12-23',
  '/rmc/pien': '2026-12-25',
  '/rmc/campo-do-tenente': '2026-12-25',
  '/rmc/cerro-azul': '2026-12-25',
  '/rmc/tunas-do-parana': '2026-12-25',
  '/rmc/doutor-ulysses': '2026-12-25',
};

/**
 * Páginas estáticas indexáveis (exclui /busca, aliases e redirects).
 */
export const staticIndexablePages: SitemapEntry[] = [
  { path: '/', changefreq: 'daily', priority: '1.0' },
  { path: '/curitiba', changefreq: 'weekly', priority: '0.9' },
  { path: '/faq', changefreq: 'weekly', priority: '0.7' },
  { path: '/quem-somos', changefreq: 'monthly', priority: '0.6' },
  { path: '/como-funciona', changefreq: 'monthly', priority: '0.6' },
  { path: '/como-selecionamos-profissionais', changefreq: 'monthly', priority: '0.6' },
  { path: '/politica-editorial', changefreq: 'yearly', priority: '0.4' },
  { path: '/contato', changefreq: 'monthly', priority: '0.5' },
  { path: '/cadastrar-empresa', changefreq: 'monthly', priority: '0.5' },
  { path: '/anuncie-aqui', changefreq: 'monthly', priority: '0.6' },
  { path: '/servicos/guia-limpa-fossa', changefreq: 'monthly', priority: '0.8' },
  { path: '/servicos/camera-inspecao-esgoto-curitiba', changefreq: 'weekly', priority: '0.9' },
  { path: '/servicos/conserto-cervejeira-navegantes', changefreq: 'weekly', priority: '0.9' },
  { path: '/blog', changefreq: 'weekly', priority: '0.8' },
  { path: '/privacidade', changefreq: 'yearly', priority: '0.3' },
  { path: '/termos', changefreq: 'yearly', priority: '0.3' },
];

/**
 * Grupos canônicos de sitemap, derivados do conteúdo publicado.
 */
export const sitemapGrupos: Record<string, SitemapEntry[]> = {
  // Páginas institucionais, hubs e conteúdo editorial
  'sitemap-pages.xml': [
    ...staticIndexablePages,
    ...blogCategorias.map((c) => ({ path: `/blog/categoria/${c.slug}`, changefreq: 'weekly' as const, priority: '0.6' })),
    ...blogArtigos.map((a) => ({ path: `/blog/${a.slug}`, changefreq: 'monthly' as const, priority: '0.8' })),
  ],
  // Categorias e serviços (+ landing pages editoriais canônicas)
  'sitemap-categories.xml': [
    ...hubsCuritiba.map((hub) => ({ path: hub.path, changefreq: 'monthly' as const, priority: '0.8' })),
    ...servicos.map((s) => ({ path: `/servicos/${s.slug}`, changefreq: 'weekly' as const, priority: '0.7' })),
    ...landingPages
      .filter((pg) => !pg.canonical || pg.canonical === pg.route)
      .map((pg) => ({ path: pg.route, changefreq: 'weekly' as const, priority: '0.9' })),
  ],
  // Cidades e bairros
  'sitemap-cities.xml': [
    ...fichasBairrosRMC.map(b => ({ path: `/rmc/${b.cidade}/${b.slug}`, changefreq: 'monthly' as const, priority: '0.7' })),
    ...todosBairros.map((b) => ({
      path: `/curitiba/${b.slug}`,
      changefreq: 'weekly' as const,
      priority: b.oficial ? '0.8' : '0.6',
    })),
    ...cidadesRMC.map((c) => ({ path: `/rmc/${c.slug}`, changefreq: 'weekly' as const, priority: '0.7' })),
    ...locaisInspecao
      .filter((l) => l.slug !== 'curitiba')
      .map((l) => ({ path: `/camera-inspecao-esgoto/${l.slug}`, changefreq: 'monthly' as const, priority: '0.7' })),
  ],
  // Perfis de empresa
  'sitemap-businesses.xml': [
    ...empresas.map((e) => ({ path: `/empresa/${e.slug}`, changefreq: 'weekly' as const, priority: '0.6' })),
  ],
};

/**
 * Fonte única de verdade para sitemap e pré-renderização estática (SSG).
 * Retorna as URLs indexáveis sem duplicatas.
 */
export function getIndexableRoutes(): string[] {
  const seen = new Set<string>();
  const routes: string[] = [];
  for (const list of Object.values(sitemapGrupos)) {
    for (const item of list) {
      if (!seen.has(item.path)) {
        seen.add(item.path);
        routes.push(item.path);
      }
    }
  }
  return routes;
}

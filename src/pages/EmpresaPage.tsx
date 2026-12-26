import { useParams, Link } from 'react-router-dom';
import { empresas, getEmpresaBySlug } from '@/data/empresas';
import { getEmpresasRelacionadas } from '@/lib/empresas-relacionadas';
import { getCoordenadasBairro } from '@/data/empresas';
import { servicos } from '@/data/servicos';
import { RatingStars } from '@/components/RatingStars';
import { WhatsAppButton } from '@/components/WhatsAppButton';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { CompanyCard } from '@/components/CompanyCard';
import { ShieldCheck, Clock, Zap, Phone, MapPin, CreditCard, Star, Wrench, Mail, AlertTriangle, MessageCircle, Send } from 'lucide-react';
import { ServiceIcon } from '@/components/ServiceIcon';
import { useState, useMemo } from 'react';
import { useSEO, buildLocalBusinessSchema, buildBreadcrumbSchema, buildFAQSchema } from '@/hooks/useSEO';

interface EmpresaPageProps {
  slugOverride?: string;
}

const EmpresaPage = ({ slugOverride }: EmpresaPageProps = {}) => {
  const { slug: paramSlug } = useParams<{ slug: string }>();
  const pathnameSlug = typeof window !== 'undefined' ? window.location.pathname.replace(/^\//, '').split('/')[0] : '';
  const slug = slugOverride || paramSlug || pathnameSlug;
  const empresa = getEmpresaBySlug(slug || '');
  const isInovata = empresa?.slug === 'lavanderia-inovata-osasco';
  const isSoares = empresa?.slug === 'toldos-soares-curitiba';
  const isEngeum = empresa?.slug === 'engeum-engenharia';
  const isRoofingListing = empresa?.slug === 'alpha-telhados-curitiba' || empresa?.slug === 'acquatec-calhas-telhados-curitiba';
  const isGrafica = empresa?.slug === 'grafica-no-tatuquara-curitiba-canecas' || empresa?.slug === 'impressos-e-grafica-no-tatuquara';
  const isCwbGrafica = empresa?.slug === 'cwb-grafica-rapida-tatuquara-plotagens-impressos';
  const isCentroLondrina = empresa?.slug === 'centro-sagrado-londrina';
  const isBeautyStore = empresa?.tipoServico.includes('beleza') ?? false;
  const isFestas = empresa?.slug === 'salao-de-festas-em-colombo' || empresa?.slug === 'salao-de-festas-em-colombo-colombo-festas';
  const isConsorcio = empresa?.slug === 'consorcio-curitiba-paulo-cesar';
  const isNewProfile = isFestas || isConsorcio;
  const isEngtrax = empresa?.slug === 'engtrax-vistorias-curitiba';
  const isJaj = empresa?.slug === 'jaj-decoracoes-drywall-curitiba';
  const isNewDirectoryProfile = empresa?.slug === 'academia-impacto-sitio-cercado-curitiba' || empresa?.slug === 'euroinox-cozinhas-industriais-curitiba' || isEngtrax || isJaj;
  const isInformationalListing = isNewDirectoryProfile || isNewProfile || isEngeum || isRoofingListing || isGrafica || isCwbGrafica || isCentroLondrina || isBeautyStore;
  const [formData, setFormData] = useState({ nome: '', telefone: '', problema: '', bairro: '', descricao: '', urgencia: 'normal' });

  const bairroSlug = empresa?.bairrosAtendidos[0] || 'centro';
  const coords = getCoordenadasBairro(bairroSlug);
  const bairroNome = (isBeautyStore || empresa?.tipoServico.includes('academias')) ? 'Sítio Cercado' : isCentroLondrina ? 'Londrina' : bairroSlug.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
  const cidadeBase = empresa?.cidadeBase || 'Curitiba';
  const estadoBase = empresa?.estadoBase || 'PR';
  const buscaCidade = `/busca?local=${encodeURIComponent(cidadeBase)}`;

  const similares = useMemo(() => empresa ? getEmpresasRelacionadas(empresa, empresas) : [], [empresa]);
  const youtubeVideoId = empresa?.youtubeVideoId?.trim();
  const youtubeUrl = youtubeVideoId && /^[A-Za-z0-9_-]{11}$/.test(youtubeVideoId)
    ? `https://www.youtube.com/watch?v=${youtubeVideoId}`
    : undefined;

  const servicosDetalhes = useMemo(() => {
    if (!empresa) return [];
    return empresa.servicosOferecidos.map(s => servicos.find(sv => sv.slug === s)).filter(Boolean) as { nome: string; precoMedio?: string }[];
  }, [empresa]);

  useSEO({
    title: empresa ? (empresa.titleSeo || `${empresa.nome} — ${cidadeBase}/${estadoBase}`).slice(0, 95) : 'Empresa não encontrada',
    description: isInformationalListing ? empresa!.descricao : empresa ? `${empresa.descricao} Atendimento ${empresa.atende24h ? '24h' : 'rápido'} em ${cidadeBase}/${estadoBase}. Nota ${empresa.notaMedia}/5 com ${empresa.totalAvaliacoes} avaliações. Orçamento grátis via WhatsApp.` : '',
    canonical: empresa ? `/empresa/${empresa.slug}` : undefined,
    ogImage: (isNewProfile || isNewDirectoryProfile) ? empresa?.fotoCapa : undefined,
    type: empresa ? 'business.business' : 'website',
    geoPosition: coords,
    // Inovata não tem coordenadas próprias: não publique o fallback de Curitiba.
    omitGeo: isInformationalListing || isInovata,
    geoPlacename: `${cidadeBase}, ${estadoBase}`,
    jsonLd: empresa ? [
      { ...buildLocalBusinessSchema(empresa, coords, bairroNome, servicosDetalhes), ...((isInformationalListing || isInovata) ? { geo: undefined } : {}), ...(isInformationalListing ? { paymentAccepted: undefined } : {}) },
      buildBreadcrumbSchema([
        { name: 'Início', url: '/' },
        { name: 'Buscar empresas', url: '/busca' },
        { name: cidadeBase, url: isInovata ? buscaCidade : '/busca' },
        { name: empresa.nome, url: `/empresa/${empresa.slug}` },
      ]),
      buildFAQSchema(
        empresa.faq && empresa.faq.length > 0
          ? empresa.faq
          : [
              {
                pergunta: `Como entrar em contato com a ${empresa.nome}?`,
                resposta: `Pelo WhatsApp ou telefone ${empresa.telefone}${empresa.email ? `, ou pelo e-mail ${empresa.email}` : ''}. O contato é feito diretamente com a empresa: o Serviços no Bairro é um diretório e não executa o serviço.`,
              },
              {
                pergunta: `Quais regiões a ${empresa.nome} atende?`,
                resposta: `A empresa informa atender ${cidadeBase}/${estadoBase}${empresa.cidadesAtendidas.length > 1 ? ` e outras ${empresa.cidadesAtendidas.length - 1} localidades da região` : ''}. Confirme a disponibilidade para o seu endereço antes de agendar.`,
              },
              {
                pergunta: `A ${empresa.nome} atende 24 horas?`,
                resposta: empresa.atende24h
                  ? `A empresa informa atendimento 24 horas, inclusive fins de semana e feriados, conforme disponibilidade.`
                  : `A empresa atende nos horários publicados neste perfil. Consulte disponibilidade para urgências pelo telefone ${empresa.telefone}.`,
              },
            ]
      ),
    ] : undefined,
  });

  if (!empresa) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <h1 className="text-2xl font-bold mb-4">Empresa não encontrada</h1>
        <p className="text-muted-foreground mb-4">A empresa que você procura não está cadastrada ou o link pode estar incorreto.</p>
        <Link to="/busca" className="text-primary hover:underline font-bold">Buscar empresas →</Link>
      </div>
    );
  }

  const handleWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!empresa.whatsapp) return;
    const msg = `Olá! Vi o cadastro da ${empresa.nome} no Serviços no Bairro.\n\nPreciso de: ${formData.problema || (isEngeum ? 'projeto de engenharia e construção a seco' : isRoofingListing ? 'serviço de calhas, telhado ou cobertura' : 'serviço de desentupimento/encanamento')}\nBairro: ${formData.bairro}\nMeu nome: ${formData.nome}\n${formData.descricao ? `Descrição: ${formData.descricao}` : ''}\nUrgência: ${formData.urgencia}\n[via formulário perfil - servicosnobairro.com.br]`;
    window.open(`https://wa.me/${empresa.whatsapp}?text=${encodeURIComponent(isEngeum ? "Olá! Vi o anúncio da Engeum Engenharia pela Suprema Mídia e gostaria de solicitar um orçamento." + '\n\n' + msg.split('\n\n')[1].split('\n[via ')[0] : msg)}`, '_blank');
  };

  const servicosComDetalhes = empresa.servicosOferecidos.map(slug => servicos.find(s => s.slug === slug)).filter(Boolean);

  return (
    <div className={isSoares ? "min-h-screen bg-slate-50" : "min-h-screen"}>
      {/* Breadcrumb */}
      <div className="bg-muted border-b">
        <div className="container mx-auto px-4 py-3 text-sm text-muted-foreground">
          <Link to="/" className="hover:text-primary">Início</Link>
          <span className="mx-2">›</span>
          <Link to={buscaCidade} className="hover:text-primary">{cidadeBase}</Link>
          <span className="mx-2">›</span>
          <span className="text-foreground font-medium">{empresa.nome}</span>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main */}
          <div className="lg:col-span-2 space-y-8">
            {/* Header */}
            {isSoares ? (
              <section aria-labelledby="soares-profile-title" className="relative isolate overflow-hidden rounded-3xl border border-slate-700 bg-slate-950 p-5 text-white shadow-lg sm:p-8">
                <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-amber-300 via-orange-400 to-red-600" />
                <div className="relative grid gap-5 sm:grid-cols-[minmax(0,1fr)_12rem] sm:items-start">
                  <div className="order-2 min-w-0 sm:order-1">
                    <p className="mb-3 inline-flex flex-wrap items-center gap-1.5 text-sm font-bold text-amber-300">
                      <MapPin aria-hidden="true" className="h-4 w-4" /> Sítio Cercado · Curitiba/PR
                    </p>
                    <h1 id="soares-profile-title" className="text-3xl font-black leading-tight sm:text-4xl">{empresa.nome}</h1>
                    <p className="mt-2 text-lg font-bold leading-snug text-slate-100">Toldos e coberturas sob medida</p>
                    <p className="mt-3 max-w-prose leading-relaxed text-slate-200">{empresa.descricao}</p>
                    {empresa.verificada && (
                      <p className="mt-3 inline-flex items-center gap-1.5 text-sm font-bold text-emerald-300">
                        <ShieldCheck aria-hidden="true" className="h-4 w-4" /> Perfil verificado
                      </p>
                    )}
                  </div>
                  <div className="order-1 flex w-full max-w-64 items-center justify-center rounded-2xl border border-slate-700 bg-slate-900 p-3 sm:order-2">
                    {empresa.logo && (
                      <img src={empresa.logo} width="988" height="440" alt="Logotipo da Toldos Soares" className="h-auto w-full object-contain" />
                    )}
                  </div>
                </div>
                <div className="mt-6 grid gap-2 border-t border-slate-700 pt-5 sm:flex sm:flex-wrap">
                  <WhatsAppButton
                    whatsapp={empresa.whatsapp}
                    mensagem={isEngeum ? "Olá! Vi o anúncio da Engeum Engenharia pela Suprema Mídia e gostaria de solicitar um orçamento." : isBeautyStore ? 'Olá! Vi o perfil da Império da Beleza no Serviços no Bairro e gostaria de saber os horários para fazer tranças no Sítio Cercado.' : `Olá! Vi o perfil da ${empresa.nome} no Serviços no Bairro e gostaria de solicitar um orçamento. [via perfil - servicosnobairro.com.br]`}
                    size="lg"
                    className="justify-center focus-visible:ring-2 focus-visible:ring-amber-300 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
                    label="Solicitar orçamento"
                  />
                  <a href={`tel:${empresa.telefone.replace(/\D/g, '')}`} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-slate-500 px-4 font-bold text-white transition-colors hover:bg-slate-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300">
                    <Phone aria-hidden="true" className="h-5 w-5" /> Ligar para a empresa
                  </a>
                  {empresa.email && (
                    <a href={`mailto:${empresa.email}`} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-slate-500 px-4 font-bold text-white transition-colors hover:bg-slate-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300">
                      <Mail aria-hidden="true" className="h-5 w-5" /> E-mail
                    </a>
                  )}
                </div>
              </section>
            ) : (
            <div>
              <div className="flex items-start gap-4">
                <div className="w-20 h-20 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0 overflow-hidden">
                  {empresa.logo ? (
                    <img src={empresa.logo} alt={empresa.nome} className={isRoofingListing ? "w-full h-full object-contain p-1 bg-white" : "w-full h-full object-cover"} />
                  ) : (
                    <span className="text-3xl font-black text-primary">{empresa.nome.charAt(0)}</span>
                  )}
                </div>
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <h1 className="text-2xl md:text-3xl font-black">{empresa.nome}</h1>
                    {empresa.verificada && (
                      <Badge variant="outline" className="text-accent border-accent gap-1">
                        <ShieldCheck className="h-3.5 w-3.5" /> Verificado
                      </Badge>
                    )}
                  </div>
                  {empresa.slogan && (
                    <p className="text-sm font-medium text-muted-foreground mt-0.5">{empresa.slogan}</p>
                  )}
                  {!isRoofingListing && !isBeautyStore && !isNewDirectoryProfile && <div className="mt-1">
                    <RatingStars nota={empresa.notaMedia} total={empresa.totalAvaliacoes} />
                  </div>}
                  <div className="flex flex-wrap gap-2 mt-2">
                    {empresa.atende24h && <Badge className="bg-primary text-primary-foreground"><Clock className="h-3 w-3 mr-1" /> 24H</Badge>}
                    {empresa.atendeEmergencia && <Badge className="bg-destructive text-destructive-foreground"><Zap className="h-3 w-3 mr-1" /> Emergência</Badge>}
                    {empresa.tipoServico.map(t => (
                      <Badge key={t} variant="secondary">
                        {t === 'desentupimento'
                          ? 'Desentupimento'
                          : t === 'motofrete'
                          ? 'Motofrete e entregas'
                          : t === 'lavanderia'
                          ? 'Lavanderia e passadoria'
                          : t === 'refrigeracao'
                          ? 'Refrigeração e assistência técnica'
                          : t === 'religiao' && isCentroLondrina
                          ? 'Tarô, Búzios e orientação espiritual'
                          : t === 'beleza'
                          ? 'Beleza e cosméticos'
                          : t === 'eventos'
                          ? 'Salão de festas'
                          : t === 'consorcios'
                          ? 'Consórcios'
                          : t === 'academias'
                          ? 'Academias e atividades físicas'
                          : t === 'vistorias-veiculares'
                          ? 'Vistorias veiculares e cautelares'
                          : t === 'cozinhas-industriais'
                          ? 'Cozinhas industriais'
                          : t === 'grafica'
                          ? 'Gráfica e personalizados'
                          : t === 'madeireira' || t === 'construcao'
                          ? (isEngeum ? 'Engenharia e construção a seco' : isRoofingListing ? 'Calhas, telhados e coberturas' : 'Construção & Madeireira')
                          : 'Encanamento'}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 mt-4">
                {empresa.whatsapp && (
                <WhatsAppButton
                  whatsapp={empresa.whatsapp}
                  mensagem={isEngeum ? "Olá! Vi o anúncio da Engeum Engenharia pela Suprema Mídia e gostaria de solicitar um orçamento." : isBeautyStore ? 'Olá! Vi o perfil da Império da Beleza no Serviços no Bairro e gostaria de saber os horários para fazer tranças no Sítio Cercado.' : `Olá! Vi o perfil da ${empresa.nome} no Serviços no Bairro e gostaria de solicitar um orçamento. [via perfil - servicosnobairro.com.br]`}
                  size="lg"
                  label="CHAMAR NO WHATSAPP"
                />
                )}
                {empresa.telefone && (
                <a
                  href={`tel:${empresa.telefone.replace(/\D/g, '')}`}
                  className="inline-flex items-center gap-2 h-12 px-6 rounded-lg border-2 border-destructive text-destructive font-bold hover:bg-destructive hover:text-destructive-foreground transition-colors"
                >
                  <Phone className="h-5 w-5" /> {empresa.atendeEmergencia ? <><AlertTriangle className="h-4 w-4" /> LIGAR EMERGÊNCIA</> : "LIGAR PARA A EMPRESA"}
                </a>
                )}
                {isNewProfile && empresa.site && (
                  <a href={empresa.site} className="inline-flex items-center gap-2 min-h-12 px-5 rounded-lg bg-primary text-primary-foreground font-bold hover:opacity-90">{isFestas ? 'Ver o salão e consultar data' : 'Visitar o site do Paulo César'}</a>
                )}
                {isNewDirectoryProfile && empresa.site && (
                  <a href={empresa.site} className="inline-flex items-center gap-2 min-h-12 px-5 rounded-lg bg-primary text-primary-foreground font-bold hover:opacity-90">Visitar site oficial</a>
                )}
                {empresa.siteComplementar && (
                  <a href={empresa.siteComplementar.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 min-h-12 px-5 rounded-lg border-2 border-primary text-primary font-bold hover:bg-muted">{empresa.siteComplementar.label}</a>
                )}
                {isEngeum && empresa.site && (
                  <a href={empresa.site} className="inline-flex items-center gap-2 h-12 px-6 rounded-lg bg-primary text-primary-foreground font-bold hover:opacity-90">SITE OFICIAL DA ENGEUM</a>
                )}
                {empresa.email && (
                  <a
                    href={`mailto:${empresa.email}`}
                    className="inline-flex items-center gap-2 h-12 px-6 rounded-lg border-2 border-primary text-primary font-bold hover:bg-primary hover:text-primary-foreground transition-colors"
                  >
                    <Mail className="h-5 w-5" /> EMAIL
                  </a>
                )}
              </div>
            </div>

            )}

            {isBeautyStore && empresa.fotoCapa && (
              <figure className="overflow-hidden rounded-xl border bg-card">
                <img src={empresa.fotoCapa} alt="Fachada da Império da Beleza no Sítio Cercado, com letreiro escuro e logomarca dourada" width={1599} height={899} loading="lazy" decoding="async" className="h-auto w-full" />
                <figcaption className="px-4 py-3 text-sm text-muted-foreground">Fachada da loja na Rua Tenente Arailton Vicente Alves, 32.</figcaption>
              </figure>
            )}

            {isNewProfile && empresa.fotos.length > 0 && (
              <section aria-labelledby="fotos-do-perfil" className="rounded-xl border bg-card p-5">
                <h2 id="fotos-do-perfil" className="mb-4 text-xl font-bold">{isFestas ? 'Conheça o espaço' : 'Imóveis e veículos'}</h2>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {empresa.fotos.map((src, index) => {
                    const legenda = (isFestas ? ['Salão principal da Colombo Festas', 'Playground interno do espaço'] : ['Veículo ilustrativo', 'Imóvel ilustrativo'])[index];
                    return <figure key={src} className="rounded-lg border overflow-hidden"><img src={src} alt={legenda} className="aspect-[4/3] w-full object-contain bg-muted" loading="lazy" decoding="async" /><figcaption className="px-3 py-2 text-sm">{legenda}</figcaption></figure>;
                  })}
                </div>
              </section>
            )}

            {isCwbGrafica && empresa.fotos.length > 0 && (
              <section aria-labelledby="cwb-galeria" className="rounded-xl border bg-card p-5">
                <h2 id="cwb-galeria" className="mb-4 text-xl font-bold">Fotos de plotagens e impressos</h2>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {empresa.fotos.map((src, index) => {
                    const legenda = index === 0 ? 'Plotagem de veículo de entrega no portfólio da CWB' : 'Cartões de visita e materiais impressos apresentados pela CWB';
                    return (
                      <figure key={src} className="overflow-hidden rounded-lg border">
                        <a href={src} target="_blank" rel="noopener noreferrer" aria-label={`Ampliar foto: ${legenda}`}>
                          <img src={src} alt={legenda} className="aspect-[4/3] w-full bg-muted object-contain" loading="lazy" decoding="async" />
                        </a>
                        <figcaption className="px-3 py-2 text-sm text-muted-foreground">{legenda}</figcaption>
                      </figure>
                    );
                  })}
                </div>
              </section>
            )}

            {/* Vídeo institucional (MP4) */}
            {!empresa.youtubeVideoId && empresa.videoUrl && (
              <Card className="border-secondary border-2 overflow-hidden">
                <CardContent className="p-0">
                  <video
                    className="w-full aspect-video bg-muted object-cover"
                    controls
                    preload="metadata"
                    playsInline
                    poster={empresa.videoPoster}
                    aria-label={`Vídeo institucional da ${empresa.nome}`}
                  >
                    <source src={empresa.videoUrl} type="video/mp4" />
                    {empresa.videoUrlAlternativo && <source src={empresa.videoUrlAlternativo} type="video/mp4" />}
                    Seu navegador não suporta a reprodução de vídeo.
                  </video>
                  <div className="p-5 bg-gradient-to-r from-secondary/10 to-primary/10">
                    <h2 className="text-lg font-black mb-2">Conheça o trabalho da {empresa.nome}</h2>
                    <p className="text-sm text-muted-foreground mb-3">{empresa.descricao}</p>
                    <div className="flex flex-wrap gap-2">
                      <a
                        href={`tel:${empresa.telefone.replace(/\D/g, '')}`}
                        className="inline-flex items-center gap-2 h-11 px-6 rounded-lg bg-destructive text-destructive-foreground font-bold hover:bg-destructive/90 transition-colors"
                      >
                        <Phone className="h-5 w-5" /> LIGAR {empresa.telefone}
                      </a>
                      <WhatsAppButton
                        whatsapp={empresa.whatsapp}
                        mensagem={`Olá! Gostaria de solicitar assistência técnica em refrigeração. [via vídeo - servicosnobairro.com.br]`}
                        size="lg"
                        label={`WHATSAPP ${empresa.telefone}`}
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* YouTube Video CTA */}
            {youtubeUrl && (
              <Card className="border-secondary border-2 overflow-hidden">
                <CardContent className="p-0">
                  <div className="p-5 bg-gradient-to-r from-secondary/10 to-primary/10">
                    <h2 className="text-lg font-black mb-2">Vídeo da {empresa.nome}</h2>
                    <p className="text-sm text-muted-foreground mb-3">Consulte o vídeo indicado no cadastro da empresa. A reprodução acontece no YouTube, em uma nova aba.</p>
                    <a href={youtubeUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center min-h-11 text-sm font-semibold text-primary underline underline-offset-4 mb-3">Abrir vídeo no YouTube <span className="sr-only">(abre em nova aba)</span></a>
                    <div className="flex flex-wrap gap-2">
                      <a
                        href={`tel:${empresa.telefone.replace(/\D/g, '')}`}
                        className="inline-flex items-center gap-2 h-11 px-6 rounded-lg bg-destructive text-destructive-foreground font-bold hover:bg-destructive/90 transition-colors"
                      >
                        <Phone className="h-5 w-5" /> LIGUE AGORA {empresa.telefone}
                      </a>
                      <WhatsAppButton
                        whatsapp={empresa.whatsapp}
                        mensagem={`Olá! Vi o vídeo da ${empresa.nome} e quero solicitar um orçamento. [via vídeo - servicosnobairro.com.br]`}
                        size="lg"
                        label={`WHATSAPP ${empresa.telefone}`}
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Sobre */}
            <Card>
              <CardContent className="p-6">
                <h2 className="text-xl font-bold mb-3">Sobre a Empresa</h2>
                <p className="text-muted-foreground leading-relaxed">{empresa.descricaoLonga}</p>
                {empresa.endereco && (
                  <div className="flex items-center gap-2 mt-4 text-sm text-muted-foreground">
                    <MapPin className="h-4 w-4 text-primary" />
                    <span>{empresa.endereco}</span>
                  </div>
                )}
                {empresa.googleMapsUrl && (
                  <div className="mt-2">
                    <a href={empresa.googleMapsUrl} target="_blank" rel="noopener noreferrer" className="text-sm text-primary hover:underline font-medium">
                      Ver no Google Maps
                    </a>
                  </div>
                )}
                {empresa.site && (
                  <div className="mt-2">
                    <a href={empresa.site} target="_blank" rel="noopener noreferrer" className="text-sm text-primary hover:underline font-medium">
                      🌐 {empresa.site}
                    </a>
                  </div>
                )}
                {empresa.siteComplementar && (
                  <div className="mt-2"><a href={empresa.siteComplementar.url} target="_blank" rel="noopener noreferrer" className="text-sm text-primary hover:underline font-medium">{empresa.siteComplementar.label}</a></div>
                )}
                {empresa.slug === "imperio-da-beleza-sitio-cercado" && (
                  <div className="mt-2">
                    <a href="https://studioimperiodabeleza.aloanuncio.com.br/" target="_blank" rel="noopener noreferrer" className="text-sm text-primary hover:underline font-medium">
                      Site anterior do Studio Império da Beleza
                    </a>
                  </div>
                )}
                {empresa.redesSociais?.instagram && (
                  <div className="mt-2">
                    <a href={empresa.redesSociais.instagram} target="_blank" rel="noopener noreferrer" className="text-sm text-primary hover:underline font-medium">
                      📷 Instagram: {empresa.redesSociais.instagram.replace('https://www.instagram.com/', '@').replace(/\/$/, '')}
                    </a>
                  </div>
                )}
                {!isInformationalListing && <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6">
                  <div className="text-center p-3 bg-muted rounded-lg">
                    <div className="text-2xl font-black text-primary">{empresa.anosExperiencia}</div>
                    <div className="text-xs text-muted-foreground">Anos de experiência</div>
                  </div>
                  <div className="text-center p-3 bg-muted rounded-lg">
                    <div className="text-2xl font-black text-primary">{empresa.totalAvaliacoes}</div>
                    <div className="text-xs text-muted-foreground">Avaliações</div>
                  </div>
                  <div className="text-center p-3 bg-muted rounded-lg">
                    <div className="text-2xl font-black text-primary">{empresa.bairrosAtendidos.length}</div>
                    <div className="text-xs text-muted-foreground">Bairros atendidos</div>
                  </div>
                  <div className="text-center p-3 bg-muted rounded-lg">
                    <div className="text-2xl font-black text-primary">{empresa.servicosOferecidos.length}</div>
                    <div className="text-xs text-muted-foreground">Serviços</div>
                  </div>
                </div>}
              </CardContent>
            </Card>

            {/* Diferenciais */}
            {empresa.diferenciais && empresa.diferenciais.length > 0 && (
              <Card className="border-accent/30 bg-accent/5">
                <CardContent className="p-6">
                  <h2 className="text-xl font-bold mb-3 flex items-center gap-2 text-foreground">
                    <ShieldCheck className="h-5 w-5 text-accent" /> Diferenciais da Empresa
                  </h2>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mt-3">
                    {empresa.diferenciais.map((dif, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-sm text-foreground">
                        <span className="text-accent font-bold mt-0.5">✓</span>
                        <span>{dif}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            )}

            {/* Marcas Atendidas */}
            {empresa.marcasAtendidas && empresa.marcasAtendidas.length > 0 && (
              <Card>
                <CardContent className="p-6">
                  <h2 className="text-xl font-bold mb-3">Marcas Atendidas</h2>
                  <p className="text-xs text-muted-foreground mb-3">Assistência técnica especializada multimarcas:</p>
                  <div className="flex flex-wrap gap-2">
                    {empresa.marcasAtendidas.map((marca, idx) => (
                      <Badge key={idx} variant="secondary" className="text-xs py-1 px-2.5 font-medium">
                        {marca}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Catálogo de Produtos & Materiais */}
            {empresa.produtos && empresa.produtos.length > 0 && (
              <Card className="border-primary/20">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between flex-wrap gap-2 mb-4">
                    <div>
                      <h2 className="text-xl font-bold text-foreground">Catálogo de Produtos & Materiais</h2>
                      <p className="text-xs text-muted-foreground mt-0.5">Estoque próprio, corte sob medida e frota própria para entrega</p>
                    </div>
                    <Badge variant="secondary" className="text-xs font-semibold">
                      {empresa.produtos.length} produtos em destaque
                    </Badge>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {empresa.produtos.map((prod, idx) => (
                      <div
                        key={idx}
                        className="rounded-xl border border-border bg-card/60 p-4 flex flex-col justify-between hover:shadow-md transition-all group"
                      >
                        <div>
                          {(!isSoares || prod.imagem) && <div className="w-full h-44 rounded-lg bg-muted/60 overflow-hidden mb-3 border border-border/60">
                            <img
                              src={prod.imagem}
                              alt={prod.alt || prod.nome}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                              loading="lazy"
                            />
                          </div>}
                          <h3 className="font-bold text-base text-foreground mb-1 leading-snug">{prod.nome}</h3>
                          <p className="text-xs text-muted-foreground leading-relaxed mb-3">{prod.descricao}</p>
                        </div>
                        <div className="pt-2 border-t border-border/60 flex items-center justify-between gap-2 mt-auto">
                          <span className="text-xs font-semibold text-primary bg-primary/10 px-2.5 py-1 rounded-md">
                            {prod.preco || 'Consulte valores'}
                          </span>
                          <a
                            href={`https://wa.me/${empresa.whatsapp}?text=${encodeURIComponent(`Olá! Vi no portal Alô Anúncios o produto "${prod.nome}" da ${empresa.nome} e gostaria de solicitar um orçamento.`)}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs font-bold text-white bg-accent-fixed hover:bg-accent-fixed/90 px-3 py-1.5 rounded-md transition-colors"
                          >
                            <MessageCircle className="h-3.5 w-3.5" /> Solicitar orçamento
                          </a>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Serviços */}
            {servicosComDetalhes.length > 0 && (
            <Card>
              <CardContent className="p-6">
                <h2 className="text-xl font-bold mb-4">Serviços Oferecidos</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {servicosComDetalhes.map(s => s && (
                    <Link
                      key={s.slug}
                      to={`/servicos/${s.slug}`}
                      className="flex items-center gap-3 p-3 rounded-lg border hover:border-primary transition-colors"
                    >
                      <ServiceIcon name={s.icone} className="h-6 w-6 text-primary" />
                      <div>
                        <div className="font-medium text-sm">{s.nome}</div>
                        {s.precoMedio && <div className="text-xs text-muted-foreground">{s.precoMedio}</div>}
                      </div>
                    </Link>
                  ))}
                </div>
              </CardContent>
            </Card>
            )}

            {/* Avaliações */}
            {!isInformationalListing && <Card>
              <CardContent className="p-6">
                <h2 className="text-xl font-bold mb-4">Avaliações</h2>
                <div className="flex items-center gap-4 mb-6 p-4 bg-muted rounded-lg">
                  <div className="text-center">
                    <div className="text-4xl font-black text-primary">{empresa.notaMedia.toFixed(1)}</div>
                    <RatingStars nota={empresa.notaMedia} showCount={false} />
                    <div className="text-xs text-muted-foreground mt-1">{empresa.totalAvaliacoes} avaliações</div>
                  </div>
                  <div className="flex-1 space-y-1">
                    {[5, 4, 3, 2, 1].map(n => {
                      const count = empresa.avaliacoes.filter(a => Math.floor(a.nota) === n).length;
                      const pct = empresa.avaliacoes.length > 0 ? (count / empresa.avaliacoes.length) * 100 : 0;
                      return (
                        <div key={n} className="flex items-center gap-2 text-xs">
                          <span className="w-3">{n}</span>
                          <Star className="h-3 w-3 fill-secondary text-secondary" />
                          <div className="flex-1 h-2 bg-border rounded-full overflow-hidden">
                            <div className="h-full bg-secondary rounded-full" style={{ width: `${pct}%` }} />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
                <div className="space-y-4">
                  {empresa.avaliacoes.map(a => (
                    <div key={a.id} className="border-b pb-4 last:border-0">
                      <div className="flex items-center justify-between">
                        <span className="font-semibold">{a.nomeCliente}</span>
                        <span className="text-xs text-muted-foreground">{new Date(a.data).toLocaleDateString('pt-BR')}</span>
                      </div>
                      <RatingStars nota={a.nota} showCount={false} />
                      <div className="text-xs text-muted-foreground mt-1">Serviço: {a.servicoRealizado}</div>
                      <p className="text-sm mt-2">{a.texto}</p>
                      {a.respostaEmpresa && (
                        <div className="mt-2 ml-4 p-3 bg-muted rounded-lg text-sm">
                          <span className="font-medium">Resposta da empresa:</span> {a.respostaEmpresa}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>}

            {/* Perguntas Frequentes */}
            {empresa.faq && empresa.faq.length > 0 && (
              <Card>
                <CardContent className="p-6">
                  <h2 className="text-xl font-bold mb-4">Perguntas Frequentes</h2>
                  <div className="space-y-4">
                    {empresa.faq.map((item, idx) => (
                      <div key={idx} className="border-b pb-4 last:border-0 last:pb-0">
                        <h3 className="font-semibold text-base mb-1 text-foreground">{item.pergunta}</h3>
                        <p className="text-sm text-muted-foreground leading-relaxed">{item.resposta}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Info */}
            <Card>
              <CardContent className="p-5 space-y-4">
                <div className="flex items-start gap-2">
                  <Clock className="h-4 w-4 mt-0.5 text-muted-foreground" />
                  <div>
                    <div className="font-medium text-sm">Horário</div>
                    {(isEngeum || ((isRoofingListing || isEngtrax || isJaj) && !empresa.horarios.length)) && <p className="text-sm text-muted-foreground">Consulte os horários diretamente com a empresa.</p>}
                    {empresa.horarios.map((h, i) => (
                      <div key={i} className="text-xs text-muted-foreground">
                        {h.dia}: {h.fechado ? 'Fechado' : `${h.abertura} - ${h.fechamento}`}
                      </div>
                    ))}
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <MapPin className="h-4 w-4 mt-0.5 text-muted-foreground" />
                  <div>
                    <div className="font-medium text-sm">{isRoofingListing || isEngtrax ? "Área de atendimento" : "Bairros Atendidos"}</div>
                    {(isRoofingListing || isEngtrax) && <p className="text-xs text-muted-foreground">Curitiba e região. Confirme disponibilidade no seu endereço.</p>}
                    <div className="flex flex-wrap gap-1 mt-1">
                      {empresa.bairrosAtendidos.map(b => {
                        const rotulo = b.replace(/^sc-/, '').replace(/^osasco-(vz-)?/, '').replace(/^sp-/, '').replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
                        const destino = empresa.cidadeBase ? `/busca?local=${encodeURIComponent(rotulo)}` : `/curitiba/${b}`;
                        return (
                          <Link key={b} to={destino} className="text-xs bg-muted px-2 py-0.5 rounded-full hover:bg-primary hover:text-primary-foreground transition-colors">
                            {rotulo}
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                </div>
                {empresa.cidadesAtendidas && empresa.cidadesAtendidas.length > 1 && (
                  <div className="flex items-start gap-2">
                    <MapPin className="h-4 w-4 mt-0.5 text-muted-foreground" />
                    <div>
                      <div className="font-medium text-sm">Cidades Atendidas ({empresa.cidadesAtendidas.length})</div>
                      <div className="flex flex-wrap gap-1 mt-1">
                        {empresa.cidadesAtendidas.map(c => {
                          const rotulo = c.replace(/-/g, ' ').replace(/\b\w/g, ch => ch.toUpperCase());
                          return (
                            <Link
                              key={c}
                              to={`/busca?local=${encodeURIComponent(rotulo)}`}
                              className="text-xs bg-muted px-2 py-0.5 rounded-full hover:bg-primary hover:text-primary-foreground transition-colors"
                            >
                              {rotulo}
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                )}
                <div className="flex items-start gap-2">
                  <CreditCard className="h-4 w-4 mt-0.5 text-muted-foreground" />
                  <div>
                    <div className="font-medium text-sm">Pagamento</div>
                    <div className="text-xs text-muted-foreground">{empresa.formasPagamento.length ? empresa.formasPagamento.join(' • ') : 'Consulte as condições na proposta.'}</div>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <Phone className="h-4 w-4 mt-0.5 text-muted-foreground" />
                  <div>
                    <div className="font-medium text-sm">Contatos</div>
                    {empresa.telefone && <div className="text-xs text-muted-foreground">{empresa.telefone}</div>}
                    {empresa.email && <div className="text-xs text-muted-foreground">{empresa.email}</div>}
                  </div>
                </div>
                {empresa.cnpj && (
                  <div className="flex items-start gap-2">
                    <Wrench className="h-4 w-4 mt-0.5 text-muted-foreground" />
                    <div>
                      <div className="font-medium text-sm">CNPJ</div>
                      <div className="text-xs text-muted-foreground">{empresa.cnpj}</div>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Contact Form */}
            {!isNewProfile && !isBeautyStore && !isNewDirectoryProfile && empresa.whatsapp && <Card>
              <CardContent className="p-5">
                <h3 className="font-bold mb-4 flex items-center gap-2"><Send className="h-5 w-5 text-primary" /> Solicitar Orçamento</h3>
                <form onSubmit={handleWhatsApp} className="space-y-3">
                  <input type="text" placeholder="Seu nome" value={formData.nome} onChange={e => setFormData(prev => ({ ...prev, nome: e.target.value }))} className="w-full h-10 px-3 rounded-md border bg-background text-sm" required />
                  <input type="tel" placeholder="Telefone" value={formData.telefone} onChange={e => setFormData(prev => ({ ...prev, telefone: e.target.value }))} className="w-full h-10 px-3 rounded-md border bg-background text-sm" />
                  <select value={formData.problema} onChange={e => setFormData(prev => ({ ...prev, problema: e.target.value }))} className="w-full h-10 px-3 rounded-md border bg-background text-sm">
                    <option value="">{isEngeum ? "Projeto de engenharia e construção a seco" : isRoofingListing ? "Calhas, telhado ou cobertura" : "Tipo de problema"}</option>
                    {servicosComDetalhes.map(s => s && <option key={s.slug} value={s.nome}>{s.nome}</option>)}
                  </select>
                  <input type="text" placeholder="Endereço/Bairro" value={formData.bairro} onChange={e => setFormData(prev => ({ ...prev, bairro: e.target.value }))} className="w-full h-10 px-3 rounded-md border bg-background text-sm" />
                  <textarea placeholder="Descreva o problema" value={formData.descricao} onChange={e => setFormData(prev => ({ ...prev, descricao: e.target.value }))} className="w-full h-20 px-3 py-2 rounded-md border bg-background text-sm resize-none" />
                  <div className="space-y-1">
                    <div className="text-sm font-medium">Urgência:</div>
                    <div className="flex gap-3 text-sm">
                      {['normal', 'urgente', 'emergencia'].map(u => (
                        <label key={u} className="flex items-center gap-1 cursor-pointer">
                          <input type="radio" name="urgencia" value={u} checked={formData.urgencia === u} onChange={e => setFormData(prev => ({ ...prev, urgencia: e.target.value }))} />
                          {u === 'normal' ? 'Normal' : u === 'urgente' ? 'Urgente' : 'Emergência'}
                        </label>
                      ))}
                    </div>
                  </div>
                  <button type="submit" className="w-full h-11 rounded-lg bg-accent text-accent-foreground font-bold flex items-center justify-center gap-2 hover:bg-accent/90 transition-colors">
                    <MessageCircle className="h-5 w-5" /> ENVIAR VIA WHATSAPP
                  </button>
                </form>
              </CardContent>
            </Card>}
          </div>
        </div>

        {/* Similares */}
        {similares.length > 0 && (
          <div className="mt-12">
            <h2 className="text-xl font-bold mb-2">Outros perfis com serviços em comum</h2>
            <p className="text-sm text-muted-foreground mb-4">Os cadastros informam ramo, serviço e ao menos uma cidade em comum. Confirme o endereço ou trajeto atendido diretamente com cada empresa.</p>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {similares.map(e => (
                <CompanyCard key={e.slug} empresa={e} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default EmpresaPage;

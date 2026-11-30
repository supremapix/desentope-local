import { lazy, Suspense } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Navigate, Route, Routes, useLocation } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { EmergencyBanner } from "@/components/EmergencyBanner";
import { WhatsAppFloating } from "@/components/WhatsAppButton";
import { PortalShare } from "@/components/PortalShare";
import { ScrollToTop } from "@/components/ScrollToTop";
import { PageTransition } from "@/components/PageTransition";
import GlobalAnimations from "@/components/GlobalAnimations";
import Index from "./pages/Index";
import { hubsCuritiba } from "./data/hubs-curitiba";

// Code splitting: só a home entra no bundle inicial (LCP mais rápido).
const BairroPage = lazy(() => import("./pages/BairroPage"));
const CategoriaCuritibaPage = lazy(() => import("./pages/CategoriaCuritibaPage"));
const CuritibaHubPage = lazy(() => import("./pages/CuritibaHubPage"));
const EmpresaPage = lazy(() => import("./pages/EmpresaPage"));
const ServicoPage = lazy(() => import("./pages/ServicoPage"));
const FAQPage = lazy(() => import("./pages/FAQPage"));
const BuscaPage = lazy(() => import("./pages/BuscaPage"));
const CadastrarEmpresaPage = lazy(() => import("./pages/CadastrarEmpresaPage"));
const AnuncieAquiPage = lazy(() => import("./pages/AnuncieAquiPage"));
const LandingPage = lazy(() => import("./pages/LandingPage"));
const PrivacidadePage = lazy(() => import("./pages/PrivacidadePage"));
const TermosPage = lazy(() => import("./pages/TermosPage"));
const QuemSomosPage = lazy(() => import("./pages/QuemSomosPage"));
const ComoFuncionaPage = lazy(() => import("./pages/ComoFuncionaPage"));
const ComoSelecionamosPage = lazy(() => import("./pages/ComoSelecionamosPage"));
const PoliticaEditorialPage = lazy(() => import("./pages/PoliticaEditorialPage"));
const ContatoPage = lazy(() => import("./pages/ContatoPage"));
const GuiaLimpaFossaPage = lazy(() => import("./pages/GuiaLimpaFossaPage"));
const CameraInspecaoPage = lazy(() => import("./pages/CameraInspecaoPage"));
const ConsertoCervejeiraPage = lazy(() => import("./pages/ConsertoCervejeiraPage"));
const BlogIndexPage = lazy(() => import("./pages/BlogIndexPage"));
const BlogCategoriaPage = lazy(() => import("./pages/BlogCategoriaPage"));
const BlogArtigoPage = lazy(() => import("./pages/BlogArtigoPage"));
const NotFound = lazy(() => import("./pages/NotFound"));

const queryClient = new QueryClient();

const RouteFallback = () => (
  <div className="min-h-[60vh] flex items-center justify-center" role="status" aria-live="polite">
    <span className="sr-only">Carregando conteúdo</span>
    <div className="h-8 w-8 rounded-full border-2 border-primary border-t-transparent animate-spin" />
  </div>
);

const communityPages = new Set([
  "/", "/quem-somos", "/como-funciona", "/como-selecionamos-profissionais",
  "/politica-editorial", "/contato", "/privacidade", "/termos",
]);

function CommunityFloating() {
  const { pathname } = useLocation();
  if (!communityPages.has(pathname.replace(/\/+$/, "") || "/")) return null;

  return (
    <a
      href="https://profile.google/@canalsupremavideos"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Comunidade Suprema: mais de 50 mil seguidores nas redes (abre em nova aba)"
      data-community-suprema
      className="fixed bottom-[calc(4.75rem_+_env(safe-area-inset-bottom))] left-4 z-40 inline-flex min-h-12 max-w-[calc(100%_-_6rem)] items-center gap-2 rounded-2xl border border-orange-300 bg-orange-300 px-3 py-2 text-slate-950 shadow-lg hover:bg-orange-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-950"
    >
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="h-5 w-5 shrink-0">
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2m20 0v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>
        <circle cx="9" cy="7" r="4"/>
      </svg>
      <span className="leading-tight">
        <strong className="block text-sm">Comunidade Suprema</strong>
        <small className="block text-xs">Mais de 50 mil seguidores nas redes</small>
      </span>
    </a>
  );
}

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <GlobalAnimations />
        <ScrollToTop />
        <EmergencyBanner />
        <Header />
        <PageTransition>
          <main id="conteudo">
          <Suspense fallback={<RouteFallback />}>

            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/curitiba" element={<CuritibaHubPage />} />
              {hubsCuritiba.map((hub) => <Route key={hub.slug} path={hub.path} element={<CategoriaCuritibaPage categoriaSlug={hub.slug} />} />)}
              {/* "cic" nao e slug de bairro: o bairro oficial e Cidade Industrial.
                  Redirect tambem existe como 301 no vercel.json. */}
              <Route path="/curitiba/cic" element={<Navigate to="/curitiba/cidade-industrial" replace />} />
              <Route path="/curitiba/:bairro" element={<BairroPage />} />
              <Route path="/rmc/:bairro" element={<BairroPage />} />
              <Route path="/rmc/:cidade/:localidade" element={<BairroPage />} />
              <Route path="/empresa/:slug" element={<EmpresaPage />} />
              <Route path="/perfil/:slug" element={<EmpresaPage />} />
              <Route path="/toldos-soares-curitiba" element={<EmpresaPage slugOverride="toldos-soares-curitiba" />} />
              <Route path="/pai-laercio-curitiba" element={<EmpresaPage slugOverride="pai-laercio-centro-sagrado-coracao-jesus-curitiba" />} />
              <Route path="/servicos/guia-limpa-fossa" element={<GuiaLimpaFossaPage />} />
              <Route path="/servicos/camera-inspecao-esgoto-curitiba" element={<CameraInspecaoPage />} />
              <Route path="/camera-inspecao-esgoto/:local" element={<CameraInspecaoPage />} />
              <Route path="/servicos/conserto-cervejeira-navegantes" element={<ConsertoCervejeiraPage />} />
              <Route path="/servicos/desentupimento-curitiba" element={<LandingPage />} />
              <Route path="/servicos/encanador-curitiba" element={<LandingPage />} />
              <Route path="/servicos/desentupidora-24h-curitiba" element={<LandingPage />} />
              <Route path="/servicos/limpa-fossa-curitiba" element={<LandingPage />} />
              <Route path="/servicos/hidrojateamento-curitiba" element={<LandingPage />} />
              <Route path="/sao-jose-dos-pinhais" element={<LandingPage />} />
              <Route path="/colombo" element={<LandingPage />} />
              <Route path="/pinhais" element={<LandingPage />} />
              <Route path="/servicos/:slug" element={<ServicoPage />} />
              <Route path="/faq" element={<FAQPage />} />
              <Route path="/busca" element={<BuscaPage />} />
              <Route path="/blog" element={<BlogIndexPage />} />
              <Route path="/blog/categoria/:categoria" element={<BlogCategoriaPage />} />
              <Route path="/blog/:slug" element={<BlogArtigoPage />} />
              <Route path="/cadastrar-empresa" element={<CadastrarEmpresaPage />} />
              <Route path="/anuncie-aqui" element={<AnuncieAquiPage />} />
              <Route path="/quem-somos" element={<QuemSomosPage />} />
              <Route path="/como-funciona" element={<ComoFuncionaPage />} />
              <Route path="/como-selecionamos-profissionais" element={<ComoSelecionamosPage />} />
              <Route path="/politica-editorial" element={<PoliticaEditorialPage />} />
              <Route path="/contato" element={<ContatoPage />} />
              <Route path="/privacidade" element={<PrivacidadePage />} />
              <Route path="/termos" element={<TermosPage />} />
              <Route path="/404" element={<NotFound />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
          </main>
        </PageTransition>

        <Footer />
        <WhatsAppFloating />
        <PortalShare />
        <CommunityFloating />
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;

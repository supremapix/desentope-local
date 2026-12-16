import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getBairroBySlug, todosBairros } from '@/data/bairros';
import { cidadesRMC } from '@/data/cidades-rmc';
import { getEmpresasPorBairro, getEmpresasPorCidade } from '@/data/empresas';
import { CompanyCard } from '@/components/CompanyCard';
import { SearchBar } from '@/components/SearchBar';
import { LocalRequestPlanner } from '@/components/LocalRequestPlanner';
import { useSEO, buildBreadcrumbSchema, buildFAQSchema } from '@/hooks/useSEO';
import { hiringTopics, localQuestions } from '@/data/local-guides';
import { bairrosRMC, fichasBairrosRMC, slugLocal } from '@/data/bairros-rmc';

const BASE = 'https://www.servicosnobairro.com.br';
const normalizar = (value: string) => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

export default function BairroPage() {
  const { bairro = '', cidade, localidade } = useParams();
  const [filtroBairros, setFiltroBairros] = useState('');
  const bairroData = !cidade ? getBairroBySlug(bairro) : undefined;
  const cidadeData = !bairroData ? cidadesRMC.find(c => c.slug === (cidade || bairro)) : undefined;
  const cadastro = cidadeData ? bairrosRMC.find(c => c.slug === cidadeData.slug) : undefined;
  const ficha = localidade && cidadeData ? fichasBairrosRMC.find(b => b.cidade === cidadeData.slug && b.slug === localidade) : undefined;
  const valido = Boolean((bairroData || cidadeData) && (!localidade || ficha));
  const nome = ficha?.nome || bairroData?.nome || cidadeData?.nome || 'Localidade';
  const cidadeNome = cidadeData?.nome || 'Curitiba';
  const localCompleto = ficha || bairroData ? `${nome}, ${cidadeNome}` : cidadeNome;
  const path = cidade ? `/rmc/${cidade}/${localidade}` : `${bairroData ? '/curitiba' : '/rmc'}/${bairro}`;
  const empresas = !valido ? [] : bairroData ? getEmpresasPorBairro(bairro) : getEmpresasPorCidade(cidadeData!.slug);
  // Bairro de Curitiba leva sempre "no" (regra editorial do portal): no Centro, no Água Verde.
  const noLocal = bairroData ? `no ${nome}, Curitiba` : `em ${localCompleto}`;
  const vizinhos = bairroData ? bairroData.vizinhos.map(slug => todosBairros.find(v => v.slug === slug)).filter(Boolean) : [];
  const guiasCidade = cidadeData ? fichasBairrosRMC.filter(f => f.cidade === cidadeData.slug) : [];
  const perguntas = [...localQuestions(localCompleto), ...(cidadeData && !ficha ? [{
    pergunta: `Como encontrar empresas perto de mim em ${cidadeNome}?`,
    resposta: `Nesta página você compara os perfis que declaram atendimento em ${cidadeNome}${cadastro ? ` e nos ${cadastro.bairros.length} bairros e localidades do índice municipal abaixo` : ''}. Escolha a empresa, confira os serviços anunciados e fale direto pelo telefone ou WhatsApp do cadastro, informando bairro, endereço completo e o problema. Atendimento na cidade não significa filial em cada bairro: confirme cobertura, deslocamento e disponibilidade com o prestador antes de autorizar a visita.`,
  }, ...(guiasCidade.length ? [{
    pergunta: `Quais bairros de ${cidadeNome} têm guia próprio no Serviços no Bairro?`,
    resposta: `Os guias individuais publicados para ${cidadeNome} são: ${guiasCidade.map(f => f.nome).join(', ')}. Os demais bairros e localidades aparecem no índice desta página e compartilham os prestadores da cidade; ao pedir orçamento, informe sempre o nome do bairro junto do endereço completo.`,
  }] : [])] : []), ...(bairroData ? [{
    pergunta: `Quais bairros ficam perto do ${nome}, em Curitiba?`,
    resposta: `O ${nome} faz parte da Regional ${bairroData.regional} de Curitiba${vizinhos.length ? `, junto de bairros como ${vizinhos.map(v => v!.nome).join(', ')}` : ''}. Se o endereço do atendimento ficar na divisa, confira também as páginas desses bairros vizinhos: a cobertura declarada por cada empresa pode variar de um bairro para o outro.`,
  }] : [])];
  const breadcrumbs = [{ name: 'Início', url: '/' },
    ...(cidadeData && ficha ? [{ name: cidadeNome, url: `/rmc/${cidadeData.slug}` }] : bairroData ? [{ name: 'Curitiba', url: '/curitiba' }] : []),
    { name: nome, url: path }];

  useSEO({
    title: `Encanadores e desentupidoras ${noLocal} | Serviços no Bairro`,
    description: `Encontre encanadores e desentupidoras ${noLocal}${bairroData ? `, na Regional ${bairroData.regional}` : ''}. Compare empresas perto de você que atendem ${bairroData ? 'o bairro' : `${cidadeNome} e seus bairros`}, prepare o orçamento e fale direto pelo WhatsApp.`,
    canonical: path, omitGeo: true, noindex: !valido,
    jsonLd: [buildBreadcrumbSchema(breadcrumbs), {
      '@context': 'https://schema.org', '@type': 'CollectionPage', name: `Encanadores e desentupidoras ${noLocal}`,
      url: `${BASE}${path}`, about: { '@type': 'Place', name: localCompleto },
      mainEntity: { '@type': 'ItemList', numberOfItems: empresas.length, itemListElement: empresas.map((e, i) => ({ '@type': 'ListItem', position: i + 1, name: e.nome, url: `${BASE}/empresa/${e.slug}` })) },
    }, buildFAQSchema(perguntas)],
  });

  if (!valido) return <div className="container mx-auto px-4 py-16"><h1 className="text-2xl font-bold">Localidade não encontrada</h1><Link to="/" className="text-primary underline">Voltar ao guia</Link></div>;

  return <div className="container mx-auto px-4 py-8 max-w-6xl">
    <nav aria-label="Caminho da página" className="flex flex-wrap gap-2 text-sm mb-6">{breadcrumbs.map((b, i) => <span key={b.url}>{i > 0 && <span aria-hidden="true"> / </span>}{i === breadcrumbs.length - 1 ? b.name : <Link to={b.url} className="text-primary underline">{b.name}</Link>}</span>)}</nav>
    <header className="rounded-2xl bg-muted p-6 md:p-10 mb-8">
      <p className="text-sm font-semibold text-primary mb-2">Guia local • Contato direto com prestadores</p>
      <h1 className="text-2xl md:text-4xl font-black mb-4">Encanadores e desentupidoras {noLocal}</h1>
      <p className="text-muted-foreground leading-relaxed mb-5">Precisa resolver um entupimento, vazamento ou reparo hidráulico? Compare os perfis abaixo e combine o atendimento diretamente com a empresa escolhida. O Serviços no Bairro é um guia de prestadores independentes, não uma única desentupidora.</p>
      <div className="flex flex-wrap gap-3"><a href="#empresas-locais" className="inline-flex items-center justify-center min-h-12 rounded-lg px-5 bg-primary text-primary-foreground font-bold">Ver empresas e contatos</a><a href="#planejar" className="inline-flex items-center min-h-12 rounded-lg px-5 border font-semibold">Preparar meu orçamento</a>{cadastro && !ficha && <a href="#bairros-da-cidade" className="inline-flex items-center min-h-12 rounded-lg px-5 border font-semibold">Escolher bairro</a>}</div>
    </header>
    <div className="mb-8"><SearchBar /></div>

    <section className="mb-10" aria-labelledby="orientacao-local">
      <h2 id="orientacao-local" className="text-xl font-bold mb-3">Atendimento {noLocal}: como orientar o chamado</h2>
      {ficha ? <><p className="leading-relaxed mb-3">{ficha.contexto}</p><p className="leading-relaxed mb-3">{ficha.orientacao}</p><a href={ficha.fonte} target="_blank" rel="noopener noreferrer" className="text-primary underline text-sm">Consultar referência municipal do bairro</a></> : <>
        <p className="leading-relaxed mb-3">{cadastro?.contexto || `Para um atendimento ${noLocal}, informe o endereço completo e o nome usado no cadastro do imóvel. Bairro e cidade precisam acompanhar o ponto de referência para evitar confusão com localidades de mesmo nome.`}</p>
        <p className="leading-relaxed">{bairroData ? `O ${nome} pertence à Regional ${bairroData.regional} de Curitiba. No pedido de atendimento, diferencie o ponto do problema do endereço de acesso: em apartamento ou condomínio, indique bloco, portaria e quem libera as áreas comuns. Se o nome de uma vila ou loteamento for mais conhecido, informe também o bairro do endereço.` : `A cobertura inclui os bairros de ${cidadeNome}. Para cada chamado, combine serviço, disponibilidade, deslocamento e acesso diretamente com o prestador. Atendimento na cidade não significa que a empresa tenha uma filial em cada bairro.`}</p>
      </>}
      <div className="grid md:grid-cols-3 gap-4 mt-5">
        <article className="border rounded-xl p-5"><h3 className="font-bold mb-2">Casa ou sobrado</h3><p className="text-sm leading-relaxed">Informe se o problema está em pia, ralo, vaso ou área externa, quais ambientes são afetados e onde ficam os acessos à tubulação.</p></article>
        <article className="border rounded-xl p-5"><h3 className="font-bold mb-2">Condomínio</h3><p className="text-sm leading-relaxed">Confirme com a administração se o chamado envolve unidade privativa ou área comum. Combine acesso, responsável pela autorização e horário possível.</p></article>
        <article className="border rounded-xl p-5"><h3 className="font-bold mb-2">Comércio</h3><p className="text-sm leading-relaxed">Descreva como o problema afeta a operação e informe restrições de circulação, acesso às caixas e janelas possíveis para a manutenção.</p></article>
      </div>
    </section>

    {cidadeData && !ficha && <section className="mb-12" aria-labelledby="perto-de-mim"><h2 id="perto-de-mim" className="text-2xl font-bold mb-3">Empresas perto de mim em {cidadeNome}: por onde começar</h2>
      <p className="leading-relaxed mb-3">{cidadeData.slug === 'sao-jose-dos-pinhais' ? 'São José dos Pinhais reúne 41 bairros e localidades no índice municipal consultado, de áreas centrais como o Centro a regiões como Borda do Campo, Guatupê e a Área Institucional Aeroportuária. Como destinos com nomes parecidos podem ficar longe um do outro, o chamado precisa trazer bairro, rua, número e um ponto de referência: é isso que permite ao prestador confirmar se atende o seu endereço e como será o deslocamento.' : cidadeData.slug === 'pinhais' ? 'Pinhais tem 15 bairros no mapa municipal — entre eles Centro, Weissópolis, Vargem Grande, Emiliano Perneta, Pineville e Atuba — e o GeoPinhais separa bairro de loteamento, distinção que evita confusão na hora de localizar o imóvel. Informe o bairro do endereço e, se o nome do loteamento ou condomínio for o mais conhecido, cite os dois ao pedir orçamento.' : cidadeData.slug === 'colombo' ? 'Colombo soma 42 bairros listados pela Prefeitura, separados entre área urbana — como Centro, Guaraituba, Maracanã, Osasco e Roça Grande — e área rural. Rodovia da Uva e Estrada da Ribeira são referências de acesso, mas não substituem o endereço: em bairro rural, acrescente ponto de referência e condições de acesso para o prestador avaliar deslocamento e equipamento.' : cidadeData.slug === 'araucaria' ? 'Araucária reúne nove bairros citados em levantamento oficial da Prefeitura — Campina da Barra, Capela Velha, Iguaçu, Guajuvira, Passaúna, Thomaz Coelho, Centro, Costeira e Boqueirão. Como a relação municipal consultada é uma seleção inicial, e não a lista completa da cidade, confirme o bairro pelo nome usado no cadastro do imóvel e acrescente rua, número e ponto de referência ao pedir orçamento.' : cidadeData.slug === 'fazenda-rio-grande' ? 'Na Fazenda Rio Grande, os comunicados municipais de abastecimento citam bairros e localidades como Parque Industrial, Eucaliptos, Nações, Gralha Azul, Jardim Itália, Hortência, Santa Terezinha e Iguaçu — uma seleção citada pela Prefeitura, não a lista completa da cidade. Como loteamentos podem ser mais conhecidos pelo nome do empreendimento, cite bairro e loteamento, junto de rua e CEP, para o prestador confirmar o local exato do atendimento.' : cidadeData.slug === 'almirante-tamandare' ? 'Em Almirante Tamandaré, os equipamentos municipais se distribuem por localidades como Cachoeira, Tanguá, Tranqueira, Lamenha Grande, Vila Santa Terezinha e Jardim Paraíso — nomes que aparecem nos endereços oficiais da Prefeitura, sem serem a lista completa da cidade. Por isso, o pedido de orçamento precisa trazer bairro ou localidade, rua e uma referência conhecida: é o que evita confusão entre endereços de nomes parecidos.' : cidadeData.slug === 'campo-largo' ? 'Campo Largo tem localidades citadas pela Prefeitura em ações municipais, como Bateias e Bom Jesus, além de Ferraria — que também é distrito — e Vila Ferrari. Fora do Centro, indicar só a localidade não basta: informe rua, número e referência de acesso para o prestador avaliar deslocamento e equipamento antes de confirmar a visita.' : cidadeData.slug === 'piraquara' ? 'Piraquara tem 21 bairros definidos em lei municipal, entre eles Centro, Guarituba Central, Guarituba Redondo, Guaritubinha, Jardim Santa Mônica, Laranjeiras e Borda do Campo. A Avenida Getúlio Vargas, via principal da cidade, se conecta à Rodovia João Leopoldo Jacomel — mas referência de via não substitui o endereço: informe bairro, rua e número ao falar com a empresa escolhida.' : `Para comparar prestadores em ${cidadeNome}, comece pelo bairro do endereço: a cobertura declarada por cada empresa pode variar dentro da própria cidade. Informe rua, número, ponto de referência e o problema ao falar com o cadastro escolhido.`}</p>
      <p className="leading-relaxed mb-4">{cidadeNome} fica a cerca de {cidadeData.distanciaKm} km de Curitiba, na Região Metropolitana. {guiasCidade.length ? <>Bairros com guia próprio nesta cidade: {guiasCidade.map((f, i) => <span key={f.slug}>{i > 0 && ', '}<Link to={`/rmc/${cidadeData.slug}/${f.slug}`} className="text-primary underline">{f.nome}</Link></span>)}. </> : ''}Para os demais bairros, use o índice completo mais abaixo e os perfis de empresas desta página.</p>
    </section>}

    <section id="empresas-locais" className="scroll-mt-24 mb-12" aria-labelledby="empresas-titulo"><h2 id="empresas-titulo" className="text-2xl font-bold mb-3">Empresas para consultar {noLocal}</h2><p className="text-muted-foreground mb-5">Escolha o cadastro e use o telefone ou WhatsApp dele. Os serviços e condições variam entre as empresas; confirme a solução adequada ao seu imóvel.</p>
      {empresas.length ? <div className="space-y-4">{empresas.map(e => <CompanyCard key={e.slug} empresa={e} />)}</div> : <p className="rounded-xl border p-5">A seleção de perfis desta cidade está em atualização. <Link to="/busca" className="text-primary underline">Consulte os prestadores no guia</Link> e confirme o atendimento ao seu endereço.</p>}
    </section>

    <section className="mb-12" aria-labelledby="problemas"><h2 id="problemas" className="text-2xl font-bold mb-4">Qual problema você precisa resolver?</h2><p className="mb-5 text-muted-foreground">Use estes sinais para descrever o chamado, não como diagnóstico. Os guias explicam o serviço; a execução depende da avaliação e do perfil escolhido.</p><div className="grid md:grid-cols-2 gap-4">{hiringTopics.map(t => <article key={t.slug} className="rounded-xl border p-5"><h3 className="font-bold text-lg mb-2">{t.title}</h3><p className="leading-relaxed text-sm mb-3">{t.text}</p><Link to={`/servicos/${t.slug}`} className="text-primary underline font-medium">Entender este serviço →</Link></article>)}</div></section>

    <section id="planejar" className="scroll-mt-24 mb-12 rounded-2xl bg-muted p-6"><h2 className="text-2xl font-bold mb-4">Antes de autorizar o serviço {noLocal}</h2><ol className="list-decimal pl-5 space-y-3"><li><strong>Descreva o caso.</strong> Envie endereço, cidade, bairro, fotos e quais pontos estão afetados. Informe qualquer tentativa anterior de desobstrução.</li><li><strong>Peça o escopo por escrito.</strong> Confira visita, diagnóstico, mão de obra, peças, deslocamento e recomposição de acabamento.</li><li><strong>Entenda a cobrança.</strong> Quando houver preço por metro, hora ou volume, combine a medição e o limite que exige uma nova autorização. Não compare apenas o preço inicial do anúncio.</li><li><strong>Combine conclusão e garantia.</strong> Peça demonstração do funcionamento e comprovante do serviço, com as condições de garantia oferecidas pelo prestador.</li></ol><p className="mt-4 text-sm">Não há preço único para todas as empresas do guia nem prazo de chegada garantido pelo portal.</p></section>

    {cadastro && !ficha && <section id="bairros-da-cidade" className="scroll-mt-24 mb-12"><h2 className="text-2xl font-bold mb-3">Bairros e localidades de {cidadeNome}</h2><p className="mb-4">Encontre o nome do seu bairro para organizar o chamado. Os links “Guia do bairro” abrem páginas individuais; as demais localidades já aparecem neste índice e compartilham os prestadores da cidade.</p><label htmlFor="filtro-bairros" className="block font-semibold mb-2">Filtrar bairros de {cidadeNome}</label><input id="filtro-bairros" type="search" value={filtroBairros} onChange={e => setFiltroBairros(e.target.value)} className="border rounded-lg p-3 w-full max-w-md mb-5 bg-background" placeholder="Digite o nome do bairro" />
      <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">{cadastro.bairros.filter(n => normalizar(n).includes(normalizar(filtroBairros))).map(n => { const individual = fichasBairrosRMC.find(f => f.cidade === cidadeData!.slug && f.slug === slugLocal(n)); return <li key={n} className="border rounded-xl p-4"><h3 className="font-bold mb-2">{n}</h3><p className="text-xs text-muted-foreground mb-2">{cadastro.classificacoes[n]}</p>{individual ? <Link to={`/rmc/${cidadeData!.slug}/${individual.slug}`} className="text-primary underline">Guia do bairro →</Link> : <a href="#empresas-locais" className="text-primary underline">Consultar prestadores da cidade</a>}</li>; })}</ul>
      {!cadastro.bairros.some(n => normalizar(n).includes(normalizar(filtroBairros))) && <p role="status" className="mt-4">Nome não localizado neste índice. Confira a grafia ou consulte o prestador informando seu endereço completo.</p>}<p className="text-sm mt-5">Nomes e classificação: <a href={cadastro.fonte} target="_blank" rel="noopener noreferrer" className="text-primary underline">fonte municipal</a>. {cadastro.nota}</p></section>}

    {bairroData && vizinhos.length > 0 && <section className="mb-12" aria-labelledby="bairros-vizinhos"><h2 id="bairros-vizinhos" className="text-2xl font-bold mb-3">Bairros vizinhos na Regional {bairroData.regional}</h2><p className="text-muted-foreground mb-4">Se o endereço ficar na divisa do {nome} ou você quiser comparar a cobertura declarada nas páginas ao lado, consulte também:</p><div className="flex flex-wrap gap-3">{vizinhos.map(v => <Link key={v!.slug} to={`/curitiba/${v!.slug}`} className="border rounded-lg px-4 py-3 hover:text-primary">Encanadores no {v!.nome}</Link>)}</div></section>}
    <LocalRequestPlanner key={path} place={localCompleto} />
    <section className="mb-12" aria-labelledby="duvidas"><h2 id="duvidas" className="text-2xl font-bold mb-4">Dúvidas sobre atendimento {noLocal}</h2><div className="space-y-3">{perguntas.map(q => <details key={q.pergunta} className="border rounded-xl p-5"><summary className="font-bold cursor-pointer min-h-8">{q.pergunta}</summary><p className="mt-3 leading-relaxed">{q.resposta}</p></details>)}</div></section>
    <aside className="border rounded-xl p-5 mb-10"><h2 className="font-bold mb-2">Cuidados com a rede de esgoto</h2><p className="text-sm leading-relaxed">Evite descartar óleo e objetos no vaso ou no ralo. Água de chuva e esgoto têm destinos diferentes; uma avaliação técnica ajuda a identificar ligações inadequadas. <a href="https://www.sanepar.com.br/ligacao-na-rede" className="text-primary underline" target="_blank" rel="noopener noreferrer">Veja as orientações da Sanepar</a>.</p></aside>
    <nav aria-label="Outras localidades" className="border-t pt-6"><h2 className="font-bold mb-4">Continue por cidade e bairro</h2><div className="flex flex-wrap gap-3"><Link to="/curitiba" className="border rounded-lg px-4 py-3">Curitiba</Link>{cidadesRMC.filter(c => !cidadeData || c.slug !== cidadeData.slug || ficha).map(c => <Link key={c.slug} to={`/rmc/${c.slug}`} className="border rounded-lg px-4 py-3 hover:text-primary">{c.nome}</Link>)}</div></nav>
  </div>;
}

import { googleReviews } from './siteContent.js';

const brand = 'Contabilize Farma';
export const pages = {
  '/': ['Contabilidade para farmácias e drogarias', 'Contabilidade especializada em farmácias e drogarias. Conheça a Contabilize Farma e suas soluções fiscais, tributárias e empresariais para o varejo farmacêutico.', '/hero_bg.png'],
  '/quem-somos': ['Quem somos', 'Conheça a equipe e a história da Contabilize Farma, empresa de contabilidade especializada em farmácias e drogarias com sede em Ribeirão Preto.', '/foto3.png'],
  '/solucoes': ['Soluções contábeis para farmácias', 'Conheça as soluções para farmácias da Contabilize Farma, da gestão fiscal e do departamento pessoal à recuperação de tributos e à consultoria empresarial.', '/page-photos/solucoes.jpg'],
  '/diferenciais': ['Diferenciais da contabilidade especializada', 'Veja como especialização no varejo farmacêutico, planejamento tributário anual e atendimento humanizado orientam o trabalho da Contabilize Farma.', '/page-photos/diferenciais.jpg'],
  '/planejamento': ['Planejamento tributário para farmácias', 'Saiba como a Contabilize Farma analisa regimes tributários, compara cenários e identifica riscos e oportunidades fiscais para farmácias.', '/page-photos/planejamento.jpg'],
  '/consultoria': ['Consultoria empresarial para farmácias', 'Conheça a consultoria da Contabilize Farma para analisar margens, estoques, custos e indicadores de desempenho da sua farmácia.', '/page-photos/consultoria.jpg'],
  '/abra-sua-farmacia': ['Como abrir uma farmácia', 'Conte com orientação contábil para abrir sua farmácia, definir a estrutura societária, avaliar o regime tributário e acompanhar a regularização.', '/page-photos/abertura.jpg'],
  '/conhecimento': ['Central de conhecimento para farmácias', 'Explore os temas da Central de Conhecimento da Contabilize Farma, incluindo legislação, reforma tributária, gestão e lucratividade.', '/page-photos/conhecimento.jpg'],
  '/depoimentos': ['Depoimentos de clientes', 'Leia depoimentos sobre o atendimento da Contabilize Farma e consulte as avaliações da empresa no Google Maps.', '/page-photos/depoimentos.jpg'],
  '/area-do-cliente': ['Área do cliente eContador', 'Acesse o eContador pela Área do Cliente da Contabilize Farma para consultar os documentos e as informações da sua empresa.', '/page-photos/area-do-cliente.jpg'],
  '/contato': ['Contato da Contabilize Farma em Ribeirão Preto', 'Fale com a Contabilize Farma pelo WhatsApp (16) 99452-6556 para saber mais sobre contabilidade, planejamento tributário ou abertura de farmácias.', '/page-photos/contato.jpg'],
};

export function normalizePath(path) {
  return path.replace(/\.html$/, '').replace(/\/+$/, '') || '/';
}

export function pageHead(path, origin, preview = false) {
  const key = normalizePath(path);
  const known = Object.hasOwn(pages, key);
  const [heading, description, image] = known ? pages[key] : ['Página não encontrada', 'Encontre as páginas da Contabilize Farma e volte à página inicial.'];
  const shareTitle = `${heading} | ${brand}`;
  const title = key === '/' ? 'contabilizefarma' : `contabilizefarma | ${heading}`;
  const canonical = known && origin ? new URL(key, origin).href : undefined;
  const imageUrl = canonical ? new URL(image, origin).href : undefined;
  const tags = [
    { name: 'description', content: description },
    { property: 'og:title', content: shareTitle },
    { property: 'og:description', content: description },
    { property: 'og:site_name', content: brand },
    { property: 'og:locale', content: 'pt_BR' },
    { property: 'og:type', content: 'website' },
  ];
  if (preview || !known) tags.push({ name: 'robots', content: 'noindex, follow' });
  if (canonical) tags.push(
    { property: 'og:url', content: canonical },
    { property: 'og:image', content: imageUrl },
    { name: 'twitter:card', content: 'summary_large_image' },
  );

  const structuredData = key === '/' && canonical ? {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'WebSite', '@id': `${canonical}#site`, url: canonical, name: brand, alternateName: 'contabilizefarma', inLanguage: 'pt-BR', publisher: { '@id': `${canonical}#empresa` } },
      {
        '@type': 'AccountingService',
        '@id': `${canonical}#empresa`,
        name: brand,
        url: canonical,
        image: imageUrl,
        logo: new URL('/CONTABILIZE FARMA LOGO.png', origin).href,
        description,
        telephone: '+55 16 3441-5949',
        email: 'contato@contabilizefarma.com.br',
        address: { '@type': 'PostalAddress', streetAddress: 'Rua Maestro Vila Lobos, 428, Jardim São Luiz', addressLocality: 'Ribeirão Preto', addressRegion: 'SP', postalCode: '14020-440', addressCountry: 'BR' },
        areaServed: { '@type': 'Country', name: 'Brasil' },
        sameAs: [googleReviews],
      },
    ],
  } : undefined;

  return { title, tags, canonical, structuredData };
}

export function updatePageHead(path) {
  const { siteOrigin, searchPreview } = document.documentElement.dataset;
  const { title, tags, canonical, structuredData } = pageHead(path, siteOrigin, searchPreview === 'true');
  document.title = title;
  document.head.querySelectorAll('[data-site-seo]').forEach((element) => element.remove());

  function append(tag, attributes, content) {
    const element = document.createElement(tag);
    element.setAttribute('data-site-seo', '');
    Object.entries(attributes).forEach(([name, value]) => element.setAttribute(name, value));
    if (content) element.textContent = content;
    document.head.append(element);
  }

  tags.forEach((attributes) => append('meta', attributes));
  if (canonical) append('link', { rel: 'canonical', href: canonical });
  if (structuredData) append('script', { type: 'application/ld+json' }, JSON.stringify(structuredData));
}

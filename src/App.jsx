import { useLayoutEffect, useRef, useState, useSyncExternalStore } from 'react';
import { Link, NavLink, Route, Routes, useLocation, useNavigate } from 'react-router';
import { motion, useMotionValueEvent, useReducedMotion, useScroll } from 'framer-motion';
import { Award, BookOpen, Calculator, ChartNoAxesCombined, Check, ChevronDown, ClipboardCheck, Cloud, Coins, FileText, Laptop, Megaphone, Menu, MessageCircle, Play, RefreshCw, Scale, ShieldCheck, Target, Trophy, Users, X } from 'lucide-react';
import { AnimatedValue, BusinessMetrics, TaxRegimeChart } from './components/BusinessIndicators';
import Footer from './components/Footer';
import TestimonialsSection from './components/TestimonialsSection';
import { normalizePath, updatePageHead } from './seo.js';
import { consultingQuestions, differentiators, eContador, googleReviews, interests, knowledge, services, whatsapp } from './siteContent';
import './App.css';

const mainLinks = [
  ['Quem somos', '/quem-somos'],
  ['Nossas soluções', '/solucoes'],
  ['Diferenciais', '/diferenciais'],
  ['Planejamento', '/planejamento'],
  ['Consultoria', '/consultoria'],
  ['Abra sua farmácia', '/abra-sua-farmacia'],
  ['Conhecimento', '/conhecimento'],
  ['Depoimentos', '/depoimentos'],
  ['Contato', '/contato'],
];

const serviceIcons = [ChartNoAxesCombined, Calculator, Users, FileText, RefreshCw, Target];
const differenceIcons = [Trophy, BookOpen, Coins, Users, Laptop, ShieldCheck];
const knowledgeIcons = [Scale, FileText, Users, ChartNoAxesCombined, Play, Megaphone];
const highlights = [[Users, 'Foco exclusivo no varejo farmacêutico', '/quem-somos'], [ClipboardCheck, 'Gestão tributária estratégica', '/planejamento'], [Award, 'Suporte completo para a sua farmácia', '/solucoes']];
const heroPoster = '/contabilize-hero-1-poster.jpg';
const reducedMotionQuery = '(prefers-reduced-motion: reduce)';
const legacyPages = Object.fromEntries(mainLinks.map(([, path]) => [`#${path.slice(1)}`, path]));
Object.assign(legacyPages, { '#area-do-cliente': '/area-do-cliente', '#abertura': '/abra-sua-farmacia', '#regime-title': '/quem-somos#regime-title', '#video-escritorio': '/quem-somos#video-escritorio' });

function subscribeToMotionPreference(notify) {
  const query = window.matchMedia(reducedMotionQuery);
  query.addEventListener('change', notify);
  return () => query.removeEventListener('change', notify);
}

function canPlayHeroVideo() {
  return !window.matchMedia(reducedMotionQuery).matches;
}

function FeatureCards({ entries, icons }) {
  const reduceMotion = useReducedMotion();

  return (
    <div className="feature-grid">
      {entries.map(([title, description], index) => {
        const Icon = icons[index];
        return (
          <motion.article className="feature-card icon-motion" key={title}
            initial={reduceMotion ? false : { opacity: .72 }} whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: .3 }} transition={{ duration: .35, delay: reduceMotion ? 0 : Math.min(index, 4) * .045 }}>
            <Icon className="feature-icon" aria-hidden="true" />
            <h3>{title}</h3>
            <p>{description}</p>
          </motion.article>
        );
      })}
    </div>
  );
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();
  const menuButton = useRef(null);
  useMotionValueEvent(scrollY, 'change', (value) => setScrolled(value > 24));

  function closeOnEscape(event) {
    if (event.key !== 'Escape' || !menuOpen) return;
    setMenuOpen(false);
    menuButton.current?.focus();
  }

  return (
    <header className={`site-header${scrolled ? ' is-scrolled' : ''}${menuOpen ? ' menu-open' : ''}`} onKeyDown={closeOnEscape}>
      <div className="site-width header-inner">
        <NavLink className="brand" to="/" end aria-label="Contabilize Farma — início" onClick={() => setMenuOpen(false)}>
          <img src="/CONTABILIZE FARMA LOGO.png" alt="" />
        </NavLink>
        <button ref={menuButton} className="site-menu-toggle" type="button" aria-expanded={menuOpen} aria-controls="site-nav" aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'} onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X /> : <Menu />}
        </button>
        <nav id="site-nav" className={`site-nav${menuOpen ? ' is-open' : ''}`} aria-label="Menu principal">
          {mainLinks.map(([label, path]) => <NavLink key={path} to={path} className="nav-link" onClick={() => setMenuOpen(false)}>{label}</NavLink>)}
          <a className="site-button primary" href={eContador} target="_blank" rel="noreferrer" onClick={() => setMenuOpen(false)}>Área do cliente</a>
        </nav>
      </div>
    </header>
  );
}

function Home() {
  const playVideo = useSyncExternalStore(subscribeToMotionPreference, canPlayHeroVideo, () => false);

  return (
    <>
      <section id="home" className="site-hero" aria-labelledby="home-title">
        {playVideo
          ? <video className="hero-background" src="/contabilize-hero-1.mp4" poster={heroPoster} autoPlay muted loop playsInline aria-hidden="true" tabIndex={-1} />
          : <img className="hero-background" src={heroPoster} alt="" width="960" height="540" fetchPriority="high" />}
        <div className="site-width hero-content">
          <div className="hero-copy">
            <h1 id="home-title">Somos uma empresa exclusiva e especialista em soluções contábeis para farmácias e drogarias há mais de <em>25 anos.</em></h1>
            <p className="hero-promise">Enquanto você cuida da saúde das pessoas, nós cuidamos da saúde da sua farmácia.</p>
            <div className="site-actions">
              <a href={whatsapp} target="_blank" rel="noreferrer" className="site-button primary"><MessageCircle size={19} aria-hidden="true" /> Fale pelo WhatsApp</a>
              <Link to="/solucoes" className="site-button secondary">Conheça nossas soluções</Link>
            </div>
          </div>
        </div>
      </section>
      <ul className="hero-highlights site-width" aria-label="Especialidades da Contabilize Farma">
        {highlights.map(([Icon, label, path]) => <li className="icon-motion" key={label}><Link to={path}><Icon className="feature-icon" aria-hidden="true" /><span>{label}</span></Link></li>)}
      </ul>
    </>
  );
}

function OfficeVideo() {
  const dialog = useRef(null);
  const player = useRef(null);
  const source = '/contabilize-institucional-novo.mp4';

  function openVideo() {
    if (dialog.current.open) return;
    dialog.current.showModal();
    // The native controls allow playback if the browser blocks play().
    void player.current.play().catch(() => {});
  }

  return (
    <div id="video-escritorio" className="office-video">
      <h2>Conheça a Contabilizefarma</h2>
      <button className="office-preview" type="button" aria-label="Reproduzir vídeo institucional em tela ampliada" aria-haspopup="dialog" onClick={openVideo}>
        <img src="/contabilize-institucional-novo-poster.jpg" width="540" height="960" alt="" loading="lazy" />
        <span className="office-play" aria-hidden="true"><Play size={26} fill="currentColor" /></span>
      </button>
      <dialog ref={dialog} className="office-video-dialog" aria-labelledby="office-dialog-title" onClose={() => player.current?.pause()}
        onClick={(event) => { if (event.target === event.currentTarget) dialog.current.close(); }}>
        <div className="office-video-panel">
          <header>
            <h2 id="office-dialog-title">Conheça a Contabilizefarma</h2>
            <button className="office-close" type="button" autoFocus aria-label="Fechar vídeo" onClick={() => dialog.current.close()}><X size={21} aria-hidden="true" /></button>
          </header>
          <video ref={player} controls playsInline preload="none" src={source} aria-label="Vídeo institucional da Contabilizefarma" />
        </div>
      </dialog>
    </div>
  );
}

function About() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="quem-somos" className="site-section light about-section" aria-labelledby="about-title">
      <div className="site-width">
        <div className="site-split about-grid">
          <motion.figure className="about-portrait" initial={reduceMotion ? false : { opacity: .55, x: -14 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: .52, ease: 'easeOut' }}>
            <img src="/foto3.png" alt="Paulo Sérgio e Andréia da Contabilize Farma" fetchPriority="high" />
            <figcaption className="about-experience">
              <strong><AnimatedValue value={25} label="Mais de 25">{(count) => `+${count}`}</AnimatedValue></strong>
              <span>Anos de experiência</span>
            </figcaption>
          </motion.figure>
          <div className="about-copy">
            <h1 id="about-title">Não atendemos apenas farmácias. <strong>Somos especialistas nelas.</strong></h1>
            <p>A CONTABILIZEFARMA nasceu com o propósito de oferecer ao segmento farmacêutico uma contabilidade diferenciada, capaz de atuar nas particularidades que envolvem o setor e contribuir efetivamente para o sucesso do negócio.</p>
            <p>Paulo Rezende e Andreia Brugneroto sempre acreditaram que a contabilidade deve ir além do cumprimento das obrigações legais. A contabilidade deve gerar conhecimento, identificar oportunidades, antecipar riscos e auxiliar nas decisões empresariais.</p>
            <p>Nossa especialização permite acompanhar de perto as constantes mudanças na legislação, desenvolver estratégias tributárias e oferecer soluções alinhadas à realidade de cada cliente.</p>
            <p>Administramos mais de R$ 275 milhões/ano em faturamento dos nossos clientes gerando uma economia tributária média de R$7 milhões/ano entre os regimes tributários, sugerindo individualmente o melhor regime de tributação para cada farmacia sem jamais generalizar uma recomendação.</p>
          </div>
        </div>
        <div className="about-media">
          <div className="about-indicators">
            <BusinessMetrics />
            <TaxRegimeChart />
          </div>
          <div className="about-video">
            <OfficeVideo />
            <img className="about-ize" src="/ize.png" width="1080" height="1920" alt="" loading="lazy" />
          </div>
        </div>
      </div>
    </section>
  );
}

function Solutions() {
  return (
    <section id="solucoes" className="site-section light page-with-photo solutions-section" aria-labelledby="services-title">
      <div className="site-width">
        <h1 id="services-title">Nossas soluções</h1>
        <p className="section-lead">Conheça as especialidades que apoiam a gestão da sua farmácia.</p>
        <FeatureCards entries={services} icons={serviceIcons} />
        <nav className="topic-links" aria-label="Explore nossas especialidades">
          <Link to="/planejamento">Planejamento tributário</Link>
          <Link to="/consultoria">Consultoria empresarial</Link>
          <Link to="/abra-sua-farmacia">Abra sua farmácia</Link>
        </nav>
      </div>
    </section>
  );
}

const specialtyPages = {
  planejamento: {
    label: 'Planejamento tributário',
    heading: 'Sua farmácia paga o que realmente deveria pagar de impostos?',
    description: 'Analisamos a operação da sua farmácia para encontrar oportunidades legais de economia. Acompanhamos as mudanças na legislação e os impactos da reforma tributária no setor.',
    entries: [
      ['Análise de regimes tributários', 'Analisamos se o regime tributário adotado pela farmácia é o que melhor oferece economia tributária.'],
      ['Cenários e simulações', 'Comparamos alternativas de tributação com base na operação.'],
      ['Riscos tributários', 'Verificamos classificações fiscais e pontos que exigem atenção.'],
      ['Oportunidades legais', 'Avaliamos benefícios aplicáveis e pagamentos que merecem revisão.'],
      ['Reforma tributária', 'Acompanhamos os efeitos e as oportunidades da reforma tributária no varejo farmacêutico.'],
    ],
    icons: [Calculator, ChartNoAxesCombined, ShieldCheck, Target, FileText],
  },
  consultoria: {
    label: 'Consultoria empresarial',
    heading: 'Sua farmácia vende bem. Mas será que está lucrando bem?',
    description: 'Ajudamos você a entender os números da sua operação para tomar decisões sobre custos, margens, estoques e lucratividade.',
    entries: [
      ['Indicadores de gestão', 'Acompanhe o desempenho e o crescimento da farmácia.'],
      ['Margens de lucro', 'Entenda a margem dos produtos e o resultado da operação.'],
      ['Estoque', 'Avalie como o estoque afeta o dinheiro disponível no caixa.'],
      ['Capital de giro', 'Conheça as necessidades de caixa para manter a operação.'],
      ['Custos e preços', 'Revise despesas e entenda como elas afetam seus preços.'],
    ],
    icons: [ChartNoAxesCombined, Coins, ClipboardCheck, RefreshCw, Calculator],
  },
  abertura: {
    label: 'Abertura de farmácia',
    heading: 'Abra sua farmácia com a gente',
    description: 'Conte com orientação especializada para estruturar sua empresa e começar a operar com a documentação em ordem.',
    entries: [
      ['Estrutura societária', 'Orientação para escolher o formato adequado ao seu projeto.'],
      ['Regime tributário', 'Avaliação das alternativas de tributação para o início da operação.'],
      ['Exigências legais', 'Acompanhamento da regularização e das etapas de abertura.'],
    ],
    icons: [FileText, Calculator, ClipboardCheck],
  },
};

function SpecialtyPage({ specialty }) {
  const { label, heading, description, entries, icons } = specialtyPages[specialty];
  return (
    <section className={`site-section light page-with-photo specialty-page ${specialty}`} aria-labelledby="specialty-title">
      <div className="site-width">
        <div className="specialty-intro">
          <p className="site-kicker">{label}</p>
          <h1 id="specialty-title">{heading}</h1>
          <p>{description}</p>
        </div>
        <FeatureCards entries={entries} icons={icons} />
        {specialty === 'consultoria' && (
          <details className="consulting-questions">
            <summary>Perguntas para avaliar a gestão da sua farmácia</summary>
            <ul className="consulting-list">{consultingQuestions.map((question) => <li key={question}><Check size={18} aria-hidden="true" />{question}</li>)}</ul>
          </details>
        )}
        <Link className="site-button primary specialty-contact" to="/contato">Fale com um especialista</Link>
      </div>
    </section>
  );
}

function Contact() {
  const mapQuery = encodeURIComponent('ContabilizeFarma, Rua Maestro Vila Lobos, 428, Ribeirão Preto - SP');

  function openWhatsApp(event) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    const message = [
      'Olá! Gostaria de falar com um especialista da Contabilize Farma.',
      '',
      `Nome: ${fields.get('name').trim()}`,
      `Farmácia: ${fields.get('pharmacy').trim() || 'A definir'}`,
      `Cidade / UF: ${fields.get('location').trim()}`,
      `WhatsApp: ${fields.get('phone').trim()}`,
      `Interesse: ${fields.get('interest')}`,
    ].join('\n');
    window.open(`${whatsapp}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
  }

  return (
    <section id="contato" className="site-section light page-with-photo site-contact" aria-labelledby="contact-title">
      <div className="site-width site-split contact-grid">
        <div>
          <p className="site-kicker">Contato</p>
          <h1 id="contact-title">Vamos conversar sobre o futuro da sua farmácia?</h1>
          <p>Conte com nossa equipe para abrir uma empresa, avaliar sua tributação ou melhorar os resultados da sua farmácia.</p>
          <a className="inline-link contact-whatsapp" href="https://wa.me/551634415949" target="_blank" rel="noreferrer" aria-label="Fale pelo WhatsApp no número (16) 3441-5949">
            <img src="/whatsapp.svg" width="20" height="20" alt="" />
            (16) 3441-5949
          </a>
          <div className="contact-location">
            <address>Rua Maestro Vila Lobos, 428, Jardim São Luiz<br />Ribeirão Preto/SP</address>
            <iframe className="contact-map" title="Localização da Contabilizefarma no Google Maps" src={`https://www.google.com/maps?q=${mapQuery}&z=16&output=embed`} loading="lazy" allowFullScreen />
            <a className="inline-link" href={googleReviews} target="_blank" rel="noreferrer">Abrir no Google Maps</a>
          </div>
        </div>
        <form className="contact-form" onSubmit={openWhatsApp}>
          <h3>Como podemos ajudar você?</h3>
          <div className="form-fields">
            <label>Nome completo<input name="name" autoComplete="name" required pattern=".*\S.*" /></label>
            <label>Nome da farmácia <span>(opcional)</span><input name="pharmacy" autoComplete="organization" /></label>
            <label>Cidade / UF<input name="location" autoComplete="address-level2" required pattern=".*\S.*" /></label>
            <label>WhatsApp<input name="phone" type="tel" autoComplete="tel" pattern="\+?(?:[\s\(\)\.\-]*[0-9]){10,13}[\s\(\)\.\-]*" title="Informe o número com DDD." required /></label>
          </div>
          <fieldset className="interest-options">
            <legend>Qual é o seu principal interesse?</legend>
            <div>{interests.map((interest) => <label key={interest}><input type="radio" name="interest" value={interest} required />{interest}</label>)}</div>
          </fieldset>
          <button className="site-button primary" type="submit"><MessageCircle size={19} aria-hidden="true" /> Continuar no WhatsApp</button>
          <p className="form-hint">Você poderá revisar a mensagem antes de enviá-la.</p>
        </form>
      </div>
    </section>
  );
}

function Differences() {
  return (
    <section className="site-section light page-with-photo differences" aria-labelledby="differences-title">
      <div className="site-width">
        <h1 id="differences-title">Nossos diferenciais</h1>
        <p className="section-lead">Uma equipe que conhece a rotina da farmácia.</p>
        <FeatureCards entries={differentiators} icons={differenceIcons} />
      </div>
    </section>
  );
}

function Knowledge() {
  return (
    <section className="site-section light page-with-photo knowledge-section" aria-labelledby="knowledge-title">
      <div className="site-width">
        <h1 id="knowledge-title">Central de conhecimento</h1>
        <p className="section-lead">Assuntos que fazem parte da gestão de farmácias e drogarias.</p>
        <div className="feature-grid knowledge-list">
          {knowledge.map(([label, description], index) => {
            const Icon = knowledgeIcons[index];
            return (
              <details className="feature-card icon-motion" key={label}>
                <summary><Icon className="feature-icon" aria-hidden="true" /><span>{label}</span><ChevronDown className="knowledge-chevron" size={18} aria-hidden="true" /></summary>
                <p>{description}</p>
              </details>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function ClientAccess() {
  return (
    <section className="site-section client-access light" aria-labelledby="client-title">
      <div className="site-width site-split">
        <div>
          <h1 id="client-title">Área do cliente</h1>
          <p>Acesse seus documentos e acompanhe as informações da sua empresa pelo eContador.</p>
          <a className="site-button primary" href={eContador} target="_blank" rel="noreferrer">Acessar eContador</a>
        </div>
        <figure className="client-photo" aria-hidden="true">
          <img src="/page-photos/area-do-cliente.jpg" alt="" width="1536" height="1024" />
          <span><Cloud aria-hidden="true" />eContador</span>
        </figure>
      </div>
    </section>
  );
}

function MissingPage() {
  return (
    <div className="site-width site-section light">
      <h1>Página não encontrada</h1>
      <Link to="/" className="inline-link">Voltar para o início</Link>
    </div>
  );
}

export const pageViews = {
  '/': <Home />,
  '/quem-somos': <About />,
  '/solucoes': <Solutions />,
  '/diferenciais': <Differences />,
  '/planejamento': <SpecialtyPage specialty="planejamento" />,
  '/consultoria': <SpecialtyPage specialty="consultoria" />,
  '/abra-sua-farmacia': <SpecialtyPage specialty="abertura" />,
  '/conhecimento': <Knowledge />,
  '/depoimentos': <TestimonialsSection />,
  '/area-do-cliente': <ClientAccess />,
  '/contato': <Contact />,
};

export default function App() {
  const location = useLocation();
  const navigate = useNavigate();
  const reduceMotion = useReducedMotion();
  const main = useRef(null);
  const previousPath = useRef(location.pathname);
  const currentPath = normalizePath(location.pathname);

  useLayoutEffect(() => {
    if (currentPath === '/' && Object.hasOwn(legacyPages, location.hash)) {
      navigate(legacyPages[location.hash], { replace: true });
      return;
    }
    const changedPage = previousPath.current !== location.pathname;
    if (changedPage || !document.querySelector('[data-prerendered]')) updatePageHead(currentPath);
    if (location.hash) {
      document.getElementById(location.hash.slice(1))?.scrollIntoView();
    } else {
      window.scrollTo(0, 0);
      if (changedPage) main.current?.focus({ preventScroll: true });
    }
    previousPath.current = location.pathname;
  }, [currentPath, location.pathname, location.hash, navigate]);

  return (
    <div className="new-site">
      <a href="#conteudo" className="skip-link">Ir para o conteúdo</a>
      <Header />
      <motion.main key={currentPath} ref={main} tabIndex={-1} id="conteudo" className={currentPath === '/' ? 'home-page' : 'interior-page'}
        initial={reduceMotion ? false : { opacity: .72 }} animate={{ opacity: 1 }} transition={{ duration: .35, ease: 'easeOut' }}>
        <Routes location={currentPath}>
          {Object.entries(pageViews).map(([path, element]) => <Route key={path} path={path} element={element} />)}
          <Route path="*" element={<MissingPage />} />
        </Routes>
      </motion.main>
      <Footer />
    </div>
  );
}

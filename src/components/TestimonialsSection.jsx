import { useEffect, useRef, useState } from 'react';
import { useInView, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { googleReviews } from '../siteContent';

const testimonials = [
  ['Gisele Mira Gregório', 'Excelentes profissionais. Parabéns a toda equipe.'],
  ['Estela Estimo', 'Nos sentimos bem amparados trabalhando com a Contabilizefarma. Trabalho sério e de confiança.'],
  ['Carol Guimarães', 'Sempre muito bem atendida. A Paula é muito atenciosa, pronta pra ajudar e sempre tive minhas demandas resolvidas...'],
  ['estudos adm Adm', 'Escritório muito bom e que desenvolve um ótimo trabalho.'],
  ['Tatiana Pereira', 'Atendimento sempre rápido, eficiente e cordial!'],
  ['Daniel Toledo', 'Escritório sério, excelentes profissionais!'],
  ['Julio Cesar', 'Maravilhosa'],
];

export default function TestimonialsSection() {
  const viewport = useRef(null);
  const group = useRef(null);
  const reduceMotion = useReducedMotion();
  const inView = useInView(viewport, { amount: 0.25 });
  const [userPaused, setUserPaused] = useState(null);
  const [hovered, setHovered] = useState(false);
  const paused = userPaused ?? Boolean(reduceMotion);

  useEffect(() => {
    if (paused || hovered || !inView) return;
    const scroller = viewport.current;
    const sequence = group.current;
    let sequenceWidth = sequence.getBoundingClientRect().width;
    const observer = new ResizeObserver(() => { sequenceWidth = sequence.getBoundingClientRect().width; });
    observer.observe(sequence);

    let position = scroller.scrollLeft;
    let previousTime;
    let frame;

    function advance(time) {
      if (previousTime !== undefined && sequenceWidth > scroller.clientWidth) {
        position = (position + Math.min(time - previousTime, 50) * .04) % sequenceWidth;
        scroller.scrollLeft = position;
      }
      previousTime = time;
      frame = requestAnimationFrame(advance);
    }

    frame = requestAnimationFrame(advance);
    return () => { cancelAnimationFrame(frame); observer.disconnect(); };
  }, [hovered, inView, paused]);

  function step(direction) {
    const element = viewport.current;
    const sequenceWidth = group.current.getBoundingClientRect().width;
    const card = group.current.firstElementChild;
    const distance = card.nextElementSibling.offsetLeft - card.offsetLeft;
    setUserPaused(true);
    if (direction === -1 && element.scrollLeft < distance) element.scrollLeft += sequenceWidth;
    if (direction === 1 && element.scrollLeft >= sequenceWidth) element.scrollLeft -= sequenceWidth;
    element.scrollBy({ left: direction * distance, behavior: reduceMotion ? 'instant' : 'smooth' });
  }

  return (
    <section id="depoimentos" className="site-section light page-with-photo testimonials-section" aria-labelledby="reviews-title">
      <div className="site-width">
        <h1 id="reviews-title">Depoimentos de clientes</h1>
        <p className="section-lead">O que dizem os clientes que contam com a nossa equipe.</p>
      </div>
      <div id="review-carousel" className="review-carousel" role="region" aria-label="Carrossel de depoimentos" tabIndex={0} ref={viewport}
        onFocus={() => setUserPaused(true)} onTouchStart={() => setUserPaused(true)}
        onWheel={(event) => { if (event.deltaX) setUserPaused(true); }}
        onPointerEnter={(event) => { if (event.pointerType === 'mouse') setHovered(true); }} onPointerLeave={() => setHovered(false)}>
        <div className="review-track">
          {[false, true].map((copy) => (
            <ul className="review-sequence" key={String(copy)} ref={copy ? null : group} aria-hidden={copy || undefined}>
              {testimonials.map(([name, quote]) => (
                <li key={name}>
                  <figure className="review-card">
                    <figcaption><span className="review-avatar" aria-hidden="true">{name[0].toUpperCase()}</span>{name}</figcaption>
                    <span className="review-stars" role="img" aria-label="5 de 5 estrelas">★★★★★</span>
                    <blockquote>“{quote}”</blockquote>
                  </figure>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
      <div className="site-width review-toolbar">
        <div className="review-controls" aria-label="Controles do carrossel">
          <button type="button" aria-label="Depoimento anterior" aria-controls="review-carousel" onClick={() => step(-1)}><ChevronLeft size={19} aria-hidden="true" /></button>
          <button type="button" aria-label={paused ? 'Reproduzir depoimentos' : 'Pausar depoimentos'} aria-controls="review-carousel" onClick={() => setUserPaused(!paused)}>
            {paused ? <Play size={17} aria-hidden="true" /> : <Pause size={17} aria-hidden="true" />}
          </button>
          <button type="button" aria-label="Próximo depoimento" aria-controls="review-carousel" onClick={() => step(1)}><ChevronRight size={19} aria-hidden="true" /></button>
        </div>
        <a className="site-button primary" href={googleReviews} target="_blank" rel="noreferrer">Ver avaliações no Google</a>
      </div>
    </section>
  );
}

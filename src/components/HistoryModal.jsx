import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Maximize2, Minimize2, X } from 'lucide-react';

const historyData = [
  {
    year: "2001",
    title: "O início",
    text: "Paulo Sérgio funda a PSC Assessoria e começa a atender em sua residência, antes de ter um escritório próprio.",
    image: "/history/01.png"
  },
  {
    year: "2007",
    title: "Novos membros",
    text: "Seis anos após a fundação, Andréia Brugneroto ingressa na PSC como jovem aprendiz e começa a construir sua trajetória na empresa.",
    image: "/history/02.png"
  },
  {
    year: "2010",
    title: "Crescimento",
    text: "Com os primeiros clientes e dois colaboradores, a PSC aluga suas primeiras salas e estabelece o escritório de contabilidade.",
    image: "/history/03.jpg"
  },
  {
    year: "2011 / 2012",
    title: "Parcerias",
    text: "A PSC fortalece suas parcerias e amplia a carteira de clientes e a equipe.",
    image: "/history/04.jpg"
  },
  {
    year: "2014",
    title: "Novo espaço",
    text: "O aumento da demanda leva a PSC a ampliar a equipe e se mudar para um escritório maior.",
    image: "/history/05.jpg"
  },
  {
    year: "2022",
    title: "Perspectivas",
    text: "Com mais de duas décadas de atuação em contabilidade, a PSC passa a ocupar um prédio inteiro para sua equipe.",
    image: "/history/06.jpg"
  },
  {
    year: "2024",
    title: "Evolução",
    text: "A PSC Contabilidade dá lugar à Contabilize Farma e direciona sua assessoria contábil ao varejo farmacêutico, com atendimento em todo o Brasil.",
    image: "/history/07.png"
  }
];

export default function HistoryModal({ isOpen, onClose }) {
  const dialog = useRef(null);
  const reduceMotion = useReducedMotion();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const item = historyData[currentIndex];

  useEffect(() => {
    const node = dialog.current;
    if (isOpen && !node.open) node.showModal();
    if (!isOpen && node.open) node.close();
  }, [isOpen]);

  function changePhoto(step) {
    setCurrentIndex((index) => (index + step + historyData.length) % historyData.length);
  }

  function handleKeys(event) {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      changePhoto(-1);
    }
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      changePhoto(1);
    }
  }

  function closeHistory() {
    setCurrentIndex(0);
    setExpanded(false);
    onClose();
  }

  return (
    <dialog
      ref={dialog}
      className={expanded ? 'history-dialog is-expanded' : 'history-dialog'}
      aria-labelledby="history-title"
      onClose={closeHistory}
      onKeyDown={handleKeys}
      onClick={(event) => { if (event.target === event.currentTarget) dialog.current.close(); }}
    >
      {isOpen && (
        <>
          <header className="history-header">
            <h2 id="history-title">Nossa história</h2>
            <button className="history-icon" type="button" autoFocus aria-label="Fechar história" onClick={() => dialog.current.close()}><X size={21} aria-hidden="true" /></button>
          </header>
          <div className="history-body">
            <button className="history-photo" type="button" aria-pressed={expanded} aria-label={expanded ? 'Reduzir foto' : 'Ampliar foto'} onClick={() => setExpanded(!expanded)}>
              <motion.img key={item.image} src={item.image} alt={`${item.year} — ${item.title}`} initial={reduceMotion ? false : { opacity: .35 }} animate={{ opacity: 1 }} transition={{ duration: .28 }} />
              <span className="history-zoom" aria-hidden="true">{expanded ? <Minimize2 size={19} /> : <Maximize2 size={19} />}</span>
            </button>
            <div className="history-copy" aria-live="polite">
              <p className="history-year">{item.year}</p>
              <h3>{item.title}</h3>
              <p className="history-description">{item.text}</p>
            </div>
          </div>
          <div className="history-navigation">
            <div className="history-arrows">
              <button className="history-icon" type="button" aria-label="Foto anterior" onClick={() => changePhoto(-1)}><ChevronLeft size={22} aria-hidden="true" /></button>
              <button className="history-icon" type="button" aria-label="Próxima foto" onClick={() => changePhoto(1)}><ChevronRight size={22} aria-hidden="true" /></button>
              <span className="history-position" aria-live={expanded ? 'polite' : undefined}>{currentIndex + 1} de {historyData.length}</span>
            </div>
            <ul className="history-thumbnails" aria-label="Marcos da história">
              {historyData.map(({ year, title, image }, index) => (
                <li key={year}>
                  <button type="button" aria-label={`${year} — ${title}`} aria-pressed={index === currentIndex} onClick={() => setCurrentIndex(index)}>
                    <img src={image} alt="" loading="lazy" />
                    <span>{year}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </>
      )}
    </dialog>
  );
}

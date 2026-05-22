import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

const historyData = [
  {
    year: "2001",
    title: "O início",
    text: "Nossa história começa com Paulo Sérgio, um jovem consultor cheio de sonhos, que resolve assumir riscos e se tornar maquinista da própria carreira. Assim, nasceu a PSC Assessoria, na residência do nosso fundador, ainda sem um espaço próprio físico.",
    image: "/history/01.png"
  },
  {
    year: "2007",
    title: "Novos membros",
    text: "Seis anos após a fundação, o time ganha uma nova integrante, Andréia Brugneroto, que chega como Jovem Aprendiz, e rapidamente se adapta e cresce, compartilhando a mesma visão e cultura que movem a PSC.",
    image: "/history/02.png"
  },
  {
    year: "2010",
    title: "Crescimento",
    text: "Caminhando para os primeiros passos de sua individualidade, nasce o nosso escritório de contabilidade. Com uma certa dose de loucura, poucos clientes e dois colaboradores com muitas responsabilidades, as primeiras salas são locadas.",
    image: "/history/03.jpg"
  },
  {
    year: "2011 / 2012",
    title: "Parcerias",
    text: "Com o passar dos anos e muito esforço, vemos nossa dedicação se transform em novas parcerias, relacionamentos fortalecidos, novos clientes e também novos colaboradores. Incentivos que continuam nos impulsionando a crescer!",
    image: "/history/04.jpg"
  },
  {
    year: "2014",
    title: "Novo espaço",
    text: "As demandas aumentam e, com isso, é necessário expandir nosso time e nosso espaço físico. O antigo espaço já não suportava nossa equipe e expectativas. Assim, iniciamos mais uma mudança.",
    image: "/history/05.jpg"
  },
  {
    year: "2022",
    title: "Perspectivas",
    text: "Com mais de 20 anos de existência no mercado da contabilidade e com muitas novas expectativas e avançando, chegamos a conclusão que era o momento de criar novas oportunidades. Pela primeira vez, em 2022 ocupamos um prédio inteiro, só para nossa equipe!",
    image: "/history/06.jpg"
  },
  {
    year: "2024",
    title: "Evolução",
    text: "Mudar é preciso. Com a conquista de novos clientes e buscando sempre o crescimento de forma saudável, entendemos que era hora de nos reposicionarmos no mercado e vivermos um novo momento. A PSC Contabilidade dá lugar a ContabilizeFarma, que nasce como muito mais do que um escritório de contabilidade. Agora, somos uma plataforma que faz assessoramento contábil de forma prática e eficiente para todo o Brasil!",
    image: "/history/07.png"
  }
];

const HistoryModal = ({ isOpen, onClose }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  if (!isOpen) return null;

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % historyData.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? historyData.length - 1 : prev - 1));
  };

  const currentItem = historyData[currentIndex];

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/80 backdrop-blur-md"
        />
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-5xl bg-navy-900 rounded-[32px] overflow-hidden shadow-2xl border border-white/10"
        >
          {/* Close Button */}
          <button 
            onClick={onClose}
            className="absolute top-6 right-6 z-20 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
          >
            <X size={20} />
          </button>

          <div className="flex flex-col md:flex-row h-full">
            {/* Image Section */}
            <div className="w-full md:w-1/2 relative bg-black/20 min-h-[300px] md:min-h-[500px]">
              <motion.img 
                key={`img-${currentIndex}`}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4 }}
                src={currentItem.image} 
                alt={currentItem.title}
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-900 via-navy-900/40 to-transparent md:hidden"></div>
              <div 
                className="absolute inset-0 hidden md:block" 
                style={{ background: 'linear-gradient(to right, transparent 85%, #000b14 100%)' }}
              ></div>
            </div>

            {/* Content Section */}
            <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col justify-center relative">
              <motion.div
                key={`content-${currentIndex}`}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: 0.1 }}
              >
                <div className="text-gold-500 font-heading text-5xl font-bold mb-2">
                  {currentItem.year}
                </div>
                <h3 className="text-3xl font-bold text-white mb-6">
                  {currentItem.title}
                </h3>
                <p className="text-gray-300 text-lg leading-relaxed">
                  {currentItem.text}
                </p>
              </motion.div>

              {/* Navigation Controls */}
              <div className="mt-12 flex items-center justify-between">
                <div className="flex gap-4">
                  <button 
                    onClick={prevSlide}
                    className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-white/10 hover:border-white/40 transition-all"
                  >
                    <ChevronLeft size={24} />
                  </button>
                  <button 
                    onClick={nextSlide}
                    className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-white/10 hover:border-white/40 transition-all"
                  >
                    <ChevronRight size={24} />
                  </button>
                </div>
                
                <div className="text-white/50 text-sm font-medium">
                  {currentIndex + 1} / {historyData.length}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default HistoryModal;

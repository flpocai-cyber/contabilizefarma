import React from 'react';
import { Star, ShieldCheck } from 'lucide-react';

// Real Google Reviews Data
const testimonials = [
  {
    id: 1,
    name: 'Gisele Mira Gregório',
    role: '9 meses atrás',
    initial: 'G',
    initialBg: 'bg-[#AB47BC]',
    content: 'Excelentes profissionais. Parabéns a toda equipe.',
    rating: 5,
  },
  {
    id: 2,
    name: 'Julio Cesar',
    role: '9 meses atrás',
    initial: 'J',
    initialBg: 'bg-[#AB47BC]',
    content: 'Maravilhosa',
    rating: 5,
  },
  {
    id: 3,
    name: 'Estela Estimo',
    role: '9 meses atrás',
    initial: 'E',
    initialBg: 'bg-[#8D6E63]',
    content: 'Nos sentimos bem amparados trabalhando com a Contabilizefarma.Trabalho sério e de confiança.',
    rating: 5,
  },
  {
    id: 4,
    name: 'Carol Guimarães',
    role: '9 meses atrás',
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=faces&auto=format&q=80',
    content: 'Sempre muito bem atendida. A Paula é muito atenciosa, pronta pra ajudar e sempre tive minhas demandas resolvidas...',
    rating: 5,
  },
  {
    id: 5,
    name: 'estudos adm Adm',
    role: '9 meses atrás',
    initial: 'e',
    initialBg: 'bg-[#8D6E63]',
    content: 'Escritório muito bom e que desenvolve um ótimo trabalho.',
    rating: 5,
  },
  {
    id: 6,
    name: 'Tatiana Pereira',
    role: '9 meses atrás',
    initial: 'T',
    initialBg: 'bg-[#8D6E63]',
    content: 'Atendimento sempre rápido, eficiente e cordial!',
    rating: 5,
  },
  {
    id: 7,
    name: 'Daniel Toledo',
    role: '9 meses atrás',
    initial: 'D',
    initialBg: 'bg-[#5C6BC0]',
    content: 'Escritório sério, excelentes profissionais!',
    rating: 5,
  }
];

const TestimonialsSection = () => {
  return (
    <section className="py-24 bg-white relative overflow-hidden">
      {/* CSS Animation injected safely into the component */}
      <style>
        {`
          @keyframes scroll-marquee {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
          .animate-scroll-marquee {
            animation: scroll-marquee 40s linear infinite;
            will-change: transform;
          }
        `}
      </style>
      
      <div className="container mx-auto px-4 md:px-6 lg:max-w-7xl">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gray-100 border border-gray-200 mb-6">
              <img src="https://upload.wikimedia.org/wikipedia/commons/c/c1/Google_%22G%22_logo.svg" alt="Google" className="w-5 h-5" />
              <span className="text-sm font-semibold text-navy-900 uppercase tracking-wider">Avaliações Reais</span>
            </div>
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-navy-900 leading-tight">
              O que dizem as farmácias que já lucram mais com a nossa ajuda.
            </h2>
          </div>

          <div className="flex items-center gap-4">
            <div className="text-right">
              <div className="text-2xl font-bold text-navy-900">Excelente</div>
              <div className="text-sm text-text-muted">Com base em 105 avaliações</div>
            </div>
            <div className="flex -space-x-4">
              <div className="w-12 h-12 rounded-full bg-gray-200 border-2 border-white flex items-center justify-center font-bold text-gray-500 overflow-hidden"><img src="https://i.pravatar.cc/100?img=11" alt="User" /></div>
              <div className="w-12 h-12 rounded-full bg-gray-200 border-2 border-white flex items-center justify-center font-bold text-gray-500 overflow-hidden"><img src="https://i.pravatar.cc/100?img=32" alt="User" /></div>
              <div className="w-12 h-12 rounded-full bg-gray-200 border-2 border-white flex items-center justify-center font-bold text-gray-500 overflow-hidden"><img src="https://i.pravatar.cc/100?img=12" alt="User" /></div>
              <div className="w-12 h-12 rounded-full bg-gold-500 border-2 border-white flex items-center justify-center text-sm font-bold text-navy-900">+100</div>
            </div>
          </div>
        </div>
      </div>

      {/* Infinite Looping Marquee */}
      <div className="relative w-full overflow-hidden mt-8 group">
        
        {/* Gradient fades for the edges (Left and Right) */}
        <div className="absolute top-0 bottom-0 left-0 w-16 md:w-40 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none"></div>
        <div className="absolute top-0 bottom-0 right-0 w-16 md:w-40 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none"></div>

        {/* Scrolling Container */}
        <div className="flex animate-scroll-marquee group-hover:[animation-play-state:paused] w-max py-4">
          
          {/* First Set of Cards */}
          <div className="flex gap-6 md:gap-8 pr-6 md:pr-8">
            {testimonials.map((testi) => (
              <div
                key={`set1-${testi.id}`}
                className="w-[320px] md:w-[380px] shrink-0 bg-white rounded-2xl p-8 shadow-[0_5px_20px_rgba(0,0,0,0.05)] border border-gray-100 flex flex-col relative transition-transform duration-300 hover:-translate-y-2 cursor-pointer"
              >
                {/* Google G Logo in Corner */}
                <div className="absolute top-6 right-6 opacity-40">
                  <img src="https://upload.wikimedia.org/wikipedia/commons/c/c1/Google_%22G%22_logo.svg" alt="Google" className="w-6 h-6" />
                </div>

                {/* Author Info */}
                <div className="flex items-center gap-4 mb-6">
                  {testi.image ? (
                    <div className="w-14 h-14 rounded-full overflow-hidden shadow-md">
                      <img src={testi.image} alt={testi.name} className="w-full h-full object-cover grayscale" />
                    </div>
                  ) : (
                    <div className={`w-14 h-14 rounded-full ${testi.initialBg} flex items-center justify-center text-white text-xl font-medium uppercase shadow-md`}>
                      {testi.initial}
                    </div>
                  )}
                  <div>
                    <h4 className="font-bold text-navy-900 text-lg">{testi.name}</h4>
                    <p className="text-sm text-text-muted">{testi.role}</p>
                  </div>
                </div>

                {/* Stars & Verified */}
                <div className="flex items-center gap-2 mb-4">
                  <div className="flex gap-1">
                    {[...Array(testi.rating)].map((_, i) => (
                      <Star key={i} size={18} className="fill-gold-500 text-gold-500" />
                    ))}
                  </div>
                  <ShieldCheck size={18} className="text-blue-500 ml-1" />
                </div>

                {/* Content */}
                <p className="text-gray-600 text-base md:text-lg italic leading-relaxed flex-grow">
                  "{testi.content}"
                </p>
              </div>
            ))}
          </div>

          {/* Second Set of Cards (Duplicated for perfect infinite loop) */}
          <div className="flex gap-6 md:gap-8 pr-6 md:pr-8">
            {testimonials.map((testi) => (
              <div
                key={`set2-${testi.id}`}
                className="w-[320px] md:w-[380px] shrink-0 bg-white rounded-2xl p-8 shadow-[0_5px_20px_rgba(0,0,0,0.05)] border border-gray-100 flex flex-col relative transition-transform duration-300 hover:-translate-y-2 cursor-pointer"
              >
                {/* Google G Logo in Corner */}
                <div className="absolute top-6 right-6 opacity-40">
                  <img src="https://upload.wikimedia.org/wikipedia/commons/c/c1/Google_%22G%22_logo.svg" alt="Google" className="w-6 h-6" />
                </div>

                {/* Author Info */}
                <div className="flex items-center gap-4 mb-6">
                  {testi.image ? (
                    <div className="w-14 h-14 rounded-full overflow-hidden shadow-md">
                      <img src={testi.image} alt={testi.name} className="w-full h-full object-cover grayscale" />
                    </div>
                  ) : (
                    <div className={`w-14 h-14 rounded-full ${testi.initialBg} flex items-center justify-center text-white text-xl font-medium uppercase shadow-md`}>
                      {testi.initial}
                    </div>
                  )}
                  <div>
                    <h4 className="font-bold text-navy-900 text-lg">{testi.name}</h4>
                    <p className="text-sm text-text-muted">{testi.role}</p>
                  </div>
                </div>

                {/* Stars & Verified */}
                <div className="flex items-center gap-2 mb-4">
                  <div className="flex gap-1">
                    {[...Array(testi.rating)].map((_, i) => (
                      <Star key={i} size={18} className="fill-gold-500 text-gold-500" />
                    ))}
                  </div>
                  <ShieldCheck size={18} className="text-blue-500 ml-1" />
                </div>

                {/* Content */}
                <p className="text-gray-600 text-base md:text-lg italic leading-relaxed flex-grow">
                  "{testi.content}"
                </p>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;

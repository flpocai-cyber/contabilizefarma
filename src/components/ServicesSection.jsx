import React from 'react';
import { motion } from 'framer-motion';

const services = [
  {
    img: "/contabilidade.png",
    alt: "Contabilidade",
    delay: 0.1
  },
  {
    img: "/consultoria.png",
    alt: "Consultoria",
    delay: 0.2
  },
  {
    img: "/auditoria-e-impostos.png",
    alt: "Auditoria e Impostos",
    delay: 0.3
  }
];

const ServicesSection = () => {
  return (
    <section id="services" className="relative z-20 py-24 lg:py-32 bg-gray-50 scroll-mt-24">
      <div className="container mx-auto px-4 md:px-6 lg:max-w-7xl">
        {/* Services Cards Container */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          
          {services.map((srv, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: srv.delay }}
              whileHover={{ y: -10 }}
              className="rounded-[2rem] overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.15)] hover:shadow-[0_20px_50px_rgba(229,169,59,0.3)] transition-all duration-300 border border-white/10 cursor-pointer group"
            >
              <div className="relative w-full h-full">
                {/* Overlay escuro para garantir o tom azul marinho */}
                <div className="absolute inset-0 bg-navy-900/40 z-10 pointer-events-none group-hover:bg-navy-900/20 transition-all duration-500"></div>
                <img 
                  src={srv.img} 
                  alt={srv.alt} 
                  className="w-full h-auto object-cover saturate-[0.65] brightness-[0.75] contrast-[1.15] hue-rotate-[-5deg] group-hover:saturate-[0.8] group-hover:brightness-[0.85] transition-all duration-500" 
                />
              </div>
            </motion.div>
          ))}

        </div>
      </div>
    </section>
  );
};

export default ServicesSection;

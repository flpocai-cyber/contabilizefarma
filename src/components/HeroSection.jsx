import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, FileText } from 'lucide-react';

const HeroSection = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-32 pb-32 md:pb-48 overflow-hidden bg-navy-900">
      
      {/* Background Video */}
      <video 
        autoPlay 
        loop 
        muted 
        playsInline 
        className="absolute inset-0 w-full h-full object-cover z-0 opacity-40 mix-blend-luminosity"
        src="/intro.mp4"
      ></video>
      
      {/* Gradients to ensure text readability */}
      <div className="absolute inset-0 bg-gradient-to-r from-navy-900 via-navy-900/80 to-transparent z-0"></div>
      <div className="absolute inset-0 bg-gradient-to-t from-navy-900 via-transparent to-transparent z-0"></div>

      <div className="container mx-auto px-4 md:px-6 lg:max-w-7xl relative z-10">
        <div className="max-w-3xl">
          
          {/* Main Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-block px-4 py-1.5 mb-6 rounded-full border border-gold-500/30 bg-gold-500/10 backdrop-blur-sm">
              <span className="text-gold-500 font-semibold tracking-wide text-sm uppercase">
                Contabilidade para Farmácias
              </span>
            </div>
            
            <h1 className="font-heading text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-[1.1] mb-6">
              Lucro e conformidade para a sua <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-400 to-gold-600">farmácia</span>
            </h1>
            
            <p className="text-lg md:text-xl text-gray-300 mb-10 leading-relaxed max-w-2xl">
              Especialistas em contabilidade para o varejo farmacêutico. Transformamos a complexidade tributária em resultados reais para o seu negócio crescer com segurança.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <a 
                href="https://wa.me/551634415949" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="px-8 py-4 rounded-full bg-gold-500 hover:bg-gold-600 text-navy-900 font-bold text-lg transition-all shadow-[0_0_20px_rgba(212,175,55,0.4)] hover:shadow-[0_0_30px_rgba(212,175,55,0.6)] flex items-center justify-center gap-2 group"
              >
                Fale com um especialista
                <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
              </a>
              
              <a href="#services" className="px-8 py-4 rounded-full bg-white/10 hover:bg-white/20 text-white font-semibold text-lg backdrop-blur-md transition-all border border-white/20 flex items-center justify-center gap-2">
                <FileText size={20} />
                Conheça nossos serviços
              </a>
            </div>
            
            <div className="mt-12 flex items-center gap-6 text-sm text-gray-400 font-medium">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                Atendimento 100% Online
              </div>
              <div className="w-1 h-1 rounded-full bg-gray-600"></div>
              <div>Cobertura Nacional</div>
            </div>
          </motion.div>

        </div>
      </div>
      
      {/* Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10 hidden md:flex"
      >
        <span className="text-white/60 text-xs font-medium uppercase tracking-widest">Role para baixo</span>
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center p-1">
          <motion.div 
            animate={{ y: [0, 12, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="w-1.5 h-1.5 bg-gold-500 rounded-full"
          />
        </div>
      </motion.div>
    </section>
  );
};

export default HeroSection;

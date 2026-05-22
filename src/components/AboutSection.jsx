import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';

const AboutSection = ({ onOpenHistory }) => {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-4 md:px-6 lg:max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <motion.div 
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative mt-8 md:mt-0"
          >
            {/* Dark Blue 3D Square Behind */}
            <div className="absolute top-[10%] left-0 w-full h-[80%] bg-navy-900 rounded-3xl shadow-2xl transform -translate-x-4 md:-translate-x-8"></div>

            <div className="rounded-3xl relative z-10" style={{
              maskImage: 'linear-gradient(to bottom, black 75%, transparent 100%)',
              WebkitMaskImage: 'linear-gradient(to bottom, black 75%, transparent 100%)'
            }}>
              <img 
                src="/foto1.png" 
                alt="Equipe Contabilize Farma" 
                className="w-full h-auto object-cover rounded-3xl"
              />
            </div>
            
            {/* Experience Badge */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="absolute bottom-16 md:bottom-24 right-4 md:-right-4 bg-navy-900 text-white p-8 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.4)] border border-white/10 z-20"
            >
              <div className="text-5xl font-heading font-bold text-gold-500 mb-2">+25</div>
              <div className="text-sm font-medium uppercase tracking-wider text-ice-blue">Anos de<br />Experiência</div>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-navy-900 mb-6">
              Sua farmácia nas mãos de quem realmente <span className="text-gold-500">entende do setor</span>.
            </h2>
            
            <p className="text-gray-600 text-lg leading-relaxed mb-6">
              Nascida a partir da consolidada trajetória da PSC Contabilidade, a <strong>Contabilize Farma</strong> surgiu com um propósito claro: prover assessoria contábil e fiscal altamente especializada para o setor de drogarias e farmácias.
            </p>
            
            <p className="text-gray-600 text-lg leading-relaxed mb-8">
              Atuamos de forma <strong>100% virtual em todo o Brasil</strong>, unindo tecnologia de ponta para simplificar o seu dia a dia com um atendimento humano, próximo e focado em aumentar a lucratividade do seu negócio.
            </p>

            <ul className="space-y-4">
              {[
                "Atendimento 100% Virtual e Humanizado",
                "Foco Exclusivo no Varejo Farmacêutico",
                "Tecnologia e Sistemas Integrados"
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-3">
                  <CheckCircle2 className="w-6 h-6 text-accent-green flex-shrink-0" />
                  <span className="text-navy-900 font-semibold text-lg">{item}</span>
                </li>
              ))}
            </ul>
            
            <button 
              onClick={onOpenHistory}
              className="mt-8 px-8 py-4 rounded-full bg-navy-900 hover:bg-navy-800 text-white font-bold text-lg transition-all shadow-[0_10px_20px_rgba(10,25,47,0.2)] hover:-translate-y-1"
            >
              Conheça nossa história
            </button>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default AboutSection;

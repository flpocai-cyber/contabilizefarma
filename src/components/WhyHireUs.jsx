import React from 'react';
import { motion } from 'framer-motion';

const WhyHireUs = () => {
  return (
    <section id="diferenciais" className="py-16 lg:py-20 bg-navy-900 relative overflow-hidden scroll-mt-20">
      {/* Background abstract shapes */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-navy-800/50 to-transparent"></div>
      <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-gold-500/10 rounded-full blur-3xl"></div>

      <div className="container mx-auto px-4 md:px-6 lg:max-w-7xl relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Text */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7 xl:col-span-8 text-white"
          >
            <h2 className="font-heading text-3xl md:text-4xl font-bold mb-6 leading-tight">
              Por que contratar uma contabilidade especialista em <span className="text-gold-500">farmácias?</span>
            </h2>
            
            <div className="space-y-3 md:space-y-4 text-gray-300 text-base leading-normal">
              <p>
                Todo empresário, dono de Farmácia e/ou Drogaria provavelmente já se enrolou pelo menos uma vez com a quantidade de burocracia com a qual precisa lidar.
              </p>
              <p>
                Esse é um segmento complexo e é mais do que necessário contar com uma contabilidade de farmácia que entenda a rotina do seu negócio.
              </p>
              <p>
                Gestão de produtos, gestão de funcionários, gestão de impostos, controle de qualidade, manutenção sanitária e uma série de outras ações são indispensáveis para uma farmácia ser bem-sucedida e ficar longe das armadilhas burocráticas.
              </p>
              <p>
                E nós, da <span className="text-white font-semibold">Contabilize Farma</span>, estamos aqui para te ajudar. Com mais de duas décadas de expertise na área contábil, nossa equipe está pronta para atender suas necessidades de forma personalizada.
              </p>
              <p className="font-semibold text-white border-l-4 border-gold-500 pl-5 py-3 bg-navy-800/40 rounded-r-xl shadow-inner">
                O nosso grande diferencial é o foco exclusivo em farmácias e drogarias. Isso não é apenas uma escolha, é o nosso compromisso em entender profundamente particularidades e desafios desse setor.
              </p>
              <p>
                Ao escolher a Contabilize Farma, você não está apenas optando por um serviço contábil, mas por um parceiro que compreende a sua realidade e está dedicado ao sucesso do seu negócio.
              </p>
            </div>
          </motion.div>

          {/* Right Column: Image */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative lg:col-span-5 xl:col-span-4 mt-12 lg:mt-0"
          >
            <div className="relative flex justify-center">
              <img 
                src="/ize.png" 
                alt="Especialista Contabilize Farma" 
                className="w-full h-auto object-contain drop-shadow-2xl max-w-sm lg:max-w-none"
              />
            </div>
            
            {/* Decorative glows behind image */}
            <div className="absolute -top-6 -right-6 w-32 h-32 bg-gold-500/20 blur-3xl rounded-full -z-10"></div>
            <div className="absolute -bottom-6 -left-6 w-40 h-40 bg-ice-blue/20 blur-3xl rounded-full -z-10"></div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default WhyHireUs;

import React from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, MessageCircle } from 'lucide-react';

const ContactSection = () => {
  return (
    <section id="contact" className="py-24 bg-white relative">
      <div className="container mx-auto px-4 md:px-6 lg:max-w-7xl">
        <div className="bg-navy-900 rounded-[40px] p-8 md:p-16 relative overflow-hidden shadow-2xl">
          
          {/* Abstract Gold Shapes */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-gold-500 rounded-full blur-[100px] opacity-20 transform translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-ice-blue rounded-full blur-[120px] opacity-10 transform -translate-x-1/2 translate-y-1/2" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            
            <div>
              <h2 className="font-heading text-4xl md:text-5xl font-bold text-white mb-6">
                Pronto para <span className="text-gold-500">otimizar os lucros</span> da sua farmácia?
              </h2>
              <p className="text-text-muted text-lg mb-10 leading-relaxed max-w-lg">
                Fale com nossos especialistas agora mesmo. Oferecemos uma análise inicial sem compromisso para entender as necessidades do seu negócio.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center border border-white/10">
                    <Phone className="w-5 h-5 text-gold-500" />
                  </div>
                  <div>
                    <p className="text-sm text-text-muted">Ligue para nós</p>
                    <p className="text-white font-semibold text-lg">(16) 3441-5949</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center border border-white/10">
                    <Mail className="w-5 h-5 text-gold-500" />
                  </div>
                  <div>
                    <p className="text-sm text-text-muted">E-mail</p>
                    <p className="text-white font-semibold text-lg">contato@contabilizefarma.com.br</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center border border-white/10">
                    <MapPin className="w-5 h-5 text-gold-500" />
                  </div>
                  <div>
                    <p className="text-sm text-text-muted">Matriz Física (Atendimento Nacional)</p>
                    <p className="text-white font-semibold text-lg">Rua Maestro Vila Lobos, 428 - Ribeirão Preto/SP</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex justify-center lg:justify-end">
              <motion.a 
                href="https://wa.me/551634415949"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-[#25D366] hover:bg-[#20bd5a] text-white p-8 md:p-10 rounded-3xl shadow-[0_20px_50px_rgba(37,211,102,0.3)] flex flex-col items-center gap-4 text-center group transition-colors w-full max-w-sm"
              >
                <MessageCircle className="w-16 h-16" />
                <div>
                  <h3 className="font-heading font-bold text-2xl mb-2">Chamar no WhatsApp</h3>
                  <p className="text-white/80">Atendimento rápido e humano</p>
                </div>
                <div className="mt-4 px-6 py-2 bg-white/20 rounded-full font-semibold group-hover:bg-white group-hover:text-[#25D366] transition-colors">
                  Iniciar conversa
                </div>
              </motion.a>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;

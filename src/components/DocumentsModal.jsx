import React from 'react';
import Modal from './Modal';

const DocumentsModal = ({ isOpen, onClose }) => {
  const services = [
    { 
      id: 1,
      image: "/icone_1.png", 
      alt: "Contabilize Farma",
      text: "Acesse seus documentos no aplicativo Contabilize Farma", 
      link: "https://econtador.alterdata.com.br/pscassessoriaecontabilidade" 
    },
    { 
      id: 2,
      image: "/icone_2.png", 
      alt: "NF Stock",
      text: "Acesse aqui suas Notas Fiscais", 
      link: "https://nfstock.alterdata.com.br/" 
    }
  ];

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Acesso do Cliente">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {services.map((service) => (
          <a 
            key={service.id}
            href={service.link}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center justify-between p-8 bg-white rounded-[2rem] shadow-[0_10px_30px_rgba(0,0,0,0.15)] hover:shadow-[0_20px_40px_rgba(0,0,0,0.25)] hover:-translate-y-2 transition-all duration-300 group text-center min-h-[300px]"
          >
            <div className="flex-1 flex items-center justify-center w-full mb-6">
              <img 
                src={service.image} 
                alt={service.alt}
                className="max-h-36 object-contain group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            <p className="text-navy-900 font-bold text-[15px] leading-snug w-full max-w-[220px]">
              {service.text}
            </p>
          </a>
        ))}
      </div>
    </Modal>
  );
};

export default DocumentsModal;

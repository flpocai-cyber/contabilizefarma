import React, { useState } from 'react';
import Modal from './Modal';
import { Send } from 'lucide-react';

const CareersModal = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    area: 'Contábil'
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = `Novo Currículo - ${formData.area} - ${formData.name}`;
    const body = `Nome: ${formData.name}%0D%0AEmail: ${formData.email}%0D%0ATelefone: ${formData.phone}%0D%0AÁrea de Interesse: ${formData.area}%0D%0A%0D%0A(Por favor, anexe seu currículo a este e-mail antes de enviar)`;
    window.location.href = `mailto:contato@contabilizefarma.com.br?subject=${subject}&body=${body}`;
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Trabalhe Conosco">
      <form onSubmit={handleSubmit} className="space-y-4">
        
        <div>
          <label className="block text-sm font-medium text-text-muted mb-1">Nome Completo</label>
          <input 
            type="text" 
            required
            className="w-full bg-navy-900 border border-white/10 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-gold-500 focus:ring-1 focus:ring-gold-500 transition-colors"
            onChange={(e) => setFormData({...formData, name: e.target.value})}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-text-muted mb-1">E-mail</label>
            <input 
              type="email" 
              required
              className="w-full bg-navy-900 border border-white/10 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-gold-500 transition-colors"
              onChange={(e) => setFormData({...formData, email: e.target.value})}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-text-muted mb-1">Telefone / WhatsApp</label>
            <input 
              type="tel" 
              required
              className="w-full bg-navy-900 border border-white/10 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-gold-500 transition-colors"
              onChange={(e) => setFormData({...formData, phone: e.target.value})}
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-text-muted mb-1">Área de Interesse</label>
          <select 
            className="w-full bg-navy-900 border border-white/10 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-gold-500 transition-colors"
            onChange={(e) => setFormData({...formData, area: e.target.value})}
          >
            <option value="Contábil">Contábil</option>
            <option value="Fiscal / Tributário">Fiscal / Tributário</option>
            <option value="Departamento Pessoal">Departamento Pessoal</option>
            <option value="Comercial">Comercial</option>
            <option value="Tecnologia">Tecnologia</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-text-muted mb-1">Currículo</label>
          <div className="w-full bg-navy-900/50 border border-dashed border-white/20 rounded-lg px-4 py-6 text-center text-sm text-text-muted">
            O currículo deverá ser anexado no aplicativo de e-mail na próxima etapa.
          </div>
        </div>

        <button 
          type="submit"
          className="w-full mt-4 flex items-center justify-center gap-2 py-3 rounded-lg bg-gold-500 hover:bg-gold-600 text-navy-900 font-bold transition-colors"
        >
          <Send size={18} />
          Enviar currículo por e-mail
        </button>

      </form>
    </Modal>
  );
};

export default CareersModal;

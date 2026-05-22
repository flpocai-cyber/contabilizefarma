import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const Navbar = ({ onOpenDocs, onOpenCareers }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Serviços', href: '#services' },
    { name: 'Quem Somos', href: '#about' },
    { name: 'Diferenciais', href: '#diferenciais' },
    { name: 'Contato', href: '#contact' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'glass-nav py-3' : 'bg-transparent py-5'}`}>
      <div className="container mx-auto px-4 md:px-6 lg:max-w-7xl flex items-center justify-between">
        
        {/* Logo */}
        <div className="flex items-center z-50">
          <img 
            src="/CONTABILIZE FARMA LOGO.png" 
            alt="Contabilize Farma Logo" 
            className="h-12 md:h-16 w-auto object-contain"
            style={{ transform: 'scale(2)', transformOrigin: 'left center' }}
          />
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center space-x-8">
          <ul className="flex items-center space-x-6 text-sm font-medium text-text-muted">
            {navLinks.map((link) => (
              <li key={link.name}>
                <a href={link.href} className="hover:text-gold-500 transition-colors">
                  {link.name}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-4">
            <button 
              onClick={onOpenCareers}
              className="text-sm font-medium text-white hover:text-ice-blue transition-colors"
            >
              Trabalhe Conosco
            </button>
            <button 
              onClick={onOpenDocs}
              className="px-5 py-2.5 rounded-full bg-gold-500 hover:bg-gold-600 text-navy-900 font-semibold text-sm transition-all shadow-lg shadow-gold-500/20 hover:shadow-gold-500/40"
            >
              Seus Documentos
            </button>
          </div>
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          className="md:hidden text-white z-50"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>

      </div>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 bg-navy-900/95 backdrop-blur-lg z-40 flex flex-col items-center justify-center space-y-8 pt-20">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              onClick={() => setMobileMenuOpen(false)}
              className="text-xl font-medium text-white hover:text-gold-500 transition-colors"
            >
              {link.name}
            </a>
          ))}
          <button 
            onClick={() => { onOpenCareers(); setMobileMenuOpen(false); }}
            className="text-xl font-medium text-ice-blue"
          >
            Trabalhe Conosco
          </button>
          <button 
            onClick={() => { onOpenDocs(); setMobileMenuOpen(false); }}
            className="px-8 py-3 rounded-full bg-gold-500 text-navy-900 font-bold text-lg"
          >
            Seus Documentos
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;

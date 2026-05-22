import React, { useState } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import ServicesSection from './components/ServicesSection';
import AboutSection from './components/AboutSection';
import WhyHireUs from './components/WhyHireUs';
import TestimonialsSection from './components/TestimonialsSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import DocumentsModal from './components/DocumentsModal';
import CareersModal from './components/CareersModal';
import HistoryModal from './components/HistoryModal';

function App() {
  const [isDocsOpen, setIsDocsOpen] = useState(false);
  const [isCareersOpen, setIsCareersOpen] = useState(false);
  const [isHistoryModalOpen, setIsHistoryModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-navy-900 font-body text-white">
      <Navbar 
        onOpenDocs={() => setIsDocsOpen(true)} 
        onOpenCareers={() => setIsCareersOpen(true)} 
      />
      
      <main>
        <HeroSection />
        <ServicesSection />
        <AboutSection onOpenHistory={() => setIsHistoryModalOpen(true)} />
        <WhyHireUs />
        <TestimonialsSection />
        <ContactSection />
      </main>

      <Footer />

      <DocumentsModal 
        isOpen={isDocsOpen} 
        onClose={() => setIsDocsOpen(false)} 
      />
      
      <CareersModal 
        isOpen={isCareersOpen} 
        onClose={() => setIsCareersOpen(false)} 
      />

      <HistoryModal
        isOpen={isHistoryModalOpen}
        onClose={() => setIsHistoryModalOpen(false)}
      />
    </div>
  );
}

export default App;

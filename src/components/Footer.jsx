import { Link } from 'react-router';
import { Phone } from 'lucide-react';
import { whatsapp, whatsappNumber } from '../siteContent';

const socialLinks = [
  ['Instagram', 'https://www.instagram.com/contabilizefarma/', <><rect x="2" y="2" width="20" height="20" rx="5" /><circle cx="12" cy="12" r="4" /><path d="M17.5 6.5h.01" /></>],
  ['LinkedIn', 'https://www.linkedin.com/company/contabilizefarma', <><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6Z" /><rect x="2" y="9" width="4" height="12" /><circle cx="4" cy="4" r="2" /></>],
  ['YouTube', 'https://www.youtube.com/@contabilizefarma', <><rect x="2" y="5" width="20" height="14" rx="4" /><path d="m10 9 5 3-5 3Z" /></>],
  ['Facebook', 'https://www.facebook.com/profile.php?id=100068014794158', <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3Z" />],
];

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-width">
        <div className="footer-top">
          <Link to="/" className="brand" aria-label="Contabilize Farma — voltar ao início"><img src="/CONTABILIZE FARMA LOGO.png" alt="" /></Link>
          <address className="footer-contact">
            <span>Rua Maestro Vila Lobos, 428, Ribeirão Preto/SP</span>
            <div>
              <a className="footer-whatsapp" href={whatsapp} target="_blank" rel="noreferrer"><Phone size={16} aria-hidden="true" /> WhatsApp {whatsappNumber}</a>
              <a href="mailto:contato@contabilizefarma.com.br">contato@contabilizefarma.com.br</a>
            </div>
          </address>
          <ul className="footer-social" aria-label="Redes sociais">
            {socialLinks.map(([label, url, icon]) => (
              <li key={label}>
                <a href={url} target="_blank" rel="noreferrer" aria-label={label} title={label}>
                  <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{icon}</svg>
                </a>
              </li>
            ))}
          </ul>
        </div>
        <p className="footer-end">© {new Date().getFullYear()} Contabilize Farma</p>
      </div>
    </footer>
  );
}

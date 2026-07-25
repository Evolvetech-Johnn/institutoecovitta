import { MapPin, Mail, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';

export function Footer() {
  return (
    <footer className="bg-green-900 text-white pt-16 pb-8" id="contact">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          
          {/* Brand & Social */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <img 
                src="/assets/logoecovita.png" 
                onError={(e) => { e.currentTarget.src = '/assets/logoecovita.jpeg' }}
                alt="Instituto Ecovitta" 
                className="h-10 w-auto bg-white rounded-full p-1"
              />
              <h3 className="text-xl font-bold tracking-tight text-white">Instituto Ecovitta</h3>
            </div>
            <p className="text-green-100 mb-6 max-w-sm leading-relaxed">
              Dedicados à educação ambiental, conservação da natureza e engajamento comunitário para um futuro sustentável.
              <br /><br />
              <span className="font-semibold text-white">CNPJ:</span> [Inserir CNPJ]
            </p>
            <div className="flex items-center gap-4">
              <a href="https://facebook.com/institutoecovitta" target="_blank" rel="noopener noreferrer" className="p-2 bg-green-800 rounded-full hover:bg-green-700 transition-colors" aria-label="Facebook">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
              </a>
              <a href="https://instagram.com/institutoecovitta" target="_blank" rel="noopener noreferrer" className="p-2 bg-green-800 rounded-full hover:bg-green-700 transition-colors" aria-label="Instagram">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
              </a>
            </div>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-6 text-white border-b border-green-800 pb-2 inline-block">Contato</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-green-100">
                <MapPin className="mt-1 flex-shrink-0 text-green-400" size={18} />
                <span>
                  Rua Pensilvania, 314, Jd Kennedy<br />
                  Londrina - PR
                </span>
              </li>
              <li className="flex items-center gap-3 text-green-100">
                <Mail className="flex-shrink-0 text-green-400" size={18} />
                <a href="mailto:contato@institutoecovitta.org" className="hover:text-white transition-colors">contato@institutoecovitta.org</a>
              </li>
              <li className="flex items-center gap-3 text-green-100">
                <Phone className="flex-shrink-0 text-green-400" size={18} />
                <a href="tel:+5543999301000" className="hover:text-white transition-colors">+55 43 999301000</a>
              </li>
            </ul>
          </div>

          {/* Useful Links */}
          <div>
            <h4 className="text-lg font-semibold mb-6 text-white border-b border-green-800 pb-2 inline-block">Links Úteis</h4>
            <ul className="space-y-3">
              <li><Link to="/transparencia" className="text-green-100 font-semibold hover:text-white transition-colors">Portal de Transparência</Link></li>
              <li><Link to="/#about" className="text-green-100 hover:text-white transition-colors">Sobre Nós</Link></li>
              <li><Link to="/#projects" className="text-green-100 hover:text-white transition-colors">Projetos</Link></li>
              <li><Link to="/#registration" className="text-green-100 hover:text-white transition-colors">Cadastro</Link></li>
              <li><Link to="/politica-privacidade" className="text-green-100 hover:text-white transition-colors">Política de Privacidade</Link></li>
              <li><Link to="/termos-uso" className="text-green-100 hover:text-white transition-colors">Termos de Uso</Link></li>
            </ul>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="pt-8 border-t border-green-800 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-green-200 text-sm text-center md:text-left">
            &copy; {new Date().getFullYear()} Instituto Ecovitta. Todos os direitos reservados.
          </p>
          <p className="text-green-200 text-sm text-center md:text-right flex items-center gap-1 justify-center">
            Desenvolvido com <span className="text-red-400">❤</span> para um futuro sustentável
          </p>
        </div>
      </div>
    </footer>
  );
}

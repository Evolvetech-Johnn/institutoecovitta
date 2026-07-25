import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/';

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  // Smooth scroll for anchor links if on home page
  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    if (isHome) {
      e.preventDefault();
      const element = document.getElementById(targetId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
        setIsMenuOpen(false);
      }
    } else {
      // If not on home, let normal link behavior work (which might require a redirect to /#target)
      setIsMenuOpen(false);
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white/90 backdrop-blur-md border-b border-gray-100 shadow-sm py-0' : 'bg-transparent py-2'}`}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3">
            <img 
              src="/assets/logoecovita.png" 
              onError={(e) => { e.currentTarget.src = '/assets/logoecovita.jpeg' }}
              alt="Instituto Ecovitta" 
              className="h-12 w-auto object-contain" 
            />
            <span className="text-xl font-bold text-green-900 tracking-tight hidden sm:block">
              Instituto Ecovitta
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <ul className="flex items-center gap-8 text-sm font-medium text-gray-600">
              <li>
                <Link to={isHome ? "#home" : "/"} onClick={(e) => handleNavClick(e, 'home')} className="hover:text-green-700 transition-colors">
                  Início
                </Link>
              </li>
              <li>
                <Link to="/transparencia" onClick={() => setIsMenuOpen(false)} className="text-green-700 font-bold hover:text-green-800 transition-colors">
                  Transparência
                </Link>
              </li>
              <li>
                <Link to={isHome ? "#about" : "/#about"} onClick={(e) => handleNavClick(e, 'about')} className="hover:text-green-700 transition-colors">
                  Sobre
                </Link>
              </li>
              <li>
                <Link to={isHome ? "#projects" : "/#projects"} onClick={(e) => handleNavClick(e, 'projects')} className="hover:text-green-700 transition-colors">
                  Projetos
                </Link>
              </li>
              <li>
                <Link to={isHome ? "#registration" : "/#registration"} onClick={(e) => handleNavClick(e, 'registration')} className="hover:text-green-700 transition-colors">
                  Cadastro
                </Link>
              </li>
              <li>
                <Link to={isHome ? "#contact" : "/#contact"} onClick={(e) => handleNavClick(e, 'contact')} className="hover:text-green-700 transition-colors">
                  Contato
                </Link>
              </li>
            </ul>
            
            <a 
              href="#registration"
              className="px-6 py-2.5 bg-green-700 text-white text-sm font-medium rounded-full hover:bg-green-800 transition-all shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
            >
              Quero Contribuir
            </a>
          </nav>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden p-2 text-gray-600 hover:text-green-700 focus:outline-none"
            onClick={toggleMenu}
            aria-label="Menu"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Dropdown */}
      {isMenuOpen && (
        <div className="md:hidden absolute top-20 left-0 w-full bg-white border-b border-gray-100 shadow-lg py-4 px-4 flex flex-col gap-4">
          <Link to={isHome ? "#home" : "/"} onClick={(e: React.MouseEvent<HTMLAnchorElement>) => handleNavClick(e, 'home')} className="text-gray-700 font-medium py-2 border-b border-gray-50">Início</Link>
          <Link to="/transparencia" onClick={() => setIsMenuOpen(false)} className="text-green-700 font-bold py-2 border-b border-green-50">Transparência</Link>
          <Link to={isHome ? "#about" : "/#about"} onClick={(e: React.MouseEvent<HTMLAnchorElement>) => handleNavClick(e, 'about')} className="text-gray-700 font-medium py-2 border-b border-gray-50">Sobre</Link>
          <Link to={isHome ? "#projects" : "/#projects"} onClick={(e: React.MouseEvent<HTMLAnchorElement>) => handleNavClick(e, 'projects')} className="text-gray-700 font-medium py-2 border-b border-gray-50">Projetos</Link>
          <Link to={isHome ? "#registration" : "/#registration"} onClick={(e: React.MouseEvent<HTMLAnchorElement>) => handleNavClick(e, 'registration')} className="text-gray-700 font-medium py-2 border-b border-gray-50">Cadastro</Link>
          <Link to={isHome ? "#contact" : "/#contact"} onClick={(e: React.MouseEvent<HTMLAnchorElement>) => handleNavClick(e, 'contact')} className="text-gray-700 font-medium py-2">Contato</Link>
          <a href="#registration" className="mt-4 px-6 py-3 bg-green-700 text-white text-center font-medium rounded-full w-full">
            Quero Contribuir
          </a>
        </div>
      )}
    </header>
  );
}

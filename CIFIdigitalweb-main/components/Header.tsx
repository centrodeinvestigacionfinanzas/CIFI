
import React, { useState, useEffect } from 'react';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent, href: string) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);

    if (href === '#inicio') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);
    
    if (element) {
      const headerOffset = 85;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const navLinks = [
    { name: 'Inicio', href: '#inicio' },
    { name: 'Nosotros', href: '#nosotros' },
    { name: 'Publicaciones', href: '#publicaciones' },
    { name: 'Contacto', href: '#contacto' },
  ];

  // Ruta del archivo enviado por el usuario
  const logoUrl = "logo_CIFI.png";

  return (
    <header 
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        isScrolled ? 'bg-[#0A1F44] py-2 shadow-2xl' : 'bg-transparent py-4'
      }`}
    >
      <div className="container mx-auto px-4 md:px-8 flex justify-between items-center">
        {/* Logo Section */}
        <div 
          className="flex items-center space-x-3 cursor-pointer group" 
          onClick={(e) => handleNavClick(e, '#inicio')}
        >
          <div className="overflow-hidden h-14 w-14 rounded-full border-2 border-[#FFD966] bg-white flex items-center justify-center transition-transform group-hover:scale-110 shadow-lg">
            <img 
              src={logoUrl} 
              alt="CIFI Logo" 
              className="h-full w-full object-contain p-0.5"
              onError={(e) => {
                e.currentTarget.src = "https://api.dicebear.com/7.x/initials/svg?seed=CIFI&backgroundColor=FFD966";
              }}
            />
          </div>
          <div className="flex flex-col">
            <span className="text-white text-2xl font-black leading-none tracking-tighter">CIFI</span>
            <span className="text-[#FFD966] text-[8px] sm:text-[9px] uppercase font-bold tracking-[0.1em]">Centro de Investigación</span>
          </div>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex space-x-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className="text-white hover:text-[#F57C00] font-semibold text-sm uppercase tracking-wider transition-all duration-200 py-2 border-b-2 border-transparent hover:border-[#F57C00]"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Mobile Menu Button */}
        <button 
          className="md:hidden text-white text-2xl p-2 focus:outline-none"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Abrir menú"
        >
          <i className={`fas ${isMobileMenuOpen ? 'fa-times' : 'fa-bars'}`}></i>
        </button>
      </div>

      {/* Mobile Navigation */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-[#0A1F44] absolute top-full left-0 w-full py-8 px-6 flex flex-col space-y-6 shadow-2xl border-t border-white/10 animate-fade-in-down">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-white hover:text-[#F57C00] text-xl font-bold uppercase tracking-widest border-l-4 border-transparent hover:border-[#F57C00] pl-4 transition-all"
              onClick={(e) => handleNavClick(e, link.href)}
            >
              {link.name}
            </a>
          ))}
        </div>
      )}
    </header>
  );
};

export default Header;

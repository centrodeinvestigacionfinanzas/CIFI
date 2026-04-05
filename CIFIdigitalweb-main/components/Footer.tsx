
import React from 'react';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const handleNavClick = (e: React.MouseEvent, href: string) => {
    e.preventDefault();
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
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    }
  };

  const socialLinks = [
    { name: 'LinkedIn', icon: 'fab fa-linkedin-in', url: 'https://www.linkedin.com/company/centro-de-investigacion-de-finanzas-e-inversiones/' },
    { name: 'Facebook', icon: 'fab fa-facebook-f', url: 'https://www.facebook.com/profile.php?id=61569908458815' },
    { name: 'Instagram', icon: 'fab fa-instagram', url: 'https://www.instagram.com/cifi_unsaac' },
  ];

  const logoUrl = "logo_CIFI.png";

  return (
    <footer className="bg-[#0A1F44] border-t border-white/10 pt-16 pb-8 text-white">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center mb-12">
          {/* Brand */}
          <div className="mb-8 md:mb-0 text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start space-x-3 mb-4">
              <div className="bg-white p-1 rounded-full w-14 h-14 flex items-center justify-center overflow-hidden border-2 border-[#FFD966] shadow-lg">
                <img 
                  src={logoUrl} 
                  alt="CIFI Logo" 
                  className="h-full w-full object-contain"
                  onError={(e) => {
                    e.currentTarget.src = "https://api.dicebear.com/7.x/initials/svg?seed=CIFI&backgroundColor=FFD966";
                  }}
                />
              </div>
              <div className="flex flex-col">
                <span className="text-3xl font-black leading-none tracking-tighter text-white">CIFI</span>
                <span className="text-[#FFD966] text-[10px] uppercase font-bold tracking-[0.2em]">Cusco - Perú</span>
              </div>
            </div>
            <p className="text-gray-400 max-w-xs text-sm">
              Potenciando el conocimiento financiero a través de la investigación rigurosa y el análisis estratégico regional.
            </p>
          </div>

          {/* Nav Links */}
          <nav className="flex flex-wrap justify-center gap-6 md:gap-10 mb-8 md:mb-0">
            <a href="#inicio" onClick={(e) => handleNavClick(e, '#inicio')} className="text-sm font-semibold uppercase hover:text-[#F57C00] transition-colors">Inicio</a>
            <a href="#nosotros" onClick={(e) => handleNavClick(e, '#nosotros')} className="text-sm font-semibold uppercase hover:text-[#F57C00] transition-colors">Nosotros</a>
            <a href="#publicaciones" onClick={(e) => handleNavClick(e, '#publicaciones')} className="text-sm font-semibold uppercase hover:text-[#F57C00] transition-colors">Publicaciones</a>
            <a href="#contacto" onClick={(e) => handleNavClick(e, '#contacto')} className="text-sm font-semibold uppercase hover:text-[#F57C00] transition-colors">Contacto</a>
          </nav>

          {/* Socials */}
          <div className="flex space-x-4">
            {socialLinks.map((social) => (
              <a 
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center hover:bg-[#F57C00] hover:scale-110 transition-all border border-white/10"
                aria-label={social.name}
              >
                <i className={`${social.icon} text-lg`}></i>
              </a>
            ))}
          </div>
        </div>

        <div className="border-t border-white/5 pt-8 text-center text-[10px] uppercase tracking-widest text-gray-500">
          <p className="mb-2">Centro de Investigación de Finanzas e Inversiones</p>
          <p className="font-bold text-gray-400">© {currentYear} Nilton Lazo - Todos los derechos reservados</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

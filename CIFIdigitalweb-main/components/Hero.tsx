
import React from 'react';
import TalleresSlider from './TalleresSlider';

const Hero: React.FC = () => {
  const scrollToNosotros = () => {
    const section = document.getElementById('nosotros');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="inicio" className="relative">
      {/* Sub-section 1: Welcome */}
      <div className="hero-gradient h-[80vh] flex flex-col items-center justify-center text-center px-4">
        <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight max-w-4xl">
          Centro de Investigación en Finanzas e Inversiones
        </h1>
        <p className="text-xl md:text-2xl text-[#FFD966] mb-10 italic font-light max-w-2xl">
          "La inversión más importante que puedes hacer es en ti mismo"
        </p>
        <button 
          onClick={scrollToNosotros}
          className="bg-[#F57C00] hover:bg-[#e67600] text-white px-10 py-4 rounded-full font-semibold text-lg transition-all transform hover:scale-105 shadow-lg flex items-center gap-2"
        >
          Conoce más
          <i className="fas fa-chevron-right text-sm"></i>
        </button>
      </div>

      {/* Sub-section 2: Talleres Slider */}
      <div className="bg-white py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[#0A1F44] inline-block relative">
              Talleres
              <div className="h-1 w-20 bg-[#F57C00] mx-auto mt-2"></div>
            </h2>
          </div>
          <TalleresSlider />
        </div>
      </div>
    </section>
  );
};

export default Hero;

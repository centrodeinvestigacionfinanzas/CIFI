
import React from 'react';
import { PUBLICATIONS_DATA } from '../constants';
import { Publication } from '../types';

const Publicaciones: React.FC = () => {
  const categories = ['Politica Monetaria', 'Estudios Economicos', 'Analisis de Papers'];

  const renderSubsection = (category: string) => {
    const filteredPubs = PUBLICATIONS_DATA.filter(pub => pub.category === category);

    return (
      <div key={category} className="mb-16 last:mb-0">
        <div className="flex items-center gap-4 mb-6">
          <h3 className="text-2xl font-bold text-[#0A1F44] whitespace-nowrap">{category}</h3>
          <div className="h-0.5 w-full bg-gray-100 rounded-full relative">
            <div className="absolute left-0 top-0 h-full w-24 bg-[#F57C00]"></div>
          </div>
        </div>

        <div className="relative group">
          <div className="overflow-x-auto pb-6 scrollbar-hide snap-x snap-mandatory">
            <div className="flex space-x-6">
              {filteredPubs.map((pub: Publication) => (
                <div 
                  key={pub.id} 
                  className="snap-start min-w-[280px] md:min-w-[320px] bg-white border border-gray-100 shadow-lg rounded-2xl p-6 flex flex-col justify-between hover:shadow-2xl transition-all duration-300 border-t-4 border-t-transparent hover:border-t-[#F57C00]"
                >
                  <div className="mb-6">
                    <div className="w-14 h-14 bg-[#F2F2F2] rounded-xl flex items-center justify-center text-[#F57C00] text-3xl mb-4 group-hover:scale-110 transition-transform">
                      <i className="fas fa-file-pdf"></i>
                    </div>
                    <h4 className="text-lg font-bold text-[#0A1F44] mb-2 leading-tight h-14 line-clamp-2">{pub.name}</h4>
                    <p className="text-sm text-gray-500 line-clamp-3">{pub.description}</p>
                  </div>
                  
                  <div className="flex justify-center mt-auto">
                    <a 
                      href={pub.pdfUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2 bg-[#0A1F44] hover:bg-[#F57C00] text-white font-bold py-3 px-8 rounded-xl transition-all active:scale-95 group/btn w-full max-w-[180px]"
                    >
                      <span className="whitespace-nowrap">Ver PDF</span>
                      <i className="fas fa-external-link-alt text-[10px] group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform"></i>
                    </a>
                  </div>
                </div>
              ))}
              
              {filteredPubs.length === 0 && (
                <div className="w-full py-10 text-center text-gray-400 italic">
                  No hay publicaciones disponibles en esta categoría.
                </div>
              )}
            </div>
          </div>
          
          {/* Visual indicator for horizontal scroll */}
          <div className="flex justify-end items-center gap-2 mt-2 text-gray-400 text-[10px] uppercase tracking-widest font-bold">
            <i className="fas fa-arrow-right animate-bounce-x"></i>
            <span>Desliza para explorar</span>
          </div>
        </div>
      </div>
    );
  };

  return (
    <section id="publicaciones" className="py-24 bg-white">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-[#0A1F44] mb-4 uppercase tracking-tighter">Publicaciones</h2>
          <p className="text-gray-500 max-w-2xl mx-auto">
            Accede a nuestras últimas investigaciones, análisis de coyuntura y estudios técnicos especializados en el sector financiero.
          </p>
          <div className="h-1.5 w-20 bg-[#FFD966] mx-auto mt-6 rounded-full"></div>
        </div>

        <div className="space-y-4">
          {categories.map(cat => renderSubsection(cat))}
        </div>
      </div>
      
      <style>{`
        @keyframes bounce-x {
          0%, 100% { transform: translateX(0); }
          50% { transform: translateX(5px); }
        }
        .animate-bounce-x {
          animation: bounce-x 1s infinite;
        }
      `}</style>
    </section>
  );
};

export default Publicaciones;

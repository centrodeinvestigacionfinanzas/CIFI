
import React from 'react';

const Nosotros: React.FC = () => {
  // Nombre del archivo de la imagen grupal enviada
  const equipoImageUrl = "equipo_cifi.jpg";

  return (
    <section id="nosotros" className="py-20 bg-[#F2F2F2]">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-[#0A1F44] mb-4">Quiénes somos</h2>
          <div className="h-1.5 w-24 bg-[#F57C00] mx-auto rounded-full mb-8"></div>
          <p className="text-lg text-gray-700 leading-relaxed max-w-4xl mx-auto">
            Somos un Centro de Investigación en Finanzas e Inversiones, impulsado por el talento y la iniciativa de estudiantes y egresados de Economía. Nos dedicamos a generar, fortalecer y difundir conocimiento especializado en finanzas, contribuyendo a la formación académica y profesional de quienes buscan desarrollar una carrera en el sector financiero.
          </p>
        </div>

        <div className="mb-16 rounded-3xl overflow-hidden shadow-2xl bg-white p-2">
          <img 
            src={equipoImageUrl} 
            alt="Equipo CIFI" 
            className="w-full h-auto md:h-[550px] object-cover rounded-2xl"
            onError={(e) => {
              e.currentTarget.src = "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2070&auto=format&fit=crop";
            }}
          />
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Misión */}
          <div className="bg-white p-10 rounded-2xl shadow-lg transform transition hover:-translate-y-2">
            <div className="w-16 h-16 bg-[#0A1F44] rounded-2xl flex items-center justify-center mb-6">
              <i className="fas fa-bullseye text-[#FFD966] text-3xl"></i>
            </div>
            <h3 className="text-2xl font-bold text-[#0A1F44] mb-4">Misión</h3>
            <p className="text-gray-600 leading-relaxed text-lg">
              Empoderar a profesionales y estudiantes a través de una educación financiera de vanguardia e investigaciones de alto impacto, fomentando una cultura de inversión inteligente y responsabilidad económica en la sociedad.
            </p>
          </div>

          {/* Visión */}
          <div className="bg-white p-10 rounded-2xl shadow-lg transform transition hover:-translate-y-2 border-t-4 border-[#F57C00]">
            <div className="w-16 h-16 bg-[#F57C00] rounded-2xl flex items-center justify-center mb-6">
              <i className="fas fa-eye text-white text-3xl"></i>
            </div>
            <h3 className="text-2xl font-bold text-[#0A1F44] mb-4">Visión</h3>
            <p className="text-gray-600 leading-relaxed text-lg">
              Consolidarnos como el centro de investigación líder en el sur del Perú y referente nacional en análisis de mercados, siendo reconocidos por nuestra excelencia académica, ética profesional y contribución al desarrollo financiero regional.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Nosotros;

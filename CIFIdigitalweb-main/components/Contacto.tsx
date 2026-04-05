
import React, { useState } from 'react';

const Contacto: React.FC = () => {
  const [formData, setFormData] = useState({
    nombre: '',
    telefono: '',
    mensaje: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('¡Gracias por contactarnos! Tu mensaje ha sido enviado (Simulación).');
    handleReset();
  };

  const handleReset = () => {
    setFormData({ nombre: '', telefono: '', mensaje: '' });
  };

  return (
    <section id="contacto" className="py-24 bg-[#0A1F44] text-white">
      <div className="container mx-auto px-4 max-w-2xl">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4">Contáctanos</h2>
          <p className="text-gray-300">¿Tienes dudas sobre nuestros talleres o publicaciones? Escríbenos.</p>
        </div>

        <form onSubmit={handleSubmit} className="bg-white text-gray-800 p-8 md:p-12 rounded-3xl shadow-2xl space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-bold text-[#0A1F44] uppercase tracking-wider">Nombres y Apellidos</label>
            <input 
              required
              type="text"
              name="nombre"
              value={formData.nombre}
              onChange={handleChange}
              placeholder="Ej: Juan Pérez"
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#F57C00] focus:border-transparent outline-none transition-all"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-[#0A1F44] uppercase tracking-wider">Número de Teléfono</label>
            <input 
              required
              type="tel"
              name="telefono"
              value={formData.telefono}
              onChange={handleChange}
              placeholder="+51 900 000 000"
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#F57C00] focus:border-transparent outline-none transition-all"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-[#0A1F44] uppercase tracking-wider">Mensaje o consulta</label>
            <textarea 
              required
              name="mensaje"
              value={formData.mensaje}
              onChange={handleChange}
              rows={4}
              placeholder="Cuéntanos en qué podemos ayudarte..."
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#F57C00] focus:border-transparent outline-none transition-all resize-none"
            ></textarea>
          </div>

          <div className="grid grid-cols-2 gap-4 pt-4">
            <button 
              type="submit"
              className="bg-[#F57C00] hover:bg-[#e67600] text-white font-bold py-4 rounded-xl shadow-lg transition-all active:scale-95"
            >
              Enviar
            </button>
            <button 
              type="button"
              onClick={handleReset}
              className="bg-gray-100 hover:bg-gray-200 text-gray-600 font-bold py-4 rounded-xl transition-all active:scale-95"
            >
              Borrar
            </button>
          </div>
        </form>
      </div>
    </section>
  );
};

export default Contacto;

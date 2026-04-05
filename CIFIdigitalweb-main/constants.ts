
import { Taller, Publication } from './types';

export const TALLERES_DATA: Taller[] = [
  {
    id: 1,
    image: 'https://images.unsplash.com/photo-1591696208162-a977430d7e8b?q=80&w=800&auto=format&fit=crop',
    name: 'Análisis de Mercados Financieros',
    description: 'Aprende a interpretar las tendencias globales y a tomar decisiones informadas en bolsa.'
  },
  {
    id: 2,
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?q=80&w=800&auto=format&fit=crop',
    name: 'Inversiones en Renta Variable',
    description: 'Fundamentos de valoración de empresas y selección de portafolios estratégicos.'
  },
  {
    id: 3,
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800&auto=format&fit=crop',
    name: 'Macroeconomía Aplicada',
    description: 'Entiende cómo las políticas de los bancos centrales impactan en tus inversiones diarias.'
  }
];

const EXAMPLE_PDF = 'https://portal.ct.gov/-/media/Departments-and-Agencies/DPH/dph/environmental_health/2018-UPLOADS/TESTING-URL-LINK-INSERTS.pdf?utm_source=chatgpt.com';

export const PUBLICATIONS_DATA: Publication[] = [
  // Politica Monetaria
  {
    id: 1,
    category: 'Politica Monetaria',
    name: 'Reporte de Inflación 2024',
    description: 'Análisis profundo sobre el comportamiento de los precios en el mercado local.',
    pdfUrl: EXAMPLE_PDF
  },
  {
    id: 2,
    category: 'Politica Monetaria',
    name: 'Efectos de la Tasa de Interés',
    description: 'Estudio sobre la transmisión de la política monetaria en el consumo.',
    pdfUrl: EXAMPLE_PDF
  },
  {
    id: 7,
    category: 'Politica Monetaria',
    name: 'Estabilidad de Precios 2024',
    description: 'Perspectivas sobre la meta de inflación y herramientas de intervención.',
    pdfUrl: EXAMPLE_PDF
  },
  {
    id: 8,
    category: 'Politica Monetaria',
    name: 'Liquidez del Sistema Financiero',
    description: 'Análisis de las operaciones de mercado abierto y encaje legal.',
    pdfUrl: EXAMPLE_PDF
  },

  // Estudios Economicos
  {
    id: 3,
    category: 'Estudios Economicos',
    name: 'Crecimiento Regional',
    description: 'Un vistazo a los motores económicos de las regiones del sur del país.',
    pdfUrl: EXAMPLE_PDF
  },
  {
    id: 4,
    category: 'Estudios Economicos',
    name: 'Impacto del Sector Minero',
    description: 'Relación entre la exportación de metales y el PBI nacional.',
    pdfUrl: EXAMPLE_PDF
  },
  {
    id: 9,
    category: 'Estudios Economicos',
    name: 'Inversión Pública y Desarrollo',
    description: 'Evaluación de la eficiencia del gasto público en infraestructura básica.',
    pdfUrl: EXAMPLE_PDF
  },
  {
    id: 10,
    category: 'Estudios Economicos',
    name: 'Mercado Laboral y Productividad',
    description: 'Tendencias de empleo formal e informal en el panorama actual.',
    pdfUrl: EXAMPLE_PDF
  },

  // Analisis de Papers
  {
    id: 5,
    category: 'Analisis de Papers',
    name: 'Teoría de Portafolios Moderna',
    description: 'Revisión crítica de los modelos clásicos aplicados a mercados emergentes.',
    pdfUrl: EXAMPLE_PDF
  },
  {
    id: 6,
    category: 'Analisis de Papers',
    name: 'Behavioral Finance en Latam',
    description: 'Cómo las emociones dictan el ritmo de las inversiones en nuestra región.',
    pdfUrl: EXAMPLE_PDF
  },
  {
    id: 11,
    category: 'Analisis de Papers',
    name: 'Eficiencia de los Mercados',
    description: 'Análisis empírico de la hipótesis de mercados eficientes en bolsa local.',
    pdfUrl: EXAMPLE_PDF
  },
  {
    id: 12,
    category: 'Analisis de Papers',
    name: 'Blockchain y Finanzas',
    description: 'Exploración de la tecnología de registros distribuidos en activos financieros.',
    pdfUrl: EXAMPLE_PDF
  }
];


export interface Taller {
  id: number;
  image: string;
  name: string;
  description: string;
}

export interface Publication {
  id: number;
  category: 'Politica Monetaria' | 'Estudios Economicos' | 'Analisis de Papers';
  name: string;
  description: string;
  pdfUrl: string;
}

export type Category = 'Cidades' | 'Polícia' | 'Política' | 'Economia' | 'Esportes' | 'Variedades';

export interface NewsItem {
  id: string;
  title: string;
  summary: string;
  content: string;
  category: Category;
  imageUrl: string;
  author: string;
  publishedAt: string;
  updatedAt?: string;
  videoUrl?: string;
  isBreaking?: boolean;
}

export interface Comment {
  id: string;
  author: string;
  text: string;
  timestamp: string;
}

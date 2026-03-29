import React from 'react';
import { Link } from 'react-router-dom';
import { MOCK_NEWS } from '../data/mockNews';
import NewsCard from '../components/NewsCard';
import CommunityVoice from '../components/CommunityVoice';
import { Play, Cloud, Sun, CloudRain, ChevronRight, TrendingUp, MessageSquare, Quote } from 'lucide-react';

const TESTIMONIALS = [
  {
    name: "Carlos Eduardo",
    role: "Empresário Local",
    content: "O Cristal Notícias é minha fonte primária de informação. A transparência e a rapidez na cobertura dos fatos da nossa cidade são admiráveis."
  },
  {
    name: "Maria Silva",
    role: "Líder Comunitária",
    content: "A seção 'Voz da Comunidade' realmente dá voz aos moradores. É um portal que se preocupa com o que acontece no nosso bairro."
  },
  {
    name: "Dr. Ricardo Santos",
    role: "Advogado",
    content: "Design limpo e notícias bem apuradas. O Grupo Cristal está de parabéns pela nova plataforma digital."
  }
];

export default function HomePage() {
  const mainHighlight = MOCK_NEWS[0];
  const sidebarNews = MOCK_NEWS.slice(1, 5);
  const listNews = MOCK_NEWS.slice(5, 12);

  return (
    <main className="min-h-screen bg-white">
      {/* Top Banner Space */}
      <div className="bg-gray-100 py-4 mb-8">
        <div className="g1-container flex justify-center">
          <div className="w-full max-w-[970px] h-[90px] bg-gray-200 flex items-center justify-center text-gray-400 font-black uppercase text-[10px] tracking-widest">
            Espaço Publicitário
          </div>
        </div>
      </div>

      <div className="g1-container">
        <div className="grid lg:grid-cols-[1fr_300px] gap-12">
          {/* Main Content Column */}
          <div className="space-y-12">
            {/* Hero Highlight */}
            <section>
              <NewsCard news={mainHighlight} variant="large" />
              <div className="grid sm:grid-cols-2 gap-8 mt-8 border-t border-gray-100 pt-8">
                {MOCK_NEWS.slice(1, 3).map(news => (
                  <NewsCard key={news.id} news={news} variant="medium" />
                ))}
              </div>
            </section>

            {/* News List */}
            <section className="border-t-2 border-gray-100 pt-12">
              {listNews.map(news => (
                <NewsCard key={news.id} news={news} variant="horizontal" />
              ))}
            </section>
          </div>

          {/* Sidebar Column */}
          <aside className="space-y-8">
            {/* Weather Widget */}
            <div className="g1-sidebar-card">
              <h3 className="g1-sidebar-title">
                <Cloud size={20} />
                Previsão do Tempo
              </h3>
              <div className="text-center py-4">
                <div className="text-4xl font-black text-cristal-dark mb-2">28°C</div>
                <div className="text-sm text-gray-500 font-bold uppercase tracking-widest">Céu Limpo • Cristalina</div>
                <div className="flex justify-around mt-6">
                  <div className="flex flex-col items-center">
                    <Sun size={24} className="text-cristal-yellow mb-1" />
                    <span className="text-[10px] font-bold text-gray-400">MANHÃ</span>
                  </div>
                  <div className="flex flex-col items-center">
                    <Cloud size={24} className="text-gray-400 mb-1" />
                    <span className="text-[10px] font-bold text-gray-400">TARDE</span>
                  </div>
                  <div className="flex flex-col items-center">
                    <CloudRain size={24} className="text-cristal-blue mb-1" />
                    <span className="text-[10px] font-bold text-gray-400">NOITE</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Viu Isso? Widget */}
            <div className="g1-sidebar-card">
              <h3 className="g1-sidebar-title">
                <TrendingUp size={20} />
                Viu isso?
              </h3>
              <div className="space-y-4">
                {sidebarNews.map(news => (
                  <Link key={news.id} to={`/noticia/${news.id}`} className="group block border-b border-gray-50 pb-3 last:border-0">
                    <h4 className="text-sm font-black text-cristal-red group-hover:underline leading-tight mb-1">
                      {news.title}
                    </h4>
                    <span className="text-[10px] text-gray-400 font-bold uppercase">{news.category}</span>
                  </Link>
                ))}
              </div>
            </div>

            {/* Mais Lidas Widget */}
            <div className="g1-sidebar-card">
              <h3 className="g1-sidebar-title">
                <TrendingUp size={20} />
                Mais Lidas
              </h3>
              <div className="space-y-6">
                {MOCK_NEWS.slice(0, 5).map((news, idx) => (
                  <Link key={news.id} to={`/noticia/${news.id}`} className="flex gap-4 group">
                    <span className="text-3xl font-black text-gray-200 group-hover:text-cristal-blue transition-colors">
                      {idx + 1}
                    </span>
                    <h4 className="text-sm font-black text-cristal-dark group-hover:text-cristal-blue leading-tight">
                      {news.title}
                    </h4>
                  </Link>
                ))}
              </div>
            </div>

            {/* Ad Space */}
            <div className="bg-gray-100 aspect-square flex items-center justify-center text-gray-400 font-black uppercase text-[10px] tracking-widest text-center p-8">
              Espaço Publicitário Lateral
            </div>
          </aside>
        </div>
      </div>

      {/* Videos Section (G1 Style) */}
      <section className="bg-cristal-dark py-20 mt-12 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-cristal-red via-cristal-yellow to-cristal-blue" />
        <div className="g1-container relative z-10">
          <div className="flex justify-between items-center mb-10">
            <h2 className="text-4xl font-black text-white tracking-tighter flex items-center gap-3 italic">
              vídeos do cristal <ChevronRight className="text-cristal-yellow animate-pulse" size={40} />
            </h2>
          </div>
          <div className="flex gap-8 overflow-x-auto pb-8 scrollbar-hide">
            {MOCK_NEWS.filter(n => n.videoUrl).map(news => (
              <Link key={news.id} to={`/noticia/${news.id}`} className="min-w-[320px] group">
                <div className="relative aspect-video mb-4 overflow-hidden rounded-lg shadow-2xl">
                  <img src={news.imageUrl} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt="" referrerPolicy="no-referrer" />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-16 h-16 bg-cristal-red/90 rounded-full flex items-center justify-center text-white shadow-2xl group-hover:scale-110 transition-transform">
                      <Play size={32} fill="currentColor" />
                    </div>
                  </div>
                  <div className="absolute top-3 left-3 bg-cristal-yellow text-cristal-dark text-[10px] font-black px-3 py-1 rounded-full shadow-lg">
                    EXCLUSIVO
                  </div>
                </div>
                <h3 className="text-lg font-black text-white group-hover:text-cristal-yellow transition-colors line-clamp-2 leading-tight">
                  {news.title}
                </h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section (Vibrant Mesh Theme) */}
      <section className="mesh-bg-vibrant py-24 text-white relative">
        <div className="absolute inset-0 bg-black/40" />
        <div className="g1-container relative z-10">
          <div className="text-center mb-20">
            <h2 className="text-5xl font-black tracking-tighter mb-6 drop-shadow-lg">O que dizem nossos leitores</h2>
            <div className="w-32 h-2 bg-cristal-yellow mx-auto rounded-full shadow-lg" />
          </div>
          <div className="grid md:grid-cols-3 gap-10">
            {TESTIMONIALS.map((t, idx) => (
              <div key={idx} className="bg-white/10 backdrop-blur-xl p-10 rounded-3xl border border-white/20 relative group hover:bg-white/20 transition-all duration-500 hover:-translate-y-2 shadow-2xl">
                <Quote className="absolute top-6 right-6 text-cristal-yellow/30 group-hover:text-cristal-yellow/50 transition-colors" size={64} />
                <p className="text-xl font-medium italic mb-8 leading-relaxed drop-shadow-sm">"{t.content}"</p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-cristal-yellow rounded-full flex items-center justify-center text-cristal-dark font-black text-xl shadow-lg">
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-black text-2xl tracking-tight">{t.name}</h4>
                    <p className="text-cristal-yellow text-xs font-black uppercase tracking-[0.2em]">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Community Section */}
      <CommunityVoice />
    </main>
  );
}

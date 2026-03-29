import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { MOCK_NEWS } from '../data/mockNews';
import { Calendar, User, Share2, Facebook, Twitter, MessageCircle, ArrowLeft } from 'lucide-react';
import NewsCard from '../components/NewsCard';

export default function ArticlePage() {
  const { id } = useParams();
  const news = MOCK_NEWS.find(n => n.id === id);
  const [comment, setComment] = useState('');
  const [comments, setComments] = useState([
    { id: '1', author: 'Ricardo Oliveira', text: 'Excelente reportagem! Precisamos de mais transparência na nossa cidade.', timestamp: 'há 2 horas' },
    { id: '2', author: 'Fernanda Souza', text: 'Espero que as obras comecem logo.', timestamp: 'há 1 hora' }
  ]);

  if (!news) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-cristal-gray">
        <div className="text-center">
          <h2 className="text-3xl font-black text-cristal-dark mb-6">Notícia não encontrada</h2>
          <Link to="/portal" className="bg-cristal-blue text-white px-8 py-4 rounded-xl font-black uppercase text-xs tracking-widest hover:brightness-110 transition-all shadow-lg shadow-cristal-blue/20">
            Voltar para o Portal
          </Link>
        </div>
      </div>
    );
  }

  const relatedNews = MOCK_NEWS.filter(n => n.category === news.category && n.id !== news.id).slice(0, 3);

  const handleCommentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!comment.trim()) return;
    const newComment = {
      id: Date.now().toString(),
      author: 'Leitor Anônimo',
      text: comment,
      timestamp: 'agora'
    };
    setComments([newComment, ...comments]);
    setComment('');
  };

  return (
    <main className="bg-white min-h-screen pb-24">
      {/* Article Header */}
      <div className="max-w-4xl mx-auto px-4 pt-12">
        <Link to="/portal" className="inline-flex items-center gap-2 text-[11px] font-black text-gray-400 hover:text-cristal-red mb-12 transition-colors uppercase tracking-widest">
          <ArrowLeft size={16} />
          Voltar para o Portal
        </Link>
        
        <div className="mb-8">
          <span className="text-cristal-red text-xs font-black uppercase tracking-[0.2em] border-b-2 border-cristal-red pb-1">
            {news.category}
          </span>
        </div>
        
        <h1 className="text-4xl md:text-6xl font-black text-cristal-dark leading-[1.1] mb-8 tracking-tighter">
          {news.title}
        </h1>
        
        <p className="text-xl md:text-2xl text-gray-500 font-medium mb-12 leading-relaxed tracking-tight">
          {news.summary}
        </p>
        
        <div className="flex flex-wrap items-center justify-between gap-6 py-8 border-y border-gray-100 mb-12">
          <div className="flex items-center gap-8">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-cristal-gray rounded-full flex items-center justify-center text-cristal-blue">
                <User size={20} />
              </div>
              <div className="flex flex-col">
                <span className="text-xs font-black text-cristal-dark uppercase tracking-widest">Por {news.author}</span>
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Cristal Notícias</span>
              </div>
            </div>
            <div className="flex items-center gap-3 text-gray-400">
              <Calendar size={18} />
              <span className="text-[10px] font-black uppercase tracking-widest">{new Date(news.publishedAt).toLocaleString('pt-BR')}</span>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <span className="text-[10px] font-black uppercase text-gray-400 tracking-widest">Compartilhar:</span>
            <div className="flex gap-2">
              <button className="w-10 h-10 rounded-full bg-[#1877F2] text-white flex items-center justify-center hover:scale-110 transition-all shadow-lg shadow-blue-500/20">
                <Facebook size={18} />
              </button>
              <button className="w-10 h-10 rounded-full bg-[#1DA1F2] text-white flex items-center justify-center hover:scale-110 transition-all shadow-lg shadow-sky-500/20">
                <Twitter size={18} />
              </button>
              <button className="w-10 h-10 rounded-full bg-[#25D366] text-white flex items-center justify-center hover:scale-110 transition-all shadow-lg shadow-green-500/20">
                <MessageCircle size={18} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Image */}
      <div className="max-w-5xl mx-auto px-4 mb-16">
        <div className="relative rounded-2xl overflow-hidden shadow-2xl">
          <img 
            src={news.imageUrl} 
            alt={news.title} 
            className="w-full aspect-video object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-6">
            <p className="text-white/80 text-xs font-medium italic">Foto: Arquivo / Cristal Notícias</p>
          </div>
        </div>
      </div>

      {/* Article Content */}
      <div className="max-w-3xl mx-auto px-4">
        <article className="prose prose-lg max-w-none">
          <p className="text-xl leading-relaxed text-gray-700 mb-8 font-medium first-letter:text-7xl first-letter:font-black first-letter:mr-4 first-letter:float-left first-letter:text-cristal-red first-letter:leading-none">
            {news.content}
          </p>
          <p className="text-xl leading-relaxed text-gray-700 mb-8 font-medium">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
          </p>
          <div className="bg-cristal-gray border-l-8 border-cristal-blue p-10 my-12 rounded-r-2xl">
            <p className="text-2xl text-cristal-dark font-black italic leading-tight tracking-tighter">
              "A transparência é o pilar fundamental de uma sociedade democrática e bem informada. Nosso compromisso é com a verdade dos fatos."
            </p>
            <p className="text-xs font-black text-cristal-blue uppercase tracking-widest mt-4">— Editorial Cristal Notícias</p>
          </div>
          <p className="text-xl leading-relaxed text-gray-700 mb-8 font-medium">
            Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
          </p>
        </article>

        {/* Comments Section */}
        <section className="mt-24 pt-16 border-t border-gray-100">
          <div className="flex items-center gap-3 mb-10">
            <MessageCircle className="text-cristal-blue" size={28} />
            <h3 className="text-3xl font-black text-cristal-dark tracking-tighter">Comentários</h3>
          </div>
          
          <form onSubmit={handleCommentSubmit} className="mb-16">
            <textarea 
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              className="w-full border-gray-200 focus:border-cristal-blue focus:ring-cristal-blue p-6 bg-cristal-gray rounded-2xl min-h-[150px] mb-6 font-medium transition-all resize-none"
              placeholder="O que você acha sobre isso?"
            ></textarea>
            <button className="bg-cristal-blue text-white px-10 py-4 rounded-xl font-black uppercase text-xs tracking-widest hover:brightness-110 transition-all shadow-lg shadow-cristal-blue/20">
              Publicar Comentário
            </button>
          </form>

          <div className="space-y-10">
            {comments.map(c => (
              <div key={c.id} className="flex gap-6 p-6 bg-white rounded-2xl border border-gray-50 shadow-sm">
                <div className="w-14 h-14 bg-cristal-blue/10 text-cristal-blue rounded-full flex-shrink-0 flex items-center justify-center text-xl font-black">
                  {c.author[0]}
                </div>
                <div>
                  <div className="flex items-center gap-4 mb-2">
                    <span className="font-black text-cristal-dark uppercase text-xs tracking-widest">{c.author}</span>
                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{c.timestamp}</span>
                  </div>
                  <p className="text-gray-600 font-medium leading-relaxed">{c.text}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Related News */}
      {relatedNews.length > 0 && (
        <section className="bg-cristal-gray mt-24 py-24">
          <div className="g1-container">
            <div className="flex items-center justify-between mb-12">
              <h3 className="text-3xl font-black text-cristal-dark tracking-tighter">Notícias Relacionadas</h3>
              <div className="h-1 flex-1 mx-8 bg-gray-200 rounded-full" />
            </div>
            <div className="grid md:grid-cols-3 gap-10">
              {relatedNews.map(n => (
                <NewsCard key={n.id} news={n} variant="medium" />
              ))}
            </div>
          </div>
        </section>
      )}
    </main>
  );
}

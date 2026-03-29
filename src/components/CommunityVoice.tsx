import React, { useState } from 'react';
import { MessageSquare, Share2, Send } from 'lucide-react';

export default function CommunityVoice() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <section className="bg-white border-y border-gray-100 py-16">
      <div className="g1-container">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <div className="inline-flex items-center gap-2 text-cristal-red font-black uppercase tracking-widest text-[11px] mb-6">
              <MessageSquare size={16} />
              Voz da Comunidade
            </div>
            <h2 className="text-4xl font-black text-cristal-dark mb-8 leading-tight tracking-tighter">
              Sua notícia, sua voz. Participe do nosso jornalismo!
            </h2>
            <p className="text-gray-500 text-lg font-medium mb-10 leading-relaxed">
              Viu algo interessante no seu bairro? Tem uma sugestão de pauta ou uma denúncia? 
              Envie para nós! O Cristal Notícias é feito por você e para você.
            </p>
            <div className="flex flex-wrap gap-6">
              <a 
                href="https://wa.me/5500000000000" 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-[#25D366] text-white px-8 py-4 rounded-xl font-black flex items-center gap-3 hover:scale-105 transition-all shadow-lg shadow-green-500/20 uppercase text-xs tracking-widest"
              >
                <Share2 size={20} />
                WhatsApp Direto
              </a>
            </div>
          </div>

          <div className="bg-cristal-gray p-10 rounded-2xl border border-gray-100 shadow-sm">
            {submitted ? (
              <div className="h-80 flex flex-col items-center justify-center text-center">
                <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-6">
                  <Send size={32} />
                </div>
                <h3 className="text-2xl font-black text-cristal-dark mb-3">Sugestão Enviada!</h3>
                <p className="text-gray-500 font-medium">Obrigado por colaborar com o Cristal Notícias. Nossa equipe analisará sua pauta.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-[10px] font-black uppercase text-gray-400 mb-2 tracking-widest">Seu Nome</label>
                  <input 
                    required
                    type="text" 
                    className="w-full border-gray-200 focus:border-cristal-blue focus:ring-cristal-blue rounded-xl p-4 bg-white font-medium shadow-sm transition-all"
                    placeholder="Ex: João Silva"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-black uppercase text-gray-400 mb-2 tracking-widest">Assunto / Local</label>
                  <input 
                    required
                    type="text" 
                    className="w-full border-gray-200 focus:border-cristal-blue focus:ring-cristal-blue rounded-xl p-4 bg-white font-medium shadow-sm transition-all"
                    placeholder="Ex: Buraco na Rua X, Bairro Y"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-black uppercase text-gray-400 mb-2 tracking-widest">Relato</label>
                  <textarea 
                    required
                    rows={4}
                    className="w-full border-gray-200 focus:border-cristal-blue focus:ring-cristal-blue rounded-xl p-4 bg-white font-medium shadow-sm transition-all resize-none"
                    placeholder="Conte-nos o que aconteceu..."
                  ></textarea>
                </div>
                <button 
                  type="submit"
                  className="w-full bg-cristal-dark text-white py-5 rounded-xl font-black uppercase tracking-widest hover:bg-cristal-blue transition-all shadow-lg shadow-cristal-dark/10 text-xs"
                >
                  Enviar Sugestão
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

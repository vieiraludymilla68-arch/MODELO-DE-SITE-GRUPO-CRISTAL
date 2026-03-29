import { Newspaper, Facebook, Instagram, Twitter, Youtube, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-cristal-gray border-t border-gray-200 pt-16 pb-12">
      <div className="g1-container">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-1">
            <Link to="/portal" className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 relative">
                <svg viewBox="0 0 100 100" className="w-full h-full">
                  <path d="M50 5 L95 85 L50 55 Z" fill="#FFF200" />
                  <path d="M50 5 L50 55 L5 85 Z" fill="#004A99" />
                  <path d="M5 85 L50 55 L95 85 Z" fill="#E31E24" />
                </svg>
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-black tracking-tighter text-cristal-dark leading-none">CRISTAL</span>
                <span className="text-[10px] font-black text-cristal-blue tracking-[0.3em] uppercase leading-none mt-1">Notícias</span>
              </div>
            </Link>
            <p className="text-gray-500 text-sm font-medium leading-relaxed mb-6">
              Informação com clareza, transparência e compromisso com a verdade. O seu portal de notícias diário do Grupo Cristal.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-gray-400 hover:text-cristal-blue shadow-sm transition-all"><Facebook size={18} /></a>
              <a href="#" className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-gray-400 hover:text-cristal-blue shadow-sm transition-all"><Instagram size={18} /></a>
              <a href="#" className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-gray-400 hover:text-cristal-blue shadow-sm transition-all"><Twitter size={18} /></a>
              <a href="#" className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-gray-400 hover:text-cristal-blue shadow-sm transition-all"><Youtube size={18} /></a>
            </div>
          </div>

          <div>
            <h4 className="text-xs font-black text-cristal-dark uppercase tracking-[0.2em] mb-8 border-b-2 border-cristal-blue pb-2 inline-block">Categorias</h4>
            <ul className="space-y-4 text-sm font-bold text-gray-500">
              <li><Link to="/categoria/cidades" className="hover:text-cristal-red transition-colors">Cidades</Link></li>
              <li><Link to="/categoria/policia" className="hover:text-cristal-red transition-colors">Polícia</Link></li>
              <li><Link to="/categoria/politica" className="hover:text-cristal-red transition-colors">Política</Link></li>
              <li><Link to="/categoria/economia" className="hover:text-cristal-red transition-colors">Economia</Link></li>
              <li><Link to="/categoria/esportes" className="hover:text-cristal-red transition-colors">Esportes</Link></li>
              <li><Link to="/categoria/variedades" className="hover:text-cristal-red transition-colors">Variedades</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-black text-cristal-dark uppercase tracking-[0.2em] mb-8 border-b-2 border-cristal-blue pb-2 inline-block">Institucional</h4>
            <ul className="space-y-4 text-sm font-bold text-gray-500">
              <li><a href="#" className="hover:text-cristal-red transition-colors">Quem Somos</a></li>
              <li><a href="#" className="hover:text-cristal-red transition-colors">Expediente</a></li>
              <li><a href="#" className="hover:text-cristal-red transition-colors">Ética e Transparência</a></li>
              <li><a href="#" className="hover:text-cristal-red transition-colors">Privacidade</a></li>
              <li><a href="#" className="hover:text-cristal-red transition-colors">Anuncie Conosco</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-black text-cristal-dark uppercase tracking-[0.2em] mb-8 border-b-2 border-cristal-blue pb-2 inline-block">Newsletter</h4>
            <p className="text-gray-500 text-sm font-medium mb-6">Receba as principais notícias do dia no seu e-mail.</p>
            <form className="space-y-3">
              <input 
                type="email" 
                placeholder="Seu e-mail" 
                className="w-full bg-white border border-gray-200 focus:ring-1 focus:ring-cristal-blue text-sm p-4 rounded-lg font-medium"
              />
              <button className="w-full bg-cristal-blue text-white py-4 font-black uppercase text-[11px] tracking-widest hover:brightness-110 transition-all rounded-lg shadow-lg shadow-cristal-blue/20">
                Inscrever Agora
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-gray-200 pt-8 flex flex-col md:flex-row justify-between items-center text-[10px] font-black text-gray-400 uppercase tracking-widest gap-4">
          <p>© 2026 Cristal Notícias • Grupo Cristal de Comunicação</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-cristal-blue transition-colors">Termos de Uso</a>
            <a href="#" className="hover:text-cristal-blue transition-colors">Política de Cookies</a>
            <a href="#" className="hover:text-cristal-blue transition-colors">Acessibilidade</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

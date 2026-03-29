import React from 'react';
import { motion } from 'motion/react';
import { 
  Newspaper, 
  MessageCircle, 
  Instagram, 
  Facebook, 
  Youtube, 
  Globe, 
  ChevronRight, 
  Radio, 
  Tv,
  ExternalLink
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { cn } from '../lib/utils';

const LINKS = [
  {
    title: 'Portal de Notícias',
    description: 'Acompanhe as últimas notícias em tempo real',
    icon: <Newspaper className="text-cristal-blue" />,
    url: '/portal',
    internal: true,
    color: 'bg-blue-50'
  },
  {
    title: 'WhatsApp Informativo',
    description: 'Receba notícias direto no seu celular',
    icon: <MessageCircle className="text-green-600" />,
    url: 'https://wa.me/5500000000000',
    internal: false,
    color: 'bg-green-50'
  },
  {
    title: 'Rádio Cristal FM',
    description: 'Ouça nossa programação ao vivo',
    icon: <Radio className="text-cristal-red" />,
    url: '#',
    internal: false,
    color: 'bg-red-50'
  },
  {
    title: 'Cristal TV',
    description: 'Assista nossas reportagens e lives',
    icon: <Tv className="text-purple-600" />,
    url: '#',
    internal: false,
    color: 'bg-purple-50'
  },
  {
    title: 'Instagram Oficial',
    description: 'Bastidores e conteúdos exclusivos',
    icon: <Instagram className="text-pink-600" />,
    url: 'https://instagram.com',
    internal: false,
    color: 'bg-pink-50'
  },
  {
    title: 'Página no Facebook',
    description: 'Participe da nossa comunidade',
    icon: <Facebook className="text-blue-800" />,
    url: 'https://facebook.com',
    internal: false,
    color: 'bg-blue-100'
  }
];

export default function LinksPage() {
  return (
    <div className="min-h-screen mesh-bg flex flex-col items-center px-4 py-12 sm:py-24 relative overflow-hidden">
      {/* Immersive Background Elements */}
      <div className="absolute top-[-10%] left-[-10%] w-[60%] h-[60%] bg-cristal-blue/10 rounded-full blur-[120px] animate-pulse-slow" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] bg-cristal-red/5 rounded-full blur-[120px] animate-pulse-slow" style={{ animationDelay: '2s' }} />
      <div className="absolute top-[20%] right-[-5%] w-[30%] h-[30%] bg-cristal-yellow/10 rounded-full blur-[100px] animate-pulse-slow" style={{ animationDelay: '1s' }} />
      
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="w-full max-w-md relative z-10"
      >
        {/* Profile Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="relative mb-8">
            {/* Logo Glow Effect */}
            <div className="absolute inset-0 bg-cristal-blue/20 blur-2xl rounded-full scale-150 animate-pulse-slow" />
            
            <div className="w-28 h-28 relative animate-float">
              <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-[0_20px_40px_rgba(0,0,0,0.15)]">
                {/* Yellow Segment */}
                <path d="M50 5 L95 85 L50 55 Z" fill="#FFF200" />
                {/* Blue Segment */}
                <path d="M50 5 L50 55 L5 85 Z" fill="#004A99" />
                {/* Red Segment */}
                <path d="M5 85 L50 55 L95 85 Z" fill="#E31E24" />
              </svg>
            </div>
          </div>
          
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <h1 className="text-3xl font-black tracking-tighter text-cristal-dark mb-1">
              GRUPO <span className="text-cristal-blue">CRISTAL</span>
            </h1>
            <p className="text-[11px] font-black text-gray-400 uppercase tracking-[0.4em] mb-6">
              De Comunicação
            </p>
            <div className="inline-flex items-center gap-2 bg-cristal-dark text-white text-[10px] font-black px-6 py-2 rounded-full uppercase tracking-[0.2em] shadow-xl">
              <span className="w-1.5 h-1.5 bg-cristal-red rounded-full animate-pulse" />
              Informativo Oficial
            </div>
          </motion.div>
        </div>

        {/* Links List */}
        <div className="space-y-5">
          {LINKS.map((link, index) => (
            <motion.div
              key={link.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 + (index * 0.1), ease: "easeOut" }}
            >
              {link.internal ? (
                <Link to={link.url} className={cn("link-button group", link.title === 'Portal de Notícias' && "featured-link")}>
                  <div className="flex items-center gap-5">
                    <div className={cn("link-icon shadow-inner", link.color)}>
                      {React.cloneElement(link.icon as React.ReactElement, { size: 24 })}
                    </div>
                    <div className="text-left">
                      <h2 className="font-extrabold text-cristal-dark text-base">{link.title}</h2>
                      <p className="text-xs text-gray-400 font-medium">{link.description}</p>
                    </div>
                  </div>
                  <div className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center group-hover:bg-cristal-blue group-hover:text-white transition-all duration-500">
                    <ChevronRight size={16} />
                  </div>
                </Link>
              ) : (
                <a href={link.url} target="_blank" rel="noopener noreferrer" className="link-button group">
                  <div className="flex items-center gap-5">
                    <div className={cn("link-icon shadow-inner", link.color)}>
                      {React.cloneElement(link.icon as React.ReactElement, { size: 24 })}
                    </div>
                    <div className="text-left">
                      <h2 className="font-extrabold text-cristal-dark text-base">{link.title}</h2>
                      <p className="text-xs text-gray-400 font-medium">{link.description}</p>
                    </div>
                  </div>
                  <div className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center group-hover:bg-cristal-blue group-hover:text-white transition-all duration-500">
                    <ExternalLink size={14} />
                  </div>
                </a>
              )}
            </motion.div>
          ))}
        </div>

        {/* Footer */}
        <div className="mt-16 text-center">
          <p className="text-xs text-gray-400 mb-6">Conecte-se conosco em todas as plataformas</p>
          <div className="flex justify-center gap-6">
            <a href="#" className="text-gray-400 hover:text-cristal-blue transition-colors"><Globe size={20} /></a>
            <a href="#" className="text-gray-400 hover:text-cristal-blue transition-colors"><Youtube size={20} /></a>
            <a href="#" className="text-gray-400 hover:text-cristal-blue transition-colors"><Instagram size={20} /></a>
          </div>
          <div className="mt-12 pt-8 border-t border-gray-100">
            <p className="text-[10px] font-bold text-gray-300 uppercase tracking-widest">
              © 2026 Grupo Cristal de Comunicação
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

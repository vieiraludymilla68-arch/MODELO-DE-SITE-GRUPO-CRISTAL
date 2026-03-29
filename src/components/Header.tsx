import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, Menu, X, Newspaper } from 'lucide-react';
import { Category } from '../types';
import { cn } from '../lib/utils';

const CATEGORIES: Category[] = ['Cidades', 'Polícia', 'Política', 'Economia', 'Esportes', 'Variedades'];

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const navigate = useNavigate();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      console.log('Searching for:', searchQuery);
      setIsSearchOpen(false);
    }
  };

  return (
    <header className="bg-white sticky top-0 z-50 shadow-md">
      {/* Top Red Bar (G1 Style) with Gradient */}
      <div className="bg-gradient-to-r from-cristal-red via-cristal-vibrant-red to-cristal-red text-white h-12 flex items-center shadow-inner">
        <div className="g1-container w-full flex justify-between items-center">
          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="flex items-center gap-2 font-black text-xs uppercase tracking-widest hover:bg-white/10 px-3 py-2 rounded transition-all"
          >
            {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
            <span className="hidden sm:inline">Menu</span>
          </button>

          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsSearchOpen(!isSearchOpen)}
              className="flex items-center gap-2 font-black text-xs uppercase tracking-widest hover:bg-white/10 px-3 py-2 rounded transition-all"
            >
              <Search size={20} />
              <span className="hidden sm:inline">Buscar</span>
            </button>
            <Link to="/login" className="flex items-center gap-2 font-black text-xs uppercase tracking-widest bg-white/20 hover:bg-white/30 px-4 py-2 rounded-full transition-all border border-white/20">
              <span className="hidden sm:inline">Entrar</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Search Overlay */}
      {isSearchOpen && (
        <div className="absolute top-12 left-0 w-full bg-cristal-red p-4 z-50 animate-in slide-in-from-top duration-200">
          <form onSubmit={handleSearch} className="g1-container flex items-center gap-4">
            <input
              type="text"
              placeholder="O que você está procurando?"
              className="flex-1 bg-white/10 border-b-2 border-white text-white placeholder:text-white/60 focus:outline-none py-2 text-xl font-bold"
              autoFocus
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <button type="submit" className="text-white hover:scale-110 transition-transform">
              <Search size={32} />
            </button>
            <button type="button" onClick={() => setIsSearchOpen(false)} className="text-white">
              <X size={32} />
            </button>
          </form>
        </div>
      )}

      {/* Logo Area */}
      <div className="py-6 border-b border-gray-100">
        <div className="g1-container flex justify-center">
          <Link to="/portal" className="flex flex-col items-center group">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 relative animate-float">
                <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-md">
                  <path d="M50 5 L95 85 L50 55 Z" fill="#FFF200" />
                  <path d="M50 5 L50 55 L5 85 Z" fill="#004A99" />
                  <path d="M5 85 L50 55 L95 85 Z" fill="#E31E24" />
                </svg>
              </div>
              <div className="flex flex-col">
                <span className="text-4xl font-black tracking-tighter text-cristal-dark leading-none">
                  CRISTAL
                </span>
                <span className="text-xs font-black text-cristal-blue tracking-[0.4em] uppercase leading-none mt-1">
                  Notícias
                </span>
              </div>
            </div>
          </Link>
        </div>
      </div>

      {/* Desktop Navigation Menu */}
      <nav className="hidden md:block bg-white border-b border-gray-100">
        <div className="g1-container flex justify-center space-x-8 py-3">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat}
              to={`/categoria/${cat.toLowerCase()}`}
              className="text-[11px] font-black text-gray-500 hover:text-cristal-red transition-colors uppercase tracking-widest"
            >
              {cat}
            </Link>
          ))}
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {isMenuOpen && (
        <div className="fixed inset-0 bg-cristal-dark/95 z-[60] overflow-y-auto animate-in fade-in duration-300">
          <div className="p-6">
            <div className="flex justify-between items-center mb-12">
              <span className="text-white font-black text-2xl uppercase tracking-widest">Menu</span>
              <button onClick={() => setIsMenuOpen(false)} className="text-white">
                <X size={32} />
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              {CATEGORIES.map((cat) => (
                <Link
                  key={cat}
                  to={`/categoria/${cat.toLowerCase()}`}
                  onClick={() => setIsMenuOpen(false)}
                  className="text-3xl font-black text-white hover:text-cristal-red transition-colors uppercase tracking-tighter"
                >
                  {cat}
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

import React, { useState, useEffect } from 'react';
import { Volume2, Disc } from 'lucide-react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 border-b ${
      scrolled 
        ? 'bg-slate-deep/80 backdrop-blur-md py-4 border-storm-gray/30 shadow-lg shadow-black/20' 
        : 'bg-transparent py-6 border-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        
        {/* Logo */}
        <a 
          href="#home" 
          className="flex items-center gap-3 group focus:outline-none"
        >
          <Disc className="w-8 h-8 text-dusty-lavender animate-spin-slow group-hover:scale-110 transition-transform duration-300" />
          <span className="font-grunge text-2xl md:text-3xl tracking-widest text-creamy-white group-hover:text-dusty-lavender transition-colors duration-300">
            A TRÍPLICE
          </span>
        </a>

        {/* Links de navegação */}
        <div className="hidden md:flex items-center gap-8">
          <a 
            href="#home" 
            className="font-sans font-bold text-xs tracking-widest text-creamy-muted hover:text-creamy-white transition-colors duration-300 uppercase"
          >
            Início
          </a>
          <a 
            href="#album" 
            className="font-sans font-bold text-xs tracking-widest text-creamy-muted hover:text-creamy-white transition-colors duration-300 uppercase"
          >
            Ouvir Álbum
          </a>
          <a 
            href="#lineup" 
            className="font-sans font-bold text-xs tracking-widest text-creamy-muted hover:text-creamy-white transition-colors duration-300 uppercase"
          >
            Integrantes
          </a>
          <a 
            href="#connect" 
            className="font-sans font-bold text-xs tracking-widest text-creamy-muted hover:text-creamy-white transition-colors duration-300 uppercase"
          >
            Contato
          </a>
        </div>

        {/* CTA OUVIR LP - Estilo Brutalista */}
        <div>
          <a 
            href="#album" 
            className="relative inline-flex items-center gap-2 px-5 py-2.5 font-grafite text-sm tracking-wider uppercase text-slate-deep bg-creamy-white border-2 border-creamy-white hover:bg-slate-deep hover:text-creamy-white transition-all duration-300 shadow-[3px_3px_0px_#3b82f6] hover:shadow-[0px_0px_0px_#3b82f6] active:translate-x-[3px] active:translate-y-[3px]"
          >
            <Volume2 className="w-4 h-4" />
            OUVIR LP
          </a>
        </div>

      </div>
    </nav>
  );
}

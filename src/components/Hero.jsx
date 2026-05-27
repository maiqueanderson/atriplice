import React, { useEffect, useState } from 'react';
import { ArrowRight, Play, Disc } from 'lucide-react';
import albumArt from '../assets/album_art.png';

export default function Hero() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section 
      id="home" 
      className="relative min-h-screen pt-28 pb-16 flex items-center justify-center overflow-hidden bg-gradient-to-b from-slate-deep via-slate-deep to-slate-dark px-6"
    >
      {/* Elemento de fundo artístico - Texturas de pincelada borradas */}
      <div 
        className="absolute w-[600px] h-[600px] bg-dusty-lavender/5 rounded-full blur-[120px] pointer-events-none -top-40 -left-40"
        style={{ transform: `translateY(${scrollY * 0.2}px)` }}
      />
      <div 
        className="absolute w-[500px] h-[500px] bg-indigo-900/10 rounded-full blur-[100px] pointer-events-none -bottom-20 -right-20"
        style={{ transform: `translateY(${scrollY * -0.1}px)` }}
      />

      <div className="max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center relative z-10">
        
        {/* Lado Esquerdo/Centro: Arte do Álbum (Triskelion) com Parallax */}
        <div className="lg:col-span-6 flex justify-center items-center order-2 lg:order-1">
          <div 
            className="relative w-72 h-72 sm:w-96 sm:h-96 md:w-[450px] md:h-[450px] group"
            style={{ 
              transform: `translateY(${scrollY * 0.08}px) rotate(${scrollY * 0.03}deg)`,
              transition: 'transform 0.1s ease-out' 
            }}
          >
            {/* Sombra texturizada brutalista por trás */}
            <div className="absolute inset-0 bg-dusty-lavender/20 translate-x-4 translate-y-4 rounded-lg border-2 border-dashed border-dusty-lavender/40 pointer-events-none group-hover:translate-x-6 group-hover:translate-y-6 transition-all duration-500" />
            
            {/* Moldura da Capa do Álbum */}
            <div className="absolute inset-0 bg-slate-dark/95 border-4 border-creamy-white/10 rounded-lg p-3 shadow-2xl shadow-black/80 flex flex-col justify-between group-hover:border-dusty-lavender/30 transition-colors duration-500">
              
              {/* Arte Pintada Principal */}
              <div className="relative w-full h-[85%] overflow-hidden rounded border border-black/50 group-hover:scale-[1.01] transition-transform duration-500">
                <img 
                  src={albumArt} 
                  alt="A Tríplice - Arte do Álbum O Livro da Nossa História" 
                  className="w-full h-full object-cover filter brightness-95 contrast-105"
                />
                {/* Brilho de óleo sutil em hover */}
                <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-creamy-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
              </div>
              
              {/* Rodapé da Capa (Identidade Visual) */}
              <div className="flex justify-between items-center text-creamy-white/50 text-[10px] sm:text-xs font-mono uppercase tracking-widest px-1">
                <span>Lado A: O Livro da Nossa História</span>
                <span className="flex items-center gap-1.5 text-dusty-lavender font-bold">
                  <span className="w-2 h-2 rounded-full bg-dusty-lavender animate-pulse" />
                  ESTÉREO
                </span>
              </div>
            </div>
            
            {/* Selo Vintage do Vinil Adesivo Traduzido */}
            <div className="absolute -top-5 -right-5 w-16 h-16 md:w-20 md:h-20 bg-dusty-lavender text-slate-deep font-grunge rounded-full flex items-center justify-center text-center text-[10px] md:text-xs leading-none font-bold uppercase tracking-wider rotate-12 shadow-lg shadow-black/40 border border-slate-deep select-none">
              ÁLBUM COMPLETO
            </div>
          </div>
        </div>

        {/* Lado Direito: Tipografia Monumental e Textos */}
        <div className="lg:col-span-6 text-center lg:text-left flex flex-col justify-center order-1 lg:order-2">
          
          <div className="inline-flex items-center gap-2 px-3 py-1.5 self-center lg:self-start bg-storm-gray/30 border border-storm-gray/50 rounded-full text-xs font-semibold uppercase tracking-widest text-dusty-lavender mb-6">
            <Disc className="w-4 h-4 animate-spin-slow" />
            <span>GARAGE ROCK ALTERNATIVO</span>
          </div>

          <h1 className="font-grunge text-6xl sm:text-7xl md:text-8xl xl:text-9xl text-creamy-white leading-none tracking-tighter mb-4 text-shadow-lg shadow-black/40">
            A TRÍPLICE
          </h1>

          <p className="font-grafite text-2xl md:text-3xl text-dusty-lavender tracking-wide mb-6">
            "A ressonância crua do garage rock alternativo."
          </p>

          <p className="font-sans text-base md:text-lg text-creamy-muted max-w-xl mb-10 leading-relaxed mx-auto lg:mx-0">
            Pulsante, cru e visceral. Nascido da garagem e lapidado em texturas profundas de pintura a óleo. 
            Uma fusão densa de guitarras distorcidas, baixo grooveante e a batida inabalável que ecoa nas profundezas do rock alternativo.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
            <a 
              href="#album" 
              className="w-full sm:w-auto relative inline-flex items-center justify-center gap-3 px-8 py-4 font-grafite text-lg tracking-wider uppercase text-slate-deep bg-dusty-lavender border-2 border-dusty-lavender hover:bg-slate-deep hover:text-creamy-white transition-all duration-300 shadow-[4px_4px_0px_#f8fafc] hover:shadow-[0px_0px_0px_#f8fafc] active:translate-x-[4px] active:translate-y-[4px]"
            >
              ouvir álbum
              <ArrowRight className="w-5 h-5" />
            </a>
            
            <a 
              href="#lineup" 
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 font-sans font-bold text-sm tracking-widest uppercase text-creamy-white border-2 border-storm-gray hover:border-creamy-white hover:bg-creamy-white/5 transition-all duration-300"
            >
              conhecer a banda
            </a>
          </div>
        </div>

      </div>
      
      {/* Elemento de Transição inferior estilo tinta rasgada/grunge */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none z-10">
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="relative block w-full h-12 text-slate-dark fill-current">
          <path d="M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5C438.64,32.43,512.34,53.67,583,72.05c69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113-14.29,1200,42.4V0Z"></path>
        </svg>
      </div>
    </section>
  );
}

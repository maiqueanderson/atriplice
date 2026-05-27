import React from 'react';
import { ExternalLink, Disc, Music, Headset } from 'lucide-react';
import albumArt from '../assets/album_art.png';

const PLATFORMS = [
  {
    name: 'Spotify',
    cta: 'Ouvir no Spotify',
    url: 'https://open.spotify.com/intl-pt/album/2fyUferVtmKT8GWVqIaWZQ?si=pz8CJE7aQzmhQJthE5HaYw',
    color: '#1DB954',
    bgHover: 'hover:border-[#1DB954]/50 hover:shadow-[#1DB954]/15',
    logo: (
      <svg className="w-8 h-8 text-[#1DB954] fill-current" viewBox="0 0 24 24">
        <path d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.48 10-10S17.523 2 12 2zm4.586 14.424c-.18.295-.565.387-.86.207-2.377-1.454-5.37-1.783-8.893-.982-.336.075-.668-.135-.744-.47-.077-.337.135-.669.47-.745 3.856-.88 7.15-.5 9.822 1.13.296.18.388.563.208.86zm1.224-2.72c-.227.367-.707.487-1.074.26-2.72-1.672-6.87-2.157-10.076-1.183-.412.125-.845-.107-.97-.52-.125-.41.108-.844.52-.968 3.67-1.114 8.235-.572 11.34 1.34.368.226.488.707.26 1.07zm.106-2.833C14.773 8.87 9.57 8.694 6.57 9.605c-.483.146-.99-.125-1.137-.608-.146-.483.125-.99.608-1.137 3.483-1.057 9.223-.854 12.83 1.288.435.258.577.818.32 1.253-.257.435-.817.577-1.253.32z"/>
      </svg>
    )
  },
  {
    name: 'Apple Music',
    cta: 'Escutar na Apple Music',
    url: 'https://music.apple.com/br/album/o-livro-da-nossa-hist%C3%B3ria/6769919202',
    color: '#FC3C44',
    bgHover: 'hover:border-[#FC3C44]/50 hover:shadow-[#FC3C44]/15',
    logo: (
      <svg className="w-8 h-8 text-[#FC3C44] fill-current" viewBox="0 0 24 24">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm3.29 11.59c-.27.27-.63.41-1 .41-.36 0-.73-.14-1-.41l-2.09-2.09V15c0 .83-.67 1.5-1.5 1.5s-1.5-.67-1.5-1.5.67-1.5 1.5-1.5c.28 0 .53.08.75.21v-4.46c0-.83.67-1.5 1.5-1.5.83 0 1.5.67 1.5 1.5v2.25l2.09-2.09c.55-.55 1.45-.55 2 0s.55 1.45 0 2l-2.09 2.09c.55.55.55 1.45 0 2z"/>
      </svg>
    )
  },
  {
    name: 'Deezer',
    cta: 'Ouvir no Deezer',
    url: 'https://link.deezer.com/s/33o34b0U8k7CcHxMfahxv',
    color: '#EF5466',
    bgHover: 'hover:border-[#EF5466]/50 hover:shadow-[#EF5466]/15',
    logo: (
      <svg className="w-8 h-8 text-[#EF5466] fill-current" viewBox="0 0 24 24">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-5 8c0-.55.45-1 1-1s1 .45 1 1v4c0 .55-.45 1-1 1s-1-.45-1-1v-4zm4-2c0-.55.45-1 1-1s1 .45 1 1v6c0 .55-.45 1-1 1s-1-.45-1-1V8zm4 3c0-.55.45-1 1-1s1 .45 1 1v3c0 .55-.45 1-1 1s-1-.45-1-1v-3z"/>
      </svg>
    )
  },
  {
    name: 'YouTube Music',
    cta: 'Assistir no YT Music',
    url: 'https://music.youtube.com/playlist?list=OLAK5uy_kFqVwwq664fcf049ZpEbw8ZsABGpHra20&si=dEERfL-qRFfnd8P2',
    color: '#FF0000',
    bgHover: 'hover:border-[#FF0000]/50 hover:shadow-[#FF0000]/15',
    logo: (
      <svg className="w-8 h-8 text-[#FF0000] fill-current" viewBox="0 0 24 24">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 15c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3zm-1 5l3-2-3-2v4z"/>
      </svg>
    )
  },
  {
    name: 'Amazon Music',
    cta: 'Ouvir na Amazon',
    url: 'https://music.amazon.com.br/albums/B0H1X537H9?marketplaceId=ART4WZ8MWBX2Y&musicTerritory=BR&ref=dm_sh_gkKghinIpCAbseyYFKqmLJsbk',
    color: '#00A8E1',
    bgHover: 'hover:border-[#00A8E1]/50 hover:shadow-[#00A8E1]/15',
    logo: (
      <svg className="w-8 h-8 text-[#00A8E1] fill-current" viewBox="0 0 24 24">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 14.5c0 .28-.22.5-.5.5h-1c-.28 0-.5-.22-.5-.5v-4.5c0-.83.67-1.5 1.5-1.5s1.5.67 1.5 1.5v4.5zm2.79-5.79l-2.09 2.09c-.55.55-1.45.55-2 0l-2.09-2.09c-.55-.55-.55-1.45 0-2s1.45-.55 2 0l2.09 2.09c.55-.55.55-1.45 0-2z"/>
      </svg>
    )
  }
];

export default function StreamingPlatforms() {
  return (
    <section 
      id="album" 
      className="relative py-28 bg-gradient-to-b from-slate-dark to-slate-deep text-creamy-white border-y border-storm-gray/10 overflow-hidden px-6"
    >
      {/* Elementos Azuis de Fundo Decorativos */}
      <div className="absolute w-[500px] h-[500px] bg-dusty-lavender/5 rounded-full blur-[100px] pointer-events-none -top-40 right-0" />
      <div className="absolute w-[400px] h-[400px] bg-indigo-950/15 rounded-full blur-[80px] pointer-events-none -bottom-20 -left-20" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Cabeçalho Monumental da Seção */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-dusty-lavender/10 border border-dusty-lavender/30 rounded-full text-xs font-semibold uppercase tracking-widest text-dusty-lavender mb-4">
            <Headset className="w-4 h-4" />
            <span>DISPONÍVEL AGORA</span>
          </div>
          <h2 className="font-grunge text-5xl sm:text-6xl md:text-7xl text-creamy-white tracking-wide mb-6 uppercase text-shadow-lg shadow-black/30">
            OUÇA O ÁLBUM
          </h2>
          <p className="font-grafite text-3xl md:text-4xl text-dusty-lavender tracking-wider mb-2">
            "O Livro da Nossa História"
          </p>
          <p className="font-sans text-creamy-muted text-base sm:text-lg max-w-xl mx-auto mt-4">
            A obra mais íntima e pesada da nossa trajetória. Escolha a sua plataforma de streaming preferida e mergulhe em nossas distorções e narrativas.
          </p>
        </div>

        {/* Layout Split-Screen de Destaque Máximo */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-8 items-center">
          
          {/* Lado Esquerdo: Capa do Álbum e Disco de Vinil Saindo */}
          <div className="lg:col-span-6 flex justify-center items-center">
            <div className="relative w-72 h-72 sm:w-96 sm:h-96 md:w-[440px] md:h-[440px] flex items-center justify-start group">
              
              {/* Sombra de Fundo */}
              <div className="absolute inset-0 bg-dusty-lavender/10 translate-x-4 translate-y-4 rounded-xl border border-dusty-lavender/25 pointer-events-none group-hover:translate-x-6 group-hover:translate-y-6 transition-all duration-500" />
              
              {/* Capa do Álbum Física (À Frente) */}
              <div className="absolute inset-y-0 left-0 w-[90%] bg-slate-deep border-2 border-creamy-white/10 rounded-xl p-3.5 shadow-2xl shadow-black/80 z-20 flex flex-col justify-between group-hover:border-dusty-lavender/40 transition-colors duration-500">
                <div className="relative w-full h-[85%] overflow-hidden rounded border border-black/60 shadow-inner">
                  <img 
                    src={albumArt} 
                    alt="Capa do Álbum O Livro da Nossa História" 
                    className="w-full h-full object-cover filter brightness-95 contrast-105"
                  />
                  {/* Textura tátil de óleo brilhante */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-creamy-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
                </div>
                
                {/* Identidade do LP em português */}
                <div className="flex justify-between items-center text-creamy-white/40 text-[9px] sm:text-xs font-mono uppercase tracking-widest px-1">
                  <span>LADO A: O Livro da Nossa História</span>
                  <span className="flex items-center gap-1 text-dusty-lavender font-bold">
                    <span className="w-1.5 h-1.5 rounded-full bg-dusty-lavender animate-pulse" />
                    ESTÉREO
                  </span>
                </div>
              </div>

              {/* Disco de Vinil (Atrás - Desliza e Gira no Hover) */}
              <div className="absolute right-0 w-[80%] h-[80%] rounded-full bg-zinc-950 border-4 border-zinc-900 shadow-2xl shadow-black z-10 transform translate-x-[15%] group-hover:translate-x-[25%] group-hover:rotate-45 transition-all duration-700 ease-out flex items-center justify-center overflow-hidden">
                {/* Ranhuras do Vinil */}
                <div className="absolute inset-2 rounded-full border border-zinc-900/50" />
                <div className="absolute inset-4 rounded-full border border-zinc-800/30" />
                <div className="absolute inset-8 rounded-full border border-zinc-800/40" />
                <div className="absolute inset-14 rounded-full border border-zinc-900/30" />
                <div className="absolute inset-20 rounded-full border border-zinc-850/50" />
                
                {/* Looping contínuo girando o centro do vinil */}
                <div className="w-[45%] h-[45%] rounded-full bg-zinc-900 border-2 border-zinc-850 overflow-hidden animate-spin-slow shadow-lg flex items-center justify-center relative">
                  <img 
                    src={albumArt} 
                    alt="Centro do Vinil" 
                    className="w-full h-full object-cover filter brightness-90 saturate-110"
                  />
                  {/* Furo central do disco */}
                  <div className="absolute w-4 h-4 rounded-full bg-slate-deep border-2 border-zinc-950 shadow-inner" />
                </div>
              </div>

            </div>
          </div>

          {/* Lado Direito: Grid de Plataformas Monumental (Destaque Máximo) */}
          <div className="lg:col-span-6">
            <h3 className="font-grunge text-2xl md:text-3xl text-creamy-white mb-6 uppercase tracking-wider text-center lg:text-left">
              FREQUÊNCIAS DE TRANSMISSÃO
            </h3>
            
            <div className="flex flex-col gap-4">
              {PLATFORMS.map((platform, idx) => (
                <a 
                  key={idx}
                  href={platform.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-full relative inline-flex items-center justify-between p-5 rounded-2xl bg-slate-dark/40 border-2 border-zinc-800/80 transition-all duration-300 group ${platform.bgHover} hover:-translate-y-1 hover:shadow-lg active:translate-y-0`}
                  style={{
                    boxShadow: '3px 3px 0px rgba(59, 130, 246, 0.1)'
                  }}
                >
                  <div className="flex items-center gap-4">
                    {/* Logotipo Colorido Adaptado */}
                    <div className="p-1 bg-zinc-950/60 rounded-xl border border-zinc-800/50 group-hover:scale-110 transition-transform duration-300">
                      {platform.logo}
                    </div>
                    
                    <div className="flex flex-col">
                      <span className="font-sans font-black text-lg tracking-wide text-creamy-white group-hover:text-creamy-white transition-colors">
                        {platform.name}
                      </span>
                      <span className="font-mono text-[10px] text-creamy-muted uppercase tracking-wider group-hover:text-dusty-lavender transition-colors">
                        {platform.cta}
                      </span>
                    </div>
                  </div>

                  {/* Seta Brutalista com Destaque em Azul */}
                  <div className="flex items-center gap-2 px-4 py-2 font-grafite text-xs tracking-wider uppercase text-slate-deep bg-creamy-white border border-creamy-white group-hover:bg-dusty-lavender group-hover:text-creamy-white group-hover:border-dusty-lavender transition-all duration-300 rounded shadow-md">
                    <span>OUVIR LP</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </div>
                </a>
              ))}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

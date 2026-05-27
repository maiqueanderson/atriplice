import React from 'react';
import { User, Volume2, ShieldAlert } from 'lucide-react';
import mkImg from '../assets/member_mk.png';
import mihImg from '../assets/member_mih.png';
import damImg from '../assets/member_dam.png';

const MEMBERS = [
  {
    name: 'MK',
    role: 'Vocals & Guitar',
    moniker: 'The Intimate Soul',
    image: mkImg,
    bio: 'Introspectivo por natureza e intensamente visceral no palco. MK compõe no escuro de seu estúdio improvisado, vertendo melancolia em riffs ásperos e poesia minimalista. Suas guitarras são camadas densas de dor e libertação.',
    quote: '"O silêncio faz mais barulho do que qualquer amplificador no máximo."'
  },
  {
    name: 'Mih',
    role: 'Bass',
    moniker: 'The Vibrant Energy',
    image: mihImg,
    bio: 'O pulso vivo e barulhento de A Tríplice. Mih desafia as convenções com sua pose inabalável e um sorrisinho de deboche. Ela conduz o ritmo com um baixo pesado e distorcido que vibra diretamente no peito do público.',
    quote: '"Se não tremer o chão, é pop."'
  },
  {
    name: 'Dam',
    role: 'Drums',
    moniker: 'The Silent Anchor',
    image: damImg,
    bio: 'Imponente, silencioso, impenetrável. Escondido atrás de seus óculos escuros eternos, Dam é a fundação inabalável de toda a barulheira da banda. Suas batidas são marretadas brutas e cirúrgicas que seguram a parede de som.',
    quote: '"Eu não falo muito. Minhas baquetas fazem isso por mim."'
  }
];

export default function Members() {
  return (
    <section 
      id="lineup" 
      className="relative py-24 bg-gradient-to-b from-slate-dark via-slate-deep to-slate-deep px-6 overflow-hidden"
    >
      {/* Background elements */}
      <div className="absolute w-[500px] h-[500px] bg-slate-dark/30 rounded-full blur-[100px] pointer-events-none -right-48 top-10" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <span className="font-sans font-bold text-xs uppercase tracking-widest text-dusty-lavender mb-2 block">
            CONHEÇA OS CRIADORES
          </span>
          <h2 className="font-grunge text-4xl sm:text-5xl md:text-6xl text-creamy-white tracking-wider mb-4">
            A ALIANÇA
          </h2>
          <p className="font-sans text-creamy-muted text-base sm:text-lg">
            Três personalidades distintas. Uma sinergia crua que define a identidade sonora de A Tríplice.
          </p>
        </div>

        {/* Members Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
          {MEMBERS.map((member, idx) => (
            <div 
              key={idx}
              className="group relative h-[500px] md:h-[550px] lg:h-[600px] bg-zinc-950 border-2 border-zinc-800 rounded-2xl overflow-hidden shadow-2xl shadow-black/85 flex flex-col justify-end transition-all duration-500 hover:border-dusty-lavender/40 hover:-translate-y-2"
            >
              
              {/* Imagem do Integrante (Gorillaz Cartoon-style) */}
              <div className="absolute inset-0 w-full h-full overflow-hidden">
                <img 
                  src={member.image} 
                  alt={`${member.name} - ${member.role}`} 
                  className="w-full h-full object-cover object-center filter grayscale contrast-110 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 ease-in-out"
                />
                {/* Gradiente escuro para garantir contraste na leitura dos textos de rodapé */}
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/40 to-transparent opacity-90 group-hover:opacity-95 transition-opacity duration-500" />
              </div>

              {/* Informações Básicas (Sempre Visíveis) */}
              <div className="relative p-6 z-10 transform translate-y-0 group-hover:-translate-y-6 transition-transform duration-500">
                <span className="font-mono text-xs uppercase tracking-widest text-dusty-lavender/90 font-bold block mb-1">
                  {member.role}
                </span>
                
                <h3 className="font-grunge text-3xl lg:text-4xl text-creamy-white tracking-wider mb-1 leading-none">
                  {member.name}
                </h3>
                
                <p className="font-sans text-xs italic text-creamy-muted tracking-wider uppercase">
                  {member.moniker}
                </p>

                {/* Linha Divisória que expande em Hover */}
                <div className="w-8 h-1 bg-dusty-lavender mt-4 group-hover:w-full transition-all duration-500 rounded" />
              </div>

              {/* Bio & Detalhes Revelados no Hover (Slide Up/Fade In Overlay) */}
              <div className="absolute inset-0 bg-zinc-950/95 flex flex-col justify-end p-8 z-20 opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto transition-all duration-500">
                
                {/* Selo brutalista flutuante no topo interno do card */}
                <div className="absolute top-6 left-6 inline-flex items-center gap-1.5 px-3 py-1 bg-zinc-900 border border-zinc-800 rounded font-mono text-[9px] uppercase tracking-widest text-dusty-lavender">
                  <User className="w-3 h-3" />
                  <span>PERFIL CLASSIFICADO</span>
                </div>

                <div className="mb-6">
                  <span className="font-mono text-xs uppercase tracking-widest text-dusty-lavender/90 font-bold block mb-1">
                    {member.role}
                  </span>
                  
                  <h4 className="font-grunge text-4xl text-creamy-white tracking-wider mb-1">
                    {member.name}
                  </h4>
                  
                  <p className="font-sans text-xs italic text-creamy-muted tracking-wider uppercase mb-4">
                    {member.moniker}
                  </p>
                  
                  <p className="font-sans text-sm text-creamy-white/80 leading-relaxed mb-6 border-l-2 border-dusty-lavender/40 pl-3">
                    {member.bio}
                  </p>
                  
                  <p className="font-grafite text-base text-dusty-lavender/90 tracking-wide mt-2">
                    {member.quote}
                  </p>
                </div>

                {/* Micro CTA do Integrante */}
                <div className="border-t border-zinc-900 pt-4 flex justify-between items-center text-[10px] font-mono text-zinc-500 uppercase tracking-widest">
                  <span>ATITUDE: ROCK SÓLIDO</span>
                  <span className="font-bold text-dusty-lavender">NÍVEL 100</span>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

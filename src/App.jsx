import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import StreamingPlatforms from './components/StreamingPlatforms';
import Members from './components/Members';
import ConnectForm from './components/ConnectForm';
import NoiseOverlay from './components/NoiseOverlay';

export default function App() {
  return (
    <div className="relative min-h-screen bg-slate-deep text-creamy-white overflow-hidden selection:bg-dusty-lavender/30">
      
      {/* 1. Textura Global de Filme / Grão de Ruído Analógico */}
      <NoiseOverlay />
      
      {/* 2. Barra de Navegação Superior Fixa Glassmorphic */}
      <Navbar />

      {/* 3. Seção Principal (Hero) com Parallax da Arte do Álbum */}
      <main>
        
        {/* Seção Hero - O Despertar */}
        <Hero />

        {/* Seção Plataformas Digitais Monumental (Ouvir Álbum) */}
        <StreamingPlatforms />
        
        {/* Seção Integrantes - Cards no Estilo Jamie Hewlett / Gorillaz */}
        <Members />
        
        {/* Seção Contato / Booking & Rodapé */}
        <ConnectForm />

      </main>

    </div>
  );
}



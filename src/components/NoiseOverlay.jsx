import React from 'react';

export default function NoiseOverlay() {
  return (
    <>
      <svg className="hidden">
        <filter id="noiseFilter">
          {/* feTurbulence gera o ruído estático */}
          <feTurbulence 
            type="fractalNoise" 
            baseFrequency="0.8" 
            numOctaves="4" 
            stitchTiles="stitch" 
          />
          {/* feColorMatrix reduz a saturação do ruído mantendo apenas contraste */}
          <feColorMatrix 
            type="matrix" 
            values="0 0 0 0 0   0 0 0 0 0   0 0 0 0 0  0 0 0 0.15 0" 
          />
        </filter>
      </svg>
      
      {/* O overlay com a textura aplicada */}
      <div 
        className="noise-bg" 
        style={{
          filter: 'url(#noiseFilter)',
        }}
      />
    </>
  );
}

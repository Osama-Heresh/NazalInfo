/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';

export default function NzalCoin({ className = "w-64 h-64" }: { className?: string }) {
  const [rotate, setRotate] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    // Map to max 20 degrees rotation
    setRotate({
      x: -(y / (rect.height / 2)) * 18,
      y: (x / (rect.width / 2)) * 18,
    });
  };

  const handleMouseLeave = () => {
    setRotate({ x: 0, y: 0 });
    setIsHovered(false);
  };

  return (
    <div
      className={`relative cursor-pointer select-none perspective-[1000px] flex items-center justify-center ${className}`}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      style={{ touchAction: 'none' }}
    >
      {/* Glow Halo behind the coin */}
      <div 
        className="absolute inset-0 rounded-full transition-all duration-750 ease-out"
        style={{
          background: 'radial-gradient(circle, rgba(212, 175, 55, 0.25) 0%, rgba(212, 175, 55, 0) 70%)',
          transform: isHovered ? 'scale(1.25)' : 'scale(1)',
          filter: 'blur(10px)',
          opacity: isHovered ? 0.9 : 0.6
        }}
      />

      {/* Floating Sparkles inside container */}
      {isHovered && (
        <div className="absolute inset-[-20px] pointer-events-none overflow-hidden">
          <div className="absolute top-4 left-6 w-1 h-1 bg-gold-light rounded-full animate-ping" />
          <div className="absolute bottom-6 right-8 w-1.5 h-1.5 bg-gold-premium rounded-full animate-ping [animation-delay:0.3s]" />
          <div className="absolute top-1/2 right-2 w-1 h-1 bg-white rounded-full animate-ping [animation-delay:0.5s]" />
          <div className="absolute bottom-2 left-1/3 w-2 h-2 bg-gold-dark rounded-full animate-ping [animation-delay:0.8s]" />
        </div>
      )}

      {/* Main 3D Card wrapper */}
      <div
        className="w-full h-full rounded-full transition-transform duration-200 ease-out relative"
        style={{
          transform: `rotateX(${rotate.x}deg) rotateY(${rotate.y}deg)`,
          transformStyle: 'preserve-3d',
        }}
      >
        {/* Double-layered Metallic Coin */}
        <div 
          className="w-full h-full rounded-full relative p-[2px] transition-shadow duration-300"
          style={{
            background: 'linear-gradient(135deg, #FFF 0%, #D4AF37 40%, #AA7C11 75%, #F3E5AB 100%)',
            boxShadow: isHovered 
              ? '0 25px 60px -10px rgba(212,175,55,0.35), 0 0 40px rgba(212,175,55,0.15)' 
              : '0 15px 40px -15px rgba(0,0,0,0.8), 0 0 20px rgba(212,175,55,0.05)',
          }}
        >
          {/* Inner Dark Rim */}
          <div className="w-full h-full rounded-full bg-[#080808] p-2 flex items-center justify-center relative overflow-hidden">
            
            {/* Radial Gold Lighting Reflection overlay */}
            <div 
              className="absolute inset-0 opacity-20 pointer-events-none transition-transform duration-200"
              style={{
                background: 'linear-gradient(60deg, transparent 40%, rgba(255,255,255,0.8) 50%, transparent 60%)',
                transform: `translateX(${-rotate.y * 5}px) translateY(${-rotate.x * 5}px)`,
              }}
            />

            {/* Circuit Line Background vector inside the coin */}
            <svg className="absolute inset-0 w-full h-full opacity-[0.12] text-gold-premium pointer-events-none" viewBox="0 0 200 200" fill="none" stroke="currentColor">
              <circle cx="100" cy="100" r="85" strokeWidth="1" strokeDasharray="3 3" />
              <path d="M100 10 L100 30 M100 170 L100 190 M10 100 L30 100 M170 100 L190 100" strokeWidth="1" />
              <path d="M45 45 L60 60 M155 155 L140 140 M155 45 L140 60 M45 155 L60 140" strokeWidth="1" />
              <circle cx="100" cy="100" r="70" strokeWidth="0.5" />
              <path d="M70 100 H130 M100 70 V130" strokeWidth="0.5" />
              <circle cx="100" cy="30" r="2" fill="currentColor" />
              <circle cx="100" cy="170" r="2" fill="currentColor" />
              <circle cx="30" cy="100" r="2" fill="currentColor" />
              <circle cx="170" cy="100" r="2" fill="currentColor" />
            </svg>

            {/* Coin Face: Gold core with bevel and metallic shine */}
            <div 
              className="w-full h-full rounded-full flex flex-col items-center justify-center relative border border-gold-premium/40"
              style={{
                background: 'radial-gradient(circle, #251d09 0%, #0d0b04 65%, #050505 100%)',
              }}
            >
              {/* Outer dotted track */}
              <div className="absolute inset-2 rounded-full border border-dashed border-gold-premium/30" />

              {/* Rope Pattern Ring */}
              <div className="absolute inset-1 rounded-full border border-double border-gold-premium/15" />

              {/* Text NZAL - Bold, uppercase display typography */}
              <div 
                className="font-display font-black text-4xl tracking-widest text-center mt-3 drop-shadow-[0_4px_10px_rgba(212,175,55,0.4)] select-none select-none"
                style={{
                  background: 'linear-gradient(185deg, #FFF 10%, #F5EDCB 45%, #D4AF37 80%, #AA7C11 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  transform: 'translateZ(30px)',
                }}
              >
                NZAL
              </div>

              {/* Inner Circle Border */}
              <div className="w-[110px] h-[1px] bg-gradient-to-r from-transparent via-gold-premium/60 to-transparent my-1" />

              {/* Majestic Eagle Icon (spread wings, looking left, highly detailed vector shape) */}
              <div 
                className="w-24 h-20 flex items-center justify-center text-gold-premium filter drop-shadow-[0_2px_8px_rgba(212,175,55,0.3)]"
                style={{ transform: 'translateZ(20px)' }}
              >
                <svg viewBox="0 0 100 80" className="w-full h-full" fill="currentColor">
                  {/* Eagle head and crown */}
                  <path d="M 50 25 C 49 22, 47 21, 46 22 L 44 24 C 43 25, 41 24, 42 22 C 43 20, 46 17, 49 17 C 51 17, 53 19, 52 22 L 51 24 Z" />
                  {/* Beak looking left */}
                  <path d="M 45 22 L 40 24 L 43 26 Z" />
                  {/* Majestic Outstretched Wings - Left side feather groups */}
                  <path d="M 48 27 C 40 27, 28 20, 10 24 C 5 25, 2 28, 4 30 C 15 32, 28 32, 38 31 C 28 34, 18 35, 6 36 C 4 36, 3 39, 5 40 C 16 42, 27 41, 37 38 C 24 43, 14 46, 8 49 C 6 50, 7 53, 9 53 C 18 52, 29 48, 38 43 C 28 49, 20 54, 14 59 C 13 60, 14 62, 16 62 C 24 59, 33 52, 42 45 Z" />
                  {/* Majestic Outstretched Wings - Right side feather groups */}
                  <path d="M 52 27 C 60 27, 72 20, 90 24 C 95 25, 98 28, 96 30 C 85 32, 72 32, 62 31 C 72 34, 82 34, 94 36 C 96 36, 97 39, 95 40 C 84 42, 73 41, 63 38 C 76 43, 86 46, 92 49 C 94 50, 93 53, 91 53 C 82 52, 71 48, 62 43 C 72 49, 80 54, 86 59 C 87 60, 86 62, 84 62 C 76 59, 67 52, 58 45 Z" />
                  {/* Eagle body core */}
                  <path d="M 48 27 L 52 27 L 55 42 L 45 42 Z" />
                  {/* Tail Feathers */}
                  <path d="M 45 42 C 45 42, 40 55, 38 65 C 38 67, 41 68, 43 66 C 45 64, 48 58, 50 54 C 52 58, 55 64, 57 66 C 59 68, 62 67, 62 65 C 60 55, 55 42, 55 42 Z" />
                  {/* Claws gripping */}
                  <path d="M 44 43 C 44 45, 46 47, 46 45 Z" />
                  {/* Circuit branches connecting to eagle */}
                  <circle cx="50" cy="55" r="1.5" fill="#D4AF37" />
                  <path d="M 50 55 L 50 64" stroke="#D4AF37" strokeWidth="0.75" />
                </svg>
              </div>

              {/* Micro text on bottom rim */}
              <div 
                className="font-mono text-[7px] tracking-[0.2em] text-gold-premium/45 mb-2 select-none"
                style={{ transform: 'translateZ(15px)' }}
              >
                SECURE UTILITY PROTOCOL
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

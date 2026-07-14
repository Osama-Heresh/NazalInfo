/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import nzalCoinImg from '../assets/images/nzal_coin_official_1784020567824.jpg';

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

            {/* Coin Face: Render the official gold coin image directly with realistic 3D depth */}
            <div 
              className="w-full h-full rounded-full overflow-hidden relative border border-gold-premium/40 bg-luxury-black flex items-center justify-center shadow-inner"
              style={{
                transform: 'translateZ(30px)',
              }}
            >
              <img 
                src={nzalCoinImg}
                alt="NZAL Official Coin"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover rounded-full scale-[1.05]"
              />
              
              {/* Overlay reflections for a physical metallic luster */}
              <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent pointer-events-none rounded-full" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

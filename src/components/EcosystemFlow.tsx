/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Language } from '../types';
import { TRANSLATIONS } from '../data';
import { Wallet, ArrowRight, ArrowLeft, RefreshCw, ShoppingBag, Coins, Settings } from 'lucide-react';

export default function EcosystemFlow({ currentLanguage }: { currentLanguage: Language }) {
  const t = TRANSLATIONS[currentLanguage];
  const isAr = currentLanguage === 'ar';

  const steps = [
    {
      id: "buy",
      title: t.flowStep1Title,
      desc: t.flowStep1Desc,
      icon: <Wallet className="w-5 h-5" />,
      color: "#D4AF37"
    },
    {
      id: "use",
      title: t.flowStep2Title,
      desc: t.flowStep2Desc,
      icon: <RefreshCw className="w-5 h-5 animate-spin-slow" />,
      color: "#E5C158"
    },
    {
      id: "stake",
      title: t.flowStep3Title,
      desc: t.flowStep3Desc,
      icon: <Settings className="w-5 h-5" />,
      color: "#B38924"
    },
    {
      id: "earn",
      title: t.flowStep4Title,
      desc: t.flowStep4Desc,
      icon: <Coins className="w-5 h-5" />,
      color: "#D4AF37"
    }
  ];

  return (
    <div className="w-full space-y-12" id="ecosystem-flow-container">
      {/* Visual Animated Diagram Canvas */}
      <div className="p-8 rounded-sm bg-luxury-dark/70 border border-gold-premium/30 luxury-glow relative overflow-hidden">
        {/* Glowing grid background */}
        <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:24px_24px]" />
        
        {/* Animated flow line connection using SVG */}
        <div className="hidden lg:block absolute inset-0 pointer-events-none">
          <svg className="w-full h-full text-gold-premium/15" viewBox="0 0 1000 240" fill="none" stroke="currentColor" strokeWidth="2">
            {/* Main connecting track */}
            <path d="M 120 120 L 880 120" strokeDasharray="6 6" />
            
            {/* Animated glowing laser dot travelling along the track */}
            <circle cx="0" cy="120" r="4" fill="#D4AF37" className="animate-pulse">
              <animateMotion 
                path={isAr ? "M 880 120 L 120 120" : "M 120 120 L 880 120"} 
                dur="8s" 
                repeatCount="indefinite" 
              />
            </circle>

            <circle cx="0" cy="120" r="4" fill="#E5C158">
              <animateMotion 
                path={isAr ? "M 880 120 L 120 120" : "M 120 120 L 880 120"} 
                dur="8s" 
                begin="4s"
                repeatCount="indefinite" 
              />
            </circle>
          </svg>
        </div>

        <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10 ${isAr ? 'direction-rtl' : ''}`}>
          {steps.map((step, index) => (
            <div 
              key={step.id} 
              className="flex flex-col items-center text-center space-y-4 group"
              id={`flow-step-${step.id}`}
            >
              {/* Animated Connector Arrow for small devices */}
              {index > 0 && (
                <div className="lg:hidden flex items-center justify-center text-gold-premium/40 py-2">
                  <ArrowRight className="w-5 h-5 rotate-90 md:rotate-0" />
                </div>
              )}

              {/* Node Circle */}
              <div 
                className="w-16 h-16 rounded-sm flex items-center justify-center text-white border transition-all duration-500 relative"
                style={{
                  borderColor: 'rgba(212, 175, 55, 0.2)',
                  background: 'linear-gradient(135deg, #0f0f0f 0%, #1a1a1a 100%)',
                  boxShadow: '0 8px 24px rgba(0, 0, 0, 0.5)'
                }}
              >
                {/* Outer ring pulsing glow */}
                <div 
                  className="absolute inset-0 rounded-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-md pointer-events-none"
                  style={{
                    background: `radial-gradient(circle, ${step.color} 0%, transparent 75%)`,
                  }}
                />
                
                {/* Glow border on hover */}
                <div 
                  className="absolute -inset-[1px] rounded-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  style={{
                    background: `linear-gradient(135deg, #FFF 0%, ${step.color} 50%, transparent 100%)`,
                    padding: '1px',
                    WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
                    WebkitMaskComposite: 'xor',
                  }}
                />

                <div className="relative z-10 transition-transform duration-500 group-hover:scale-110" style={{ color: step.color }}>
                  {step.icon}
                </div>
              </div>

              {/* Node Info */}
              <div className="space-y-1.5 px-4">
                <span className="font-mono text-[9px] tracking-widest text-gold-premium/50 uppercase block">Step 0{index + 1}</span>
                <h4 className="font-display font-light text-white text-base tracking-tight">{step.title}</h4>
                <p className="text-xs text-gray-400 leading-relaxed max-w-xs">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Direct Interactive Grid of Platforms Mapping */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* platform 1 */}
        <div className="p-5 rounded-sm bg-luxury-gray/20 border border-white/5 space-y-3 flex items-center gap-4">
          <div className="w-10 h-10 rounded-sm bg-gold-premium/10 border border-gold-premium/30 flex items-center justify-center text-gold-premium shrink-0">
            <span className="font-mono text-xs font-bold">01</span>
          </div>
          <div className="space-y-0.5">
            <h5 className="font-display font-light text-white text-sm">Medical Platform Settlement</h5>
            <p className="text-[11px] text-gray-500">NZAL pays worldwide specialists instantly without cross-border transaction delays.</p>
          </div>
        </div>

        {/* platform 2 */}
        <div className="p-5 rounded-sm bg-luxury-gray/20 border border-white/5 space-y-3 flex items-center gap-4">
          <div className="w-10 h-10 rounded-sm bg-gold-premium/10 border border-gold-premium/30 flex items-center justify-center text-gold-premium shrink-0">
            <span className="font-mono text-xs font-bold">02</span>
          </div>
          <div className="space-y-0.5">
            <h5 className="font-display font-light text-white text-sm">SaaS Workflow Automation</h5>
            <p className="text-[11px] text-gray-500">Redeem tokens for premium Gantt tracking, business tools, and server licenses.</p>
          </div>
        </div>

        {/* platform 3 */}
        <div className="p-5 rounded-sm bg-luxury-gray/20 border border-white/5 space-y-3 flex items-center gap-4">
          <div className="w-10 h-10 rounded-sm bg-gold-premium/10 border border-gold-premium/30 flex items-center justify-center text-gold-premium shrink-0">
            <span className="font-mono text-xs font-bold">03</span>
          </div>
          <div className="space-y-0.5">
            <h5 className="font-display font-light text-white text-sm">AI Agent Deployment</h5>
            <p className="text-[11px] text-gray-500">Purchase compute credits and node executions to permanently host autonomous agents.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

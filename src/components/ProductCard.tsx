/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { SaaSProduct, Language } from '../types';
import { TRANSLATIONS } from '../data';
import { ExternalLink, Check, Users, Cpu, Activity, FolderGit, TrendingUp } from 'lucide-react';

interface ProductCardProps {
  key?: string | number;
  product: SaaSProduct;
  currentLanguage: Language;
}

export default function ProductCard({ product, currentLanguage }: ProductCardProps) {
  const t = TRANSLATIONS[currentLanguage];
  const isAr = currentLanguage === 'ar';

  const name = isAr ? product.nameAr : product.name;
  const tagline = isAr ? product.taglineAr : product.tagline;
  const description = isAr ? product.descriptionAr : product.description;
  const utilities = isAr ? product.utilitiesAr : product.utilities;

  // Custom vector graphics matching the product
  const renderDashboardPreview = () => {
    if (product.id === 'second-opinion') {
      return (
        <div className="w-full h-44 rounded-sm bg-luxury-black border border-gold-premium/15 p-3 flex flex-col justify-between overflow-hidden relative" id="preview-second-opinion">
          <div className="absolute inset-0 bg-radial-gradient from-emerald-500/5 to-transparent pointer-events-none" />
          
          {/* Header Row */}
          <div className="flex justify-between items-center border-b border-white/5 pb-2">
            <div className="flex items-center gap-2">
              <div className="w-2.5 h-2.5 rounded-none bg-emerald-500 animate-pulse" />
              <span className="text-[10px] font-mono text-emerald-400 font-semibold tracking-wider">LIVE MEDICAL NETWORK</span>
            </div>
            <span className="text-[8px] font-mono text-gray-500">SECURE DISPATCH NODE #019</span>
          </div>

          <div className="grid grid-cols-12 gap-2 my-2 flex-1 items-center">
            {/* Triage Telemetry */}
            <div className="col-span-5 space-y-2">
              <div className="p-1.5 rounded-sm bg-luxury-gray/50 border border-white/5 space-y-0.5">
                <span className="text-[7px] text-gray-500 block uppercase">AI TRIAGE VERIFICATION</span>
                <span className="text-[9px] font-mono font-bold text-white">94.8% MATCH RATE</span>
              </div>
              <div className="p-1.5 rounded-sm bg-luxury-gray/50 border border-white/5 space-y-0.5">
                <span className="text-[7px] text-gray-500 block uppercase">SPECIALISTS ACTIVE</span>
                <span className="text-[9px] font-mono font-bold text-gold-premium">2,410 ONLINE</span>
              </div>
            </div>

            {/* Neuro Scan / Cardiograph Animation */}
            <div className="col-span-7 h-full flex items-center justify-center relative">
              <svg className="w-full h-full text-gold-premium/40" viewBox="0 0 120 60">
                {/* Simulated EEG/ECG wave */}
                <path 
                  d="M0 30 Q20 30, 30 10 T40 50 T50 30 T60 30 T70 15 T80 45 T90 30 T120 30" 
                  fill="none" 
                  stroke="#D4AF37" 
                  strokeWidth="1.5"
                  className="animate-pulse"
                />
                {/* Scanning sweep line */}
                <line x1="0" y1="0" x2="0" y2="60" stroke="#FFF" strokeWidth="0.5" strokeOpacity="0.5">
                  <animate attributeName="x1" values="0;120;0" dur="4s" repeatCount="indefinite" />
                  <animate attributeName="x2" values="0;120;0" dur="4s" repeatCount="indefinite" />
                </line>
                {/* Tech grid circles */}
                <circle cx="30" cy="10" r="2" fill="#E5C158" />
                <circle cx="50" cy="30" r="2" fill="#34D399" />
                <circle cx="80" cy="45" r="2" fill="#E5C158" />
              </svg>
            </div>
          </div>

          {/* Footer Status */}
          <div className="flex justify-between items-center text-[8px] font-mono border-t border-white/5 pt-1.5 text-gray-500">
            <span>TX_POOL: 1.25 NZAL/sec</span>
            <span className="text-emerald-500">GATEWAY SECURED</span>
          </div>
        </div>
      );
    } else if (product.id === 'business-pad') {
      return (
        <div className="w-full h-44 rounded-sm bg-luxury-black border border-gold-premium/15 p-3 flex flex-col justify-between overflow-hidden relative" id="preview-business-pad">
          <div className="absolute inset-0 bg-radial-gradient from-blue-500/5 to-transparent pointer-events-none" />

          {/* Header Row */}
          <div className="flex justify-between items-center border-b border-white/5 pb-2">
            <div className="flex items-center gap-2">
              <div className="w-2.5 h-2.5 rounded-none bg-gold-premium animate-pulse" />
              <span className="text-[10px] font-mono text-gold-premium font-semibold tracking-wider">WORKSPACE AUTOMATION</span>
            </div>
            <span className="text-[8px] font-mono text-gray-500">GANTT BATCH #5012</span>
          </div>

          {/* Gantt and task logs */}
          <div className="space-y-1.5 my-2 flex-1 justify-center flex flex-col">
            {/* Task Row 1 */}
            <div className="flex items-center gap-2 text-[8px]">
              <span className="w-16 truncate text-gray-400 font-mono">LLM Diagnostics</span>
              <div className="flex-1 bg-luxury-gray/80 h-3 rounded-none overflow-hidden relative">
                <div className="absolute left-0 top-0 h-full w-[70%] bg-gradient-to-r from-gold-premium to-gold-dark rounded-none" />
                <span className="absolute right-1 text-[7px] text-white font-mono leading-3">70%</span>
              </div>
            </div>
            {/* Task Row 2 */}
            <div className="flex items-center gap-2 text-[8px]">
              <span className="w-16 truncate text-gray-400 font-mono">Workflow Sync</span>
              <div className="flex-1 bg-luxury-gray/80 h-3 rounded-none overflow-hidden relative">
                <div className="absolute left-0 top-0 h-full w-[100%] bg-emerald-500/80 rounded-none" />
                <span className="absolute right-1 text-[7px] text-white font-mono leading-3">100%</span>
              </div>
            </div>
            {/* Task Row 3 */}
            <div className="flex items-center gap-2 text-[8px]">
              <span className="w-16 truncate text-gray-400 font-mono">Secured Ledger</span>
              <div className="flex-1 bg-luxury-gray/80 h-3 rounded-none overflow-hidden relative">
                <div className="absolute left-0 top-0 h-full w-[45%] bg-gradient-to-r from-gold-premium to-gold-dark rounded-none" />
                <span className="absolute right-1 text-[7px] text-white font-mono leading-3">45%</span>
              </div>
            </div>
          </div>

          {/* Footer Status */}
          <div className="flex justify-between items-center text-[8px] font-mono border-t border-white/5 pt-1.5 text-gray-500">
            <span>CRON JOBS: ACTIVE</span>
            <span className="text-gold-premium">SYSTEM SAVINGS: 35%</span>
          </div>
        </div>
      );
    } else {
      // AI Agents Platform
      return (
        <div className="w-full h-44 rounded-sm bg-luxury-black border border-gold-premium/15 p-3 flex flex-col justify-between overflow-hidden relative" id="preview-ai-agents">
          <div className="absolute inset-0 bg-radial-gradient from-gold-premium/5 to-transparent pointer-events-none" />

          {/* Header Row */}
          <div className="flex justify-between items-center border-b border-white/5 pb-2">
            <div className="flex items-center gap-2">
              <div className="w-2.5 h-2.5 rounded-none bg-amber-500 animate-pulse" />
              <span className="text-[10px] font-mono text-amber-400 font-semibold tracking-wider">HYPER-AUTONOMOUS NODES</span>
            </div>
            <span className="text-[8px] font-mono text-gray-500">AGENT ORCHESTRATOR v2.4</span>
          </div>

          <div className="grid grid-cols-12 gap-2 my-2 flex-1 items-center">
            {/* Agent Neural Network Visualizer */}
            <div className="col-span-12 h-full flex items-center justify-center relative">
              <svg className="w-full h-full text-gold-premium/30" viewBox="0 0 150 50">
                {/* Central brain neural connections */}
                <line x1="30" y1="25" x2="75" y2="10" stroke="currentColor" strokeWidth="0.75" />
                <line x1="30" y1="25" x2="75" y2="40" stroke="currentColor" strokeWidth="0.75" />
                <line x1="75" y1="10" x2="120" y2="25" stroke="currentColor" strokeWidth="0.75" />
                <line x1="75" y1="40" x2="120" y2="25" stroke="currentColor" strokeWidth="0.75" />
                <line x1="75" y1="10" x2="75" y2="40" stroke="currentColor" strokeWidth="0.75" />
                <line x1="30" y1="25" x2="120" y2="25" stroke="currentColor" strokeWidth="0.75" strokeDasharray="2 2" />

                {/* Nodes */}
                <circle cx="30" cy="25" r="4" fill="#D4AF37" className="animate-ping" />
                <circle cx="30" cy="25" r="3.5" fill="#D4AF37" />
                
                <circle cx="75" cy="10" r="4" fill="#AA7C11" />
                <circle cx="75" cy="40" r="4" fill="#AA7C11" />
                
                <circle cx="120" cy="25" r="4" fill="#D4AF37" className="animate-ping [animation-delay:1s]" />
                <circle cx="120" cy="25" r="3.5" fill="#D4AF37" />

                {/* Micro tech labels */}
                <text x="18" y="42" fill="#D4AF37" fontSize="5" fontFamily="monospace">INPUT NODE</text>
                <text x="60" y="48" fill="#FFF" fontSize="5" fontFamily="monospace">COGNETIVE ENGINE</text>
                <text x="108" y="42" fill="#D4AF37" fontSize="5" fontFamily="monospace">AGENT EXEC</text>
              </svg>
            </div>
          </div>

          {/* Footer Status */}
          <div className="flex justify-between items-center text-[8px] font-mono border-t border-white/5 pt-1.5 text-gray-500">
            <span>AGENT RUNTIMES: 8,500</span>
            <span className="text-amber-400">API_BURN: 12.8M CALLS/WK</span>
          </div>
        </div>
      );
    }
  };

  return (
    <div 
      className="rounded-sm bg-luxury-gray/30 border border-gold-premium/15 hover:border-gold-premium/50 transition-all duration-500 p-6 flex flex-col justify-between relative overflow-hidden luxury-glow group hover:-translate-y-1"
      id={`product-card-${product.id}`}
    >
      {/* Product Highlight Background Corner glow */}
      <div 
        className="absolute -top-10 -right-10 w-28 h-28 blur-3xl opacity-20 rounded-full transition-transform duration-500 group-hover:scale-150"
        style={{ backgroundColor: product.color }}
      />

      <div className="space-y-6">
        {/* Vector Showcase Mock */}
        {renderDashboardPreview()}

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span 
              className="text-[10px] font-semibold tracking-wider font-mono uppercase bg-gold-premium/10 px-3 py-1 rounded-sm border border-gold-premium/15"
              style={{ color: product.color }}
            >
              SaaS Suite #{product.id === 'second-opinion' ? '01' : product.id === 'business-pad' ? '02' : '03'}
            </span>
            <span className="w-1.5 h-1.5 rounded-none animate-ping" style={{ backgroundColor: product.color }} />
          </div>

          <h3 className="font-display text-2xl font-light text-white tracking-tight pt-1">
            {name}
          </h3>
          <p className="text-sm text-gold-light/90 italic font-medium font-display">
            {tagline}
          </p>
          <p className="text-sm text-gray-400 leading-relaxed pt-1">
            {description}
          </p>
        </div>

        {/* Dynamic Key Metrics Grid */}
        <div className="border-t border-white/5 pt-4">
          <h4 className="text-[10px] font-mono tracking-widest text-gray-500 uppercase mb-3 flex items-center gap-1.5">
            <TrendingUp className="w-3.5 h-3.5 text-gold-premium" />
            <span>{t.keyMetrics}</span>
          </h4>
          <div className="grid grid-cols-3 gap-3">
            {product.metrics.map((metric, i) => (
              <div key={i} className="bg-luxury-black/40 border border-white/5 rounded-sm p-2.5 text-center space-y-0.5">
                <span className="font-display font-medium text-xs text-white block truncate tracking-tight">{metric.value}</span>
                <span className="text-[8px] text-gray-500 block truncate leading-tight">{isAr ? metric.labelAr : metric.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Token Workflows list */}
        <div className="border-t border-white/5 pt-4 space-y-3">
          <h4 className="text-[10px] font-mono tracking-widest text-gray-500 uppercase flex items-center gap-1.5">
            <Cpu className="w-3.5 h-3.5 text-gold-premium" />
            <span>{t.utilityInPlatform}</span>
          </h4>
          <ul className="space-y-2.5">
            {utilities.map((util, i) => (
              <li key={i} className={`flex items-start gap-2.5 text-xs text-gray-300 leading-relaxed ${isAr ? 'text-right flex-row-reverse' : 'text-left'}`}>
                <div className="w-4 h-4 rounded-none bg-gold-premium/10 border border-gold-premium/30 flex items-center justify-center text-gold-premium shrink-0 mt-0.5">
                  <Check className="w-2.5 h-2.5" />
                </div>
                <span>{util}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="pt-6 mt-6 border-t border-white/5">
        <a
          href={product.url}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-sm bg-luxury-gray/40 border border-white/10 hover:border-gold-premium/40 hover:bg-gold-premium/5 hover:text-gold-premium text-white font-bold text-xs uppercase tracking-widest transition-all duration-300 shadow-lg group-hover:luxury-glow"
        >
          <span>{t.visitPlatform}</span>
          <ExternalLink className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
        </a>
      </div>
    </div>
  );
}

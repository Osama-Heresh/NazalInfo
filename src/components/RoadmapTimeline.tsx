/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Language } from '../types';
import { ROADMAP } from '../data';
import { CheckCircle2, CircleDot, Circle, ChevronDown, ChevronUp, Star } from 'lucide-react';

export default function RoadmapTimeline({ currentLanguage }: { currentLanguage: Language }) {
  const [expandedPhase, setExpandedPhase] = useState<number | null>(3); // Default expanded to the In Progress phase

  const isAr = currentLanguage === 'ar';

  const togglePhase = (phaseNum: number) => {
    if (expandedPhase === phaseNum) {
      setExpandedPhase(null);
    } else {
      setExpandedPhase(phaseNum);
    }
  };

  const renderStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return (
          <div className="w-8 h-8 rounded-sm bg-emerald-500/10 border border-emerald-500/40 flex items-center justify-center text-emerald-400 relative z-10 shrink-0">
            <CheckCircle2 className="w-5 h-5" />
          </div>
        );
      case 'in-progress':
        return (
          <div className="w-8 h-8 rounded-sm bg-gold-premium/10 border-2 border-gold-premium flex items-center justify-center text-gold-premium relative z-10 shrink-0 animate-pulse">
            <CircleDot className="w-5 h-5" />
          </div>
        );
      case 'upcoming':
        return (
          <div className="w-8 h-8 rounded-sm bg-luxury-gray border border-white/10 flex items-center justify-center text-gray-400 relative z-10 shrink-0">
            <Circle className="w-4 h-4" />
          </div>
        );
      case 'future':
      default:
        return (
          <div className="w-8 h-8 rounded-sm bg-luxury-gray/50 border border-dashed border-white/5 flex items-center justify-center text-gray-600 relative z-10 shrink-0">
            <Star className="w-3.5 h-3.5" />
          </div>
        );
    }
  };

  const renderStatusBadge = (status: string, label: string) => {
    switch (status) {
      case 'completed':
        return (
          <span className="text-[10px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-sm bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
            {label}
          </span>
        );
      case 'in-progress':
        return (
          <span className="text-[10px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-sm bg-gold-premium/15 border border-gold-premium/30 text-gold-premium animate-pulse">
            {label}
          </span>
        );
      case 'upcoming':
        return (
          <span className="text-[10px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-sm bg-white/5 border border-white/10 text-gray-400">
            {label}
          </span>
        );
      case 'future':
      default:
        return (
          <span className="text-[10px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-sm bg-white/5 border border-dashed border-white/5 text-gray-500">
            {label}
          </span>
        );
    }
  };

  return (
    <div className="max-w-4xl mx-auto relative" id="roadmap-accordion-timeline">
      {/* Center timeline bar line */}
      <div 
        className={`absolute top-4 bottom-4 w-[1.5px] bg-gradient-to-b from-emerald-500 via-gold-premium to-luxury-gray/40 pointer-events-none ${
          isAr ? 'right-4' : 'left-4'
        }`} 
      />

      <div className="space-y-4">
        {ROADMAP.map((item) => {
          const isExpanded = expandedPhase === item.phase;
          const phaseTitle = isAr ? item.titleAr : item.title;
          const statusLabel = isAr ? item.statusLabelAr : item.statusLabel;
          const details = isAr ? item.detailsAr : item.details;

          return (
            <div 
              key={item.phase}
              className={`relative flex gap-6 transition-all duration-300 ${
                isAr ? 'flex-row-reverse text-right' : 'text-left'
              }`}
              id={`roadmap-phase-${item.phase}`}
            >
              {/* Node Icon column */}
              {renderStatusIcon(item.status)}

              {/* Collapsible card container */}
              <div className="flex-1">
                <div 
                  onClick={() => togglePhase(item.phase)}
                  className={`w-full rounded-sm bg-luxury-gray/30 border text-left cursor-pointer p-5 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 transition-all duration-300 hover:border-gold-premium/30 hover:bg-luxury-gray/50 ${
                    isExpanded 
                      ? 'border-gold-premium/30 bg-luxury-gray/50 luxury-border-glow' 
                      : 'border-white/5'
                  } ${isAr ? 'sm:flex-row-reverse text-right' : ''}`}
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2.5 flex-wrap">
                      <span className="font-mono text-xs font-bold text-gold-premium">
                        Phase 0{item.phase}
                      </span>
                      {renderStatusBadge(item.status, statusLabel)}
                    </div>
                    <h3 className="font-display font-light text-white text-lg tracking-tight">
                      {phaseTitle}
                    </h3>
                  </div>

                  <button className="text-gray-400 hover:text-gold-premium transition-colors self-end sm:self-auto shrink-0">
                    {isExpanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                  </button>
                </div>

                {/* Expanded details container */}
                {isExpanded && (
                  <div className="mt-2.5 p-5 rounded-sm bg-luxury-dark/90 border border-gold-premium/15 animate-in slide-in-from-top-2 duration-300 space-y-3">
                    <ul className="space-y-2.5">
                      {details.map((detail, idx) => (
                        <li 
                          key={idx} 
                          className={`flex items-start gap-2.5 text-xs text-gray-300 leading-relaxed ${
                            isAr ? 'flex-row-reverse text-right' : ''
                          }`}
                        >
                          <div className="w-1.5 h-1.5 rounded-none bg-gold-premium shrink-0 mt-2" />
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

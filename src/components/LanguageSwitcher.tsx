/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Language } from '../types';
import { TRANSLATIONS } from '../data';
import { Globe, ChevronDown, Check } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';

interface LanguageSwitcherProps {
  currentLanguage: Language;
  onLanguageChange: (lang: Language) => void;
}

export default function LanguageSwitcher({ currentLanguage, onLanguageChange }: LanguageSwitcherProps) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const toggleDropdown = () => setIsOpen(!isOpen);

  const selectLanguage = (lang: Language) => {
    onLanguageChange(lang);
    setIsOpen(false);
  };

  const t = TRANSLATIONS[currentLanguage];

  return (
    <div className="relative inline-block text-left" ref={dropdownRef} id="language-switcher-container">
      <button
        onClick={toggleDropdown}
        type="button"
        className="flex items-center gap-2 px-4 py-2 rounded-sm bg-luxury-gray/80 border border-gold-premium/20 text-white hover:border-gold-premium/50 hover:bg-luxury-gray hover:luxury-glow transition-all duration-300 text-sm font-medium tracking-wide"
        id="language-switcher-trigger"
      >
        <Globe className="w-4 h-4 text-gold-premium animate-pulse" />
        <span>{t.langCode}</span>
        <ChevronDown className={`w-3.5 h-3.5 text-gray-400 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <div
          className={`absolute mt-2.5 w-40 rounded-sm bg-luxury-dark/95 border border-gold-premium/30 shadow-2xl backdrop-blur-xl z-50 overflow-hidden animate-in fade-in slide-in-from-top-3 duration-250 ${
            currentLanguage === 'ar' ? 'left-0 origin-top-left' : 'right-0 origin-top-right'
          }`}
          id="language-switcher-menu"
        >
          <div className="py-1">
            <button
              onClick={() => selectLanguage('en')}
              className={`w-full flex items-center justify-between px-4 py-3 text-sm text-left transition-colors duration-200 ${
                currentLanguage === 'en' 
                  ? 'bg-gold-premium/10 text-gold-premium font-semibold' 
                  : 'text-gray-300 hover:bg-white/5 hover:text-white'
              } ${currentLanguage === 'ar' ? 'flex-row-reverse text-right' : ''}`}
            >
              <span className="flex items-center gap-2">
                <span className="text-base">🇺🇸</span>
                <span>English</span>
              </span>
              {currentLanguage === 'en' && <Check className="w-4 h-4 text-gold-premium" />}
            </button>

            <button
              onClick={() => selectLanguage('ar')}
              className={`w-full flex items-center justify-between px-4 py-3 text-sm text-left transition-colors duration-200 ${
                currentLanguage === 'ar' 
                  ? 'bg-gold-premium/10 text-gold-premium font-semibold' 
                  : 'text-gray-300 hover:bg-white/5 hover:text-white'
              } ${currentLanguage === 'ar' ? 'flex-row-reverse text-right' : ''}`}
            >
              <span className="flex items-center gap-2">
                <span className="text-base">🇸🇦</span>
                <span>العربية</span>
              </span>
              {currentLanguage === 'ar' && <Check className="w-4 h-4 text-gold-premium" />}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

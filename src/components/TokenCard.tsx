/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Language } from '../types';
import { TRANSLATIONS } from '../data';
import { Copy, Check, ExternalLink, ShieldCheck, QrCode } from 'lucide-react';

export default function TokenCard({ currentLanguage }: { currentLanguage: Language }) {
  const [copied, setCopied] = useState(false);
  const [showQr, setShowQr] = useState(false);

  const t = TRANSLATIONS[currentLanguage];
  const contractAddress = "0x86f5202168Ef89986aeC0B6A15dd9B4620A83E82";

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(contractAddress);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy text: ", err);
    }
  };

  const polygonScanUrl = `https://polygonscan.com/token/${contractAddress}`;

  return (
    <div 
      className="w-full rounded-sm bg-luxury-dark/90 border border-gold-premium/30 p-6 md:p-8 luxury-glow backdrop-blur-md relative overflow-hidden"
      id="live-token-info-card"
    >
      {/* Decorative luxury lighting glow from top-right */}
      <div className="absolute top-0 right-0 w-48 h-48 bg-gradient-to-br from-gold-premium/10 to-transparent blur-2xl rounded-full" />

      {/* Verification top badge */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-sm bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold uppercase tracking-wider">
          <ShieldCheck className="w-4 h-4 text-emerald-400" />
          <span>{t.statusVerified}</span>
        </div>
        <div className="flex items-center gap-1.5 text-xs text-gold-premium font-medium font-mono uppercase tracking-widest bg-gold-premium/5 px-3 py-1.5 rounded-sm border border-gold-premium/20">
          <span>{t.network}: Polygon</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Core Token Parameters (Left 7 Columns) */}
        <div className="lg:col-span-7 space-y-5" id="token-metrics-grid">
          <h3 className="font-display text-2xl font-light tracking-tight text-white flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-none bg-gold-premium animate-pulse" />
            {t.tokenInfoTitle}
          </h3>
          <p className="text-gray-400 text-sm leading-relaxed">{t.tokenInfoSubtitle}</p>

          <div className="grid grid-cols-2 gap-4 pt-2">
            {/* Standard Metrics */}
            <div className="p-4 rounded-sm bg-luxury-gray/40 border border-white/5 space-y-1">
              <span className="text-[10px] text-gray-500 block uppercase tracking-wider">{t.tokenName}</span>
              <span className="font-display font-medium text-white text-base">Nazzal Token</span>
            </div>
            <div className="p-4 rounded-sm bg-luxury-gray/40 border border-white/5 space-y-1">
              <span className="text-[10px] text-gray-500 block uppercase tracking-wider">{t.ticker}</span>
              <span className="font-mono font-bold text-gold-premium text-base">NZAL</span>
            </div>
            <div className="p-4 rounded-sm bg-luxury-gray/40 border border-white/5 space-y-1">
              <span className="text-[10px] text-gray-500 block uppercase tracking-wider">{t.tokenStandard}</span>
              <span className="font-mono font-semibold text-white">ERC-20 (EVM)</span>
            </div>
            <div className="p-4 rounded-sm bg-luxury-gray/40 border border-white/5 space-y-1">
              <span className="text-[10px] text-gray-500 block uppercase tracking-wider">{t.decimals}</span>
              <span className="font-mono font-semibold text-white">18</span>
            </div>
            <div className="p-4 rounded-sm bg-luxury-gray/40 border border-white/5 col-span-2 space-y-1">
              <span className="text-[10px] text-gray-500 block uppercase tracking-wider">{t.totalSupply}</span>
              <span className="font-mono font-extrabold text-white text-lg tracking-wide">100,000,000 NZAL</span>
            </div>
          </div>
        </div>

        {/* Dynamic Scan / Contract Showcase (Right 5 Columns) */}
        <div className="lg:col-span-5 flex flex-col items-center justify-center p-6 rounded-sm bg-luxury-black/60 border border-gold-premium/15 relative">
          
          <button 
            onClick={() => setShowQr(!showQr)}
            className="absolute top-3 right-3 text-gray-400 hover:text-gold-premium transition-colors"
            title="Toggle QR Code / Spec Info"
          >
            <QrCode className="w-5 h-5" />
          </button>

          {!showQr ? (
            <div className="flex flex-col items-center text-center space-y-4 py-3">
              {/* Gold Chip Icon */}
              <div className="w-14 h-14 rounded-none bg-gold-premium/10 border border-gold-premium/30 flex items-center justify-center text-gold-premium shadow-lg">
                <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <rect x="3" y="3" width="18" height="18" rx="2" />
                  <path d="M9 3v18M15 3v18M3 9h18M3 15h18" />
                </svg>
              </div>
              <div className="space-y-1">
                <h4 className="font-display text-white text-sm tracking-wide uppercase">{t.contractAddress}</h4>
                <div className="font-mono text-[10px] text-gold-premium/80 bg-luxury-gray/80 px-3 py-2 rounded-sm border border-white/10 break-all max-w-full select-all">
                  {contractAddress}
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 w-full pt-2">
                <button
                  onClick={handleCopy}
                  className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-sm bg-gold-premium text-luxury-black font-bold uppercase text-xs tracking-widest hover:brightness-110 transition-all duration-300 shadow-md shadow-gold-premium/15"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 stroke-[3px]" />
                      <span>{t.btnCopied}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      <span>{t.btnCopy}</span>
                    </>
                  )}
                </button>

                <a
                  href={polygonScanUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-sm bg-transparent border border-gold-premium/30 text-white font-bold uppercase text-xs tracking-widest hover:bg-[#D4AF37]/10 transition-all duration-300"
                >
                  <ExternalLink className="w-4 h-4 text-gold-premium" />
                  <span>{t.btnViewScan}</span>
                </a>
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center text-center space-y-4 py-1 animate-in fade-in duration-300">
              <span className="text-xs text-gray-400 font-medium tracking-wide">{t.qrCodeTitle}</span>
              
              {/* Highly detailed decorative SVG QR Code representation */}
              <div className="w-32 h-32 p-2 bg-white rounded-sm shadow-inner relative flex items-center justify-center">
                <svg className="w-full h-full text-luxury-black" viewBox="0 0 100 100" fill="currentColor">
                  {/* Three outer anchor corners */}
                  <rect x="0" y="0" width="25" height="25" />
                  <rect x="3" y="3" width="19" height="19" fill="white" />
                  <rect x="6" y="6" width="13" height="13" />

                  <rect x="75" y="0" width="25" height="25" />
                  <rect x="78" y="3" width="19" height="19" fill="white" />
                  <rect x="81" y="6" width="13" height="13" />

                  <rect x="0" y="75" width="25" height="25" />
                  <rect x="3" y="78" width="19" height="19" fill="white" />
                  <rect x="6" y="81" width="13" height="13" />

                  {/* Inner alignment square */}
                  <rect x="70" y="70" width="10" height="10" />
                  <rect x="72" y="72" width="6" height="6" fill="white" />
                  <rect x="74" y="74" width="2" height="2" />

                  {/* Randomized realistic QR matrix dots */}
                  <path d="M30 0 h5 v5 h-5 z M40 2 h4 v4 h-4 z M50 0 h6 v5 h-6 z M60 3 h5 v5 h-5 z M32 10 h4 v4 h-4 z M44 8 h6 v6 h-6 z M52 12 h8 v4 h-8 z M65 8 h4 v4 h-4 z M30 20 h5 v5 h-5 z M48 18 h4 v4 h-4 z M58 20 h6 v5 h-6 z M10 30 h5 v5 h-5 z M22 32 h4 v4 h-4 z M40 30 h5 v5 h-5 z M55 32 h8 v4 h-8 z M68 30 h4 v4 h-4 z M78 32 h6 v6 h-6 z M15 44 h8 v4 h-8 z M28 40 h5 v5 h-5 z M38 45 h4 v4 h-4 z M50 42 h6 v5 h-6 z M62 40 h4 v4 h-4 z M74 44 h5 v5 h-5 z M85 40 h6 v5 h-6 z M5 52 h6 v6 h-6 z M18 50 h4 v4 h-4 z M30 54 h5 v5 h-5 z M45 52 h4 v4 h-4 z M56 50 h8 v4 h-8 z M68 54 h6 v5 h-6 z M80 50 h5 v5 h-5 z M92 52 h5 v5 h-5 z M12 62 h5 v5 h-5 z M25 65 h4 v4 h-4 z M35 60 h8 v4 h-8 z M48 64 h4 v4 h-4 z M60 62 h6 v5 h-6 z M72 60 h5 v5 h-5 z M85 64 h6 v5 h-6 z M30 78 h5 v5 h-5 z M42 75 h6 v6 h-6 z M55 78 h4 v4 h-4 z M32 88 h6 v6 h-6 z M48 90 h5 v5 h-5 z M58 88 h6 v6 h-6 z" />
                </svg>
                {/* Micro NZAL gold coin logo in the center of the QR code */}
                <div className="absolute w-7 h-7 rounded-none bg-luxury-black border border-gold-premium flex items-center justify-center p-[1px] shadow-md shadow-gold-premium/20">
                  <div className="w-full h-full rounded-none bg-gradient-to-br from-gold-premium to-gold-dark flex items-center justify-center text-[5px] font-display font-black text-white">
                    NZAL
                  </div>
                </div>
              </div>

              <button
                onClick={() => setShowQr(false)}
                className="text-xs text-gold-premium font-medium hover:underline pt-1"
              >
                ← Back to Details
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

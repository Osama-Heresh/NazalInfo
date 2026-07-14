/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, FormEvent } from 'react';
import { Language } from './types';
import { TRANSLATIONS, SAAS_PRODUCTS, BENEFITS, TECHNICAL_STACK, STATS, FAQS } from './data';
import NzalCoin from './components/NzalCoin';
import LanguageSwitcher from './components/LanguageSwitcher';
import TokenCard from './components/TokenCard';
import ProductCard from './components/ProductCard';
import EcosystemFlow from './components/EcosystemFlow';
import RoadmapTimeline from './components/RoadmapTimeline';
import nzalCoinImg from './assets/images/nzal_coin_official_1784020567824.jpg';

import {
  Menu,
  X,
  BookOpen,
  ArrowRight,
  TrendingUp,
  Cpu,
  Coins,
  ShieldCheck,
  CreditCard,
  Percent,
  Crown,
  Activity,
  Vote,
  Code2,
  Gift,
  Sparkles,
  ShoppingBag,
  ExternalLink,
  ChevronDown,
  Mail,
  Send,
  MessageSquare,
  Linkedin,
  Github,
  FileText,
  DollarSign,
  Info,
  Clock
} from 'lucide-react';

export default function App() {
  const [currentLanguage, setCurrentLanguage] = useState<Language>('en');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [buyModalOpen, setBuyModalOpen] = useState(false);
  const [whitepaperOpen, setWhitepaperOpen] = useState(false);
  const [activePaperTab, setActivePaperTab] = useState<number>(0);
  
  // Swap Simulator state
  const [swapFrom, setSwapFrom] = useState<'MATIC' | 'USDT'>('MATIC');
  const [fromAmount, setFromAmount] = useState<string>('100');
  const [calculatedNzal, setCalculatedNzal] = useState<number>(1000);
  
  // Newsletter state
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSubmitted, setNewsletterSubmitted] = useState(false);

  // Dynamic Scroll Progress
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        setScrollProgress((window.scrollY / totalScroll) * 100);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Update swap calculation
  useEffect(() => {
    const amount = parseFloat(fromAmount) || 0;
    if (swapFrom === 'MATIC') {
      // 1 MATIC = 12.5 NZAL mock utility rate
      setCalculatedNzal(amount * 12.5);
    } else {
      // 1 USDT = 20 NZAL mock utility rate
      setCalculatedNzal(amount * 20);
    }
  }, [fromAmount, swapFrom]);

  const handleLangChange = (lang: Language) => {
    setCurrentLanguage(lang);
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
  };

  const handleNewsletterSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (newsletterEmail.trim()) {
      setNewsletterSubmitted(true);
      setTimeout(() => {
        setNewsletterEmail('');
        setNewsletterSubmitted(false);
      }, 4000);
    }
  };

  const t = TRANSLATIONS[currentLanguage];
  const isAr = currentLanguage === 'ar';

  const whitepaperChapters = [
    {
      title: "1. Executive Summary",
      titleAr: "1. الملخص التنفيذي",
      content: "Nazzal Token (NZAL) represents a paradigm shift in cryptocurrency design. Moving away from speculative, hype-driven mechanics, NZAL acts as the core transactional framework for an ecosystem of mature, highly functional SaaS platforms. By serving as the default gas, discount coupon, and data auditing protocol for global medical consultations (Second Opinion), business flow schedulers (Business Pad), and autonomous AI systems (AI Agents Platform), NZAL aligns long-term utility directly with digital innovation.",
      contentAr: "تمثل عملة نزال (NZAL) نقلة نوعية في تصميم العملات الرقمية. بالابتعاد عن آليات المضاربة المدفوعة بالضوضاء والوعود الفارغة، يعمل NZAL كإطار عمل تشغيلي أساسي لمعاملات منظومة متميزة من منصات البرمجيات الحية. من خلال العمل كرسوم وقود افتراضية، وقسيمة خصم، وبروتوكول لتدقيق البيانات للاستشارات الطبية العالمية (الرأي الطبي الثاني)، وجدولة تدفق أعمال الشركات (بزنس باد)، وأنظمة الذكاء الاصطناعي المستقلة (منصة وكلاء الذكاء الاصطناعي)، يربط NZAL المنفعة طويلة المدى مباشرة بالابتكار الرقمي."
    },
    {
      title: "2. The SaaS Ecosystem Backing",
      titleAr: "2. دعم منظومة البرمجيات كخدمة",
      content: "Unlike standard digital tokens that exist as isolated ledger assets, NZAL's core economic engine is tethered to active business networks. When patients secure specialist opinions on Second Opinion or enterprises run high-bandwidth workflow triggers on Business Pad, they burn computational resource allocations denominated in NZAL. This establishes a continuous on-chain utility sink, shifting the focus from speculative trading pools to genuine computational utility.",
      contentAr: "على عكس الرموز الرقمية القياسية التي توجد كأصول محاسبية معزولة، فإن المحرك الاقتصادي الأساسي لـ NZAL مرتبط بشبكات أعمال نشطة. عندما يحصل المرضى على استشارات تخصصية على منصة الرأي الطبي الثاني أو عندما تقوم المؤسسات بتشغيل تدفقات عمل عالية النطاق الترددي على بزنس باد، فإنها تستهلك مخصصات موارد حاسوبية مقومة بـ NZAL. يؤدي هذا إلى إنشاء منفعة مستمرة على السلسلة، مما ينقل التركيز من مجمعات تداول المضاربة إلى منفعة حاسوبية حقيقية."
    },
    {
      title: "3. Tokenomics & Security Blueprint",
      titleAr: "3. هيكل الاقتصاد الرقمي وخطة الأمان",
      content: "NZAL maintains an absolute fixed hard supply of 100,000,000 tokens on the Polygon Proof-of-Stake blockchain. This supply is completely non-inflationary—there are no minting APIs, backdoor loopholes, or dilution vectors. Built on verified ERC-20 patterns, the contract features institutional-grade multi-signature hardware escrows for treasury management, ensuring absolute asset segregation and auditable transparent governance.",
      contentAr: "تحافظ NZAL على معروض ثابت ومطلق يبلغ 100,000,000 رمز على شبكة Polygon الآمنة والقابلة للتوسع. هذا المعروض غير تضخمي بالكامل - لا توجد واجهات برمجة لصك رموز جديدة، أو ثغرات خلفية، أو نواقل تخفيف القيمة. وبناءً على معايير ERC-20 الموثقة، يشتمل العقد على نظام ضمان لأجهزة متعددة التوقيع على مستوى المؤسسات لإدارة الخزانة، مما يضمن الفصل المطلق للأصول والحوكمة الشفافة القابلة للتدقيق."
    },
    {
      title: "4. Road To Decentralization",
      titleAr: "4. طريق اللامركزية والمنفعة",
      content: "The progressive integration of NZAL flows through distinct strategic phases. Initial deployment and smart contract validation are fully completed. The secondary phase is utility integration across active platform APIs. Subsequent phases will establish decentralized market pairs on QuickSwap, followed by CoinGecko, CoinMarketCap indexing, and future multichain expansions to Ethereum Mainnet and Solana SPL layers to allow maximum client flexibility.",
      contentAr: "يتدفق التكامل التدريجي لـ NZAL عبر مراحل استراتيجية متميزة. تم الانتهاء بالكامل من النشر الأولي والتحقق من صحة العقد الذكي على السلسلة. المرحلة الثانية الجارية حالياً هي دمج المنفعة عبر واجهات برمجة المنصات النشطة. ستنشئ المراحل اللاحقة أزواج تداول لامركزية على QuickSwap، تليها الفهرسة على CoinGecko و CoinMarketCap، والتوسعات المستقبلية متعددة السلاسل إلى شبكة Ethereum و Solana SPL لإتاحة أقصى مرونة للعملاء."
    }
  ];

  return (
    <div className="min-h-screen bg-luxury-black text-white relative font-sans selection:bg-gold-premium selection:text-luxury-black" id="root-layout">
      
      {/* Top Luxury Scroll Progress Indicator */}
      <div 
        className="fixed top-0 left-0 h-[3px] bg-gradient-to-r from-gold-premium via-gold-light to-gold-dark z-50 transition-all duration-100" 
        style={{ width: `${scrollProgress}%` }}
      />

      {/* Floating Sparkles & Light Orbs Decorative Background */}
      <div className="absolute top-[20%] left-[5%] w-[400px] h-[400px] bg-gold-premium/5 rounded-full blur-[120px] pointer-events-none animate-gold-breath" />
      <div className="absolute top-[60%] right-[5%] w-[350px] h-[350px] bg-gold-premium/5 rounded-full blur-[100px] pointer-events-none animate-gold-breath [animation-delay:4s]" />

      {/* HEADER NAVBAR */}
      <header className="sticky top-0 w-full z-40 bg-luxury-black/80 backdrop-blur-md border-b border-white/5 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          
          {/* Logo Brand with Mini Coin Design */}
          <a href="#hero" className="flex items-center gap-3 group" id="navbar-logo-link">
            <div className="w-9 h-9 rounded-full overflow-hidden border border-gold-premium/40 shadow-md group-hover:scale-105 transition-transform duration-300 flex items-center justify-center bg-luxury-black">
              <img 
                src={nzalCoinImg} 
                alt="NZAL Official Coin Logo" 
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover scale-[1.05]" 
              />
            </div>
            <div className={`flex flex-col ${isAr ? 'text-right' : 'text-left'}`}>
              <span className="font-display font-bold text-white text-base tracking-widest leading-none group-hover:text-gold-premium transition-colors">
                {isAr ? "عملة نزال" : "NAZZAL TOKEN"}
              </span>
              <span className="font-mono text-[8px] tracking-[0.2em] text-gold-premium/60 leading-tight">
                NZAL UTILITY SYSTEM
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className={`hidden md:flex items-center gap-8 ${isAr ? 'flex-row-reverse' : ''}`} id="desktop-navbar-nav">
            <a href="#ecosystem" className="text-xs font-semibold uppercase tracking-wider text-gray-300 hover:text-gold-premium transition-colors">{t.navEcosystem}</a>
            <a href="#why" className="text-xs font-semibold uppercase tracking-wider text-gray-300 hover:text-gold-premium transition-colors">{t.navWhyNZAL}</a>
            <a href="#roadmap" className="text-xs font-semibold uppercase tracking-wider text-gray-300 hover:text-gold-premium transition-colors">{t.navRoadmap}</a>
            <a href="#faq" className="text-xs font-semibold uppercase tracking-wider text-gray-300 hover:text-gold-premium transition-colors">{t.navFAQ}</a>
            <a href="#contract" className="text-xs font-semibold uppercase tracking-wider text-gray-300 hover:text-gold-premium transition-colors">{t.navContract}</a>
          </nav>

          {/* Language and Action Buttons */}
          <div className={`hidden md:flex items-center gap-4 ${isAr ? 'flex-row-reverse' : ''}`} id="desktop-navbar-actions">
            <LanguageSwitcher currentLanguage={currentLanguage} onLanguageChange={handleLangChange} />
            
            <button 
              onClick={() => setBuyModalOpen(true)}
              className="px-5 py-2 rounded-sm bg-gold-premium hover:bg-gold-light text-luxury-black font-semibold text-xs uppercase tracking-wider transition-all duration-300 shadow-md shadow-gold-premium/10 hover:shadow-gold-premium/20"
              id="navbar-buy-button"
            >
              {t.btnBuy}
            </button>
          </div>

          {/* Mobile Hamburguer trigger */}
          <div className="md:hidden flex items-center gap-3">
            <LanguageSwitcher currentLanguage={currentLanguage} onLanguageChange={handleLangChange} />
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-gray-300 hover:text-gold-premium p-1.5 rounded-lg border border-white/5 bg-luxury-gray/40"
              id="mobile-menu-trigger"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-luxury-black/95 border-b border-white/5 py-4 px-6 animate-in slide-in-from-top duration-300" id="mobile-navbar-drawer">
            <nav className="flex flex-col gap-4">
              <a 
                href="#ecosystem" 
                onClick={() => setMobileMenuOpen(false)}
                className={`text-sm font-semibold uppercase tracking-wider text-gray-300 hover:text-gold-premium py-1 ${isAr ? 'text-right' : ''}`}
              >
                {t.navEcosystem}
              </a>
              <a 
                href="#why" 
                onClick={() => setMobileMenuOpen(false)}
                className={`text-sm font-semibold uppercase tracking-wider text-gray-300 hover:text-gold-premium py-1 ${isAr ? 'text-right' : ''}`}
              >
                {t.navWhyNZAL}
              </a>
              <a 
                href="#roadmap" 
                onClick={() => setMobileMenuOpen(false)}
                className={`text-sm font-semibold uppercase tracking-wider text-gray-300 hover:text-gold-premium py-1 ${isAr ? 'text-right' : ''}`}
              >
                {t.navRoadmap}
              </a>
              <a 
                href="#faq" 
                onClick={() => setMobileMenuOpen(false)}
                className={`text-sm font-semibold uppercase tracking-wider text-gray-300 hover:text-gold-premium py-1 ${isAr ? 'text-right' : ''}`}
              >
                {t.navFAQ}
              </a>
              <a 
                href="#contract" 
                onClick={() => setMobileMenuOpen(false)}
                className={`text-sm font-semibold uppercase tracking-wider text-gray-300 hover:text-gold-premium py-1 ${isAr ? 'text-right' : ''}`}
              >
                {t.navContract}
              </a>
              <div className="h-[1px] bg-white/5 my-2" />
              
              <button 
                onClick={() => {
                  setMobileMenuOpen(false);
                  setBuyModalOpen(true);
                }}
                className="w-full py-2.5 rounded-sm bg-gold-premium text-luxury-black font-semibold text-xs uppercase tracking-wider"
              >
                {t.btnBuy}
              </button>
            </nav>
          </div>
        )}
      </header>

      {/* HERO SECTION */}
      <section className="relative pt-12 pb-24 md:py-32 overflow-hidden" id="hero">
        {/* Subtle grid background inside the hero section */}
        <div className="absolute inset-0 opacity-[0.04] bg-[radial-gradient(#FFF_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className={`grid grid-cols-1 lg:grid-cols-12 gap-12 items-center ${isAr ? 'direction-rtl' : ''}`}>
            
            {/* Hero Left Content Column (7 Columns for text on desktop) */}
            <div className={`lg:col-span-7 space-y-8 ${isAr ? 'text-right lg:pl-12' : 'text-left lg:pr-12'}`} id="hero-text-block">
              
              {/* Premium Verification Badge */}
              <div className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-sm bg-gold-premium/10 border border-gold-premium/30 ${isAr ? 'flex-row-reverse' : ''}`}>
                <Sparkles className="w-3.5 h-3.5 text-gold-premium animate-pulse" />
                <span className="font-mono text-[9px] tracking-[0.15em] text-gold-light uppercase font-bold">
                  {t.verifiedContractBadge}
                </span>
              </div>

              {/* Major Headline */}
              <h1 className="font-display font-light text-4xl sm:text-5xl lg:text-6xl tracking-tight leading-[1.1] text-white">
                <span className="block">{isAr ? "العملة الرقمية التي تقود" : "The Digital Currency"}</span>
                <span className="block gold-gradient-text drop-shadow-[0_4px_12px_rgba(212,175,55,0.15)]">
                  {isAr ? "مستقبل الذكاء الاصطناعي والبرمجيات" : "Powering the Future of AI & SaaS"}
                </span>
              </h1>

              {/* Description Subtitle */}
              <p className="text-gray-400 text-base sm:text-lg leading-relaxed max-w-2xl font-sans font-light">
                {t.heroSubtitle}
              </p>

              {/* Action Buttons Row */}
              <div className={`flex flex-wrap gap-4 pt-2 ${isAr ? 'justify-start flex-row-reverse' : 'justify-start'}`}>
                <a
                  href="#ecosystem"
                  className="px-6 py-3.5 rounded-sm bg-gold-premium hover:bg-gold-light text-luxury-black font-bold text-sm uppercase tracking-wide transition-all duration-300 shadow-xl shadow-gold-premium/15 hover:shadow-gold-premium/25"
                >
                  {t.btnExplore}
                </a>

                <button
                  onClick={() => setBuyModalOpen(true)}
                  className="px-6 py-3.5 rounded-sm bg-luxury-gray/60 border border-gold-premium/20 hover:border-gold-premium/60 hover:bg-gold-premium/5 text-white font-semibold text-sm uppercase tracking-wide transition-all duration-300"
                >
                  {t.btnBuy}
                </button>

                <button
                  onClick={() => setWhitepaperOpen(true)}
                  className="px-6 py-3.5 rounded-sm bg-transparent border border-white/10 hover:border-white/30 text-gray-300 font-semibold text-sm uppercase tracking-wide transition-all duration-300 flex items-center gap-2"
                >
                  <BookOpen className="w-4 h-4 text-gold-premium" />
                  <span>{t.btnWhitepaper}</span>
                </button>
              </div>

              {/* Minor metadata lines */}
              <div className={`flex items-center gap-6 text-xs text-gray-500 pt-4 font-mono ${isAr ? 'flex-row-reverse' : ''}`}>
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-500" />
                  <span>Contracts: Active</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-gold-premium" />
                  <span>Roadmap: Phase 3 (Integration)</span>
                </div>
              </div>

            </div>

            {/* Hero Right Column (5 Columns for rotating Coin logo) */}
            <div className="lg:col-span-5 flex flex-col items-center justify-center p-4 relative" id="hero-coin-showcase">
              {/* Backglow rays element */}
              <div className="absolute w-[300px] h-[300px] bg-gold-premium/10 rounded-full blur-[80px] -z-10 animate-pulse pointer-events-none" />
              
              <NzalCoin className="w-64 h-64 sm:w-80 sm:h-80 lg:w-[350px] lg:w-[350px]" />
              
              <div className="mt-8 text-center space-y-1">
                <span className="font-display font-black text-xs text-white tracking-widest uppercase">NZAL OFFICIAL COIN</span>
                <span className="font-mono text-[9px] text-gold-premium/50 block">SECURED BY POLYGON NETWORK</span>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* STATISTICS COUNTERS SECTION */}
      <section className="py-12 bg-luxury-dark/40 border-y border-white/5 relative overflow-hidden" id="stats">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {STATS.map((stat, i) => (
              <div key={i} className="text-center space-y-1" id={`stat-counter-card-${i}`}>
                <span className="font-display font-light text-2xl sm:text-3xl lg:text-4xl gold-gradient-text tracking-tight block">
                  {stat.value}
                </span>
                <span className="font-mono text-[9px] tracking-widest text-gold-premium/50 uppercase block">
                  {isAr ? stat.categoryAr : stat.category}
                </span>
                <span className="text-xs text-gray-400 block font-medium">
                  {isAr ? stat.labelAr : stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* "POWERED BY REAL PRODUCTS" SAAS ECOSYSTEM SECTION */}
      <section className="py-24 relative overflow-hidden" id="ecosystem">
        {/* Subtle decorative circuit lines */}
        <div className="absolute top-1/4 left-0 w-32 h-64 border-r border-y border-gold-premium/5 rounded-r-3xl pointer-events-none" />
        <div className="absolute bottom-1/4 right-0 w-32 h-64 border-l border-y border-gold-premium/5 rounded-l-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Section Header */}
          <div className={`text-center space-y-4 mb-16 max-w-3xl mx-auto`}>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-sm bg-gold-premium/10 border border-gold-premium/25">
              <TrendingUp className="w-3.5 h-3.5 text-gold-premium" />
              <span className="font-mono text-[9px] tracking-widest text-gold-light uppercase font-bold">{t.whySaaSBackingTitle}</span>
            </div>
            <h2 className="font-display font-light text-3xl sm:text-4xl lg:text-5xl tracking-tight text-white">
              {t.productsTitle}
            </h2>
            <p className="text-gray-400 text-sm sm:text-base leading-relaxed font-light">
              {t.productsSubtitle}
            </p>
          </div>

          {/* SaaS Products Grid (3 Premium Columns) */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8" id="saas-products-deck">
            {SAAS_PRODUCTS.map((product) => (
              <ProductCard 
                key={product.id} 
                product={product} 
                currentLanguage={currentLanguage} 
              />
            ))}
          </div>

        </div>
      </section>

      {/* ECOSYSTEM VALUE CIRCULATION FLOW DIAGRAM */}
      <section className="py-20 bg-luxury-dark/20 border-t border-white/5 relative overflow-hidden" id="ecosystem-flow-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Section Header */}
          <div className="text-center space-y-4 mb-16 max-w-3xl mx-auto">
            <span className="font-mono text-[10px] tracking-widest text-gold-premium/60 uppercase block">TRANSACTION ARCHITECTURE</span>
            <h2 className="font-display font-light text-3xl sm:text-4xl tracking-tight text-white">
              {t.flowTitle}
            </h2>
            <p className="text-gray-400 text-sm font-light">
              {t.flowSubtitle}
            </p>
          </div>

          {/* Embedded Flow Diagram Component */}
          <EcosystemFlow currentLanguage={currentLanguage} />

        </div>
      </section>

      {/* WHY NZAL BENTO GRID SECTION */}
      <section className="py-24 relative overflow-hidden" id="why">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Section Header split */}
          <div className={`grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-16 ${isAr ? 'direction-rtl' : ''}`}>
            <div className={`lg:col-span-7 space-y-4 ${isAr ? 'text-right' : 'text-left'}`}>
              <span className="font-mono text-[10px] tracking-widest text-gold-premium/60 uppercase block">UTILITY VS SPECULATION</span>
              <h2 className="font-display font-light text-3xl sm:text-4xl lg:text-5xl tracking-tight text-white">
                {t.whyTitle}
              </h2>
              <p className="text-gray-400 text-sm sm:text-base leading-relaxed max-w-2xl font-light">
                {t.whySubtitle}
              </p>
            </div>
            <div className={`lg:col-span-5 p-5 rounded-sm bg-luxury-gray/20 border border-gold-premium/15 text-left ${isAr ? 'text-right' : ''}`}>
              <h4 className="font-display font-light text-white text-sm mb-2">{t.whySaaSBackingTitle}</h4>
              <p className="text-xs text-gray-400 leading-relaxed font-light">
                {t.whySaaSBackingDesc}
              </p>
            </div>
          </div>

          {/* Bento Grid of Benefits */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6" id="why-benefits-grid">
            {BENEFITS.map((benefit) => {
              // Map icon name to Lucide components dynamically
              const renderIcon = (name: string) => {
                const props = { className: "w-5 h-5 text-gold-premium" };
                switch (name) {
                  case 'CreditCard': return <CreditCard {...props} />;
                  case 'Percent': return <Percent {...props} />;
                  case 'Crown': return <Crown {...props} />;
                  case 'Cpu': return <Cpu {...props} />;
                  case 'Activity': return <Activity {...props} />;
                  case 'Vote': return <Vote {...props} />;
                  case 'Coins': return <Coins {...props} />;
                  case 'ShieldCheck': return <ShieldCheck {...props} />;
                  case 'ShoppingBag': return <ShoppingBag {...props} />;
                  case 'Code2': return <Code2 {...props} />;
                  case 'Gift': return <Gift {...props} />;
                  case 'Sparkles':
                  default: return <Sparkles {...props} />;
                }
              };

              const title = isAr ? benefit.titleAr : benefit.title;
              const desc = isAr ? benefit.descAr : benefit.desc;

              return (
                <div 
                  key={benefit.id}
                  className={`p-6 rounded-sm bg-luxury-dark/80 border border-white/5 hover:border-gold-premium/30 hover:bg-luxury-gray/30 transition-all duration-300 space-y-4 flex flex-col justify-between ${
                    isAr ? 'text-right' : 'text-left'
                  }`}
                  id={`benefit-card-${benefit.id}`}
                >
                  <div className="space-y-4">
                    {/* Icon enclosure */}
                    <div className={`w-10 h-10 rounded-sm bg-gold-premium/5 border border-gold-premium/20 flex items-center justify-center shrink-0 ${isAr ? 'mr-0 ml-auto' : ''}`}>
                      {renderIcon(benefit.iconName)}
                    </div>
                    <h3 className="font-display font-light text-white text-base tracking-tight">{title}</h3>
                  </div>
                  <p className="text-xs text-gray-400 leading-relaxed pt-1 font-light">{desc}</p>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* DYNAMIC FUTURE VISION INTERCONNECTED HUB */}
      <section className="py-24 bg-luxury-dark/40 border-t border-white/5 relative overflow-hidden" id="vision-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className={`grid grid-cols-1 lg:grid-cols-12 gap-12 items-center ${isAr ? 'direction-rtl' : ''}`}>
            
            {/* Vision Text */}
            <div className={`lg:col-span-6 space-y-6 ${isAr ? 'text-right lg:pl-12' : 'text-left lg:pr-12'}`} id="vision-text-block">
              <span className="font-mono text-[10px] tracking-widest text-gold-premium/60 uppercase block">THE INTERCONNECTED FUTURE</span>
              <h2 className="font-display font-light text-3xl sm:text-4xl lg:text-5xl tracking-tight text-white leading-none">
                {t.visionHeadline}
              </h2>
              <p className="text-sm sm:text-base text-gray-400 leading-relaxed font-light">
                {t.visionBody}
              </p>

              <div className="border-t border-white/5 pt-6">
                <h4 className="font-display font-light text-gold-premium text-sm uppercase tracking-wider mb-4">{t.visionConnectedServices}</h4>
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-gold-premium" />
                    <span className="text-xs text-gray-300">Healthcare Portal</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-gold-premium" />
                    <span className="text-xs text-gray-300">Business SaaS Suite</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-gold-premium" />
                    <span className="text-xs text-gray-300">AI Agents Network</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-gold-premium" />
                    <span className="text-xs text-gray-300">Cross-Chain Web3</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Vision Connected Hub graphic */}
            <div className="lg:col-span-6 flex items-center justify-center relative p-8">
              {/* Central spinning hub */}
              <div className="w-80 h-80 rounded-full border border-gold-premium/5 flex items-center justify-center relative">
                
                {/* Orbital lines */}
                <div className="absolute inset-8 rounded-full border border-dashed border-gold-premium/10 animate-[spin_60s_linear_infinite]" />
                <div className="absolute inset-20 rounded-full border border-double border-gold-premium/10 animate-[spin_30s_linear_infinite_reverse]" />

                {/* Central logo */}
                <div className="w-20 h-20 rounded-full overflow-hidden bg-luxury-black border-2 border-gold-premium flex items-center justify-center z-15 shadow-2xl shadow-gold-premium/20">
                  <img 
                    src={nzalCoinImg} 
                    alt="NZAL Official Coin" 
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover scale-[1.05]" 
                  />
                </div>

                {/* Outer Hub Node 1 - Healthcare */}
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 p-3 rounded-sm bg-luxury-gray border border-gold-premium/20 flex flex-col items-center gap-1 z-10 w-28 text-center luxury-glow">
                  <Activity className="w-4 h-4 text-emerald-400" />
                  <span className="text-[10px] font-light text-white uppercase tracking-wider">Healthcare</span>
                </div>

                {/* Outer Hub Node 2 - AI Agents */}
                <div className="absolute top-1/2 -right-12 -translate-y-1/2 p-3 rounded-sm bg-luxury-gray border border-gold-premium/20 flex flex-col items-center gap-1 z-10 w-28 text-center luxury-glow">
                  <Cpu className="w-4 h-4 text-amber-400" />
                  <span className="text-[10px] font-light text-white uppercase tracking-wider">AI Agents</span>
                </div>

                {/* Outer Hub Node 3 - Business */}
                <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 p-3 rounded-sm bg-luxury-gray border border-gold-premium/20 flex flex-col items-center gap-1 z-10 w-28 text-center luxury-glow">
                  <ShoppingBag className="w-4 h-4 text-blue-400" />
                  <span className="text-[10px] font-light text-white uppercase tracking-wider">Business Pad</span>
                </div>

                {/* Outer Hub Node 4 - Web3 */}
                <div className="absolute top-1/2 -left-12 -translate-y-1/2 p-3 rounded-sm bg-luxury-gray border border-gold-premium/20 flex flex-col items-center gap-1 z-10 w-28 text-center luxury-glow">
                  <Coins className="w-4 h-4 text-gold-premium" />
                  <span className="text-[10px] font-light text-white uppercase tracking-wider">Web3 Core</span>
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ROADMAP TIMELINE SECTION */}
      <section className="py-24 relative overflow-hidden" id="roadmap">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Section Header */}
          <div className="text-center space-y-4 mb-20 max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-sm bg-gold-premium/10 border border-gold-premium/25">
              <span className="font-mono text-[9px] tracking-widest text-gold-light uppercase font-bold">Ecosystem Timeline</span>
            </div>
            <h2 className="font-display font-light text-3xl sm:text-4xl lg:text-5xl tracking-tight text-white">
              {t.navRoadmap}
            </h2>
            <p className="text-gray-400 text-sm font-light">
              Our structured path detailing technological rollout, exchange listings, and SaaS utilities integrations.
            </p>
          </div>

          {/* Embedded Roadmap component */}
          <RoadmapTimeline currentLanguage={currentLanguage} />

        </div>
      </section>

      {/* TECHNOLOGY STACK & SECURITY AUDIT */}
      <section className="py-24 bg-luxury-dark/20 border-t border-white/5 relative overflow-hidden" id="contract">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            
            {/* Tech Stack Columns */}
            <div className="space-y-8" id="tech-stack-column">
              <div className="space-y-4">
                <span className="font-mono text-[10px] tracking-widest text-gold-premium/60 uppercase block">CRYPTOGRAPHIC FRAMEWORK</span>
                <h2 className="font-display font-light text-3xl tracking-tight text-white">
                  {t.techTitle}
                </h2>
                <p className="text-gray-400 text-sm font-light">
                  {t.techSubtitle}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {TECHNICAL_STACK.map((tech, idx) => (
                  <div key={idx} className="p-4 rounded-sm bg-luxury-gray/20 border border-white/5 hover:border-gold-premium/20 transition-all duration-300 space-y-2">
                    <span className="text-[9px] font-mono font-bold text-gold-premium/60 uppercase block">
                      {isAr ? tech.categoryAr : tech.category}
                    </span>
                    <h4 className="font-display font-light text-white text-sm">{tech.name}</h4>
                    <p className="text-[11px] text-gray-400 leading-relaxed font-light">{isAr ? tech.descAr : tech.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Security Section Columns */}
            <div className="space-y-8" id="security-audit-column">
              <div className="space-y-4">
                <span className="font-mono text-[10px] tracking-widest text-gold-premium/60 uppercase block">RISK MANAGEMENT & ESCROW</span>
                <h2 className="font-display font-light text-3xl tracking-tight text-white">
                  {t.securityTitle}
                </h2>
                <p className="text-gray-400 text-sm font-light">
                  {t.securitySubtitle}
                </p>
              </div>

              {/* Verified Token Card Embedded */}
              <TokenCard currentLanguage={currentLanguage} />
            </div>

          </div>

        </div>
      </section>

      {/* FREQUENTLY ASKED QUESTIONS */}
      <section className="py-24 relative overflow-hidden" id="faq">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Section Header */}
          <div className="text-center space-y-4 mb-16">
            <span className="font-mono text-[10px] tracking-widest text-gold-premium/60 uppercase block">KNOWLEDGE BASE</span>
            <h2 className="font-display font-light text-3xl sm:text-4xl tracking-tight text-white">
              {t.faqTitle}
            </h2>
            <p className="text-gray-400 text-sm font-light">
              {t.faqSubtitle}
            </p>
          </div>

          {/* FAQ Lists Accordion */}
          <div className="space-y-4" id="faq-accordions">
            {FAQS.map((faq, index) => {
              const [isOpen, setIsOpen] = useState(index === 0); // Open first one by default

              const question = isAr ? faq.questionAr : faq.question;
              const answer = isAr ? faq.answerAr : faq.answer;

              return (
                <div 
                  key={index}
                  className="rounded-sm bg-luxury-gray/20 border border-white/5 overflow-hidden transition-all duration-300"
                  id={`faq-item-${index}`}
                >
                  <button
                    onClick={() => setIsOpen(!isOpen)}
                    className={`w-full p-5 flex items-center justify-between gap-4 text-left font-display font-light text-white text-sm sm:text-base hover:text-gold-premium transition-colors ${
                      isAr ? 'text-right flex-row-reverse' : ''
                    }`}
                  >
                    <span>{question}</span>
                    <ChevronDown className={`w-4 h-4 text-gray-400 shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
                  </button>

                  {isOpen && (
                    <div className="px-5 pb-5 animate-in slide-in-from-top-1 duration-200">
                      <div className="h-[1px] bg-white/5 mb-3" />
                      <p className={`text-xs sm:text-sm text-gray-400 leading-relaxed ${isAr ? 'text-right' : 'text-left'}`}>
                        {answer}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* NEWSLETTER SUBSCRIPTION CTA */}
      <section className="py-16 border-t border-white/5 relative overflow-hidden" id="newsletter">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8 relative z-10">
          <div className="space-y-3">
            <h3 className="font-display font-light text-2xl sm:text-3xl tracking-tight text-white">
              {isAr ? "اشترك للحصول على آخر التحديثات" : "Subscribe to Platform Updates"}
            </h3>
            <p className="text-xs sm:text-sm text-gray-400 max-w-xl mx-auto leading-relaxed font-light">
              {isAr 
                ? "انضم إلى نشرتنا الإخبارية التكنولوجية لتلقي إشعارات فورية حول عمليات دمج الرموز، وإدراج السيولة، وإصدارات أدوات الذكاء الاصطناعي." 
                : "Join our institutional developer circular to receive immediate updates regarding utility integration triggers, DEX liquidity pairing, and AI releases."}
            </p>
          </div>

          <form onSubmit={handleNewsletterSubmit} className={`flex flex-col sm:flex-row gap-3 max-w-lg mx-auto ${isAr ? 'sm:flex-row-reverse' : ''}`}>
            <input
              type="email"
              required
              placeholder={isAr ? "أدخل بريدك الإلكتروني" : "Enter your email address"}
              value={newsletterEmail}
              onChange={(e) => setNewsletterEmail(e.target.value)}
              className="flex-1 px-5 py-3 rounded-sm bg-luxury-black border border-white/10 text-white focus:border-gold-premium/60 focus:outline-none transition-colors text-sm"
              id="newsletter-email-input"
            />
            <button
              type="submit"
              disabled={newsletterSubmitted}
              className="px-6 py-3 rounded-sm bg-gold-premium hover:bg-gold-light text-luxury-black font-semibold text-sm transition-all duration-300 shadow-md flex items-center justify-center gap-2 shrink-0 disabled:opacity-50"
              id="newsletter-submit-button"
            >
              {newsletterSubmitted ? (
                <span>{isAr ? "تم الإرسال بنجاح!" : "Subscription Complete!"}</span>
              ) : (
                <>
                  <span>{isAr ? "اشترك الآن" : "Subscribe"}</span>
                  <Send className="w-3.5 h-3.5" />
                </>
              )}
            </button>
          </form>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-luxury-black border-t border-white/5 pt-16 pb-8 relative z-10" id="footer">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className={`grid grid-cols-1 md:grid-cols-12 gap-8 items-start ${isAr ? 'direction-rtl text-right' : 'text-left'}`}>
            
            {/* Logo description */}
            <div className="md:col-span-5 space-y-4">
              <div className={`flex items-center gap-3 ${isAr ? 'justify-start flex-row-reverse' : 'justify-start'}`}>
                <div className="w-8 h-8 rounded-full overflow-hidden border border-gold-premium/40 flex items-center justify-center bg-luxury-black">
                  <img 
                    src={nzalCoinImg} 
                    alt="NZAL Logo" 
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover scale-[1.05]" 
                  />
                </div>
                <span className="font-display font-bold text-white text-lg tracking-widest uppercase">
                  {isAr ? "عملة نزال" : "NAZZAL TOKEN"}
                </span>
              </div>
              <p className="text-xs text-gray-500 leading-relaxed max-w-sm">
                {t.footerLogoSubtitle}
              </p>
            </div>

            {/* Navigation links */}
            <div className="md:col-span-3 space-y-4">
              <h4 className="font-display font-semibold text-white text-xs uppercase tracking-widest">{isAr ? "روابط سريعة" : "Platform Navigation"}</h4>
              <ul className="space-y-2 text-xs">
                <li><a href="#ecosystem" className="text-gray-400 hover:text-gold-premium transition-colors">{t.navEcosystem}</a></li>
                <li><a href="#why" className="text-gray-400 hover:text-gold-premium transition-colors">{t.navWhyNZAL}</a></li>
                <li><a href="#roadmap" className="text-gray-400 hover:text-gold-premium transition-colors">{t.navRoadmap}</a></li>
                <li><a href="#faq" className="text-gray-400 hover:text-gold-premium transition-colors">{t.navFAQ}</a></li>
              </ul>
            </div>

            {/* Social channels */}
            <div className="md:col-span-4 space-y-4">
              <h4 className="font-display font-semibold text-white text-xs uppercase tracking-widest">{t.community}</h4>
              <div className={`flex gap-3.5 flex-wrap ${isAr ? 'justify-start' : 'justify-start'}`}>
                
                {/* Twitter / X */}
                <a 
                  href="https://twitter.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-sm bg-luxury-gray hover:bg-gold-premium/10 border border-white/5 hover:border-gold-premium/30 flex items-center justify-center text-gray-400 hover:text-gold-premium transition-all duration-300"
                  title="Twitter / X"
                >
                  <svg className="w-4 h-4 fill-currentColor" viewBox="0 0 24 24">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                  </svg>
                </a>

                {/* Telegram */}
                <a 
                  href="https://telegram.org" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-sm bg-luxury-gray hover:bg-gold-premium/10 border border-white/5 hover:border-gold-premium/30 flex items-center justify-center text-gray-400 hover:text-gold-premium transition-all duration-300"
                  title="Telegram"
                >
                  <Send className="w-4 h-4" />
                </a>

                {/* Discord */}
                <a 
                  href="https://discord.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-sm bg-luxury-gray hover:bg-gold-premium/10 border border-white/5 hover:border-gold-premium/30 flex items-center justify-center text-gray-400 hover:text-gold-premium transition-all duration-300"
                  title="Discord"
                >
                  <MessageSquare className="w-4 h-4" />
                </a>

                {/* LinkedIn */}
                <a 
                  href="https://linkedin.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-sm bg-luxury-gray hover:bg-gold-premium/10 border border-white/5 hover:border-gold-premium/30 flex items-center justify-center text-gray-400 hover:text-gold-premium transition-all duration-300"
                  title="LinkedIn"
                >
                  <Linkedin className="w-4 h-4" />
                </a>

                {/* GitHub */}
                <a 
                  href="https://github.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-sm bg-luxury-gray hover:bg-gold-premium/10 border border-white/5 hover:border-gold-premium/30 flex items-center justify-center text-gray-400 hover:text-gold-premium transition-all duration-300"
                  title="GitHub"
                >
                  <Github className="w-4 h-4" />
                </a>

              </div>
            </div>

          </div>

          <div className="h-[1px] bg-white/5 pt-4" />

          {/* Copyrights and Disclaimers */}
          <div className="space-y-6 text-center md:text-left">
            <p className="text-[10px] text-gray-600 leading-relaxed max-w-full block">
              {t.disclaimer}
            </p>
            <div className={`flex flex-col md:flex-row items-center justify-between gap-4 text-[11px] text-gray-500 ${isAr ? 'md:flex-row-reverse' : ''}`}>
              <span>{t.copyright}</span>
              <div className="flex gap-4">
                <a href="#contract" className="hover:underline hover:text-gold-premium">Security Audit</a>
                <a href="#contract" className="hover:underline hover:text-gold-premium">Polygon Ledger</a>
                <a href="#hero" className="hover:underline hover:text-gold-premium">Back to Top</a>
              </div>
            </div>
          </div>

        </div>
      </footer>


      {/* INTERACTIVE BUY NZAL SWAP MODAL */}
      {buyModalOpen && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4 animate-in fade-in duration-250" id="buy-swap-modal">
          <div 
            className="w-full max-w-md rounded-sm bg-luxury-dark border border-gold-premium/30 p-6 md:p-8 relative overflow-hidden luxury-glow shadow-2xl"
            id="swap-calculator-card"
          >
            {/* Close Button */}
            <button 
              onClick={() => setBuyModalOpen(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gold-premium transition-colors p-1.5 rounded-sm border border-white/5 bg-luxury-gray"
              id="buy-modal-close"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Header */}
            <div className={`space-y-1 mb-6 ${isAr ? 'text-right' : 'text-left'}`}>
              <span className="font-mono text-[9px] tracking-widest text-gold-premium uppercase block">SWAP SIMULATOR</span>
              <h3 className="font-display font-light text-2xl text-white tracking-tight">
                {isAr ? "شراء رمز NZAL" : "Acquire NZAL"}
              </h3>
              <p className="text-xs text-gray-400 font-light">
                {isAr 
                  ? "قم بتقدير مخصصات المنفعة الخاصة بك بناءً على أسعار منصة البلوكشين." 
                  : "Calculate utility resource allocation based on ecosystem reference rates."}
              </p>
            </div>

            {/* Simulated Swap Form */}
            <div className="space-y-4">
              
              {/* Pay block */}
              <div className="p-4 rounded-sm bg-luxury-black border border-white/5 space-y-2 text-left">
                <div className="flex justify-between text-[11px] text-gray-500 font-mono">
                  <span>From (Estimated Pay)</span>
                  <span>Select Currency</span>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <input
                    type="number"
                    value={fromAmount}
                    onChange={(e) => setFromAmount(e.target.value)}
                    className="flex-1 bg-transparent border-none text-2xl text-white font-mono focus:outline-none focus:ring-0 p-0"
                    placeholder="0.0"
                    id="swap-amount-input"
                  />
                  <select
                    value={swapFrom}
                    onChange={(e) => setSwapFrom(e.target.value as 'MATIC' | 'USDT')}
                    className="bg-luxury-gray/80 border border-white/10 text-white font-mono text-sm px-3 py-1.5 rounded-sm focus:outline-none cursor-pointer"
                    id="swap-currency-select"
                  >
                    <option value="MATIC">Polygon MATIC</option>
                    <option value="USDT">ERC-20 USDT</option>
                  </select>
                </div>
              </div>

              {/* Receive block */}
              <div className="p-4 rounded-sm bg-luxury-black border border-white/5 space-y-2 text-left">
                <div className="flex justify-between text-[11px] text-gray-500 font-mono">
                  <span>To (Estimated Receive Utility)</span>
                  <span>Coin Asset</span>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <div className="text-2xl text-gold-premium font-mono font-bold">
                    {calculatedNzal.toLocaleString(undefined, { maximumFractionDigits: 4 })}
                  </div>
                  <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-gold-premium/10 border border-gold-premium/20 text-gold-premium font-mono text-sm font-semibold">
                    <img 
                      src={nzalCoinImg} 
                      alt="NZAL Coin" 
                      referrerPolicy="no-referrer"
                      className="w-4 h-4 rounded-full overflow-hidden object-cover scale-[1.05]" 
                    />
                    <span>NZAL</span>
                  </div>
                </div>
              </div>

              {/* Conversion reference */}
              <div className="p-3 rounded-sm bg-luxury-gray/30 border border-white/5 text-[11px] text-gray-400 flex items-center gap-2">
                <Info className="w-4 h-4 text-gold-premium shrink-0" />
                <span>
                  {swapFrom === 'MATIC' 
                    ? "Ecosystem Utility Standard Rate: 1 MATIC = 12.5 NZAL" 
                    : "Ecosystem Utility Standard Rate: 1 USDT = 20.0 NZAL"}
                </span>
              </div>

              {/* Listing Roadmap Notice info */}
              <div className="p-4 rounded-sm bg-gold-premium/5 border border-gold-premium/10 space-y-2 text-left">
                <div className="flex items-center gap-2 text-gold-premium">
                  <Clock className="w-4 h-4 animate-pulse" />
                  <span className="font-display font-light text-xs">Listing Status Notification</span>
                </div>
                <p className="text-[11px] text-gray-400 leading-relaxed font-light">
                  {isAr 
                    ? "يرجى العلم بأن سيولة التبادل اللامركزية العامة سيتم قفلها رسمياً في المرحلة الرابعة (خارطة الطريق). يمكنك نسخ كود العقد أدناه للتحضير."
                    : "Please note that open secondary market pool listing is scheduled to lock on Phase 4 (Roadmap Timeline). You can copy the verified smart contract address below for immediate reference."}
                </p>
                <div className="font-mono text-[10px] bg-luxury-black/60 px-2.5 py-1.5 rounded-sm border border-white/5 text-center break-all select-all">
                  0x86f5202168Ef89986aeC0B6A15dd9B4620A83E82
                </div>
              </div>

              <button
                onClick={() => setBuyModalOpen(false)}
                className="w-full py-3.5 rounded-sm bg-gold-premium hover:bg-gold-light text-luxury-black font-extrabold text-sm uppercase tracking-wider transition-all duration-300 shadow-md"
              >
                {isAr ? "إغلاق النافذة" : "Acknowledge Spec Details"}
              </button>

            </div>
          </div>
        </div>
      )}


      {/* INTERACTIVE WHITEPAPER DRAWER READER */}
      {whitepaperOpen && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-end animate-in fade-in duration-300" id="whitepaper-overlay">
          <div 
            className="w-full max-w-2xl h-full bg-luxury-dark border-l border-gold-premium/20 shadow-2xl p-6 md:p-8 overflow-y-auto flex flex-col justify-between"
            id="whitepaper-drawer"
          >
            <div className="space-y-6">
              {/* Top Row with Close and Status */}
              <div className="flex items-center justify-between border-b border-white/5 pb-4">
                <div className="flex items-center gap-2">
                  <FileText className="w-5 h-5 text-gold-premium" />
                  <span className="font-display font-light text-white text-base uppercase tracking-wider">Ecosystem Whitepaper</span>
                </div>
                <button 
                  onClick={() => setWhitepaperOpen(false)}
                  className="text-gray-400 hover:text-gold-premium p-1 rounded-sm border border-white/5 bg-luxury-gray"
                  id="whitepaper-close"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Whitepaper Title Block */}
              <div className={`space-y-1 ${isAr ? 'text-right' : 'text-left'}`}>
                <h2 className="font-display font-light text-2xl text-white tracking-tight">
                  {isAr ? "الورقة البيضاء الفنية للرمز" : "NZAL Cryptographic & Utility Whitepaper"}
                </h2>
                <p className="text-xs text-gray-500 font-mono">
                  Version 1.05 | Verified ERC-20 Ledger (Polygon)
                </p>
              </div>

              {/* Tabs list */}
              <div className="flex flex-wrap gap-2 border-b border-white/5 pb-4">
                {whitepaperChapters.map((ch, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActivePaperTab(idx)}
                    className={`px-3 py-1.5 rounded-sm text-xs font-medium transition-all duration-300 ${
                      activePaperTab === idx 
                        ? 'bg-gold-premium text-luxury-black font-semibold shadow-md shadow-gold-premium/15' 
                        : 'bg-luxury-gray text-gray-400 hover:text-white'
                    }`}
                  >
                    {isAr ? ch.titleAr : ch.title}
                  </button>
                ))}
              </div>

              {/* Active content block */}
              <div className={`p-6 rounded-sm bg-luxury-black/60 border border-gold-premium/10 space-y-4 animate-in fade-in duration-300 ${isAr ? 'text-right' : 'text-left'}`}>
                <h4 className="font-display font-light text-white text-base">
                  {isAr ? whitepaperChapters[activePaperTab].titleAr : whitepaperChapters[activePaperTab].title}
                </h4>
                <p className="text-xs sm:text-sm text-gray-300 leading-relaxed font-sans font-light">
                  {isAr ? whitepaperChapters[activePaperTab].contentAr : whitepaperChapters[activePaperTab].content}
                </p>
              </div>

              {/* Technical Specifications specs bar */}
              <div className="p-4 rounded-sm bg-luxury-gray/20 border border-white/5 grid grid-cols-2 gap-4 text-xs">
                <div>
                  <span className="text-gray-500 block uppercase font-mono text-[9px] tracking-wider">Ecosystem Medium</span>
                  <span className="text-white font-medium">Utility Ledger (POL)</span>
                </div>
                <div>
                  <span className="text-gray-500 block uppercase font-mono text-[9px] tracking-wider">Consensus Engine</span>
                  <span className="text-white font-medium">Polygon PoS (EVM)</span>
                </div>
                <div>
                  <span className="text-gray-500 block uppercase font-mono text-[9px] tracking-wider">Audit Security status</span>
                  <span className="text-emerald-400 font-medium">100% Compiler Verified</span>
                </div>
                <div>
                  <span className="text-gray-500 block uppercase font-mono text-[9px] tracking-wider">Multi-Sig Holders</span>
                  <span className="text-white font-medium">3 of 5 Keys Escrowed</span>
                </div>
              </div>

            </div>

            {/* Bottom Row action */}
            <div className="border-t border-white/5 pt-4 mt-8 flex flex-col gap-3">
              <div className="text-[10px] text-gray-500 leading-relaxed text-center">
                This document serves as an technical overview of ecosystem utility parameters. It is intended solely for general informational compliance.
              </div>
              <button
                onClick={() => setWhitepaperOpen(false)}
                className="w-full py-3 rounded-sm bg-gold-premium hover:bg-gold-light text-luxury-black font-bold text-xs uppercase tracking-wider transition-all duration-300"
              >
                {isAr ? "إغلاق القارئ" : "Close Document Reader"}
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}

import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { translations } from '../translations';

const Hero: React.FC = () => {
  const { language } = useLanguage();
  const t = translations[language];

  return (
    <div className="relative bg-pr-blue overflow-hidden">
      <img
        src="/evs-logo-hero-left.png"
        alt=""
        aria-hidden
        className="absolute left-0 top-1/2 -translate-y-1/2 h-96 md:h-[32rem] w-auto max-w-[90%] object-contain object-left opacity-25 pointer-events-none z-0"
        style={{ mixBlendMode: 'lighten' }}
      />
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 md:pt-6 pb-12 md:pb-16 flex flex-col items-center text-center">
        <div className="inline-block px-4 py-1 bg-pr-red text-white text-sm font-bold uppercase tracking-widest rounded mb-6">
          {t.hero.badge}
        </div>
        <h2 className="text-5xl md:text-7xl font-bold text-white font-marker mb-4 drop-shadow-2xl">
          {t.hero.title}
        </h2>
        <p className="text-xl md:text-2xl text-slate-100 max-w-2xl mb-10 leading-relaxed font-light">
          {t.hero.subtitle} <br className="hidden md:block"/>
          <span className="font-semibold text-white">"{t.brand.slogan}"</span>
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <a 
            href="#catering" 
            className="inline-flex items-center justify-center min-h-[48px] px-8 py-4 bg-pr-red text-white font-bold rounded-full hover:bg-red-600 transition-all transform hover:scale-105 active:scale-100 shadow-xl text-center touch-manipulation"
          >
            {t.hero.ctaCatering}
          </a>
          <a 
            href="#menu" 
            className="inline-flex items-center justify-center min-h-[48px] px-8 py-4 bg-white text-pr-blue font-bold rounded-full hover:bg-slate-100 transition-all transform hover:scale-105 active:scale-100 shadow-xl text-center touch-manipulation"
          >
            {t.hero.ctaMenu}
          </a>
        </div>
      </div>

      {/* Decorative PR Star/Flag Motif */}
      <div className="absolute bottom-0 right-0 w-20 h-20 md:w-32 md:h-32 opacity-20 pointer-events-none">
        <svg viewBox="0 0 100 100" fill="white">
          <path d="M50 0 L63 35 L100 35 L70 60 L82 100 L50 75 L18 100 L30 60 L0 35 L37 35 Z" />
        </svg>
      </div>
    </div>
  );
};

export default Hero;

import React, { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { translations } from '../translations';

const Header: React.FC = () => {
  const { language, setLanguage } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);
  const t = translations[language];
  const navLinks = [
    { href: '#menu', label: t.nav.menu },
    { href: '#catering', label: t.nav.catering },
    { href: '#about', label: t.nav.about },
  ];

  const closeMobile = () => setMobileOpen(false);

  return (
    <header className="sticky top-0 z-50 bg-cream shadow-md border-b-4 border-pr-red">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-3 md:py-2">
          <a href="#" className="flex items-center min-w-0" aria-label="Ev's Empanadas home">
            <img
              src="/evs-logo.png"
              alt="Ev's Empanadas"
              className="h-14 md:h-16 w-auto object-contain mr-3 flex-shrink-0"
            />
            <div>
              <h1 className="text-2xl font-bold text-pr-blue uppercase tracking-tighter">
                <span className="font-marker text-pr-red">Ev's</span> Empanadas
              </h1>
              <p className="text-xs italic text-pr-red font-semibold -mt-1">{t.brand.slogan}</p>
              <p className="text-[10px] text-slate-500 uppercase tracking-wider -mt-0.5">{t.brand.tagline}</p>
            </div>
          </a>
          <nav className="hidden md:flex items-center gap-6">
            <div className="flex items-center border border-slate-300 rounded-lg p-0.5 bg-slate-100">
              <button
                type="button"
                onClick={() => setLanguage('en')}
                className={`px-3 py-1.5 text-sm font-bold rounded-md transition-colors ${language === 'en' ? 'bg-pr-blue text-white' : 'text-slate-600 hover:text-pr-blue'}`}
                aria-pressed={language === 'en'}
                aria-label="English"
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLanguage('es')}
                className={`px-3 py-1.5 text-sm font-bold rounded-md transition-colors ${language === 'es' ? 'bg-pr-blue text-white' : 'text-slate-600 hover:text-pr-blue'}`}
                aria-pressed={language === 'es'}
                aria-label="Español"
              >
                ES
              </button>
            </div>
            {navLinks.map(({ href, label }) => (
              <a key={href} href={href} className="text-slate-700 hover:text-pr-red font-semibold transition-colors">
                {label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-2 md:hidden">
            <div className="flex items-center border border-slate-300 rounded-lg p-0.5 bg-slate-100">
              <button
                type="button"
                onClick={() => setLanguage('en')}
                className={`px-2 py-1 text-xs font-bold rounded ${language === 'en' ? 'bg-pr-blue text-white' : 'text-slate-600'}`}
                aria-label="English"
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLanguage('es')}
                className={`px-2 py-1 text-xs font-bold rounded ${language === 'es' ? 'bg-pr-blue text-white' : 'text-slate-600'}`}
                aria-label="Español"
              >
                ES
              </button>
            </div>
            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="text-pr-blue focus:outline-none p-3 min-w-[44px] min-h-[44px] flex items-center justify-center -mr-1"
              aria-expanded={mobileOpen}
              aria-label="Toggle menu"
            >
              {mobileOpen ? (
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>
        {mobileOpen && (
          <nav className="md:hidden py-4 border-t border-slate-200 bg-cream">
            <ul className="space-y-2">
              {navLinks.map(({ href, label }) => (
                <li key={href}>
                  <a
                    href={href}
                    onClick={closeMobile}
                    className="block py-3 min-h-[44px] flex items-center text-slate-700 hover:text-pr-red font-semibold transition-colors"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;

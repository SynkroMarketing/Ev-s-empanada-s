import React, { useState } from 'react';
import { BRAND } from '../constants';

const navLinks = [
  { href: '#menu', label: 'Menu' },
  { href: '#catering', label: 'Catering' },
  { href: '#about', label: 'Our Story' },
];

const Header: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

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
              <p className="text-xs italic text-pr-red font-semibold -mt-1">{BRAND.slogan}</p>
            </div>
          </a>
          <nav className="hidden md:flex items-center space-x-8">
            {navLinks.map(({ href, label }) => (
              <a key={href} href={href} className="text-slate-700 hover:text-pr-red font-semibold transition-colors">
                {label}
              </a>
            ))}
          </nav>
          <div className="md:hidden">
            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="text-pr-blue focus:outline-none p-2"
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
                    className="block py-2 text-slate-700 hover:text-pr-red font-semibold transition-colors"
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

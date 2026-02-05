import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { MENU_ITEMS } from '../constants';
import { translations } from '../translations';

const Menu: React.FC = () => {
  const { language } = useLanguage();
  const t = translations[language];

  return (
    <section id="menu" className="pt-10 pb-20 bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-pr-blue mb-2 font-marker uppercase">{t.menu.title}</h2>
          <div className="w-24 h-1 bg-pr-red mx-auto rounded-full animate-sizzle origin-center"></div>
          <p className="mt-4 text-slate-600 max-w-xl mx-auto">
            {t.menu.subtitle}
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {MENU_ITEMS.map((item) => {
            const itemT = t.menu.items[item.id as keyof typeof t.menu.items];
            const name = itemT?.name ?? item.id;
            const description = itemT?.description ?? '';
            return (
              <div key={item.id} className="group flex flex-col bg-slate-50 rounded-2xl overflow-hidden shadow-lg border border-slate-200 transition-transform hover:-translate-y-2">
                <div className="h-64 overflow-visible relative">
                  <img 
                    src={item.image} 
                    alt={name} 
                    className="w-full h-full object-cover transition-transform group-hover:scale-110 duration-500"
                    style={item.imagePosition ? { objectPosition: item.imagePosition } : undefined}
                  />
                  <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
                    <div className="steam-wisp" />
                    <div className="steam-wisp" />
                    <div className="steam-wisp" />
                    <div className="steam-wisp" />
                    <div className="steam-wisp" />
                  </div>
                  <div className="absolute top-4 right-4 bg-pr-red text-white px-4 py-2 rounded-full font-bold shadow-md">
                    ${item.price.toFixed(2)}
                  </div>
                </div>
                <div className="p-8">
                  <h3 className="text-2xl font-bold text-pr-blue mb-3">{name}</h3>
                  <p className="text-slate-600 mb-6 leading-relaxed">
                    {description}
                  </p>
                  <div className="flex items-center text-pr-red font-semibold text-sm uppercase tracking-wider">
                    <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    {t.menu.recipeBadge}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Menu;

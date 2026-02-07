import React, { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { MENU_ITEMS, NUTRITION_FACTS } from '../constants';
import { translations } from '../translations';
import type { NutritionFacts as NutritionFactsType } from '../types';

const formatVal = (v: number | null, tbd: string): string =>
  v !== null ? String(v) : tbd;

const NutritionFactsChart: React.FC<{
  facts: NutritionFactsType;
  itemName: string;
  lang: 'en' | 'es';
}> = ({ facts, itemName, lang }) => {
  const t = translations[lang].menu;
  return (
    <div className="flex flex-col h-full text-left p-6">
      <h3 className="text-pr-blue font-bold text-lg border-b-4 border-pr-blue pb-1 mb-3">
        {t.nutritionFacts}
      </h3>
      <p className="text-sm font-bold text-slate-800 mb-4">{itemName}</p>
      <div className="text-sm space-y-1.5 mb-4">
        <div className="flex justify-between border-b border-slate-400">
          <span>{t.servingSize}</span>
          <span className="font-medium">{facts.servingSize}</span>
        </div>
        <div className="flex justify-between border-b border-slate-400">
          <span>{t.servingsPerContainer}</span>
          <span className="font-medium">{facts.servingsPerItem}</span>
        </div>
      </div>
      <div className="border-b-4 border-slate-800 mb-2">
        <div className="flex justify-between items-baseline">
          <span className="font-bold">{t.calories}</span>
          <span className="font-bold text-lg">{formatVal(facts.calories, t.tbd)}</span>
        </div>
      </div>
      <div className="text-sm space-y-0.5">
        {[
          [t.totalFat, facts.totalFatG, 'g'],
          [t.saturatedFat, facts.saturatedFatG, 'g'],
          [t.transFat, facts.transFatG, 'g'],
          [t.cholesterol, facts.cholesterolMg, 'mg'],
          [t.sodium, facts.sodiumMg, 'mg'],
          [t.totalCarb, facts.totalCarbG, 'g'],
          [t.dietaryFiber, facts.dietaryFiberG, 'g'],
          [t.totalSugars, facts.totalSugarsG, 'g'],
          [t.protein, facts.proteinG, 'g'],
        ].map(([label, val, unit]) => (
          <div key={String(label)} className="flex justify-between border-b border-slate-300">
            <span>{label}</span>
            <span>
              {formatVal(val, t.tbd)}
              {val !== null ? unit : ''}
            </span>
          </div>
        ))}
      </div>
      <p className="text-xs text-slate-500 mt-4">{t.flipBack}</p>
    </div>
  );
};

const Menu: React.FC = () => {
  const { language } = useLanguage();
  const t = translations[language];
  const [flippedId, setFlippedId] = useState<string | null>(null);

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
            const nutrition = NUTRITION_FACTS[item.id];
            const isFlipped = flippedId === item.id;

            const handleFlip = () => setFlippedId((id) => (id === item.id ? null : item.id));

            return (
              <div
                key={item.id}
                className={`menu-flip-card group ${isFlipped ? 'flipped' : ''}`}
              >
                <div className="menu-flip-inner">
                  {/* Front: image + description */}
                  <div
                    className="menu-flip-front flex flex-col bg-slate-50 cursor-pointer rounded-2xl border border-slate-200"
                    onClick={handleFlip}
                    onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && handleFlip()}
                    role="button"
                    tabIndex={0}
                    aria-label={t.menu.viewNutrition}
                  >
                    <div className="h-64 overflow-visible relative flex-shrink-0">
                      <img
                        src={item.image}
                        alt={name}
                        className="w-full h-full object-cover transition-transform group-hover:scale-110 duration-500"
                        style={item.imagePosition ? { objectPosition: item.imagePosition } : undefined}
                        draggable={false}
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

                  {/* Back: nutrition facts */}
                  <div
                    className="menu-flip-back cursor-pointer"
                    onClick={handleFlip}
                    onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && handleFlip()}
                    role="button"
                    tabIndex={0}
                    aria-label={t.menu.flipBack}
                  >
                    {nutrition && (
                      <NutritionFactsChart
                        facts={nutrition}
                        itemName={name}
                        lang={language}
                      />
                    )}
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

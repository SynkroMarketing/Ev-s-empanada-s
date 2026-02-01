
import React from 'react';
import { BRAND } from '../constants';

const About: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center gap-16">
          <div className="flex-1 relative">
            <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl border-8 border-white transform -rotate-2">
              <img 
                src="https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=1200" 
                alt="Cooking Empanadas" 
                className="w-full h-auto"
              />
            </div>
            {/* PR Flag Decoration */}
            <div className="absolute -bottom-6 -left-6 w-32 h-20 bg-pr-red rounded-lg -z-0 opacity-20"></div>
            <div className="absolute -top-6 -right-6 w-20 h-32 bg-pr-blue rounded-lg -z-0 opacity-20"></div>
          </div>
          
          <div className="flex-1">
            <h2 className="text-4xl font-bold text-pr-blue mb-6 font-marker">The Secret is the Love</h2>
            <p className="text-lg text-slate-700 leading-relaxed mb-6">
              Every morning at Ev's Empanadas, we start with the same ritual: grinding the peppers, peeling the garlic, and hand-chopping the culantro for our sofrito.
            </p>
            <p className="text-lg text-slate-700 leading-relaxed mb-8">
              Ev grew up watching her <span className="text-pr-red font-bold underline decoration-wavy underline-offset-4">Abuela</span> turn simple ingredients into gold. We decided to bring that same magic to the streets. We don't do fusion. We don't do trendy. We do authenticity.
            </p>
            
            <div className="grid grid-cols-2 gap-8">
              <div>
                <div className="text-4xl font-bold text-pr-red font-marker mb-1">100%</div>
                <p className="text-sm font-bold text-pr-blue uppercase">Hand Pressed</p>
              </div>
              <div>
                <div className="text-4xl font-bold text-pr-red font-marker mb-1">Daily</div>
                <p className="text-sm font-bold text-pr-blue uppercase">Fresh Sofrito</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

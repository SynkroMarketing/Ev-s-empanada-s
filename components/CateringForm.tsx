
import React, { useState } from 'react';
import { getCateringAdvice } from '../services/geminiService';

const CateringForm: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    eventSize: 20,
    chickenCount: 25,
    beefCount: 25,
    notes: '',
  });

  const [aiAdvice, setAiAdvice] = useState<string | null>(null);
  const [loadingAdvice, setLoadingAdvice] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const fetchAdvice = async () => {
    if (formData.eventSize < 5) return;
    setLoadingAdvice(true);
    try {
      const advice = await getCateringAdvice(Number(formData.eventSize));
      setAiAdvice(advice || "Order plenty! Everyone will want seconds.");
    } catch (err) {
      console.error(err);
    } finally {
      setLoadingAdvice(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    // In a real app, this would send to a server.
  };

  if (submitted) {
    return (
      <div className="bg-white p-12 rounded-3xl shadow-2xl text-center max-w-2xl mx-auto border-4 border-pr-blue">
        <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
          <svg className="w-12 h-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="text-3xl font-bold text-pr-blue mb-4">Wepa! Request Sent!</h3>
        <p className="text-slate-600 text-lg mb-8">
          Thanks for reaching out, {formData.name.split(' ')[0]}. We've received your catering request for {formData.date}. Abuela is already checking the pantry!
        </p>
        <button 
          onClick={() => setSubmitted(false)}
          className="text-pr-red font-bold underline hover:text-red-700"
        >
          Send another request
        </button>
      </div>
    );
  }

  return (
    <section id="catering" className="py-20 bg-pr-red">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-start gap-12 bg-cream rounded-3xl overflow-hidden shadow-2xl border-2 border-pr-blue">
          {/* Form Side */}
          <div className="flex-1 pt-6 px-6 pb-0 md:pt-8 md:px-8 md:pb-0 bg-cream">
            <h2 className="text-3xl font-bold text-pr-blue mb-2 uppercase font-marker">Catering Inquiries</h2>
            <p className="text-slate-600 mb-8">Planning a party? Whether it's a birthday, wedding, or office lunch, we got you covered.</p>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-pr-blue uppercase mb-2">Full Name</label>
                  <input 
                    type="text" name="name" required value={formData.name} onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-slate-100 border-2 border-transparent focus:border-pr-blue rounded-xl outline-none transition-all"
                    placeholder="Ev Delgado"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-pr-blue uppercase mb-2">Email</label>
                  <input 
                    type="email" name="email" required value={formData.email} onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-slate-100 border-2 border-transparent focus:border-pr-blue rounded-xl outline-none transition-all"
                    placeholder="ev@evsempanadas.com"
                  />
                </div>
              </div>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-pr-blue uppercase mb-2">Phone Number</label>
                  <input 
                    type="tel" name="phone" required value={formData.phone} onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-slate-100 border-2 border-transparent focus:border-pr-blue rounded-xl outline-none transition-all"
                    placeholder="(555) 000-0000"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-pr-blue uppercase mb-2">Event Date</label>
                  <input 
                    type="date" name="date" required value={formData.date} onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-slate-100 border-2 border-transparent focus:border-pr-blue rounded-xl outline-none transition-all"
                  />
                </div>
              </div>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-pr-blue uppercase mb-2">Guest Count</label>
                  <div className="flex items-center gap-4">
                    <input 
                      type="number" name="eventSize" min="5" value={formData.eventSize} onChange={handleInputChange}
                      className="w-full px-4 py-3 bg-slate-100 border-2 border-transparent focus:border-pr-blue rounded-xl outline-none transition-all"
                    />
                    <button 
                      type="button"
                      onClick={fetchAdvice}
                      className="whitespace-nowrap bg-pr-blue text-white px-4 py-3 rounded-xl font-bold hover:bg-opacity-90 transition-all text-xs"
                    >
                      Ask Abuela
                    </button>
                  </div>
                </div>
                <div />
              </div>

              <div className="relative bg-pr-blue p-6 rounded-2xl border-2 border-dashed border-white border-opacity-30">
                <h4 className="font-bold text-white mb-4 flex items-center">
                  Estimated Quantity
                </h4>
                <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-200 uppercase mb-1">Beef Count</label>
                      <input 
                        type="number" name="beefCount" value={formData.beefCount} onChange={handleInputChange}
                        className="w-full px-4 py-3 bg-white border-2 border-slate-200 rounded-xl outline-none focus:border-pr-red"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-200 uppercase mb-1">Chicken Count</label>
                      <input 
                        type="number" name="chickenCount" value={formData.chickenCount} onChange={handleInputChange}
                        className="w-full px-4 py-3 bg-white border-2 border-slate-200 rounded-xl outline-none focus:border-pr-red"
                      />
                    </div>
                  </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-pr-blue uppercase mb-2">Special Notes</label>
                <textarea 
                  name="notes" value={formData.notes} onChange={handleInputChange} rows={3}
                  className="w-full px-4 py-3 bg-slate-100 border-2 border-transparent focus:border-pr-blue rounded-xl outline-none transition-all"
                  placeholder="Tell us about your event..."
                />
              </div>

              <button 
                type="submit"
                className="w-full py-4 -mb-12 md:-mb-16 bg-pr-red text-white font-bold rounded-xl text-lg hover:bg-red-700 transition-all shadow-lg transform hover:-translate-y-1 active:translate-y-0"
              >
                Send Catering Request
              </button>
            </form>
          </div>

          {/* AI/Sidebar Side */}
          <div className="lg:w-1/3 bg-cream border-l border-slate-200 p-6 md:p-8 flex flex-col">
            <div className="mb-8">
              <h4 className="font-bold text-pr-blue uppercase tracking-widest text-sm mb-4">Abuela's Corner</h4>
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 relative">
                <div className="absolute -top-3 left-6 px-2 bg-white text-pr-red font-bold text-xs uppercase italic">Tips from the Kitchen</div>
                {loadingAdvice ? (
                  <div className="flex items-center justify-center py-8">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-pr-red"></div>
                  </div>
                ) : (
                  <p className="text-slate-700 italic leading-relaxed text-sm">
                    {aiAdvice || "Enter your guest count and click 'Ask Abuela' for a professional recommendation on your order size! We want to make sure nobody goes home hungry."}
                  </p>
                )}
              </div>
            </div>

            <div className="mt-auto space-y-6">
              <div className="flex items-start">
                <div className="bg-pr-red bg-opacity-10 p-2 rounded-lg mr-4">
                  <svg className="w-6 h-6 text-pr-red" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <h5 className="font-bold text-pr-blue">Min. 48h Notice</h5>
                  <p className="text-xs text-slate-500">For orders larger than 50 empanadas.</p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="bg-pr-blue bg-opacity-10 p-2 rounded-lg mr-4">
                  <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <h5 className="font-bold text-pr-blue">Local Delivery</h5>
                  <p className="text-xs text-slate-500">Free delivery within 10 miles of our route.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CateringForm;

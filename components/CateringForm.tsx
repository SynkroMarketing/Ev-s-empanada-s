import React, { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { translations } from '../translations';
import { getCateringAdvice } from '../services/geminiService';

const CateringForm: React.FC = () => {
  const { language } = useLanguage();
  const t = translations[language];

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
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const formspreeFormId = process.env.NEXT_PUBLIC_FORMSPREE_FORM_ID;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const fetchAdvice = async () => {
    if (formData.eventSize < 5) return;
    setLoadingAdvice(true);
    try {
      const advice = await getCateringAdvice(Number(formData.eventSize), language);
      setAiAdvice(advice || t.catering.adviceFallback);
    } catch (err) {
      console.error(err);
    } finally {
      setLoadingAdvice(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);
    if (!formspreeFormId) {
      setSubmitError(t.catering.submitError);
      return;
    }
    setSubmitting(true);
    try {
      const res = await fetch(`https://formspree.io/f/${formspreeFormId}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          _subject: `Catering request from ${formData.name}`,
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          eventDate: formData.date,
          guestCount: formData.eventSize,
          beefCount: formData.beefCount,
          chickenCount: formData.chickenCount,
          notes: formData.notes,
        }),
      });
      if (res.ok) {
        setSubmitted(true);
      } else {
        setSubmitError(t.catering.submitError);
      }
    } catch {
      setSubmitError(t.catering.submitError);
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    const firstName = formData.name.split(' ')[0] || formData.name;
    const successMsg = t.catering.successMessage.replace('{name}', firstName).replace('{date}', formData.date);
    return (
      <div className="bg-white p-6 sm:p-12 rounded-3xl shadow-2xl text-center max-w-2xl mx-auto border-4 border-pr-blue">
        <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
          <svg className="w-12 h-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="text-3xl font-bold text-pr-blue mb-4">{t.catering.successTitle}</h3>
        <p className="text-slate-600 text-lg mb-8">
          {successMsg}
        </p>
        <button 
          onClick={() => setSubmitted(false)}
          className="text-pr-red font-bold underline hover:text-red-700"
        >
          {t.catering.sendAgain}
        </button>
      </div>
    );
  }

  return (
    <section id="catering" className="py-20 bg-pr-red">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-start gap-12 bg-cream rounded-3xl overflow-hidden shadow-2xl border-2 border-pr-blue">
          <div className="flex-1 pt-6 px-6 pb-10 md:pt-8 md:px-8 md:pb-12 bg-cream">
            <h2 className="text-3xl font-bold text-pr-blue mb-2 uppercase font-marker">{t.catering.title}</h2>
            <p className="text-slate-600 mb-8">{t.catering.intro}</p>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-pr-blue uppercase mb-2">{t.catering.fullName}</label>
                  <input 
                    type="text" name="name" required value={formData.name} onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-slate-100 border-2 border-transparent focus:border-pr-blue rounded-xl outline-none transition-all"
                    placeholder="Ev Delgado"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-pr-blue uppercase mb-2">{t.catering.email}</label>
                  <input 
                    type="email" name="email" required value={formData.email} onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-slate-100 border-2 border-transparent focus:border-pr-blue rounded-xl outline-none transition-all"
                    placeholder="ev@evsempanadas.com"
                  />
                </div>
              </div>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-pr-blue uppercase mb-2">{t.catering.phone}</label>
                  <input 
                    type="tel" name="phone" required value={formData.phone} onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-slate-100 border-2 border-transparent focus:border-pr-blue rounded-xl outline-none transition-all"
                    placeholder="(555) 000-0000"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-pr-blue uppercase mb-2">{t.catering.eventDate}</label>
                  <input 
                    type="date" name="date" required value={formData.date} onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-slate-100 border-2 border-transparent focus:border-pr-blue rounded-xl outline-none transition-all"
                  />
                </div>
              </div>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-pr-blue uppercase mb-2">{t.catering.guestCount}</label>
                  <div className="flex items-center gap-4">
                    <input 
                      type="number" name="eventSize" min="5" value={formData.eventSize} onChange={handleInputChange}
                      className="w-full px-4 py-3 bg-slate-100 border-2 border-transparent focus:border-pr-blue rounded-xl outline-none transition-all"
                    />
                    <button 
                      type="button"
                      onClick={fetchAdvice}
                      className="whitespace-nowrap bg-pr-blue text-white px-4 py-3 min-h-[44px] rounded-xl font-bold hover:bg-opacity-90 transition-all text-xs touch-manipulation"
                    >
                      {t.catering.askAbuela}
                    </button>
                  </div>
                </div>
                <div className="flex items-end pb-3">
                  <span className="text-slate-700 text-sm font-medium">
                    {t.catering.askAbuelaHint}
                  </span>
                </div>
              </div>

              <div className="relative bg-pr-blue p-6 rounded-2xl border-2 border-dashed border-white border-opacity-30">
                <h4 className="font-bold text-white mb-4 flex items-center">
                  {t.catering.estimatedQty}
                </h4>
                <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-200 uppercase mb-1">{t.catering.beef}</label>
                      <input 
                        type="number" name="beefCount" value={formData.beefCount} onChange={handleInputChange}
                        className="w-full px-4 py-3 bg-white border-2 border-slate-200 rounded-xl outline-none focus:border-pr-red"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-200 uppercase mb-1">{t.catering.chicken}</label>
                      <input 
                        type="number" name="chickenCount" value={formData.chickenCount} onChange={handleInputChange}
                        className="w-full px-4 py-3 bg-white border-2 border-slate-200 rounded-xl outline-none focus:border-pr-red"
                      />
                    </div>
                  </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-pr-blue uppercase mb-2">{t.catering.specialNotes}</label>
                <textarea 
                  name="notes" value={formData.notes} onChange={handleInputChange} rows={3}
                  className="w-full px-4 py-3 bg-slate-100 border-2 border-transparent focus:border-pr-blue rounded-xl outline-none transition-all"
                  placeholder={t.catering.notesPlaceholder}
                />
              </div>

              {submitError && (
                <p className="text-pr-red text-sm font-medium mt-2" role="alert">
                  {submitError}
                </p>
              )}
              <button 
                type="submit"
                disabled={submitting}
                className="w-full py-4 mt-2 mb-2 bg-pr-red text-white font-bold rounded-xl text-lg hover:bg-red-700 transition-all shadow-lg transform hover:-translate-y-1 active:translate-y-0 disabled:opacity-70 disabled:pointer-events-none disabled:transform-none"
              >
                {submitting ? t.catering.submitSending : t.catering.submit}
              </button>
            </form>
          </div>

          <div className="lg:w-1/3 bg-cream border-l border-slate-200 p-6 md:p-8 flex flex-col">
            <div className="mb-8">
              <h4 className="font-bold text-pr-blue uppercase tracking-widest text-sm mb-4">{t.catering.sidebarTitle}</h4>
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 relative">
                <div className="absolute -top-3 left-6 px-2 bg-white text-pr-red font-bold text-xs uppercase italic">{t.catering.sidebarLabel}</div>
                {loadingAdvice ? (
                  <div className="flex flex-col items-center justify-center py-8 gap-2">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-pr-red"></div>
                    <span className="text-slate-500 text-xs">{t.catering.abuelaThinking}</span>
                  </div>
                ) : (
                  <>
                    {aiAdvice && (
                      <p className="text-pr-blue font-semibold text-xs uppercase tracking-wide mb-2">{t.catering.abuelaSays}</p>
                    )}
                    <p className="text-slate-700 leading-relaxed text-sm">
                      {aiAdvice || t.catering.sidebarDefault}
                    </p>
                  </>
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
                  <h5 className="font-bold text-pr-blue">{t.catering.minNotice}</h5>
                  <p className="text-xs text-slate-500">{t.catering.minNoticeDesc}</p>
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
                  <h5 className="font-bold text-pr-blue">{t.catering.localDelivery}</h5>
                  <p className="text-xs text-slate-500">{t.catering.localDeliveryDesc}</p>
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

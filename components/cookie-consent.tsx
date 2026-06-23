'use client';

import { useState, useEffect } from 'react';
import { Cookie, X } from 'lucide-react';
import { useLanguage } from '@/context/language-context';

export default function CookieConsent() {
  const [visible, setVisible] = useState(false);
  const [accepted, setAccepted] = useState(false);
  const { t } = useLanguage();

  useEffect(() => {
    const consent = localStorage.getItem('cookie-consent');
    if (!consent) {
      setTimeout(() => setVisible(true), 1000);
    }
  }, []);

  const accept = () => {
    localStorage.setItem('cookie-consent', 'true');
    setAccepted(true);
    setTimeout(() => setVisible(false), 300);
  };

  const reject = () => {
    localStorage.setItem('cookie-consent', 'false');
    setVisible(false);
  };

  if (!visible || accepted) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 p-4 animate-slide-up">
      <div className="max-w-3xl mx-auto bg-[rgba(8,18,35,0.98)] backdrop-blur-xl border border-[rgba(0,163,224,0.25)] rounded-2xl p-4 md:p-6 shadow-[0_25px_50px_rgba(0,0,0,0.5)]">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#0066cc] to-[#00a3e0] flex items-center justify-center flex-shrink-0">
            <Cookie className="w-6 h-6 text-white" />
          </div>
          <div className="flex-1">
            <h3 className="text-white font-bold mb-1">{t.cookieConsent.title}</h3>
            <p className="text-gray-400 text-sm leading-relaxed">{t.cookieConsent.desc}</p>
          </div>
          <button onClick={reject} className="text-gray-500 hover:text-white transition-colors p-1">
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="flex flex-wrap gap-3 mt-4 ml-0 md:ml-16">
          <button onClick={reject} className="px-4 py-2 rounded-lg border border-white/20 text-gray-300 text-sm font-medium hover:bg-white/5 transition-colors">{t.cookieConsent.reject}</button>
          <button className="px-4 py-2 rounded-lg bg-white/10 text-gray-300 text-sm font-medium hover:bg-white/20 transition-colors">{t.cookieConsent.customize}</button>
          <button onClick={accept} className="btn-primary px-6 py-2 rounded-lg text-white text-sm font-semibold">{t.cookieConsent.accept}</button>
        </div>
      </div>
    </div>
  );
}

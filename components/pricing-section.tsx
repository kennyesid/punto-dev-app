'use client';

import { useEffect, useRef, useState } from 'react';
import { Check, ArrowRight, Sparkles } from 'lucide-react';
import { useLanguage } from '@/context/language-context';

const EXTERNAL = 'https://www.google.com';

const plans = [
  {
    color: '#00a3e0',
    popular: false,
  },
  {
    color: '#00c8a0',
    popular: true,
  },
  {
    color: '#0066cc',
    popular: false,
  },
];

export default function PricingSection() {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const { t } = useLanguage();

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) setVisible(true); }, { threshold: 0.1 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="pricing" ref={ref} className="relative py-24 bg-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`text-center mb-16 transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <p className="text-[#00a3e0] text-xs font-semibold uppercase tracking-[0.2em] mb-4">{t.pricing.badge}</p>
          <h2 className="text-4xl sm:text-5xl font-black text-white mb-5">{t.pricing.title} <span className="gradient-text">{t.pricing.titleAccent}</span></h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">{t.pricing.description}</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {plans.map((plan, i) => {
            const trans = t.pricing.plans[i];
            return (
              <div key={trans.name} className={`relative feature-card rounded-2xl p-6 lg:p-8 transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'} ${plan.popular ? 'border-[#00c8a0]' : ''}`} style={{ transitionDelay: `${i * 150}ms` }}>
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-[#00a3e0] to-[#00c8a0] text-white text-xs font-semibold flex items-center gap-1">
                    <Sparkles className="w-3 h-3" /> {t.pricing.popular}
                  </div>
                )}
                <div className="mb-6">
                  <h3 className="text-white font-bold text-xl mb-1">{trans.name}</h3>
                  <p className="text-gray-400 text-sm">{trans.desc}</p>
                </div>
                <div className="mb-6">
                  <span className="text-4xl font-black text-white">{trans.price}</span>
                  <span className="text-gray-400 ml-1">{trans.period}</span>
                </div>
                <ul className="space-y-3 mb-8">
                  {trans.features.map((f: string) => (
                    <li key={f} className="flex items-center gap-3 text-gray-300 text-sm">
                      <div className="w-5 h-5 rounded-full flex items-center justify-center" style={{ backgroundColor: `${plan.color}18` }}>
                        <Check className="w-3 h-3" style={{ color: plan.color }} />
                      </div>
                      {f}
                    </li>
                  ))}
                </ul>
                <a href={EXTERNAL} target="_blank" rel="noreferrer" className={`w-full flex items-center justify-center gap-2 py-3 rounded-xl font-semibold text-white transition-all ${plan.popular ? 'btn-primary' : 'btn-outline'}`}>
                  {t.pricing.getStarted} <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

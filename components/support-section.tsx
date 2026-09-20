'use client';

import { useEffect, useRef, useState } from 'react';
import { BookOpen, CircleHelp as HelpCircle, FileText, ChevronDown, ExternalLink } from 'lucide-react';
import { useLanguage } from '@/context/language-context';
import Button from '@/components/button';

const EXTERNAL = 'https://www.google.com';

const resourceCards = [
  { icon: BookOpen, colorClass: 'text-[#00a3e0]', bgClass: 'bg-[rgba(0,102,204,0.15)]', hoverBgClass: 'group-hover:bg-[rgba(0,102,204,0.3)]' },
  { icon: HelpCircle, colorClass: 'text-[#00c8a0]', bgClass: 'bg-[rgba(0,200,160,0.1)]', hoverBgClass: 'group-hover:bg-[rgba(0,200,160,0.25)]' },
  { icon: FileText, colorClass: 'text-[#4da6ff]', bgClass: 'bg-[rgba(0,163,224,0.15)]', hoverBgClass: 'group-hover:bg-[rgba(0,163,224,0.3)]' },
];

const changelog = [
  { version: '2.5.0', date: 'Jun 2025' },
  { version: '2.4.0', date: 'May 2025' },
  { version: '2.3.0', date: 'Apr 2025' },
];

export default function SupportSection() {
  const [visible, setVisible] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const ref = useRef<HTMLDivElement>(null);
  const { t } = useLanguage();

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) setVisible(true); }, { threshold: 0.1 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="support" ref={ref} className="relative py-24 bg-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`text-center mb-16 transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <p className="text-[#00a3e0] text-xs font-semibold uppercase tracking-[0.2em] mb-4">{t.support.badge}</p>
          <h2 className="text-4xl sm:text-5xl font-black text-white mb-5">{t.support.title} <span className="gradient-text">{t.support.titleAccent}</span></h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">{t.support.description}</p>
        </div>

        {/* Resource Cards */}
        <div className={`grid md:grid-cols-3 gap-6 mb-16 transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          {resourceCards.map(({ icon: Icon, colorClass, bgClass, hoverBgClass }, i) => {
            const trans = t.support.cards[i];
            return (
              <a key={trans.title} href={EXTERNAL} target="_blank" rel="noreferrer" className="feature-card rounded-2xl p-6 group">
                <div className={`w-12 h-12 rounded-xl ${bgClass} flex items-center justify-center mb-4 ${hoverBgClass} transition-colors`}>
                  <Icon className={`w-6 h-6 ${colorClass}`} />
                </div>
                <h3 className={`text-white font-bold text-lg mb-2 group-hover:${colorClass} transition-colors`}>{trans.title}</h3>
                <p className="text-gray-400 text-sm mb-4">{trans.desc}</p>
                <span className={`${colorClass} text-sm flex items-center gap-1`}>{trans.link} <ExternalLink className="w-3.5 h-3.5" /></span>
              </a>
            );
          })}
        </div>

        {/* FAQ Accordion */}
        <div className={`max-w-3xl mx-auto mb-16 transition-all duration-700 delay-300 ${visible ? 'opacity-100' : 'opacity-0'}`}>
          <h3 className="text-white font-bold text-xl mb-6 text-center">{t.support.faqTitle}</h3>
          <div className="space-y-3">
            {t.support.faqs.map((faq, i) => (
              <div key={i} className="card-glass rounded-xl overflow-hidden">
                <Button variant="ghost" onClick={() => setOpenFaq(openFaq === i ? null : i)} className="w-full justify-between p-4 text-left">
                  <span className="text-white font-medium">{faq.q}</span>
                  <ChevronDown className={`w-5 h-5 text-gray-400 transition-transform ${openFaq === i ? 'rotate-180' : ''}`} />
                </Button>
                {openFaq === i && <div className="px-4 pb-4 text-gray-400 text-sm">{faq.a}</div>}
              </div>
            ))}
          </div>
        </div>

        {/* Changelog */}
        <div className={`transition-all duration-700 delay-500 ${visible ? 'opacity-100' : 'opacity-0'}`}>
          <h3 className="text-white font-bold text-xl mb-6 text-center">{t.support.changelogTitle}</h3>
          <div className="grid md:grid-cols-3 gap-4">
            {changelog.map((log, i) => {
              const trans = t.support.changelog[i];
              return (
                <div key={i} className="card-glass rounded-xl p-5">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-[#00a3e0] font-bold text-lg">{log.version}</span>
                    <span className="text-gray-500 text-xs">{log.date}</span>
                  </div>
                  <ul className="space-y-2">
                    {trans.changes.map((c, j) => (
                      <li key={j} className="text-gray-400 text-sm flex items-start gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-[#00c8a0] mt-1.5 flex-shrink-0" />
                        {c}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

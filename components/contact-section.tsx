'use client';

import { useEffect, useRef, useState } from 'react';
import { Mail, MapPin, Phone, Send } from 'lucide-react';
import { useLanguage } from '@/context/language-context';

const EXTERNAL = 'https://www.google.com';

export default function ContactSection() {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const { t } = useLanguage();

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) setVisible(true); }, { threshold: 0.1 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="contact" ref={ref} className="relative py-24 bg-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Info */}
          <div className={`transition-all duration-700 ${visible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
            <p className="text-[#00a3e0] text-xs font-semibold uppercase tracking-[0.2em] mb-4">{t.contact.badge}</p>
            <h2 className="text-4xl sm:text-5xl font-black text-white mb-5">{t.contact.title} <span className="gradient-text">{t.contact.titleAccent}</span></h2>
            <p className="text-gray-400 text-lg mb-8">{t.contact.description}</p>

            <div className="space-y-6">
              <a href={EXTERNAL} target="_blank" rel="noreferrer" className="flex items-center gap-4 p-4 card-glass rounded-xl group">
                <div className="w-12 h-12 rounded-xl bg-[rgba(0,102,204,0.15)] flex items-center justify-center group-hover:bg-[rgba(0,102,204,0.3)] transition-colors">
                  <Mail className="w-5 h-5 text-[#00a3e0]" />
                </div>
                <div>
                  <div className="text-gray-400 text-sm">{t.contact.cards.email}</div>
                  <div className="text-white font-medium">contact@pdev.dev</div>
                </div>
              </a>
              <a href={EXTERNAL} target="_blank" rel="noreferrer" className="flex items-center gap-4 p-4 card-glass rounded-xl group">
                <div className="w-12 h-12 rounded-xl bg-[rgba(0,200,160,0.1)] flex items-center justify-center group-hover:bg-[rgba(0,200,160,0.25)] transition-colors">
                  <Phone className="w-5 h-5 text-[#00c8a0]" />
                </div>
                <div>
                  <div className="text-gray-400 text-sm">{t.contact.cards.call}</div>
                  <div className="text-white font-medium">+1 (555) 123-4567</div>
                </div>
              </a>
              <div className="flex items-center gap-4 p-4 card-glass rounded-xl">
                <div className="w-12 h-12 rounded-xl bg-[rgba(0,163,224,0.15)] flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-[#4da6ff]" />
                </div>
                <div>
                  <div className="text-gray-400 text-sm">{t.contact.cards.location}</div>
                  <div className="text-white font-medium">La Paz, Bolivia</div>
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className={`transition-all duration-700 delay-200 ${visible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-y-10'}`}>
            <form className="card-glass rounded-2xl p-6 lg:p-8 space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-gray-400 text-sm mb-2">{t.contact.form.name}</label>
                  <input type="text" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:border-[#00a3e0] focus:outline-none transition-colors" placeholder={t.contact.form.namePlaceholder} />
                </div>
                <div>
                  <label className="block text-gray-400 text-sm mb-2">{t.contact.form.email}</label>
                  <input type="email" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:border-[#00a3e0] focus:outline-none transition-colors" placeholder={t.contact.form.emailPlaceholder} />
                </div>
              </div>
              <div>
                <label className="block text-gray-400 text-sm mb-2">{t.contact.form.subject}</label>
                <input type="text" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:border-[#00a3e0] focus:outline-none transition-colors" placeholder={t.contact.form.subjectPlaceholder} />
              </div>
              <div>
                <label className="block text-gray-400 text-sm mb-2">{t.contact.form.message}</label>
                <textarea rows={4} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:border-[#00a3e0] focus:outline-none transition-colors resize-none" placeholder={t.contact.form.messagePlaceholder} />
              </div>
              <button type="submit" className="w-full btn-primary flex items-center justify-center gap-2 text-white font-semibold py-3.5 rounded-xl">
                {t.contact.form.send} <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

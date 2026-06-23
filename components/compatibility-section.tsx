'use client';

import { useEffect, useRef, useState } from 'react';
import { Globe, Monitor, Smartphone, Apple, Terminal } from 'lucide-react';
import { useLanguage } from '@/context/language-context';

const platforms = [
  { icon: Globe, color: '#00a3e0', tags: ['React', 'Next.js'] },
  { icon: Apple, color: '#00c8a0', tags: ['Swift', 'RN'] },
  { icon: Smartphone, color: '#4da6ff', tags: ['Kotlin', 'RN'] },
  { icon: Monitor, color: '#0066cc', tags: ['WPF', '.NET'] },
  { icon: Apple, color: '#00c8a0', tags: ['Electron'] },
  { icon: Terminal, color: '#00a3e0', tags: ['.NET Core'] },
];

const techs = ['React', 'Next.js', '.NET Core', 'Spring Boot', 'Node.js', 'Angular', 'Docker', 'Azure', 'SQL Server', 'PostgreSQL', 'MongoDB', 'Redis'];

export default function CompatibilitySection() {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const { t } = useLanguage();

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) setVisible(true); }, { threshold: 0.15 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="compatibility" ref={ref} className="relative py-24 overflow-hidden bg-transparent">
      <div className="absolute inset-0 grid-bg opacity-50" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`text-center mb-16 transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <p className="text-[#00a3e0] text-xs font-semibold uppercase tracking-[0.2em] mb-4">{t.compatibility.badge}</p>
          <h2 className="text-4xl sm:text-5xl font-black text-white mb-5">{t.compatibility.title} <span className="gradient-text">{t.compatibility.titleAccent}</span></h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">{t.compatibility.description}</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-16">
          {platforms.map(({ icon: Icon, color, tags }, i) => {
            const trans = t.compatibility.platforms[i];
            return (
              <div key={trans.title} className={`feature-card rounded-2xl p-5 text-center transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} style={{ transitionDelay: `${i * 80}ms` }}>
                <div className="w-12 h-12 rounded-xl mx-auto mb-4 flex items-center justify-center" style={{ backgroundColor: `${color}18` }}>
                  <Icon className="w-6 h-6" style={{ color }} />
                </div>
                <h3 className="text-white font-bold text-sm mb-1">{trans.title}</h3>
                <p className="text-gray-500 text-xs mb-3 hidden md:block">{trans.desc}</p>
                <div className="flex flex-wrap gap-1 justify-center">
                  {tags.map((t) => <span key={t} className="text-[10px] px-2 py-0.5 rounded-full border border-white/10 text-gray-400">{t}</span>)}
                </div>
              </div>
            );
          })}
        </div>

        <div className={`transition-all duration-700 delay-500 ${visible ? 'opacity-100' : 'opacity-0'}`}>
          <p className="text-center text-gray-500 text-xs uppercase tracking-widest mb-6">{t.compatibility.techTitle}</p>
          <div className="flex flex-wrap justify-center gap-3">
            {techs.map((tech) => <span key={tech} className="px-4 py-2 rounded-full border border-white/10 text-gray-300 text-sm hover:border-[#00a3e0] hover:text-[#00a3e0] transition-colors">{tech}</span>)}
          </div>
        </div>
      </div>
    </section>
  );
}

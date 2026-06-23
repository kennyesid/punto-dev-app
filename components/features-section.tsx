'use client';

import { useEffect, useRef, useState } from 'react';
import { Zap, Shield, Cloud, Cpu, GitBranch, ChartBar as BarChart3, Clock, Users } from 'lucide-react';
import { useLanguage } from '@/context/language-context';

const features = [
  { icon: Zap, color: '#00a3e0' },
  { icon: Shield, color: '#00c8a0' },
  { icon: Cloud, color: '#4da6ff' },
  { icon: Cpu, color: '#0066cc' },
  { icon: GitBranch, color: '#00c8a0' },
  { icon: BarChart3, color: '#00a3e0' },
  { icon: Clock, color: '#4da6ff' },
  { icon: Users, color: '#00c8a0' },
];

export default function FeaturesSection() {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const { t } = useLanguage();

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) setVisible(true); }, { threshold: 0.1 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="features" ref={ref} className="relative py-24 bg-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`text-center mb-16 transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <p className="text-[#00c8a0] text-xs font-semibold uppercase tracking-[0.2em] mb-4">{t.features.badge}</p>
          <h2 className="text-4xl sm:text-5xl font-black text-white mb-5">{t.features.title} <span className="gradient-text">{t.features.titleAccent}</span></h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">{t.features.description}</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map(({ icon: Icon, color }, i) => {
            const trans = t.features.list[i];
            return (
              <div key={trans.title} className={`feature-card rounded-2xl p-6 transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} style={{ transitionDelay: `${i * 100}ms` }}>
                <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4" style={{ backgroundColor: `${color}18` }}>
                  <Icon className="w-6 h-6" style={{ color }} />
                </div>
                <h3 className="text-white font-bold text-lg mb-2">{trans.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{trans.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

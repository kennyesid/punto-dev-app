'use client';

import { useEffect, useRef, useState } from 'react';
import { Building2, Calendar } from 'lucide-react';
import { useLanguage } from '@/context/language-context';

const clients = [
  {
    name: 'Yacimientos Petrolíferos Fiscales Bolivianos',
    short: 'YPFB',
    period: 'Oct 2024 – Jun 2025',
    tech: ['Java', 'Grails', 'Laravel', 'PostgreSQL', 'Docker', 'Jenkins'],
    color: '#00a3e0',
  },
  {
    name: 'Banco Ganadero',
    short: 'BG',
    period: 'Oct 2021 – Jul 2024',
    tech: ['React', '.NET Core', 'Spring Boot', 'Node.js', 'Docker', 'Azure'],
    color: '#00c8a0',
  },
  {
    name: 'Banco Mercantil Santa Cruz',
    short: 'BMSC',
    period: 'Apr 2018 – Oct 2021',
    tech: ['.NET', 'MVC', 'Angular', 'Oracle', 'JMeter', 'ISO8583'],
    color: '#4da6ff',
  },
  {
    name: 'Banco Nacional de Bolivia',
    short: 'BNB',
    period: 'Apr 2017 – Oct 2017',
    tech: ['.NET', 'C#', 'Entity Framework', 'SQL Server', 'Power BI', 'R'],
    color: '#0066cc',
  },
  {
    name: 'Banco de Crédito - BCP',
    short: 'BCP',
    period: 'Mar 2015 – Apr 2017',
    tech: ['C#', '.NET MVC4', 'SQL Server', 'REST', 'SOAP', 'Entity Framework'],
    color: '#00c8a0',
  },
];

export default function ClientsSection() {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const { t } = useLanguage();

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) setVisible(true); }, { threshold: 0.1 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="clients" ref={ref} className="relative py-24 bg-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`text-center mb-16 transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <p className="text-[#00a3e0] text-xs font-semibold uppercase tracking-[0.2em] mb-4">{t.clients.badge}</p>
          <h2 className="text-4xl sm:text-5xl font-black text-white mb-5">{t.clients.title} <span className="gradient-text">{t.clients.titleAccent}</span></h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">{t.clients.description}</p>
        </div>

        <div className="space-y-6">
          {clients.map((client, i) => {
            const trans = t.clients.list[i];
            return (
              <div key={client.name} className={`client-card rounded-2xl p-6 md:p-8 transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} style={{ transitionDelay: `${i * 120}ms` }}>
                <div className="grid lg:grid-cols-3 gap-6 lg:gap-8">
                  {/* Client Info */}
                  <div className="lg:col-span-1">
                    <div className="flex items-start gap-4 mb-4">
                      <div className="w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0" style={{ backgroundColor: `${client.color}18` }}>
                        <Building2 className="w-7 h-7" style={{ color: client.color }} />
                      </div>
                      <div>
                        <h3 className="text-white font-bold text-lg leading-tight">{client.name}</h3>
                        <div className="flex items-center gap-2 mt-1">
                          <Calendar className="w-3.5 h-3.5 text-gray-500" />
                          <span className="text-gray-400 text-sm">{client.period}</span>
                        </div>
                      </div>
                    </div>
                    <div className="inline-flex px-3 py-1 rounded-full text-xs font-semibold" style={{ backgroundColor: `${client.color}18`, color: client.color }}>
                      {trans.role}
                    </div>
                  </div>

                  {/* Highlights */}
                  <div className="lg:col-span-1">
                    <h4 className="text-gray-500 text-xs uppercase tracking-widest mb-3">{t.clients.keyAchievements}</h4>
                    <ul className="space-y-2">
                      {trans.highlights.map((h, j) => (
                        <li key={j} className="flex items-start gap-2 text-gray-300 text-sm">
                          <div className="w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0" style={{ backgroundColor: client.color }} />
                          {h}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Tech Stack */}
                  <div className="lg:col-span-1">
                    <h4 className="text-gray-500 text-xs uppercase tracking-widest mb-3">{t.clients.technologies}</h4>
                    <div className="flex flex-wrap gap-2">
                      {client.tech.map((t) => (
                        <span key={t} className="px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-gray-300 text-xs">{t}</span>
                      ))}
                    </div>
                  </div>

                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

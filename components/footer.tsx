'use client';

import { Code as Code2, Github, Linkedin, Twitter } from 'lucide-react';
import { useLanguage } from '@/context/language-context';

const EXTERNAL = 'https://www.google.com';

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="relative bg-transparent border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 mb-12">
          {/* Brand */}
          <div className="col-span-2 md:col-span-3 lg:col-span-2">
            <a href={EXTERNAL} target="_blank" rel="noreferrer" className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-[#0066cc] to-[#00a3e0] flex items-center justify-center">
                <Code2 className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-white">P<span className="gradient-text">.dev</span></span>
            </a>
            <p className="text-gray-400 text-sm leading-relaxed mb-6 max-w-xs">{t.footer.brandDesc}</p>
            <div className="flex gap-3">
              {[Github, Linkedin, Twitter].map((Icon, i) => (
                <a key={i} href={EXTERNAL} target="_blank" rel="noreferrer" className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center text-gray-400 hover:bg-[#00a3e0] hover:text-white transition-all">
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {t.footer.links.map(({ title, items }) => (
            <div key={title}>
              <h4 className="text-white font-semibold text-sm mb-4">{title}</h4>
              <ul className="space-y-2">
                {items.map((link) => (
                  <li key={link}>
                    <a href={EXTERNAL} target="_blank" rel="noreferrer" className="text-gray-400 text-sm hover:text-[#00a3e0] transition-colors">{link}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm">{t.footer.copyright}</p>
          <div className="flex items-center gap-6">
            {t.footer.bottom.map((item) => (
              <a key={item} href={EXTERNAL} target="_blank" rel="noreferrer" className="text-gray-500 text-sm hover:text-gray-300 transition-colors">{item}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

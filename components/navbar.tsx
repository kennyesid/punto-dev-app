'use client';

import { useState, useEffect } from 'react';
import { ChevronDown, Menu, X, Code as Code2, Globe, Monitor, Smartphone, BookOpen, CircleHelp as HelpCircle, MessageSquare } from 'lucide-react';
import { useLanguage } from '@/context/language-context';

const EXTERNAL = 'https://www.google.com';

const productMenu = [
  { icon: Globe },
  { icon: Monitor },
  { icon: Smartphone },
];

const resourceMenu = [
  { icon: BookOpen },
  { icon: HelpCircle },
  { icon: MessageSquare },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdown, setDropdown] = useState<string | null>(null);
  const { language, setLanguage, t } = useLanguage();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setMobileOpen(false);
  };

  const mobileMenuItems = [
    { label: t.navbar.home, id: 'hero' },
    { label: t.navbar.products, id: 'compatibility' },
    { label: t.navbar.pricing, id: 'pricing' },
    { label: t.navbar.support, id: 'support' },
    { label: t.navbar.contact, id: 'contact' },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? 'bg-[rgba(6,13,26,0.97)] backdrop-blur-xl shadow-[0_4px_30px_rgba(0,0,0,0.5)]' : 'bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          <button onClick={() => scrollTo('hero')} className="flex items-center gap-2 group">
            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-[#0066cc] to-[#00a3e0] flex items-center justify-center group-hover:shadow-[0_0_20px_rgba(0,163,224,0.5)] transition-all duration-300">
              <Code2 className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-white">P<span className="gradient-text">.dev</span></span>
          </button>

          {/* Desktop */}
          <div className="hidden lg:flex items-center gap-1">
            <button onClick={() => scrollTo('hero')} className="nav-link px-4 py-2 text-sm font-medium text-gray-300 hover:text-white transition-colors">{t.navbar.home}</button>

            <div className="relative" onMouseEnter={() => setDropdown('products')} onMouseLeave={() => setDropdown(null)}>
              <button className="nav-link px-4 py-2 text-sm font-medium text-gray-300 hover:text-white transition-colors flex items-center gap-1">
                {t.navbar.products} <ChevronDown className={`w-3.5 h-3.5 transition-transform ${dropdown === 'products' ? 'rotate-180' : ''}`} />
              </button>
              {dropdown === 'products' && (
                <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-72 dropdown-panel rounded-xl p-3 animate-fade-in-up">
                  {productMenu.map(({ icon: Icon }, idx) => {
                    const trans = t.navbar.productMenu[idx];
                    return (
                      <a key={trans.label} href={EXTERNAL} target="_blank" rel="noreferrer" className="flex items-start gap-3 px-3 py-2.5 rounded-lg hover:bg-white/5 transition-colors group">
                        <div className="w-8 h-8 rounded-lg bg-[rgba(0,102,204,0.15)] flex items-center justify-center group-hover:bg-[rgba(0,102,204,0.3)] transition-colors flex-shrink-0 mt-0.5">
                          <Icon className="w-4 h-4 text-[#00a3e0]" />
                        </div>
                        <div><div className="text-sm font-medium text-white">{trans.label}</div><div className="text-xs text-gray-400">{trans.desc}</div></div>
                      </a>
                    );
                  })}
                </div>
              )}
            </div>

            <button onClick={() => scrollTo('pricing')} className="nav-link px-4 py-2 text-sm font-medium text-gray-300 hover:text-white transition-colors">{t.navbar.pricing}</button>

            <div className="relative" onMouseEnter={() => setDropdown('resources')} onMouseLeave={() => setDropdown(null)}>
              <button className="nav-link px-4 py-2 text-sm font-medium text-gray-300 hover:text-white transition-colors flex items-center gap-1">
                {t.navbar.resources} <ChevronDown className={`w-3.5 h-3.5 transition-transform ${dropdown === 'resources' ? 'rotate-180' : ''}`} />
              </button>
              {dropdown === 'resources' && (
                <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-64 dropdown-panel rounded-xl p-3 animate-fade-in-up">
                  {resourceMenu.map(({ icon: Icon }, idx) => {
                    const trans = t.navbar.resourceMenu[idx];
                    return (
                      <a key={trans.label} href={EXTERNAL} target="_blank" rel="noreferrer" className="flex items-start gap-3 px-3 py-2.5 rounded-lg hover:bg-white/5 transition-colors group">
                        <div className="w-8 h-8 rounded-lg bg-[rgba(0,200,160,0.1)] flex items-center justify-center group-hover:bg-[rgba(0,200,160,0.25)] transition-colors flex-shrink-0 mt-0.5">
                          <Icon className="w-4 h-4 text-[#00c8a0]" />
                        </div>
                        <div><div className="text-sm font-medium text-white">{trans.label}</div><div className="text-xs text-gray-400">{trans.desc}</div></div>
                      </a>
                    );
                  })}
                </div>
              )}
            </div>

            <button onClick={() => scrollTo('contact')} className="nav-link px-4 py-2 text-sm font-medium text-gray-300 hover:text-white transition-colors">{t.navbar.contact}</button>
          </div>

          <div className="hidden lg:flex items-center gap-4">
            <button
              onClick={() => setLanguage(language === 'en' ? 'es' : 'en')}
              className="text-gray-300 hover:text-white px-3 py-1.5 rounded-lg border border-white/10 hover:border-white/20 bg-white/5 text-xs font-semibold uppercase tracking-wider transition-all flex items-center gap-1.5"
              aria-label="Toggle language"
            >
              <Globe className="w-3.5 h-3.5 text-[#00a3e0]" />
              {language === 'en' ? 'ES' : 'EN'}
            </button>
            <a href={EXTERNAL} target="_blank" rel="noreferrer" className="btn-primary text-white text-sm font-semibold px-5 py-2.5 rounded-lg">
              {t.navbar.startFreeTrial}
            </a>
          </div>

          <button className="lg:hidden text-gray-300 hover:text-white p-2" onClick={() => setMobileOpen(!mobileOpen)}>
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden bg-[rgba(6,13,26,0.99)] backdrop-blur-xl border-t border-white/10 py-4 px-4 space-y-1">
          {mobileMenuItems.map((item) => (
            <button key={item.id} onClick={() => scrollTo(item.id)} className="w-full text-left px-4 py-3 text-gray-300 hover:text-white hover:bg-white/5 rounded-lg transition-colors text-sm font-medium">{item.label}</button>
          ))}
          <div className="pt-3 flex flex-col gap-3">
            <button
              onClick={() => setLanguage(language === 'en' ? 'es' : 'en')}
              className="w-full text-center text-gray-300 hover:text-white px-4 py-3 rounded-lg border border-white/10 hover:border-white/20 bg-white/5 text-sm font-medium transition-all flex items-center justify-center gap-2"
            >
              <Globe className="w-4 h-4 text-[#00a3e0]" />
              {language === 'en' ? 'Español' : 'English'}
            </button>
            <a href={EXTERNAL} target="_blank" rel="noreferrer" className="btn-primary block text-center text-white text-sm font-semibold px-5 py-3 rounded-lg">{t.navbar.startFreeTrial}</a>
          </div>
        </div>
      )}
    </nav>
  );
}

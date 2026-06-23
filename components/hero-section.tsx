'use client';

import { useState, useEffect, useCallback } from 'react';
import { ArrowRight, Play, ChevronDown } from 'lucide-react';
import { useLanguage } from '@/context/language-context';

const EXTERNAL = 'https://www.google.com';

export default function HeroSection() {
  const [current, setCurrent] = useState(0);
  const [animating, setAnimating] = useState(true);
  const { t } = useLanguage();

  const phrases = t.hero.phrases;

  const stats = [
    { value: '9+', label: t.hero.experience },
    { value: '50+', label: t.hero.projects },
    { value: '5', label: t.hero.clients },
    { value: '100%', label: t.hero.satisfaction },
  ];

  const nextPhrase = useCallback(() => {
    setAnimating(false);
    setTimeout(() => {
      setCurrent((p) => (p + 1) % phrases.length);
      setAnimating(true);
    }, 300);
  }, [phrases.length]);

  useEffect(() => {
    const interval = setInterval(nextPhrase, 4500);
    return () => clearInterval(interval);
  }, [nextPhrase]);

  return (
    <section id="hero" className="relative min-h-screen hero-bg grid-bg flex flex-col overflow-hidden">
      {/* Blobs */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-[rgba(0,102,204,0.06)] rounded-full blur-3xl animate-blob pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-[rgba(0,163,224,0.05)] rounded-full blur-3xl animate-blob pointer-events-none" style={{ animationDelay: '4s' }} />
      <div className="absolute -right-32 top-1/3 w-[500px] h-[500px] border border-[rgba(0,163,224,0.08)] rounded-full animate-spin-slow pointer-events-none" />

      <div className="relative flex-1 flex items-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-24 pb-16">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="space-y-8">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[rgba(0,163,224,0.3)] bg-[rgba(0,102,204,0.1)] text-[#00a3e0] text-xs font-semibold tracking-widest uppercase animate-fade-in-up">
                <span className="w-1.5 h-1.5 rounded-full bg-[#00c8a0] animate-pulse" />
                {t.hero.subheading}
              </div>

              <div className="h-40 sm:h-36 lg:h-40 flex flex-col justify-center">
                <div key={current} className={`transition-all duration-500 ${animating ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'}`}>
                  <div className={`text-5xl sm:text-6xl lg:text-7xl font-black leading-none tracking-tight bg-gradient-to-r ${phrases[current].color} bg-clip-text text-transparent`}>
                    {phrases[current].line1}
                  </div>
                  <div className="text-5xl sm:text-6xl lg:text-7xl font-black leading-none tracking-tight text-white mt-1">
                    {phrases[current].line2}
                  </div>
                </div>
              </div>

              <div className="flex gap-2">
                {phrases.map((_, i) => (
                  <button key={i} onClick={() => { setCurrent(i); setAnimating(true); }} className={`h-1.5 rounded-full transition-all ${i === current ? 'w-8 bg-[#00a3e0]' : 'w-1.5 bg-white/20 hover:bg-white/40'}`} />
                ))}
              </div>

              <p className="text-lg text-gray-400 leading-relaxed max-w-lg">
                {t.hero.description}
              </p>

              <div className="flex flex-wrap gap-4">
                <a href={EXTERNAL} target="_blank" rel="noreferrer" className="btn-primary flex items-center gap-2 text-white font-semibold px-7 py-3.5 rounded-xl text-base">
                  {t.navbar.startFreeTrial} <ArrowRight className="w-4 h-4" />
                </a>
                <a href={EXTERNAL} target="_blank" rel="noreferrer" className="btn-outline flex items-center gap-2 text-white font-semibold px-7 py-3.5 rounded-xl text-base">
                  <Play className="w-4 h-4 fill-current" /> {t.hero.watchDemo}
                </a>
              </div>

              <div className="flex items-center gap-6">
                <div className="flex -space-x-2">
                  {['BG', 'BM', 'YP', 'BN', 'BC'].map((init, i) => (
                    <div key={i} className="w-9 h-9 rounded-full bg-gradient-to-br from-[#0066cc] to-[#00a3e0] border-2 border-[#0a1628] flex items-center justify-center text-[10px] font-bold text-white">{init}</div>
                  ))}
                </div>
                <p className="text-sm text-gray-400">{t.hero.trustedBy} <span className="text-white font-semibold">5 {t.hero.majorEnterprises}</span></p>
              </div>
            </div>

            <div className="animate-fade-in-right" style={{ animationDelay: '0.3s' }}>
              <div className="grid grid-cols-2 gap-4">
                {stats.map(({ value, label }, i) => (
                  <div key={i} className="card-glass rounded-2xl p-6 text-center">
                    <div className="text-4xl font-black gradient-text mb-1">{value}</div>
                    <div className="text-sm text-gray-400 font-medium">{label}</div>
                  </div>
                ))}
              </div>
              <div className="mt-4 card-glass rounded-2xl p-4 animate-float" style={{ animationDelay: '1s' }}>
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-3 h-3 rounded-full bg-[#ff5f57]" />
                  <div className="w-3 h-3 rounded-full bg-[#febc2e]" />
                  <div className="w-3 h-3 rounded-full bg-[#28c840]" />
                  <span className="ml-2 text-xs text-gray-500 font-mono">pdev.api.ts</span>
                </div>
                <div className="space-y-1.5 font-mono text-xs">
                  <div><span className="text-[#00a3e0]">import</span> <span className="text-white">&#123; PdevClient &#125;</span> <span className="text-[#00a3e0]">from</span> <span className="text-[#00c8a0]">'@pdev/sdk'</span></div>
                  <div><span className="text-[#00a3e0]">const</span> <span className="text-white">client</span> <span className="text-gray-400">=</span> <span className="text-[#00a3e0]">new</span> <span className="text-white">PdevClient</span><span className="text-gray-400">(&#123;</span></div>
                  <div><span className="text-gray-500 pl-4">apiKey:</span> <span className="text-[#00c8a0]">'your-key'</span><span className="text-gray-400">,</span></div>
                  <div><span className="text-gray-400">&#125;)</span></div>
                  <div><span className="text-[#00a3e0]">await</span> <span className="text-white">client</span><span className="text-gray-400">.</span><span className="text-[#00c8a0]">deploy</span><span className="text-gray-400">()</span></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="relative pb-8 flex justify-center">
        <button onClick={() => document.getElementById('compatibility')?.scrollIntoView({ behavior: 'smooth' })} className="flex flex-col items-center gap-2 text-gray-500 hover:text-[#00a3e0] transition-colors">
          <span className="text-xs uppercase tracking-widest">Explore</span>
          <ChevronDown className="w-5 h-5 animate-bounce" />
        </button>
      </div>
    </section>
  );
}

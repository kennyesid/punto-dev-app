"use client";

import { useState, useEffect, useCallback } from "react";
import type { LucideIcon } from "lucide-react";
import {
  ArrowRight,
  Play,
  ChevronDown,
  Check,
  Globe,
  Smartphone,
  Bot,
  MessageCircle,
  Mail,
  Layers,
} from "lucide-react";
import { useLanguage } from "@/context/language-context";
import Button from "@/components/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";

const EXTERNAL = "https://www.google.com";

const ICONS: Record<string, LucideIcon> = {
  web: Globe,
  mobile: Smartphone,
  agents: Bot,
  whatsapp: MessageCircle,
  email: Mail,
  more: Layers,
};

type Service = {
  key: string;
  title: string;
  tagline: string;
  bullets: string[];
  cta: string;
  detail: { title: string; description: string; points: string[] };
};

function ServicePanel({
  service,
  delay,
  onOpen,
}: {
  service: Service;
  delay: number;
  onOpen: (s: Service) => void;
}) {
  const Icon = ICONS[service.key] ?? Layers;
  return (
    <button
      type="button"
      onClick={() => onOpen(service)}
      style={{ animationDelay: `${delay}ms` }}
      className="panel-jump card-glass rounded-xl p-3.5 w-full text-left group"
    >
      <div className="flex items-center gap-2.5">
        <span className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-[#60a5fa] flex-shrink-0">
          <Icon className="w-4 h-4" />
        </span>
        <span className="text-[13px] font-semibold text-white leading-tight">
          {service.title}
        </span>
      </div>
      <p className="mt-2 text-[11px] text-gray-400 leading-relaxed">
        {service.tagline}
      </p>
      <ul className="mt-2.5 space-y-1">
        {service.bullets.map((b) => (
          <li
            key={b}
            className="flex items-start gap-1.5 text-[10.5px] text-gray-400"
          >
            <Check className="w-3 h-3 text-[#60a5fa] flex-shrink-0 mt-0.5" />
            {b}
          </li>
        ))}
      </ul>
      <span className="mt-3 inline-flex items-center gap-1 text-[10.5px] font-semibold text-[#60a5fa] group-hover:gap-2 transition-all">
        {service.cta} <ArrowRight className="w-3 h-3" />
      </span>
    </button>
  );
}

export default function HeroSection() {
  const [current, setCurrent] = useState(0);
  const [animating, setAnimating] = useState(true);
  const [offset, setOffset] = useState(0);
  const [active, setActive] = useState<Service | null>(null);
  const { t } = useLanguage();

  const phrases = t.hero.phrases;
  const services: Service[] = t.hero.services;
  const chat = t.hero.chat;

  const stats = [
    { value: "9+", label: t.hero.experience },
    { value: "50+", label: t.hero.projects },
    { value: "5", label: t.hero.clients },
    { value: "100%", label: t.hero.satisfaction },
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

  useEffect(() => {
    const id = setInterval(
      () => setOffset((o) => (o + 1) % services.length),
      4000,
    );
    return () => clearInterval(id);
  }, [services.length]);

  const panels = [0, 1, 2].map((i) => services[(offset + i) % services.length]);
  const ActiveIcon = active ? (ICONS[active.key] ?? Layers) : Layers;

  return (
    <section
      id="hero"
      className="relative min-h-screen hero-bg grid-bg flex flex-col overflow-hidden"
    >
      <div className="flex-1 flex items-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-28 pb-10">
          {/* Single row, two columns: copy (left) + composition (right) */}
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-10 items-center w-full">
            {/* LEFT: copy */}
            <div className="lg:col-span-2 space-y-6 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 text-slate-300 text-xs font-semibold tracking-widest uppercase animate-fade-in-up">
                <span className="w-1.5 h-1.5 rounded-full bg-[#60a5fa] animate-pulse" />
                {t.hero.subheading}
              </div>

              <div className="min-h-[7rem] sm:min-h-[8.5rem] flex flex-col justify-center">
                <div
                  key={current}
                  className={`transition-all duration-500 ${animating ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4"}`}
                >
                  <div
                    className={`text-3xl sm:text-4xl lg:text-4xl font-black leading-[1.1] tracking-tight bg-gradient-to-r ${phrases[current].color} bg-clip-text text-transparent`}
                  >
                    {phrases[current].line1}
                  </div>
                  <div className="text-3xl sm:text-4xl lg:text-4xl font-black leading-[1.1] tracking-tight text-white mt-1">
                    {phrases[current].line2}
                  </div>
                </div>
              </div>

              <div className="flex gap-2 justify-center lg:justify-start">
                {phrases.map((_, i) => (
                  <Button
                    key={i}
                    variant="ghost"
                    size="icon"
                    aria-label={`Show phrase ${i + 1}`}
                    onClick={() => {
                      setCurrent(i);
                      setAnimating(true);
                    }}
                    className={`h-1.5 p-0 rounded-full transition-all ${i === current ? "w-8 bg-[#3b82f6]" : "w-1.5 bg-white/20 hover:bg-white/40"}`}
                  />
                ))}
              </div>

              <p className="text-base lg:text-lg text-gray-400 leading-relaxed max-w-2xl mx-auto lg:mx-0">
                {t.hero.description}
              </p>

              <div className="flex flex-wrap gap-4 justify-center lg:justify-start">
                <Button
                  href={EXTERNAL}
                  target="_blank"
                  rel="noreferrer"
                  variant="primary"
                  size="lg"
                >
                  {t.navbar.startFreeTrial} <ArrowRight className="w-4 h-4" />
                </Button>
                <Button
                  href={EXTERNAL}
                  target="_blank"
                  rel="noreferrer"
                  variant="outline"
                  size="lg"
                >
                  <Play className="w-4 h-4 fill-current" /> {t.hero.watchDemo}
                </Button>
              </div>

              <div className="flex items-center gap-6 justify-center lg:justify-start">
                <div className="flex -space-x-2">
                  {["BG", "BM", "YP", "BN", "BC"].map((init, i) => (
                    <div
                      key={i}
                      className="w-9 h-9 rounded-full bg-[#1e2733] border-2 border-[#0b0f16] flex items-center justify-center text-[10px] font-bold text-slate-200"
                    >
                      {init}
                    </div>
                  ))}
                </div>
                <p className="text-sm text-gray-400">
                  {t.hero.trustedBy}{" "}
                  <span className="text-white font-semibold">
                    5 {t.hero.majorEnterprises}
                  </span>
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4 max-w-sm mx-auto lg:mx-0 border-t border-white/5 pt-6">
                {stats.map(({ value, label }, i) => (
                  <div key={i} className="text-center lg:text-left">
                    <div className="text-2xl font-black gradient-text">
                      {value}
                    </div>
                    <div className="text-[11px] text-gray-400 font-medium mt-0.5">
                      {label}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* RIGHT: composition (person + floating panels) */}
            <div className="lg:col-span-3">
              <div className="grid grid-cols-1 sm:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] gap-6 sm:gap-3 items-center">
                <div className="relative z-20 order-2 sm:order-1 space-y-4 sm:translate-x-4">
                  <ServicePanel
                    key={`l-${offset}`}
                    service={panels[0]}
                    delay={0}
                    onOpen={setActive}
                  />

                  <div className="card-glass rounded-xl p-3.5 animate-float-soft">
                    <div className="flex items-center gap-2 mb-2.5">
                      <span className="w-7 h-7 rounded-lg bg-[#2563eb] flex items-center justify-center flex-shrink-0">
                        <MessageCircle className="w-3.5 h-3.5 text-white" />
                      </span>
                      <div className="min-w-0">
                        <div className="text-xs font-semibold text-white truncate">
                          {chat.header}
                        </div>
                        <div className="text-[10px] text-[#60a5fa]">
                          {chat.badge}
                        </div>
                      </div>
                      <span className="ml-auto text-[10px] text-gray-500">
                        {chat.time}
                      </span>
                    </div>
                    <div className="space-y-2">
                      {chat.messages.map((m, i) => (
                        <div
                          key={i}
                          className={`rounded-lg px-3 py-2 text-[11px] leading-snug ${m.from === "agent" ? "bg-[#2563eb] text-white ml-5" : "bg-white/5 text-gray-300 mr-5"}`}
                        >
                          {m.text}
                        </div>
                      ))}
                    </div>
                    <div className="mt-2.5 flex items-center gap-2 rounded-lg border border-white/10 px-3 py-1.5">
                      <span className="text-[11px] text-gray-500">
                        {chat.input}
                      </span>
                      <ArrowRight className="w-3 h-3 text-[#60a5fa] ml-auto" />
                    </div>
                  </div>
                </div>

                <div className="relative z-0 order-1 sm:order-2 flex justify-center">
                  <div className="relative">
                    <div className="absolute -inset-6 -z-10 rounded-full bg-[radial-gradient(circle_at_50%_35%,rgba(59,130,246,0.28),transparent_70%)] blur-2xl" />
                    <div className="relative overflow-hidden rounded-2xl border border-white/10">
                      <img
                        src="/company/hero-woman_1.jpg"
                        alt="P.dev software engineer"
                        className="w-56 sm:w-60 lg:w-[15rem] h-auto object-cover"
                      />
                      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#0b0f16] to-transparent" />
                    </div>
                  </div>
                </div>

                <div className="relative z-20 order-3 space-y-4 sm:-translate-x-4">
                  <ServicePanel
                    key={`r1-${offset}`}
                    service={panels[1]}
                    delay={120}
                    onOpen={setActive}
                  />
                  <ServicePanel
                    key={`r2-${offset}`}
                    service={panels[2]}
                    delay={240}
                    onOpen={setActive}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="relative pb-8 flex justify-center">
        <Button
          variant="ghost"
          onClick={() =>
            document
              .getElementById("compatibility")
              ?.scrollIntoView({ behavior: "smooth" })
          }
          className="flex flex-col items-center gap-2 p-0 text-gray-500 hover:text-[#60a5fa] transition-colors"
        >
          <span className="text-xs uppercase tracking-widest">Explore</span>
          <ChevronDown className="w-5 h-5 animate-bounce" />
        </Button>
      </div>

      {/* Service detail modal */}
      <Dialog
        open={!!active}
        onOpenChange={(open) => {
          if (!open) setActive(null);
        }}
      >
        <DialogContent className="max-w-md bg-[#0f141d] border-white/10 text-white">
          {active && (
            <>
              <DialogHeader>
                <div className="flex items-center gap-3 text-left">
                  <span className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-[#60a5fa] flex-shrink-0">
                    <ActiveIcon className="w-5 h-5" />
                  </span>
                  <DialogTitle className="text-white text-lg">
                    {active.detail.title}
                  </DialogTitle>
                </div>
              </DialogHeader>
              <DialogDescription className="text-gray-400 leading-relaxed">
                {active.detail.description}
              </DialogDescription>
              <ul className="space-y-2">
                {active.detail.points.map((p) => (
                  <li
                    key={p}
                    className="flex items-start gap-2 text-sm text-gray-300"
                  >
                    <Check className="w-4 h-4 text-[#60a5fa] mt-0.5 flex-shrink-0" />
                    {p}
                  </li>
                ))}
              </ul>
              <div className="pt-2">
                <Button
                  href={EXTERNAL}
                  target="_blank"
                  rel="noreferrer"
                  variant="primary"
                  size="md"
                  className="w-full"
                >
                  {t.navbar.startFreeTrial} <ArrowRight className="w-4 h-4" />
                </Button>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}

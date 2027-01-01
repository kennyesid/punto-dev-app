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
  Palette,
} from "lucide-react";
import { useLanguage } from "@/context/language-context";
import Button from "@/components/button";
import { cn } from "@/lib/utils";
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
  products: Palette,
};

/** Imagen del panel fijo "Productos Digitales". */
const PRODUCT_IMAGE =
  "https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=modern%20corporate%20website%20design%20mockup%20on%20laptop%20screen%2C%20dark%20theme%20with%20blue%20accents%2C%20clean%20dashboard%20interface%2C%20professional%20digital%20product%2C%20high%20detail&image_size=landscape_4_3";

type Service = {
  key: string;
  title: string;
  tagline: string;
  bullets: string[];
  cta: string;
  detail: { title: string; description: string; points: string[] };
};

type ChatContent = {
  header: string;
  badge: string;
  time: string;
  input: string;
  messages: { from: string; text: string }[];
};

/**
 * Capa respecto a la foto de la persona.
 * - "behind": detrás de la foto (la foto la tapa)
 * - "level":  al nivel de la foto (misma capa)
 * - "front":  delante de la foto (la tapa a ella)
 */
type PanelLayer = "behind" | "level" | "front";

type PanelSlot = {
  id: string;
  kind: "service" | "chat" | "product";
  /** Índice dentro del array rotatorio de servicios (kind "service"). */
  panelIndex?: number;
  /** Servicio fijo por key, en lugar de rotar (kind "product"). */
  serviceKey?: string;
  /** Retardo de la animación de entrada (ms). */
  delay?: number;
  /** Punto de inicio del panel (esquina superior-izquierda) en % del lienzo. */
  start: { x: number; y: number };
  /** Punto de fin del panel (esquina inferior-derecha) en % del lienzo. */
  end: { x: number; y: number };
  /** Capa respecto a la foto (atrás / al nivel / delante). */
  layer: PanelLayer;
};

/** z-index derivado de la capa. La foto usa LAYER_Z.level. */
const LAYER_Z: Record<PanelLayer, number> = {
  behind: 10,
  level: 20,
  front: 30,
};

/**
 * Layout parametrizable de la composición.
 * Cada panel define dónde empieza a dibujarse (start) y dónde termina (end),
 * más la capa respecto a la foto (layer). Todo en % del lienzo (0–100).
 * Ajusta estos números para recolocar cualquier panel, en cualquier lado.
 */
const PANEL_LAYOUT: PanelSlot[] = [
  {
    id: "left-top",
    kind: "service",
    panelIndex: 0,
    start: { x: 0, y: 6 },
    end: { x: 34, y: 36 },
    layer: "front",
  },
  {
    id: "left-bottom",
    kind: "chat",
    start: { x: 0, y: 50 },
    end: { x: 34, y: 92 },
    layer: "front",
  },
  {
    id: "right-top",
    kind: "product",
    serviceKey: "products",
    start: { x: 64, y: 0 },
    end: { x: 125, y: 58 },
    layer: "behind",
  },
  {
    id: "right-bottom",
    kind: "service",
    panelIndex: 2,
    delay: 240,
    start: { x: 64, y: 60 },
    end: { x: 96, y: 92 },
    layer: "front",
  },
];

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
      className="panel-jump card-glass w-full rounded-xl p-3.5 text-left group"
    >
      <div className="flex items-center gap-2.5">
        <span className="rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-[#60a5fa] flex-shrink-0 w-8 h-8">
          <Icon className="w-4 h-4" />
        </span>
        <span className="font-semibold text-white leading-tight text-[13px]">
          {service.title}
        </span>
      </div>
      <p className="text-gray-400 leading-relaxed mt-2 text-[11px]">
        {service.tagline}
      </p>
      <ul className="mt-2.5 space-y-1">
        {service.bullets.map((b) => (
          <li
            key={b}
            className="flex items-start text-gray-400 gap-1.5 text-[10.5px]"
          >
            <Check className="text-[#60a5fa] flex-shrink-0 mt-0.5 w-3 h-3" />
            {b}
          </li>
        ))}
      </ul>
      <span className="inline-flex items-center font-semibold text-[#60a5fa] group-hover:gap-2.5 transition-all mt-3 gap-1 text-[10.5px]">
        {service.cta} <ArrowRight className="w-3 h-3" />
      </span>
    </button>
  );
}

/**
 * Panel fijo con imagen (no rota). Mantiene la misma información y el mismo
 * "saltito" (animate-float-soft) que la tarjeta de chat del panel left-bottom.
 */
function ProductPanel({
  service,
  onOpen,
}: {
  service: Service;
  onOpen: (s: Service) => void;
}) {
  const Icon = ICONS[service.key] ?? Layers;
  return (
    <button
      type="button"
      onClick={() => onOpen(service)}
      className="card-glass animate-float-soft w-full rounded-2xl overflow-hidden text-left group flex flex-col"
    >
      <div className="relative h-36 sm:h-40 w-full shrink-0 overflow-hidden">
        <img
          src={PRODUCT_IMAGE}
          alt={service.title}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0f141d] via-[#0f141d]/30 to-transparent" />
        <span className="absolute left-5 bottom-4 w-12 h-12 rounded-xl bg-[#0b0f16]/70 border border-white/10 backdrop-blur flex items-center justify-center text-[#60a5fa]">
          <Icon className="w-6 h-6" />
        </span>
      </div>
      <div className="p-5 flex-1">
        <h3 className="text-xl font-semibold text-white leading-tight">
          {service.title}
        </h3>
        <p className="mt-3 text-sm text-gray-400 leading-relaxed">
          {service.tagline}
        </p>
        <ul className="mt-4 space-y-1.5">
          {service.bullets.map((b) => (
            <li
              key={b}
              className="flex items-start gap-2 text-[13px] text-gray-400"
            >
              <Check className="w-4 h-4 text-[#60a5fa] flex-shrink-0 mt-0.5" />
              {b}
            </li>
          ))}
        </ul>
        <span className="inline-flex items-center gap-1.5 mt-5 text-sm font-semibold text-[#60a5fa] group-hover:gap-2.5 transition-all">
          {service.cta} <ArrowRight className="w-4 h-4" />
        </span>
      </div>
    </button>
  );
}

function ChatCard({ chat }: { chat: ChatContent }) {
  return (
    <div className="card-glass rounded-xl p-3.5 animate-float-soft w-full">
      <div className="flex items-center gap-2 mb-2.5">
        <span className="w-7 h-7 rounded-lg bg-[#2563eb] flex items-center justify-center flex-shrink-0">
          <MessageCircle className="w-3.5 h-3.5 text-white" />
        </span>
        <div className="min-w-0">
          <div className="text-xs font-semibold text-white truncate">
            {chat.header}
          </div>
          <div className="text-[10px] text-[#60a5fa]">{chat.badge}</div>
        </div>
        <span className="ml-auto text-[10px] text-gray-500">{chat.time}</span>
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
        <span className="text-[11px] text-gray-500">{chat.input}</span>
        <ArrowRight className="w-3 h-3 text-[#60a5fa] ml-auto" />
      </div>
    </div>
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

  const renderSlot = (slot: PanelSlot) => {
    if (slot.kind === "chat") return <ChatCard chat={chat} />;

    const fixed = slot.serviceKey
      ? services.find((s) => s.key === slot.serviceKey)
      : undefined;
    if (slot.kind === "product" && fixed) {
      return (
        <ProductPanel
          key={`${slot.id}-fixed`}
          service={fixed}
          onOpen={setActive}
        />
      );
    }

    const service = panels[slot.panelIndex ?? 0];
    return (
      <ServicePanel
        key={`${slot.id}-${offset}`}
        service={service}
        delay={slot.delay ?? 0}
        onOpen={setActive}
      />
    );
  };

  const portrait = (
    <div className="relative">
      <div className="absolute -inset-6 -z-10 rounded-full bg-[radial-gradient(circle_at_50%_35%,rgba(59,130,246,0.28),transparent_70%)] blur-2xl" />
      <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-white/10">
        <img
          src="/company/hero-woman_1.jpg"
          alt="P.dev software engineer"
          className="absolute inset-0 h-full w-full object-cover object-top"
        />
      </div>
    </div>
  );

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
              {/* Móvil / tablet: apilado simple */}
              <div className="lg:hidden flex flex-col items-center gap-5">
                <div className="relative w-64 sm:w-72">{portrait}</div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full">
                  {PANEL_LAYOUT.map((slot) => (
                    <div
                      key={slot.id}
                      className={cn(slot.kind === "product" && "sm:col-span-2")}
                    >
                      {renderSlot(slot)}
                    </div>
                  ))}
                </div>
              </div>

              {/* Escritorio: lienzo parametrizable (posición y capa por panel) */}
              <div className="hidden lg:block relative mx-auto w-full max-w-[780px] aspect-square">
                {/* Foto — capa "level" */}
                <div className="absolute left-1/2 top-1/2 z-20 w-[42%] -translate-x-1/2 -translate-y-1/2">
                  {portrait}
                </div>

                {/* Paneles — start/end y capa definidos en PANEL_LAYOUT */}
                {PANEL_LAYOUT.map((slot) => (
                  <div
                    key={slot.id}
                    className="absolute flex"
                    style={{
                      left: `${slot.start.x}%`,
                      top: `${slot.start.y}%`,
                      width: `${slot.end.x - slot.start.x}%`,
                      minHeight: `${slot.end.y - slot.start.y}%`,
                      zIndex: LAYER_Z[slot.layer],
                    }}
                  >
                    {renderSlot(slot)}
                  </div>
                ))}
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

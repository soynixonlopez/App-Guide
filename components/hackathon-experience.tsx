"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import useEmblaCarousel from "embla-carousel-react";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Brain,
  FlaskConical,
  Rocket,
  Sparkles,
  Store,
  Target,
  TrendingUp,
  Users,
  X,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { presentationSlides, sectionStartIndex, type SlideSection, type SlideTheme } from "@/data/presentation-slides";
import { hackathonTimeline, monetizationModels, niches, technologies } from "@/data/site-data";
import { cn } from "@/lib/utils";

const navSections: SlideSection[] = ["Inicio", "Proceso", "Mercado", "Nichos", "Final"];

const themeMap: Record<SlideTheme, string> = {
  violet: "from-violet-500/25 to-fuchsia-500/15",
  cyan: "from-cyan-500/25 to-blue-500/15",
  lime: "from-lime-400/25 to-emerald-500/15",
  coral: "from-rose-400/25 to-orange-400/15",
  amber: "from-amber-400/25 to-yellow-400/15",
};

function SlideIcon({ icon }: { icon: string }) {
  if (icon === "rocket") return <Rocket className="h-4 w-4" />;
  if (icon === "users") return <Users className="h-4 w-4" />;
  if (icon === "target") return <Target className="h-4 w-4" />;
  if (icon === "flask") return <FlaskConical className="h-4 w-4" />;
  if (icon === "chart") return <TrendingUp className="h-4 w-4" />;
  if (icon === "store") return <Store className="h-4 w-4" />;
  if (icon === "brain") return <Brain className="h-4 w-4" />;
  return <Sparkles className="h-4 w-4" />;
}

export function HackathonExperience() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ axis: "x", align: "start", loop: false });
  const [activeSlide, setActiveSlide] = useState(0);
  const [nichesModalOpen, setNichesModalOpen] = useState(false);
  const [infoModalOpen, setInfoModalOpen] = useState(false);
  const [nicheCategoryFilter, setNicheCategoryFilter] = useState("Todas");

  useEffect(() => {
    if (!emblaApi) return;
    const onSelect = () => setActiveSlide(emblaApi.selectedScrollSnap());
    emblaApi.on("select", onSelect);
    onSelect();
    return () => {
      emblaApi.off("select", onSelect);
    };
  }, [emblaApi]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (!emblaApi) return;
      if (event.key === "ArrowRight") emblaApi.scrollNext();
      if (event.key === "ArrowLeft") emblaApi.scrollPrev();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [emblaApi]);

  const activeSection = useMemo(() => presentationSlides[activeSlide]?.section ?? "Inicio", [activeSlide]);
  const currentSlide = presentationSlides[activeSlide];

  const nicheCategories = useMemo(() => ["Todas", ...Array.from(new Set(niches.map((item) => item.categoria)))], []);
  const filteredNiches = useMemo(() => {
    if (nicheCategoryFilter === "Todas") return niches;
    return niches.filter((item) => item.categoria === nicheCategoryFilter);
  }, [nicheCategoryFilter]);

  return (
    <div className="relative h-screen overflow-hidden bg-gradient-to-b from-slate-50 via-white to-sky-50 text-slate-900">
      <header className="fixed inset-x-0 top-0 z-50 border-b border-slate-200/80 bg-white/90 backdrop-blur-xl">
        <div className="container flex h-14 items-center justify-between gap-2 px-2 sm:px-3">
          <p className="font-heading text-xs font-bold text-slate-900 sm:text-sm md:text-base">Hackathon 2026 | Deck Interactivo</p>
          <nav className="hidden items-center gap-1 md:flex">
            {navSections.map((section) => (
              <button
                key={section}
                onClick={() => emblaApi?.scrollTo(sectionStartIndex[section])}
                className={cn(
                  "rounded-full px-3 py-1.5 text-xs font-medium transition sm:text-sm",
                  activeSection === section
                    ? "bg-slate-900 text-white"
                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-900",
                )}
              >
                {section}
              </button>
            ))}
          </nav>
          <div className="flex items-center gap-1 sm:gap-2">
            <Button variant="outline" size="sm" onClick={() => emblaApi?.scrollPrev()} aria-label="Slide anterior">
              <ArrowLeft className="h-4 w-4" />
            </Button>
            <span className="hidden text-xs text-slate-600 sm:inline">
              {activeSlide + 1}/{presentationSlides.length}
            </span>
            <Button variant="outline" size="sm" onClick={() => emblaApi?.scrollNext()} aria-label="Slide siguiente">
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </header>

      <div ref={emblaRef} className="h-full pt-14">
        <div className="flex h-full">
          {presentationSlides.map((slide) => (
            <section key={slide.id} className="min-w-0 flex-[0_0_100%] p-2 pb-4 sm:p-4 sm:pb-6 md:p-8">
              <div className="flex h-full items-center justify-center">
                <motion.div
                  initial={{ opacity: 0, y: 18, scale: 0.985 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.45 }}
                  className="w-full max-w-6xl"
                >
                  <Card className="max-h-[calc(100vh-5rem)] overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl shadow-slate-200/70 sm:max-h-[calc(100vh-6rem)] sm:rounded-3xl md:max-h-[calc(100vh-7.5rem)]">
                    <div className="grid min-h-[70vh] gap-0 lg:grid-cols-[1.12fr_0.88fr]">
                      <div className="p-4 sm:p-6 md:p-10 lg:overflow-y-auto">
                        <div className="mb-5 flex items-center justify-between gap-3">
                          <Badge variant="secondary" className="gap-1">
                            <SlideIcon icon={slide.icon} />
                            Slide {slide.id} · {slide.section}
                          </Badge>
                          <span className="hidden text-xs font-semibold text-slate-500 md:block">Experiencia de clase</span>
                        </div>

                        <h2 className="font-heading text-balance text-2xl font-black leading-tight sm:text-3xl md:text-5xl">{slide.title}</h2>
                        {slide.subtitle ? (
                          <p className="mt-3 max-w-3xl text-balance text-sm text-slate-600 sm:text-base md:text-xl">{slide.subtitle}</p>
                        ) : null}

                        <ul className="mt-6 grid gap-2 text-sm sm:text-base md:text-lg">
                          {slide.bullets.map((bullet) => (
                            <li key={bullet} className="rounded-xl bg-slate-50 px-4 py-3 font-semibold text-slate-800">
                              {bullet}
                            </li>
                          ))}
                        </ul>

                        <div className={cn("mt-6 rounded-2xl border border-slate-200 bg-gradient-to-r p-4", themeMap[slide.theme])}>
                          <p className="text-xs font-semibold uppercase tracking-wide text-slate-700">Visual suggestion</p>
                          <p className="mt-1 text-sm font-medium text-slate-800">{slide.visualSuggestion}</p>
                        </div>

                        <div className="mt-4 flex flex-wrap gap-2">
                          <Button variant="outline" onClick={() => setInfoModalOpen(true)}>
                            Conocer mas
                          </Button>
                          {slide.section === "Nichos" && (
                            <Button onClick={() => setNichesModalOpen(true)}>Ver 120+ nichos</Button>
                          )}
                        </div>
                      </div>

                      <div className="relative h-44 overflow-hidden border-t border-slate-200 sm:h-56 md:h-64 lg:h-auto lg:min-h-[280px] lg:border-l lg:border-t-0">
                        <motion.div
                          animate={{ scale: [1, 1.04, 1] }}
                          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
                          className="absolute inset-0"
                        >
                          <Image
                            src={slide.imageUrl}
                            alt={slide.title}
                            fill
                            className="object-cover"
                            sizes="(min-width: 1024px) 40vw, 100vw"
                          />
                        </motion.div>
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/55 via-slate-900/20 to-transparent" />
                        <motion.div
                          animate={{ y: [0, -10, 0] }}
                          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                          className="absolute right-4 top-4 rounded-full bg-white/85 p-2 text-slate-700"
                        >
                          <SlideIcon icon={slide.icon} />
                        </motion.div>
                        <div className="absolute bottom-4 left-4 right-4 rounded-xl bg-white/85 p-3 backdrop-blur">
                          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Inspiracion visual</p>
                          <p className="mt-1 text-sm font-semibold text-slate-800">{slide.title}</p>
                        </div>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              </div>
            </section>
          ))}
        </div>
      </div>

      {nichesModalOpen && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center bg-slate-900/65 p-2 sm:p-4 backdrop-blur-sm">
          <div className="max-h-[92vh] w-full max-w-5xl overflow-hidden rounded-2xl border border-slate-200 bg-white sm:max-h-[85vh] sm:rounded-3xl">
            <div className="flex items-center justify-between border-b border-slate-200 p-4">
              <div>
                <p className="font-heading text-xl font-black text-slate-900">Banco de nichos e ideas</p>
                <p className="text-sm text-slate-600">Explora {filteredNiches.length} opciones para tu equipo.</p>
              </div>
              <Button variant="outline" size="sm" onClick={() => setNichesModalOpen(false)} aria-label="Cerrar modal">
                <X className="h-4 w-4" />
              </Button>
            </div>
            <div className="border-b border-slate-200 p-4">
              <label className="text-sm text-slate-600">Filtrar por categoria</label>
              <select
                value={nicheCategoryFilter}
                onChange={(event) => setNicheCategoryFilter(event.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm outline-none md:w-72"
              >
                {nicheCategories.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>
            <div className="max-h-[60vh] overflow-y-auto p-4">
              <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
                {filteredNiches.map((niche) => (
                  <div key={niche.id} className="rounded-xl border border-slate-200 bg-slate-50 p-3">
                    <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">{niche.categoria}</p>
                    <p className="mt-1 font-semibold text-slate-900">{niche.nombre}</p>
                    <p className="mt-1 text-xs text-slate-600">{niche.problema}</p>
                    <p className="mt-1 text-xs text-slate-700">
                      <span className="font-semibold">Usuario:</span> {niche.usuarioObjetivo}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {infoModalOpen && (
        <div className="fixed inset-0 z-[65] flex items-center justify-center bg-slate-900/60 p-2 sm:p-4 backdrop-blur-sm">
          <div className="max-h-[92vh] w-full max-w-4xl overflow-hidden rounded-2xl border border-slate-200 bg-white sm:max-h-[85vh] sm:rounded-3xl">
            <div className="flex items-center justify-between border-b border-slate-200 p-4">
              <div>
                <p className="font-heading text-xl font-black text-slate-900">Mas informacion</p>
                <p className="text-sm text-slate-600">{currentSlide.title}</p>
              </div>
              <Button variant="outline" size="sm" onClick={() => setInfoModalOpen(false)} aria-label="Cerrar modal">
                <X className="h-4 w-4" />
              </Button>
            </div>
            <div className="max-h-[70vh] overflow-y-auto p-4">
              <InfoContent section={currentSlide.section} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function InfoContent({ section }: { section: SlideSection }) {
  if (section === "Proceso") {
    return (
      <div className="space-y-3">
        <p className="text-sm font-semibold text-slate-700">Ruta detallada por partes</p>
        <div className="grid gap-2 md:grid-cols-2">
          {hackathonTimeline.map((step, index) => (
            <div key={step} className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-sm">
              <span className="mr-2 text-xs text-slate-500">Paso {index + 1}</span>
              {step}
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (section === "Mercado") {
    const bars = [
      { name: "Educacion", value: 94 },
      { name: "Salud", value: 90 },
      { name: "Finanzas", value: 88 },
      { name: "Comercio", value: 86 },
    ];
    return (
      <div className="space-y-3">
        <p className="text-sm font-semibold text-slate-700">Grafico rapido de oportunidad por sector</p>
        <div className="space-y-2">
          {bars.map((bar) => (
            <div key={bar.name}>
              <div className="mb-1 flex justify-between text-xs text-slate-600">
                <span>{bar.name}</span>
                <span>{bar.value}%</span>
              </div>
              <div className="h-2 rounded-full bg-slate-200">
                <div className="h-full rounded-full bg-sky-500" style={{ width: `${bar.value}%` }} />
              </div>
            </div>
          ))}
        </div>
        <p className="pt-2 text-sm font-semibold text-slate-700">Modelos de monetizacion recomendados</p>
        <div className="grid gap-2 md:grid-cols-2">
          {monetizationModels.slice(0, 8).map((model) => (
            <div key={model.nombre} className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-sm">
              <p className="font-semibold text-slate-900">{model.nombre}</p>
              <p className="mt-1 text-slate-600">{model.ejemplo}</p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (section === "Final") {
    return (
      <div className="space-y-3">
        <p className="text-sm font-semibold text-slate-700">Tecnologias sugeridas para estudiantes</p>
        <div className="grid gap-2 md:grid-cols-2">
          {technologies.slice(0, 10).map((tech) => (
            <div key={tech.nombre} className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-sm">
              <p className="font-semibold text-slate-900">{tech.nombre}</p>
              <p className="mt-1 text-slate-600">{tech.paraQue}</p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-sm text-slate-700">
      Este slide ya esta sintetizado. Usa navegacion lateral para continuar o abre modales cuando haya contenido extra.
    </div>
  );
}

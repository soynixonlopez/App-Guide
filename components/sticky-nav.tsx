"use client";

import { useEffect, useMemo, useState } from "react";
import { Menu } from "lucide-react";
import { navSections } from "@/data/site-data";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

export function StickyNav() {
  const [active, setActive] = useState(navSections[0].id);
  const [open, setOpen] = useState(false);

  const sectionIds = useMemo(() => navSections.map((section) => section.id), []);

  useEffect(() => {
    const observers = sectionIds.map((id) => {
      const element = document.getElementById(id);
      if (!element) return null;
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActive(id);
            }
          });
        },
        { threshold: 0.45 },
      );
      observer.observe(element);
      return observer;
    });

    return () => {
      observers.forEach((observer) => observer?.disconnect());
    };
  }, [sectionIds]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#040717]/70 backdrop-blur-xl">
      <div className="container flex h-14 items-center justify-between gap-3 px-3">
        <a href="#hero" className="font-heading text-sm font-bold text-white sm:text-base">
          Hackathon 2026
        </a>

        <nav className="hidden items-center gap-1 md:flex">
          {navSections.map((section) => (
            <a
              key={section.id}
              href={`#${section.id}`}
              className={cn(
                "rounded-full px-3 py-1.5 text-xs font-medium transition-colors sm:text-sm",
                active === section.id ? "bg-white/15 text-white" : "text-white/70 hover:text-white",
              )}
            >
              {section.label}
            </a>
          ))}
        </nav>

        <Button
          variant="outline"
          size="sm"
          className="h-8 px-2 md:hidden"
          aria-label="Abrir menu de navegacion"
          onClick={() => setOpen((prev) => !prev)}
        >
          <Menu className="h-4 w-4" />
        </Button>
      </div>

      {open && (
        <div className="container grid gap-1 border-t border-white/10 px-3 pb-3 pt-2 md:hidden">
          {navSections.map((section) => (
            <a
              key={section.id}
              href={`#${section.id}`}
              onClick={() => setOpen(false)}
              className={cn(
                "rounded-lg px-3 py-1.5 text-sm transition-colors",
                active === section.id ? "bg-white/15 text-white" : "text-white/70 hover:text-white",
              )}
            >
              {section.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}

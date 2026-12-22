"use client";

import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { SECTIONS } from "@/data/portfolio";

export default function TelemetryRail() {
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 26,
    restDelta: 0.001,
  });

  const [percent, setPercent] = useState("00");
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const unsub = scrollYProgress.on("change", (v) => {
      const pct = Math.min(100, Math.max(0, Math.round(v * 100)));
      setPercent(pct.toString().padStart(2, "0"));
    });
    return () => unsub();
  }, [scrollYProgress]);

  useEffect(() => {
    const sectionEls = SECTIONS.map((s) => document.getElementById(s.id)).filter(
      Boolean
    ) as HTMLElement[];

    if (sectionEls.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = SECTIONS.findIndex((s) => s.id === entry.target.id);
            if (idx !== -1) setActiveIndex(idx);
          }
        });
      },
      { rootMargin: "-40% 0px -45% 0px", threshold: 0 }
    );

    sectionEls.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const currentSection = SECTIONS[activeIndex] ?? SECTIONS[0];

  return (
    <>
      {/* Top Telemetry Bar */}
      <header className="fixed top-0 right-0 left-0 z-50 border-b border-white/10 bg-[#0A0A0A]/80 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4 sm:px-8">
          <a
            href="#hero"
            className="font-mono-tech flex shrink-0 items-center gap-2.5 whitespace-nowrap text-xs font-semibold tracking-[0.2em] text-[#F5F5F5] uppercase transition-colors hover:text-[#FF4D6D]"
          >
            <span className="inline-block h-2 w-2 rounded-full bg-[#DC143C] shadow-[0_0_8px_#DC143C]" />
            <span>SHRIRAM.V</span>
          </a>

          <nav aria-label="Primary Navigation" className="hidden items-center gap-5 lg:flex">
            {SECTIONS.map((sec, i) => {
              const isActive = i === activeIndex;
              return (
                <a
                  key={sec.id}
                  href={`#${sec.id}`}
                  className={`font-mono-tech whitespace-nowrap text-[11px] tracking-[0.14em] transition-colors ${
                    isActive
                      ? "font-semibold text-[#FF4D6D]"
                      : "text-[#B3B3B3] hover:text-[#F5F5F5]"
                  }`}
                >
                  {sec.label}
                </a>
              );
            })}
          </nav>

          <div className="font-mono-tech flex shrink-0 items-center gap-3 whitespace-nowrap text-[11px] tracking-[0.15em]">
            <span className="hidden text-[#A3A3A3] sm:inline">
              {currentSection.label}
            </span>
            <span className="rounded border border-[#DC143C] bg-[#DC143C] px-2 py-0.5 font-semibold text-[#F5F5F5]">
              {percent}%
            </span>
          </div>
        </div>

        {/* Crimson Scroll Progress Line */}
        <motion.div
          style={{ scaleX: smoothProgress, transformOrigin: "0% 50%" }}
          className="h-[2px] w-full bg-gradient-to-r from-[#DC143C] via-[#E11D48] to-[#DC143C]"
        />
      </header>

      {/* Sticky Vertical Right Telemetry Rail (Wide Desktop >= 1536px) */}
      <aside
        aria-label="Section Telemetry"
        className="fixed top-1/2 right-5 z-40 hidden -translate-y-1/2 flex-col items-center gap-6 2xl:flex"
      >
        <div className="font-mono-tech -rotate-90 whitespace-nowrap text-[10px] tracking-[0.22em] text-[#A3A3A3]">
          {percent}%
        </div>

        <div className="flex flex-col items-center gap-3 rounded-full border border-white/10 bg-[#0A0A0A]/85 px-2 py-3 backdrop-blur-md">
          {SECTIONS.map((sec, i) => {
            const isActive = i === activeIndex;
            return (
              <a
                key={sec.id}
                href={`#${sec.id}`}
                aria-label={`Jump to ${sec.label}`}
                title={sec.label}
                className="group relative flex items-center justify-center p-1"
              >
                <span
                  className={`block rounded-full transition-all duration-300 ${
                    isActive
                      ? "h-3 w-3 bg-[#DC143C] shadow-[0_0_10px_#DC143C]"
                      : "h-1.5 w-1.5 bg-[#737373] group-hover:bg-[#F5F5F5]"
                  }`}
                />
              </a>
            );
          })}
        </div>
      </aside>
    </>
  );
}

"use client";

import { useRef, useState } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useMotionValue,
} from "framer-motion";
import { ArrowDownRight, ArrowUpRight, MapPin, Radio } from "lucide-react";
import MagneticButton from "@/components/MagneticButton";

export default function HeroSection() {
  const containerRef = useRef<HTMLElement>(null);
  const [glowPos, setGlowPos] = useState({ x: 50, y: 45 });

  // 3D perspective parallax for backdrop rings (±4 deg)
  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const rotateX = useSpring(rawRotateX, { stiffness: 140, damping: 20 });
  const rotateY = useSpring(rawRotateY, { stiffness: 140, damping: 20 });

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  // Scrollytelling transforms
  const portraitScale = useTransform(scrollYProgress, [0, 1], [1, 1.09]);
  const ringsScale = useTransform(scrollYProgress, [0, 1], [1, 1.42]);
  const ringsOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.15]);
  const leftSplitX = useTransform(scrollYProgress, [0, 1], ["0%", "-18%"]);
  const rightSplitX = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const heroFade = useTransform(scrollYProgress, [0, 0.9], [1, 0.2]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width;
    const ny = (e.clientY - rect.top) / rect.height;
    setGlowPos({ x: nx * 100, y: ny * 100 });
    rawRotateY.set((nx - 0.5) * 8); // ±4 deg
    rawRotateX.set((0.5 - ny) * 8); // ±4 deg
  };

  const handleMouseLeave = () => {
    rawRotateX.set(0);
    rawRotateY.set(0);
  };

  return (
    <section
      id="hero"
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative flex min-h-screen flex-col justify-between overflow-hidden bg-[#F5F5F5] pt-20 pb-8 text-[#0A0A0A]"
    >
      {/* Subtle Light Editorial Grid */}
      <div className="bg-editorial-grid-light pointer-events-none absolute inset-0 opacity-70" />

      {/* Cursor-Reactive Ambient Crimson Glow Behind Portrait */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          background: `radial-gradient(520px circle at ${glowPos.x}% ${glowPos.y}%, rgba(220, 20, 60, 0.16), transparent 65%)`,
        }}
      />

      {/* Concentric Radial Ripple Rings with 3D Perspective Parallax */}
      <motion.div
        aria-hidden="true"
        style={{
          rotateX,
          rotateY,
          scale: ringsScale,
          opacity: ringsOpacity,
          transformPerspective: 1100,
        }}
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
      >
        {[240, 380, 520, 680, 840, 1020].map((size, idx) => (
          <div
            key={size}
            style={{
              width: size,
              height: size,
              borderColor:
                idx % 2 === 0
                  ? "rgba(10, 10, 10, 0.08)"
                  : "rgba(220, 20, 60, 0.12)",
            }}
            className="absolute rounded-full border"
          />
        ))}
      </motion.div>

      {/* Top Editorial Status Bar */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-wrap items-center justify-between gap-4 px-4 sm:px-8">
        <div className="font-mono-tech flex items-center gap-2 text-[11px] font-medium tracking-[0.18em] text-[#0A0A0A]/70 uppercase">
          <Radio className="h-3.5 w-3.5 text-[#DC143C]" />
          <span>01 // SYSTEM ONLINE</span>
        </div>
        <div className="font-mono-tech text-[11px] font-medium tracking-[0.18em] text-[#737373] uppercase">
          PORTFOLIO EDITION 2026
        </div>
      </div>

      {/* Main Centerpiece Grid */}
      <motion.div
        style={{ opacity: heroFade }}
        className="relative z-10 mx-auto my-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 px-4 py-8 sm:px-8 lg:grid-cols-12 lg:gap-8"
      >
        {/* Left / Editorial Typography */}
        <div className="order-2 flex flex-col items-start lg:order-1 lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="font-mono-tech mb-4 inline-flex items-center gap-2.5 rounded-full border border-[#0A0A0A]/15 bg-white/75 px-3.5 py-1.5 text-xs font-medium tracking-[0.14em] text-[#0A0A0A] uppercase backdrop-blur-sm"
          >
            <span className="h-2 w-2 rounded-full bg-[#DC143C]" />
            <span>AI &amp; Acoustic Systems Engineer</span>
          </motion.div>

          {/* Split-Scroll Headline */}
          <div className="w-full pr-2">
            <h1 className="font-display text-[clamp(2.25rem,4.6vw,4.5rem)] leading-[0.92] font-extrabold tracking-[-0.035em] text-[#0A0A0A] uppercase">
              <motion.span
                style={{ x: leftSplitX }}
                initial={{ y: "100%", opacity: 0 }}
                animate={{ y: "0%", opacity: 1 }}
                transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
                className="block will-change-transform"
              >
                SHRIRAM
              </motion.span>
              <motion.span
                style={{ x: rightSplitX }}
                initial={{ y: "100%", opacity: 0 }}
                animate={{ y: "0%", opacity: 1 }}
                transition={{
                  duration: 0.75,
                  delay: 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="flex items-baseline gap-4 will-change-transform"
              >
                <span>V</span>
                <span className="font-mono-tech text-base font-semibold tracking-[0.16em] text-[#DC143C] sm:text-xl">
                  [01]
                </span>
              </motion.span>
            </h1>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.18 }}
            className="mt-6 max-w-xl text-base leading-relaxed text-[#0A0A0A]/80 sm:text-lg"
          >
            Building onboard piezo-acoustic intelligence, phononic diagnostics,
            and data-driven software for aerospace, healthcare, and structural
            integrity.
          </motion.p>

          {/* Magnetic CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.28 }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <MagneticButton
              href="#projects"
              className="group inline-flex items-center gap-2.5 rounded-full bg-[#DC143C] px-7 py-3.5 text-sm font-semibold tracking-wide text-[#F5F5F5] shadow-[0_12px_30px_-8px_rgba(220,20,60,0.55)] transition-colors hover:bg-[#E11D48] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#DC143C]"
            >
              <span>Explore Projects</span>
              <ArrowDownRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </MagneticButton>

            <MagneticButton
              href="#contact"
              className="group inline-flex items-center gap-2.5 rounded-full border border-[#0A0A0A]/30 bg-transparent px-7 py-3.5 text-sm font-semibold tracking-wide text-[#0A0A0A] transition-colors hover:border-[#DC143C] hover:text-[#DC143C] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0A0A0A]"
            >
              <span>Get in Touch</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </MagneticButton>
          </motion.div>
        </div>

        {/* Right / Centerpiece Portrait */}
        <div className="order-1 flex justify-center lg:order-2 lg:col-span-5 lg:justify-end">
          <motion.div
            style={{ scale: portraitScale }}
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
            className="relative aspect-[4/4.6] w-full max-w-[380px] overflow-hidden rounded-2xl border border-[#0A0A0A]/15 bg-[#F5F5F5] shadow-[0_30px_80px_-20px_rgba(10,10,10,0.28)] sm:max-w-[430px]"
          >
            {/* Radial blend mask so portrait melts into the editorial frame */}
            <img
              src="/hero-portrait.jpg"
              alt="Shriram V — AI & Acoustic Systems Engineer wearing crimson-tinted glasses"
              className="h-full w-full object-cover object-top"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-[#0A0A0A]/10"
            />
            <div className="font-mono-tech absolute right-3 bottom-3 left-3 flex items-center justify-between rounded-lg border border-white/15 bg-[#0A0A0A]/85 px-3 py-2 text-[10px] tracking-[0.16em] text-[#F5F5F5] backdrop-blur-md">
              <span>ACOUSTIC // AI</span>
              <span className="text-[#DC143C]">1U CUBESAT • PHONONICS</span>
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Bottom Metadata Strip */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-8">
        <div className="font-mono-tech flex flex-col justify-between gap-3 border-t border-[#0A0A0A]/15 pt-4 text-xs tracking-[0.1em] text-[#0A0A0A]/75 sm:flex-row sm:items-center">
          <span>
            B.Tech (Artificial Intelligence &amp; Data Science)
          </span>
          <span className="inline-flex items-center gap-1.5 text-[#0A0A0A]">
            <MapPin className="h-3.5 w-3.5 text-[#DC143C]" />
            Tamil Nadu, India
          </span>
        </div>
      </div>
    </section>
  );
}

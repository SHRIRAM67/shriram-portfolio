"use client";

import { useEffect, useRef } from "react";
import { useScroll, useVelocity } from "framer-motion";

interface WaveformDividerProps {
  label?: string;
}

export default function WaveformDivider({
  label = "ACOUSTIC SIGNAL // TRANSIENT MONITOR",
}: WaveformDividerProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointerRef = useRef<{ x: number; active: boolean }>({
    x: 0.5,
    active: false,
  });
  const scrollEnergyRef = useRef(0);

  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);

  useEffect(() => {
    const unsub = scrollVelocity.on("change", (latest) => {
      const normalized = Math.min(1, Math.abs(latest) / 2200);
      scrollEnergyRef.current = Math.max(scrollEnergyRef.current, normalized);
    });
    return () => unsub();
  }, [scrollVelocity]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let rafId = 0;
    let phase = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);

    const draw = () => {
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      const midY = height / 2;

      ctx.clearRect(0, 0, width, height);

      // Decay scroll energy smoothly
      scrollEnergyRef.current *= 0.93;
      const energy = scrollEnergyRef.current;
      const hoverBoost = pointerRef.current.active ? 1.85 : 1;

      // Baseline horizontal rule
      ctx.strokeStyle = "rgba(255, 255, 255, 0.08)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, midY);
      ctx.lineTo(width, midY);
      ctx.stroke();

      // Primary acoustic wave
      ctx.beginPath();
      const baseAmp = (5 + energy * 20) * hoverBoost;
      const freq = 0.018 + energy * 0.025 + (pointerRef.current.active ? 0.01 : 0);

      for (let x = 0; x <= width; x += 3) {
        const normX = x / width;
        const dist = Math.abs(normX - pointerRef.current.x);
        const localSpike = pointerRef.current.active
          ? Math.exp(-(dist * dist) / 0.012) * 18
          : 0;

        const envelope = Math.sin(normX * Math.PI);
        const y =
          midY +
          Math.sin(x * freq + phase) * (baseAmp + localSpike) * envelope +
          Math.sin(x * freq * 2.3 - phase * 1.4) * (baseAmp * 0.35) * envelope;

        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }

      ctx.strokeStyle =
        pointerRef.current.active || energy > 0.12
          ? "#DC143C"
          : "rgba(220, 20, 60, 0.55)";
      ctx.lineWidth = pointerRef.current.active || energy > 0.15 ? 2 : 1.3;
      ctx.stroke();

      if (!prefersReduced) {
        phase += 0.06 + energy * 0.18 + (pointerRef.current.active ? 0.05 : 0);
        rafId = requestAnimationFrame(draw);
      }
    };

    draw();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <div
      className="relative w-full overflow-hidden border-y border-white/10 bg-[#0A0A0A] py-3"
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        pointerRef.current = {
          x: (e.clientX - rect.left) / rect.width,
          active: true,
        };
      }}
      onMouseLeave={() => {
        pointerRef.current.active = false;
      }}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-8">
        <span className="font-mono-tech text-[10px] tracking-[0.22em] text-[#737373]">
          {label}
        </span>
        <span className="font-mono-tech text-[10px] tracking-[0.22em] text-[#DC143C]">
          LIVE TRANSDUCER
        </span>
      </div>
      <canvas
        ref={canvasRef}
        className="mt-1 h-14 w-full cursor-crosshair"
        aria-hidden="true"
      />
    </div>
  );
}

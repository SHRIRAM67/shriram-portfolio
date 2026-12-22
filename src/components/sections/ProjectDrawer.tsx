"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, Cpu, Activity, ShieldCheck } from "lucide-react";
import { ProjectItem } from "@/data/portfolio";
import MagneticButton from "@/components/MagneticButton";

interface ProjectDrawerProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export default function ProjectDrawer({
  project,
  onClose,
}: ProjectDrawerProps) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <div
          className="fixed inset-0 z-[100] flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="drawer-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/75 backdrop-blur-sm"
          />

          {/* Slide-over Panel */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 32 }}
            className="relative z-10 flex h-full w-full max-w-2xl flex-col overflow-y-auto border-l border-white/15 bg-[#0A0A0A] p-6 text-[#F5F5F5] shadow-2xl sm:p-10"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-6">
              <div>
                <div className="font-mono-tech flex flex-wrap items-center gap-2.5 text-xs tracking-[0.16em] text-[#DC143C] uppercase">
                  <span>CASE STUDY // {project.index}</span>
                  <span className="text-[#737373]">•</span>
                  <span className="text-[#A3A3A3]">{project.category}</span>
                </div>
                <h3
                  id="drawer-title"
                  className="font-display mt-3 text-2xl leading-tight font-extrabold tracking-tight text-[#F5F5F5] sm:text-3xl"
                >
                  {project.title}
                </h3>
                {project.role && (
                  <p className="font-mono-tech mt-2 text-xs text-[#E11D48]">
                    Role: {project.role}
                  </p>
                )}
              </div>

              <MagneticButton
                onClick={onClose}
                ariaLabel="Close case study drawer"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/5 text-[#F5F5F5] transition-colors hover:border-[#DC143C] hover:bg-[#DC143C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DC143C]"
              >
                <X className="h-4 w-4" />
              </MagneticButton>
            </div>

            {/* Signal Profile Pill */}
            <div className="mt-6 flex items-center justify-between rounded-lg border border-[#DC143C]/30 bg-[#DC143C]/10 px-4 py-3">
              <div className="font-mono-tech flex items-center gap-2 text-xs tracking-[0.14em] text-[#F5F5F5]">
                <Activity className="h-4 w-4 text-[#DC143C]" />
                <span>{project.signalProfile}</span>
              </div>
              <span className="font-mono-tech text-[10px] tracking-[0.16em] text-[#A3A3A3]">
                VERIFIED SPEC
              </span>
            </div>

            {/* Summary */}
            <div className="mt-8">
              <h4 className="font-mono-tech text-xs tracking-[0.18em] text-[#737373] uppercase">
                Technical Overview
              </h4>
              <p className="mt-3 text-base leading-relaxed text-[#F5F5F5]/90">
                {project.summary}
              </p>
            </div>

            {/* Architecture Breakdown */}
            <div className="mt-8">
              <h4 className="font-mono-tech flex items-center gap-2 text-xs tracking-[0.18em] text-[#737373] uppercase">
                <Cpu className="h-3.5 w-3.5 text-[#DC143C]" />
                <span>System Architecture &amp; Pipeline</span>
              </h4>
              <ul className="mt-4 space-y-3">
                {project.architecture.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex gap-3 rounded-lg border border-white/10 bg-[#121212] p-4 text-sm leading-relaxed text-[#A3A3A3]"
                  >
                    <span className="font-mono-tech mt-0.5 text-xs font-semibold text-[#DC143C]">
                      0{idx + 1}
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Engineering Impact */}
            <div className="mt-8 rounded-xl border border-white/10 bg-[#121212] p-5">
              <h4 className="font-mono-tech flex items-center gap-2 text-xs tracking-[0.18em] text-[#DC143C] uppercase">
                <ShieldCheck className="h-4 w-4" />
                <span>Operational Impact</span>
              </h4>
              <p className="mt-2.5 text-sm leading-relaxed text-[#F5F5F5]/85">
                {project.impact}
              </p>
            </div>

            {/* Tags */}
            <div className="mt-8">
              <h4 className="font-mono-tech text-xs tracking-[0.18em] text-[#737373] uppercase">
                Technologies &amp; Domains
              </h4>
              <div className="mt-3 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="font-mono-tech rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs text-[#F5F5F5]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Bottom Close Action */}
            <div className="mt-auto pt-8">
              <button
                type="button"
                onClick={onClose}
                className="font-mono-tech w-full rounded-full border border-white/20 py-3 text-xs font-semibold tracking-[0.18em] text-[#F5F5F5] uppercase transition-colors hover:border-[#DC143C] hover:bg-[#DC143C]"
              >
                Close Case Study [ESC]
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

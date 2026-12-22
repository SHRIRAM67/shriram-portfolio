"use client";

import { useState, useRef } from "react";
import { motion, useSpring, useMotionValue } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { PROJECTS, ProjectItem } from "@/data/portfolio";
import RevealHeading from "@/components/RevealHeading";
import ProjectDrawer from "@/components/sections/ProjectDrawer";

function BentoProjectCard({
  project,
  onSelect,
}: {
  project: ProjectItem;
  onSelect: (p: ProjectItem) => void;
}) {
  const cardRef = useRef<HTMLButtonElement>(null);
  const [spot, setSpot] = useState({ x: 50, y: 50, active: false });

  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const rotateX = useSpring(rawRotateX, { stiffness: 220, damping: 22 });
  const rotateY = useSpring(rawRotateY, { stiffness: 220, damping: 22 });

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!cardRef.current) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = ((e.clientX - rect.left) / rect.width) * 100;
    const py = ((e.clientY - rect.top) / rect.height) * 100;
    setSpot({ x: px, y: py, active: true });

    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    rawRotateY.set(nx * 7);
    rawRotateX.set(-ny * 7);
  };

  const handleMouseLeave = () => {
    setSpot((s) => ({ ...s, active: false }));
    rawRotateX.set(0);
    rawRotateY.set(0);
  };

  return (
    <motion.button
      ref={cardRef}
      type="button"
      onClick={() => onSelect(project)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      data-cursor="view"
      style={{
        rotateX,
        rotateY,
        transformPerspective: 1000,
      }}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6 }}
      className={`group relative flex w-full flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-[#111111] p-7 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#DC143C] sm:p-9 ${
        project.span ?? ""
      }`}
    >
      {/* Border-Reveal Crimson Spotlight Mask */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-2xl transition-opacity duration-300"
        style={{
          opacity: spot.active ? 1 : 0,
          background: `radial-gradient(360px circle at ${spot.x}% ${spot.y}%, rgba(220, 20, 60, 0.22), transparent 65%)`,
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-2xl border border-[#DC143C]/0 transition-colors duration-300 group-hover:border-[#DC143C]/60"
      />

      {/* Card Top Meta */}
      <div className="relative z-10 flex w-full items-start justify-between gap-4">
        <div className="font-mono-tech flex flex-wrap items-center gap-2 text-xs tracking-[0.16em] uppercase">
          <span className="font-semibold text-[#DC143C]">{project.index}</span>
          <span className="text-[#737373]">/</span>
          <span className="text-[#A3A3A3]">{project.category}</span>
        </div>

        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 text-[#F5F5F5] transition-all duration-300 group-hover:border-[#DC143C] group-hover:bg-[#DC143C]">
          <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      </div>

      {/* Title & Role */}
      <div className="relative z-10 mt-8">
        {project.role && (
          <div className="font-mono-tech mb-2.5 inline-block rounded border border-[#DC143C]/40 bg-[#DC143C]/10 px-2.5 py-0.5 text-[11px] font-medium tracking-[0.1em] text-[#E11D48]">
            {project.role}
          </div>
        )}
        <h3 className="font-display text-2xl leading-tight font-extrabold tracking-tight text-[#F5F5F5] sm:text-3xl">
          {project.title}
        </h3>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#A3A3A3] sm:text-base">
          {project.summary}
        </p>
      </div>

      {/* Tags & Signal Profile */}
      <div className="relative z-10 mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="font-mono-tech rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-[11px] text-[#F5F5F5]/85"
            >
              {tag}
            </span>
          ))}
        </div>
        <span className="font-mono-tech text-[10px] tracking-[0.16em] text-[#737373] group-hover:text-[#DC143C] transition-colors">
          OPEN CASE STUDY →
        </span>
      </div>
    </motion.button>
  );
}

export default function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );

  return (
    <section
      id="projects"
      className="relative scroll-mt-16 bg-[#0A0A0A] py-24 text-[#F5F5F5] sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <div className="font-mono-tech mb-4 flex items-center gap-3 text-xs tracking-[0.2em] text-[#DC143C] uppercase">
              <span className="h-[1px] w-8 bg-[#DC143C]" />
              <span>03 / FEATURED PROJECTS</span>
            </div>
            <RevealHeading className="font-display text-4xl leading-[0.98] font-extrabold tracking-[-0.035em] text-[#F5F5F5] sm:text-5xl lg:text-6xl">
              Engineered Systems.
            </RevealHeading>
          </div>

          <p className="font-mono-tech max-w-sm text-xs leading-relaxed tracking-[0.06em] text-[#737373] uppercase">
            Select any architecture card to inspect the signal pipeline,
            methodology, and deployment impact.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
          {PROJECTS.map((project) => (
            <BentoProjectCard
              key={project.id}
              project={project}
              onSelect={setSelectedProject}
            />
          ))}
        </div>
      </div>

      {/* Case Study Slide-Over Drawer */}
      <ProjectDrawer
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}

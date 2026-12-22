"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { SKILLS, SKILL_CATEGORIES } from "@/data/portfolio";
import RevealHeading from "@/components/RevealHeading";

export default function SkillsSection() {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const hoveredSkill = SKILLS.find((s) => s.id === hoveredId) ?? null;

  return (
    <section
      id="skills"
      className="relative scroll-mt-16 bg-[#F5F5F5] py-24 text-[#0A0A0A] sm:py-32"
    >
      <div className="bg-editorial-grid-light pointer-events-none absolute inset-0 opacity-70" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <div className="font-mono-tech mb-4 flex items-center gap-3 text-xs tracking-[0.2em] text-[#DC143C] uppercase">
              <span className="h-[1px] w-8 bg-[#DC143C]" />
              <span>04 / TECHNICAL ARSENAL</span>
            </div>
            <RevealHeading className="font-display text-4xl leading-[0.98] font-extrabold tracking-[-0.035em] text-[#0A0A0A] sm:text-5xl lg:text-6xl">
              Signal to Software.
            </RevealHeading>
          </div>

          <p className="font-mono-tech max-w-sm text-xs leading-relaxed tracking-[0.06em] text-[#737373] uppercase">
            Hover any capability node to pulse connected languages, domains, and
            engineering workflows.
          </p>
        </div>

        <div className="mt-14 space-y-10">
          {SKILL_CATEGORIES.map((category) => {
            const categorySkills = SKILLS.filter(
              (s) => s.category === category.id
            );
            return (
              <div
                key={category.id}
                className="border-t border-[#0A0A0A]/15 pt-8"
              >
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                  <div className="lg:col-span-4">
                    <span className="font-mono-tech text-xs font-semibold tracking-[0.18em] text-[#DC143C]">
                      {category.index} //
                    </span>
                    <h3 className="font-display mt-1 text-xl font-bold tracking-tight text-[#0A0A0A] sm:text-2xl">
                      {category.label}
                    </h3>
                  </div>

                  <div className="flex flex-wrap gap-3 lg:col-span-8">
                    {categorySkills.map((skill) => {
                      const isSelf = hoveredId === skill.id;
                      const isRelated =
                        hoveredSkill?.related.includes(skill.id) ?? false;
                      const isDimmed =
                        hoveredId !== null && !isSelf && !isRelated;

                      return (
                        <motion.div
                          key={skill.id}
                          onMouseEnter={() => setHoveredId(skill.id)}
                          onMouseLeave={() => setHoveredId(null)}
                          animate={{
                            opacity: isDimmed ? 0.38 : 1,
                            scale: isSelf ? 1.03 : 1,
                          }}
                          transition={{ duration: 0.2 }}
                          className={`relative flex cursor-default items-center gap-3 rounded-xl border px-5 py-3.5 transition-colors duration-200 ${
                            isSelf
                              ? "border-[#DC143C] bg-[#0A0A0A] text-[#F5F5F5] shadow-[0_12px_30px_-10px_rgba(220,20,60,0.45)]"
                              : isRelated
                                ? "border-[#DC143C]/70 bg-[#DC143C]/10 text-[#0A0A0A]"
                                : "border-[#0A0A0A]/15 bg-white text-[#0A0A0A]"
                          }`}
                        >
                          <span
                            className={`h-2 w-2 rounded-full transition-colors ${
                              isSelf || isRelated
                                ? "bg-[#DC143C] shadow-[0_0_8px_#DC143C]"
                                : "bg-[#0A0A0A]/25"
                            }`}
                          />
                          <span className="text-sm font-semibold sm:text-base">
                            {skill.name}
                          </span>
                          <span
                            className={`font-mono-tech text-[10px] tracking-[0.14em] ${
                              isSelf ? "text-[#DC143C]" : "text-[#737373]"
                            }`}
                          >
                            {skill.code}
                          </span>
                        </motion.div>
                      );
                    })}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

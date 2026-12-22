"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import RevealHeading from "@/components/RevealHeading";

function CountUpNumber({
  target,
  padZero = true,
}: {
  target: number;
  padZero?: boolean;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 700;
    const stepTime = 35;
    const steps = Math.max(1, Math.floor(duration / stepTime));
    const increment = target / steps;

    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setVal(target);
        clearInterval(timer);
      } else {
        setVal(Math.floor(start));
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [inView, target]);

  return (
    <span ref={ref}>
      {padZero ? val.toString().padStart(2, "0") : val.toString()}
    </span>
  );
}

export default function AboutSection() {
  return (
    <section
      id="about"
      className="relative scroll-mt-16 bg-[#0A0A0A] py-24 text-[#F5F5F5] sm:py-32"
    >
      <div className="bg-editorial-grid pointer-events-none absolute inset-0 opacity-60" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-8">
        <div className="font-mono-tech mb-6 flex items-center gap-3 text-xs tracking-[0.2em] text-[#DC143C] uppercase">
          <span className="h-[1px] w-8 bg-[#DC143C]" />
          <span>02 / ABOUT &amp; FOCUS</span>
        </div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column */}
          <div className="lg:col-span-6">
            <RevealHeading className="font-display text-4xl leading-[0.98] font-extrabold tracking-[-0.035em] text-[#F5F5F5] sm:text-5xl lg:text-6xl">
              Listening where vision falls short.
            </RevealHeading>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="mt-8 space-y-5 text-base leading-relaxed text-[#A3A3A3] sm:text-lg"
            >
              <p>
                I&apos;m <strong className="text-[#F5F5F5]">Shriram V</strong>, a
                B.Tech (Artificial Intelligence &amp; Data Science) student
                based in{" "}
                <span className="text-[#F5F5F5]">Tamil Nadu, India</span>. My
                engineering work sits at the intersection of{" "}
                <span className="text-[#F5F5F5]">
                  machine intelligence and acoustic/phononic signal analysis
                </span>
                .
              </p>
              <p>
                From verifying orbital burn-wire and spring-hinge deployments on
                1U CubeSats via onboard piezo-acoustic transients, to auditing
                phononic signatures for invisible surface cracks and early
                Parkinson&apos;s disease biomarkers, I build systems that turn raw
                physical vibrations into deterministic, high-stakes diagnostics.
              </p>
            </motion.div>
          </div>

          {/* Right Column: Kinetic Stat Cards */}
          <div className="flex flex-col justify-between gap-4 lg:col-span-6">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.55 }}
                className="group rounded-xl border border-white/10 bg-[#121212] p-6 transition-colors hover:border-[#DC143C]/60"
              >
                <div className="font-mono-tech text-[11px] tracking-[0.18em] text-[#737373] uppercase">
                  PORTFOLIO INDEX
                </div>
                <div className="font-display mt-3 text-5xl font-extrabold text-[#F5F5F5] group-hover:text-[#DC143C] transition-colors">
                  <CountUpNumber target={3} />
                </div>
                <p className="mt-2 text-sm text-[#A3A3A3]">
                  Featured Acoustic &amp; AI Projects
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.55, delay: 0.1 }}
                className="group rounded-xl border border-white/10 bg-[#121212] p-6 transition-colors hover:border-[#DC143C]/60"
              >
                <div className="font-mono-tech text-[11px] tracking-[0.18em] text-[#737373] uppercase">
                  AEROSPACE LEADERSHIP
                </div>
                <div className="font-display mt-3 text-5xl font-extrabold text-[#DC143C]">
                  <CountUpNumber target={1} />
                </div>
                <p className="mt-2 text-sm text-[#A3A3A3]">
                  TNSCST Student Satellite Grant Proposal (Project Leader)
                </p>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.55, delay: 0.18 }}
              className="group rounded-xl border border-white/10 bg-[#121212] p-6 transition-colors hover:border-[#DC143C]/60"
            >
              <div className="font-mono-tech flex items-center justify-between text-[11px] tracking-[0.18em] text-[#737373] uppercase">
                <span>CORE ENGINEERING STACK</span>
                <span className="text-[#DC143C]">ACTIVE</span>
              </div>
              <div className="font-display mt-4 text-2xl font-extrabold tracking-tight text-[#F5F5F5] sm:text-3xl">
                Python <span className="text-[#DC143C]">•</span> Java{" "}
                <span className="text-[#DC143C]">•</span> SQL
              </div>
              <p className="mt-2 text-sm text-[#A3A3A3]">
                Applied across embedded signal classification, biomedical
                phononic pipelines, and structured data systems.
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

import { useRef } from "react";
import {
  motion,
  useScroll,
  useVelocity,
  useTransform,
  useSpring,
  useAnimationFrame,
  useMotionValue,
} from "framer-motion";

const MARQUEE_TEXT =
  "AI & ACOUSTIC SYSTEMS • PIEZO-ACOUSTICS • PHONONIC AUDIT • 1U CUBESAT • ";

export default function KineticMarquee() {
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 50,
    stiffness: 400,
  });

  const skewX = useTransform(smoothVelocity, [-2000, 2000], [-6, 6]);
  const directionFactor = useRef(1);

  useAnimationFrame((_, delta) => {
    const vel = smoothVelocity.get();
    if (vel < -50) directionFactor.current = -1;
    else if (vel > 50) directionFactor.current = 1;

    const speedBoost = Math.min(4, Math.abs(vel) / 450);
    let moveBy = directionFactor.current * (1.2 + speedBoost) * (delta / 100);
    let next = baseX.get() - moveBy;
    if (next <= -50) next = 0;
    if (next > 0) next = -50;
    baseX.set(next);
  });

  const xTransform = useTransform(baseX, (v) => `${v}%`);

  return (
    <div className="relative overflow-hidden border-y border-white/10 bg-[#0A0A0A] py-5 select-none">
      <motion.div
        style={{ x: xTransform, skewX }}
        className="flex w-max whitespace-nowrap will-change-transform"
      >
        {[0, 1, 2, 3].map((idx) => (
          <span
            key={idx}
            className="font-display pr-4 text-2xl font-extrabold tracking-[-0.03em] text-[#F5F5F5]/90 uppercase sm:text-4xl"
          >
            {MARQUEE_TEXT.split("•").map((chunk, cIdx, arr) => (
              <span key={cIdx}>
                {chunk}
                {cIdx < arr.length - 1 && (
                  <span className="mx-3 text-[#DC143C]">•</span>
                )}
              </span>
            ))}
          </span>
        ))}
      </motion.div>
    </div>
  );
}

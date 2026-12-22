"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring, AnimatePresence } from "framer-motion";

type CursorMode = "default" | "view" | "copy" | "magnetic";

export default function AcousticCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [mode, setMode] = useState<CursorMode>("default");
  const [pressed, setPressed] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const ringX = useSpring(mouseX, { stiffness: 280, damping: 24, mass: 0.5 });
  const ringY = useSpring(mouseY, { stiffness: 280, damping: 24, mass: 0.5 });

  useEffect(() => {
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!isFinePointer || prefersReduced) {
      setEnabled(false);
      return;
    }

    setEnabled(true);
    document.body.classList.add("custom-cursor-active");

    const onMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!visible) setVisible(true);

      const target = e.target as HTMLElement | null;
      if (target?.closest("[role='dialog']")) {
        setMode(target.closest("a, button, [role='button']") ? "magnetic" : "default");
        return;
      }
      const cursorTarget = target?.closest("[data-cursor]") as HTMLElement | null;
      if (cursorTarget) {
        const attr = cursorTarget.getAttribute("data-cursor") as CursorMode;
        setMode(attr || "default");
      } else if (target?.closest("a, button, [role='button']")) {
        setMode("magnetic");
      } else {
        setMode("default");
      }
    };

    const onMouseDown = () => {
      setPressed(true);
      setMode("default");
    };
    const onMouseUp = () => setPressed(false);
    const onMouseLeave = () => setVisible(false);
    const onMouseEnter = () => setVisible(true);

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("mousedown", onMouseDown);
    window.addEventListener("mouseup", onMouseUp);
    document.addEventListener("mouseleave", onMouseLeave);
    document.addEventListener("mouseenter", onMouseEnter);

    return () => {
      document.body.classList.remove("custom-cursor-active");
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mouseup", onMouseUp);
      document.removeEventListener("mouseleave", onMouseLeave);
      document.removeEventListener("mouseenter", onMouseEnter);
    };
  }, [mouseX, mouseY, visible]);

  if (!enabled) return null;

  const isBadge = mode === "view" || mode === "copy";
  const ringSize = isBadge ? 72 : mode === "magnetic" ? 48 : 36;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden"
    >
      {/* Outer Elastic Ring / Morphing Badge */}
      <motion.div
        style={{
          x: ringX,
          y: ringY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          width: ringSize,
          height: mode === "copy" ? 34 : ringSize,
          opacity: visible ? 1 : 0,
          scale: pressed ? 0.88 : 1,
          borderRadius: mode === "copy" ? "9999px" : "9999px",
          backgroundColor: isBadge
            ? "rgba(220, 20, 60, 0.92)"
            : mode === "magnetic"
              ? "rgba(220, 20, 60, 0.12)"
              : "rgba(220, 20, 60, 0)",
          borderColor:
            mode === "default"
              ? "rgba(220, 20, 60, 0.55)"
              : "rgba(220, 20, 60, 0.95)",
        }}
        transition={{ type: "spring", stiffness: 360, damping: 28 }}
        className="fixed top-0 left-0 flex items-center justify-center border backdrop-blur-[3px]"
      >
        <AnimatePresence mode="wait">
          {mode === "view" && (
            <motion.span
              key="view"
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.7 }}
              transition={{ duration: 0.14 }}
              className="font-mono-tech text-[10px] font-semibold tracking-[0.2em] text-[#F5F5F5]"
            >
              VIEW
            </motion.span>
          )}
          {mode === "copy" && (
            <motion.span
              key="copy"
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.7 }}
              transition={{ duration: 0.14 }}
              className="font-mono-tech text-[10px] font-semibold tracking-[0.2em] text-[#F5F5F5]"
            >
              COPY
            </motion.span>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Inner Precision Crimson Dot (6px) */}
      <motion.div
        style={{
          x: mouseX,
          y: mouseY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          opacity: visible && !isBadge ? 1 : 0,
          scale: pressed ? 1.5 : 1,
        }}
        transition={{ duration: 0.12 }}
        className="fixed top-0 left-0 h-[6px] w-[6px] rounded-full bg-[#DC143C] shadow-[0_0_10px_rgba(220,20,60,0.85)]"
      />
    </div>
  );
}

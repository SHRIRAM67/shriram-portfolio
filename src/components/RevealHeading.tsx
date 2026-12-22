"use client";

import { motion } from "framer-motion";

interface RevealHeadingProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  as?: "h1" | "h2" | "h3" | "p";
}

export default function RevealHeading({
  children,
  className = "",
  delay = 0,
  as = "h2",
}: RevealHeadingProps) {
  const Component = motion[as];

  return (
    <div className="overflow-hidden">
      <Component
        initial={{ y: "105%", opacity: 0 }}
        whileInView={{ y: "0%", opacity: 1 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{
          duration: 0.72,
          delay,
          ease: [0.16, 1, 0.3, 1],
        }}
        className={className}
      >
        {children}
      </Component>
    </div>
  );
}

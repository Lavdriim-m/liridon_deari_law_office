"use client";

import { motion, useReducedMotion } from "motion/react";

type Props = {
  width?: string | number;
  className?: string;
  delay?: number;
  duration?: number;
  animated?: boolean;
  origin?: "left" | "center";
};

export function GoldRule({
  width = "100%",
  className,
  delay = 0,
  duration = 1.4,
  animated = true,
  origin = "left",
}: Props) {
  const prefersReduced = useReducedMotion();

  const style = typeof width === "number" ? { width: `${width}px` } : { width };

  if (!animated || prefersReduced) {
    return (
      <span
        aria-hidden="true"
        className={className}
        style={{
          ...style,
          display: "inline-block",
          height: 1,
          background: "var(--brass)",
        }}
      />
    );
  }

  return (
    <motion.span
      aria-hidden="true"
      className={className}
      style={{
        ...style,
        display: "inline-block",
        height: 1,
        background: "var(--brass)",
        transformOrigin: origin === "left" ? "left center" : "center",
      }}
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, amount: 0, margin: "0px 0px 9999px 0px" }}
      transition={{ duration, ease: [0.19, 1, 0.22, 1], delay }}
    />
  );
}

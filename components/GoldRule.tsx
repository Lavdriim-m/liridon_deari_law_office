"use client";

import { motion, useReducedMotion } from "motion/react";

type Props = {
  className?: string;
  origin?: "left" | "center" | "right";
  delay?: number;
  duration?: number;
  soft?: boolean;
  orientation?: "horizontal" | "vertical";
};

export function GoldRule({
  className = "",
  origin = "left",
  delay = 0,
  duration = 1.1,
  soft = false,
  orientation = "horizontal",
}: Props) {
  const prefersReduced = useReducedMotion();
  const color = soft ? "rgba(200, 161, 91, 0.4)" : "var(--gold)";
  const vertical = orientation === "vertical";

  const origins = vertical
    ? origin === "left"
      ? "top center"
      : "center"
    : origin === "left"
      ? "left center"
      : origin === "right"
        ? "right center"
        : "center";

  return (
    <motion.span
      aria-hidden="true"
      className={`block ${className}`}
      style={
        vertical
          ? { width: 1, background: color, transformOrigin: origins }
          : { height: 1, background: color, transformOrigin: origins }
      }
      initial={prefersReduced ? {} : vertical ? { scaleY: 0 } : { scaleX: 0 }}
      whileInView={prefersReduced ? {} : vertical ? { scaleY: 1 } : { scaleX: 1 }}
      viewport={{ once: true, amount: 0, margin: "0px 0px 9999px 0px" }}
      transition={{ duration, ease: [0.19, 1, 0.22, 1], delay }}
    />
  );
}

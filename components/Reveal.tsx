"use client";

import { motion, useReducedMotion, type Variants } from "motion/react";
import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  delay?: number;
  y?: number;
  duration?: number;
  once?: boolean;
  as?: "div" | "section" | "article" | "p" | "span" | "li" | "h1" | "h2" | "h3" | "figure";
  className?: string;
};

export function Reveal({
  children,
  delay = 0,
  y = 28,
  duration = 1,
  once = true,
  as = "div",
  className,
}: Props) {
  const prefersReduced = useReducedMotion();

  const variants: Variants = prefersReduced
    ? { hidden: { opacity: 1, y: 0 }, visible: { opacity: 1, y: 0 } }
    : {
        hidden: { opacity: 0, y, filter: "blur(4px)" },
        visible: {
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
          transition: { duration, ease: [0.19, 1, 0.22, 1], delay },
        },
      };

  const Component = motion[as];

  return (
    <Component
      className={className}
      variants={variants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount: 0, margin: "0px 0px 9999px 0px" }}
    >
      {children}
    </Component>
  );
}

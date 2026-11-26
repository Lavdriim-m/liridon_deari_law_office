"use client";

import { motion, useReducedMotion } from "motion/react";

type Props = {
  text: string;
  className?: string;
  wordClassName?: string;
  stagger?: number;
  delay?: number;
  duration?: number;
  as?: "h1" | "h2" | "h3" | "p" | "span" | "div";
};

export function WordReveal({
  text,
  className,
  wordClassName,
  stagger = 0.08,
  delay = 0,
  duration = 0.8,
  as = "h1",
}: Props) {
  const prefersReduced = useReducedMotion();
  const words = text.split(/\s+/).filter(Boolean);
  const Component = motion[as];

  return (
    <Component
      className={className}
      initial="hidden"
      animate="visible"
      aria-label={text}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: prefersReduced ? 0 : stagger,
            delayChildren: prefersReduced ? 0 : delay,
          },
        },
      }}
    >
      {words.map((word, i) => (
        <span key={`${word}-${i}`} aria-hidden="true">
          <motion.span
            className={`inline-block ${wordClassName ?? ""}`}
            variants={{
              hidden: { opacity: prefersReduced ? 1 : 0, y: prefersReduced ? 0 : 18 },
              visible: {
                opacity: 1,
                y: 0,
                transition: { duration, ease: [0.19, 1, 0.22, 1] },
              },
            }}
          >
            {word}
          </motion.span>
          {i < words.length - 1 ? " " : ""}
        </span>
      ))}
    </Component>
  );
}

"use client";

import { motion, useReducedMotion, type Variants } from "motion/react";
import type { ReactNode } from "react";

type Direction = "up" | "down" | "left" | "right";

type Props = {
  children: ReactNode;
  delay?: number;
  distance?: number;
  direction?: Direction;
  duration?: number;
  blur?: boolean;
  scale?: boolean;
  once?: boolean;
  amount?: number;
  as?: "div" | "section" | "article" | "p" | "span" | "li" | "h1" | "h2" | "h3" | "figure" | "blockquote" | "aside";
  className?: string;
};

export function ScrollReveal({
  children,
  delay = 0,
  distance = 32,
  direction = "up",
  duration = 1,
  blur = true,
  scale = false,
  once = true,
  amount = 0.15,
  as = "div",
  className,
}: Props) {
  const prefersReduced = useReducedMotion();

  const offset = (() => {
    switch (direction) {
      case "up":
        return { x: 0, y: distance };
      case "down":
        return { x: 0, y: -distance };
      case "left":
        return { x: distance, y: 0 };
      case "right":
        return { x: -distance, y: 0 };
    }
  })();

  const variants: Variants = prefersReduced
    ? { hidden: { opacity: 1, x: 0, y: 0 }, visible: { opacity: 1, x: 0, y: 0 } }
    : {
        hidden: {
          opacity: 0,
          x: offset.x,
          y: offset.y,
          filter: blur ? "blur(6px)" : "blur(0px)",
          scale: scale ? 0.96 : 1,
        },
        visible: {
          opacity: 1,
          x: 0,
          y: 0,
          filter: "blur(0px)",
          scale: 1,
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
      viewport={{ once, amount }}
    >
      {children}
    </Component>
  );
}

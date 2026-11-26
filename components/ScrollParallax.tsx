"use client";

import { useRef, type ReactNode } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";

type Props = {
  children: ReactNode;
  offset?: number;
  className?: string;
  as?: "div" | "aside" | "figure" | "span";
};

export function ScrollParallax({
  children,
  offset = 60,
  className,
  as = "div",
}: Props) {
  const prefersReduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const rawY = useTransform(scrollYProgress, [0, 1], [offset, -offset]);
  const y = useSpring(rawY, { stiffness: 80, damping: 22, mass: 0.6 });

  const Component = motion[as];

  return (
    <Component
      ref={ref}
      style={prefersReduced ? undefined : { y }}
      className={className}
    >
      {children}
    </Component>
  );
}

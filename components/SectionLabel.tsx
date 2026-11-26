"use client";

import { GoldRule } from "./GoldRule";

type Props = {
  number: string;
  label: string;
  className?: string;
  tone?: "ink" | "bone";
  align?: "left" | "right";
};

export function SectionLabel({ number, label, className = "", tone = "ink", align = "left" }: Props) {
  const colorText = tone === "ink" ? "text-gold-200" : "text-gold-400";
  return (
    <div className={`flex items-baseline gap-4 ${align === "right" ? "flex-row-reverse" : ""} ${className}`}>
      <span className={`caps-sm ${colorText} shrink-0`}>
        N° {number}
      </span>
      <span className="relative inline-block flex-1" style={{ maxWidth: "6rem" }}>
        <GoldRule className="absolute inset-x-0 top-1/2 -translate-y-1/2" origin={align} duration={1.2} />
      </span>
      <span className={`caps-sm ${colorText} shrink-0`}>{label}</span>
    </div>
  );
}

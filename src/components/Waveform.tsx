"use client";

import { motion, useReducedMotion } from "framer-motion";

/**
 * Builds a repeating ECG / doppler trace: flat baseline, a small P wave,
 * a sharp QRS spike, then a rounded T wave. This is the brand heartbeat.
 */
function ecgPath(cycles: number, w: number, midY: number, h: number): string {
  let d = `M0 ${midY}`;
  for (let i = 0; i < cycles; i++) {
    const x = i * w;
    d += ` H${(x + w * 0.14).toFixed(1)}`;
    // P wave (gentle bump up)
    d += ` q ${(w * 0.05).toFixed(1)} ${(-h * 0.18).toFixed(1)} ${(w * 0.1).toFixed(1)} 0`;
    d += ` H${(x + w * 0.34).toFixed(1)}`;
    // QRS complex
    d += ` L${(x + w * 0.38).toFixed(1)} ${(midY + h * 0.16).toFixed(1)}`; // Q dip
    d += ` L${(x + w * 0.43).toFixed(1)} ${(h * 0.06).toFixed(1)}`; // R spike (near top)
    d += ` L${(x + w * 0.48).toFixed(1)} ${(midY + h * 0.42).toFixed(1)}`; // S dip
    d += ` L${(x + w * 0.53).toFixed(1)} ${midY.toFixed(1)}`; // back to baseline
    // T wave (rounded bump up)
    d += ` q ${(w * 0.1).toFixed(1)} ${(-h * 0.26).toFixed(1)} ${(w * 0.2).toFixed(1)} 0`;
    d += ` H${(x + w).toFixed(1)}`;
  }
  return d;
}

type Props = {
  variant?: "hero" | "divider";
  className?: string;
};

export default function Waveform({ variant = "divider", className }: Props) {
  const reduce = useReducedMotion();

  const cycles = variant === "hero" ? 5 : 7;
  const cycleW = 240;
  const width = cycles * cycleW;
  const height = variant === "hero" ? 120 : 56;
  const midY = height / 2;
  const d = ecgPath(cycles, cycleW, midY, height);

  const strokeW = variant === "hero" ? 3 : 2;

  return (
    <div className={className} aria-hidden="true">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        preserveAspectRatio="none"
        className="h-full w-full overflow-visible"
        role="presentation"
      >
        {/* soft glow layer, breathes after the line draws */}
        <motion.path
          d={d}
          fill="none"
          stroke="#C9962E"
          strokeWidth={strokeW + 4}
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity={0.18}
          style={{ filter: "blur(3px)" }}
          initial={reduce ? { opacity: 0.18 } : { opacity: 0 }}
          animate={
            reduce
              ? { opacity: 0.18 }
              : { opacity: [0, 0.28, 0.14, 0.28] }
          }
          transition={
            reduce
              ? undefined
              : { duration: 4, delay: 1.8, repeat: Infinity, ease: "easeInOut" }
          }
        />
        {/* crisp trace, draws left to right once */}
        <motion.path
          d={d}
          fill="none"
          stroke="#C9962E"
          strokeWidth={strokeW}
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={reduce ? { pathLength: 1 } : { pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={
            reduce ? { duration: 0 } : { duration: 1.9, ease: [0.65, 0, 0.35, 1] }
          }
        />
      </svg>
    </div>
  );
}

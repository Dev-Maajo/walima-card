"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { staggerContainer, fadeInUp, scaleIn } from "@/lib/animations";
import GoldDivider from "@/components/ui/GoldDivider";

// Genuine 8-pointed Islamic star medallion
// Constructed from two overlapping squares (S1 axis-aligned, S2 rotated 45°),
// both centered at (200,200) with corner radius 99. The 16-vertex star polygon
// alternates between the 8 outer tips and the 8 edge-intersection notches.
function StarMedallion() {
  return (
    <svg
      viewBox="0 0 400 400"
      className="absolute inset-0 w-full h-full"
      aria-hidden="true"
      style={{ opacity: 0.18 }}
      preserveAspectRatio="xMidYMid meet"
    >
      {/* Outer frame circles */}
      <circle cx="200" cy="200" r="175" fill="none" stroke="rgba(140,100,30,1)" strokeWidth="0.7" />
      <circle cx="200" cy="200" r="145" fill="none" stroke="rgba(140,100,30,1)" strokeWidth="0.35" strokeDasharray="3 7" />

      {/* The two overlapping squares */}
      <rect x="130" y="130" width="140" height="140" fill="none" stroke="rgba(140,100,30,1)" strokeWidth="0.55" />
      <rect x="130" y="130" width="140" height="140" fill="none" stroke="rgba(140,100,30,1)" strokeWidth="0.55" transform="rotate(45 200 200)" />

      {/* Inner octagon (intersection region) */}
      <polygon
        points="171,130 229,130 270,171 270,229 229,270 171,270 130,229 130,171"
        fill="rgba(176,128,48,0.1)"
        stroke="rgba(140,100,30,1)"
        strokeWidth="0.5"
      />

      {/* 8-pointed star */}
      <polygon
        points="130,130 171,130 200,101 229,130 270,130 270,171 299,200 270,229 270,270 229,270 200,299 171,270 130,270 130,229 101,200 130,171"
        fill="rgba(201,168,76,0.07)"
        stroke="rgba(140,100,30,1)"
        strokeWidth="1.4"
        strokeLinejoin="miter"
      />

      {/* Axis and diagonal guide lines */}
      <line x1="200" y1="25" x2="200" y2="375" stroke="rgba(140,100,30,1)" strokeWidth="0.3" />
      <line x1="25" y1="200" x2="375" y2="200" stroke="rgba(140,100,30,1)" strokeWidth="0.3" />
      <line x1="64" y1="64" x2="336" y2="336" stroke="rgba(140,100,30,1)" strokeWidth="0.2" />
      <line x1="336" y1="64" x2="64" y2="336" stroke="rgba(140,100,30,1)" strokeWidth="0.2" />

      {/* Center point */}
      <circle cx="200" cy="200" r="9" fill="none" stroke="rgba(140,100,30,1)" strokeWidth="0.8" />
      <circle cx="200" cy="200" r="3.5" fill="rgba(176,128,48,1)" />
    </svg>
  );
}

// Fine girih-lattice: diamond (tilted square) tiling — a core Islamic geometric motif
function GirihPattern() {
  return (
    <svg className="absolute inset-0 w-full h-full" aria-hidden="true" style={{ opacity: 0.16 }}>
      <defs>
        <pattern id="gallery-girih" x="0" y="0" width="48" height="48" patternUnits="userSpaceOnUse">
          {/* Diamond centered at (24,24) with vertices at edge midpoints */}
          <rect
            x="7.05" y="7.05" width="33.9" height="33.9"
            fill="none"
            stroke="rgba(140,100,30,1)"
            strokeWidth="0.85"
            transform="rotate(45 24 24)"
          />
          {/* Corner dots where adjacent diamonds meet */}
          <circle cx="0"  cy="24" r="1.8" fill="rgba(140,100,30,0.9)" />
          <circle cx="48" cy="24" r="1.8" fill="rgba(140,100,30,0.9)" />
          <circle cx="24" cy="0"  r="1.8" fill="rgba(140,100,30,0.9)" />
          <circle cx="24" cy="48" r="1.8" fill="rgba(140,100,30,0.9)" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#gallery-girih)" />
    </svg>
  );
}

// Pointed arch / mihrab repeat — the iconic arched niche of Islamic architecture
function ArchPattern() {
  return (
    <svg className="absolute inset-0 w-full h-full" aria-hidden="true" style={{ opacity: 0.15 }}>
      <defs>
        <pattern id="gallery-mihrab" x="0" y="0" width="64" height="90" patternUnits="userSpaceOnUse">
          {/* Outer pointed arch — cubic bezier meeting at apex */}
          <path
            d="M8 90 L8 52 C8 8 32 2 32 2 C32 2 56 8 56 52 L56 90"
            fill="none"
            stroke="rgba(140,100,30,1)"
            strokeWidth="1.1"
          />
          {/* Inner arch line */}
          <path
            d="M15 90 L15 56 C15 22 32 14 32 14 C32 14 49 22 49 56 L49 90"
            fill="none"
            stroke="rgba(140,100,30,0.5)"
            strokeWidth="0.45"
          />
          {/* Keystone dot at apex */}
          <circle cx="32" cy="4.5" r="2.5" fill="rgba(140,100,30,0.65)" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#gallery-mihrab)" />
    </svg>
  );
}

export default function Gallery() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-5% 0px" });

  return (
    <section
      ref={ref}
      className="relative py-16 md:py-24 px-6 overflow-hidden"
      style={{ background: "var(--ivory)" }}
    >
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="text-center mb-10 flex flex-col items-center gap-3"
        >
          <motion.p
            variants={fadeInUp}
            className="text-xs tracking-[0.42em] uppercase"
            style={{ fontFamily: "var(--font-cinzel)", color: "var(--gold)" }}
          >
            14th November 2026 · Mumbai
          </motion.p>
          <motion.h2
            variants={fadeInUp}
            className="text-3xl sm:text-4xl"
            style={{ fontFamily: "var(--font-cinzel)", fontWeight: 400, color: "var(--text)" }}
          >
            An Evening of Blessings
          </motion.h2>
          <GoldDivider className="w-52" />
        </motion.div>

        {/* 3-panel ornamental grid */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-[1.55fr_1fr] gap-4 md:auto-rows-[230px]"
        >
          {/* Panel 1 — featured: Islamic star medallion + couple names */}
          <motion.div
            variants={scaleIn}
            className="relative overflow-hidden md:row-span-2 aspect-[4/3] md:aspect-auto"
            style={{
              borderRadius: "16px",
              border: "1px solid rgba(176,128,48,0.22)",
              background: "linear-gradient(160deg, #f2ebd8 0%, #e8d49a 45%, #f2ebd8 100%)",
              boxShadow: "0 6px 32px rgba(0,0,0,0.07)",
            }}
          >
            <StarMedallion />

            {/* Warm radial glow */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  "radial-gradient(ellipse at 50% 48%, rgba(201,168,76,0.18) 0%, transparent 60%)",
              }}
            />

            {/* Content overlay */}
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 px-8 text-center">
              <p
                className="arabic text-xl"
                style={{ color: "var(--gold)", opacity: 0.72, lineHeight: 1.8 }}
              >
                بَارَكَ اللَّهُ لَكُمَا
              </p>
              <p
                className="mt-1"
                style={{
                  fontFamily: "var(--font-great-vibes)",
                  fontSize: "clamp(1.9rem, 5vw, 2.75rem)",
                  color: "var(--text)",
                  textShadow: "0 2px 22px rgba(176,128,48,0.22)",
                  lineHeight: 1.3,
                }}
              >
                Mohd Maaz &amp; Misba
              </p>
              <div className="flex items-center gap-3 w-28 my-1">
                <div className="flex-1 h-px" style={{ background: "rgba(176,128,48,0.32)" }} />
                <div
                  className="w-1.5 h-1.5 shrink-0"
                  style={{ background: "var(--gold-accent)", transform: "rotate(45deg)" }}
                />
                <div className="flex-1 h-px" style={{ background: "rgba(176,128,48,0.32)" }} />
              </div>
              <p
                className="tracking-[0.25em] uppercase"
                style={{
                  fontFamily: "var(--font-cinzel)",
                  color: "var(--gold-dark)",
                  fontSize: "10px",
                }}
              >
                Walima Reception · 14 November 2026
              </p>
            </div>
          </motion.div>

          {/* Panel 2 — girih lattice */}
          <motion.div
            variants={scaleIn}
            className="relative overflow-hidden aspect-[3/2] md:aspect-auto"
            style={{
              borderRadius: "16px",
              border: "1px solid rgba(176,128,48,0.16)",
              background: "linear-gradient(135deg, #f5edda 0%, #eee0bc 100%)",
              boxShadow: "0 2px 14px rgba(0,0,0,0.04)",
            }}
          >
            <GirihPattern />
            {/* Center diamond ornament */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div
                className="w-9 h-9"
                style={{
                  border: "1px solid rgba(176,128,48,0.28)",
                  background: "rgba(201,168,76,0.07)",
                  transform: "rotate(45deg)",
                }}
              />
            </div>
          </motion.div>

          {/* Panel 3 — pointed arch */}
          <motion.div
            variants={scaleIn}
            className="relative overflow-hidden aspect-[3/2] md:aspect-auto"
            style={{
              borderRadius: "16px",
              border: "1px solid rgba(176,128,48,0.16)",
              background: "linear-gradient(145deg, #efe8d2 0%, #e3d3aa 100%)",
              boxShadow: "0 2px 14px rgba(0,0,0,0.04)",
            }}
          >
            <ArchPattern />
            {/* Center circular ornament */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div
                className="w-7 h-7 rounded-full"
                style={{
                  border: "1px solid rgba(176,128,48,0.28)",
                  background: "rgba(201,168,76,0.07)",
                }}
              />
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { staggerContainer, fadeInUp, scaleIn } from "@/lib/animations";
import GoldDivider from "@/components/ui/GoldDivider";

// Evocative labels and warm gradient palettes for Islamic luxury aesthetic
const tiles = [
  {
    label: "Geometric Artistry",
    gradient: "linear-gradient(145deg, #f0ead8 0%, #e8d9b0 50%, #f0ead8 100%)",
    pattern: "geometric",
    span: "md:col-span-1 md:row-span-2",
    aspect: "aspect-[3/4]",
  },
  {
    label: "Floral Grace",
    gradient: "linear-gradient(135deg, #f5eedc 0%, #eddfc0 60%, #f5eedc 100%)",
    pattern: "floral",
    span: "",
    aspect: "aspect-square",
  },
  {
    label: "Arched Halls",
    gradient: "linear-gradient(160deg, #eee5cc 0%, #e2d5ae 50%, #eee5cc 100%)",
    pattern: "arch",
    span: "",
    aspect: "aspect-square",
  },
  {
    label: "Lattice & Light",
    gradient: "linear-gradient(120deg, #f2eadb 0%, #e5d8b8 50%, #f2eadb 100%)",
    pattern: "lattice",
    span: "",
    aspect: "aspect-square",
  },
  {
    label: "Marble & Gold",
    gradient: "linear-gradient(150deg, #f0e8d0 0%, #ead4a0 50%, #f0e8d0 100%)",
    pattern: "marble",
    span: "md:col-span-1 md:row-span-2",
    aspect: "aspect-[3/4]",
  },
  {
    label: "Calligraphy",
    gradient: "linear-gradient(130deg, #ede5d0 0%, #e2d6b6 60%, #ede5d0 100%)",
    pattern: "calligraphy",
    span: "",
    aspect: "aspect-square",
  },
];

// Subtle Islamic-inspired SVG patterns per tile type
function Pattern({ type }: { type: string }) {
  if (type === "geometric") {
    return (
      <svg className="absolute inset-0 w-full h-full opacity-[0.22]" aria-hidden="true">
        <defs>
          <pattern id="geo" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
            <polygon points="20,2 38,12 38,28 20,38 2,28 2,12" fill="none" stroke="rgba(140,100,30,0.7)" strokeWidth="0.8"/>
            <line x1="20" y1="2" x2="20" y2="38" stroke="rgba(140,100,30,0.3)" strokeWidth="0.4"/>
            <line x1="2" y1="20" x2="38" y2="20" stroke="rgba(140,100,30,0.3)" strokeWidth="0.4"/>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#geo)"/>
      </svg>
    );
  }
  if (type === "lattice") {
    return (
      <svg className="absolute inset-0 w-full h-full opacity-[0.2]" aria-hidden="true">
        <defs>
          <pattern id="lat" x="0" y="0" width="24" height="24" patternUnits="userSpaceOnUse">
            <circle cx="12" cy="12" r="4" fill="none" stroke="rgba(140,100,30,0.8)" strokeWidth="0.7"/>
            <line x1="0" y1="12" x2="24" y2="12" stroke="rgba(140,100,30,0.3)" strokeWidth="0.4"/>
            <line x1="12" y1="0" x2="12" y2="24" stroke="rgba(140,100,30,0.3)" strokeWidth="0.4"/>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#lat)"/>
      </svg>
    );
  }
  if (type === "arch") {
    return (
      <svg className="absolute inset-0 w-full h-full opacity-[0.18]" aria-hidden="true">
        <defs>
          <pattern id="arc" x="0" y="0" width="60" height="80" patternUnits="userSpaceOnUse">
            <path d="M10 80 L10 40 Q30 10 50 40 L50 80" fill="none" stroke="rgba(140,100,30,0.7)" strokeWidth="0.9"/>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#arc)"/>
      </svg>
    );
  }
  // Calligraphy / floral / marble — single star motif
  return (
    <svg className="absolute inset-0 w-full h-full opacity-[0.14]" aria-hidden="true">
      <defs>
        <pattern id={`star-${type}`} x="0" y="0" width="48" height="48" patternUnits="userSpaceOnUse">
          <path d="M24 6L27 18H39L29.5 25L33 37L24 30L15 37L18.5 25L9 18H21Z"
            fill="rgba(140,100,30,0.5)" stroke="rgba(140,100,30,0.4)" strokeWidth="0.5"/>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#star-${type})`}/>
    </svg>
  );
}

export default function Gallery() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-5% 0px" });

  return (
    <section
      ref={ref}
      className="relative py-24 md:py-32 px-6 overflow-hidden"
      style={{ background: "var(--ivory)" }}
    >
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="text-center mb-14 flex flex-col items-center gap-4"
        >
          <motion.p
            variants={fadeInUp}
            className="text-xs tracking-[0.42em] uppercase"
            style={{ fontFamily: "var(--font-cinzel)", color: "var(--gold)" }}
          >
            Aesthetic Gallery
          </motion.p>
          <motion.h2
            variants={fadeInUp}
            className="text-3xl sm:text-4xl"
            style={{ fontFamily: "var(--font-cinzel)", fontWeight: 400, color: "var(--text)" }}
          >
            The Venue
          </motion.h2>
          <GoldDivider className="w-52" />
          <motion.p
            variants={fadeInUp}
            className="text-sm italic max-w-sm"
            style={{ fontFamily: "var(--font-cormorant)", color: "var(--text-light)" }}
          >
            Halai Memon Jamatkhana — a space of elegance, heritage, and warmth
          </motion.p>
        </motion.div>

        {/* Grid */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4 md:auto-rows-[190px]"
        >
          {tiles.map((tile, i) => (
            <motion.div
              key={i}
              variants={scaleIn}
              className={`relative overflow-hidden cursor-default group ${tile.span} ${tile.aspect} md:aspect-auto`}
              style={{
                border: "1px solid rgba(176,128,48,0.14)",
                boxShadow: "0 2px 12px rgba(0,0,0,0.04)",
              }}
            >
              {/* Background gradient */}
              <div
                className="absolute inset-0 transition-transform duration-700 group-hover:scale-[1.03]"
                style={{ background: tile.gradient }}
              />

              {/* Pattern overlay */}
              <Pattern type={tile.pattern} />

              {/* Hover shimmer */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-600 pointer-events-none"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(201,168,76,0.08) 0%, transparent 55%)",
                }}
              />

              {/* Border hover highlight */}
              <div
                className="absolute inset-0 transition-all duration-500 pointer-events-none"
                style={{
                  border: "1px solid rgba(176,128,48,0.08)",
                  boxShadow: "inset 0 0 0 0 rgba(176,128,48,0)",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLDivElement).style.borderColor =
                    "rgba(176,128,48,0.28)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLDivElement).style.borderColor =
                    "rgba(176,128,48,0.08)";
                }}
              />

              {/* Label */}
              <div className="absolute inset-0 flex items-center justify-center">
                <p
                  className="text-xs tracking-[0.25em] uppercase opacity-35 group-hover:opacity-55 transition-opacity duration-400"
                  style={{ fontFamily: "var(--font-cinzel)", color: "var(--gold-dark)" }}
                >
                  {tile.label}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

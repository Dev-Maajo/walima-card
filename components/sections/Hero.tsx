"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { gsap } from "gsap";
import GoldDivider from "@/components/ui/GoldDivider";
import FloatingParticles from "@/components/ui/FloatingParticles";

const GROOM_LINE1 = "Mohd Maaz";
const GROOM_LINE2 = "Shaikh";
const BRIDE_LINE1 = "Misba";
const BRIDE_LINE2 = "Qureshi";

function CornerOrnament({ position }: { position: "tl" | "tr" | "bl" | "br" }) {
  const flip = {
    tl: "scale(1,1)",
    tr: "scale(-1,1)",
    bl: "scale(1,-1)",
    br: "scale(-1,-1)",
  };
  return (
    <div
      className="absolute w-12 h-12 sm:w-16 sm:h-16"
      style={{
        top: position.startsWith("t") ? "1.25rem" : "auto",
        bottom: position.startsWith("b") ? "1.25rem" : "auto",
        left: position.endsWith("l") ? "1.25rem" : "auto",
        right: position.endsWith("r") ? "1.25rem" : "auto",
        opacity: 0.35,
      }}
      aria-hidden="true"
    >
      <svg viewBox="0 0 56 56" fill="none" style={{ transform: flip[position] }}>
        <path d="M2 2L2 22M2 2L22 2" stroke="var(--gold)" strokeWidth="1.3" />
        <path d="M8 2L8 8L2 8" stroke="var(--gold)" strokeWidth="0.7" opacity="0.6" />
      </svg>
    </div>
  );
}

export default function Hero() {
  const gsapCtxRef = useRef<ReturnType<typeof gsap.context> | null>(null);
  const titleRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!titleRef.current) return;

    gsapCtxRef.current = gsap.context(() => {
      gsap.fromTo(
        ".hero-word",
        { opacity: 0, y: 48, filter: "blur(8px)" },
        {
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
          duration: 1.2,
          stagger: 0.12,
          ease: "power4.out",
          delay: 0.3,
        }
      );
    }, titleRef);

    return () => gsapCtxRef.current?.revert();
  }, []);

  const scrollToNext = () => {
    document.getElementById("bismillah")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
      style={{ background: "var(--ivory)" }}
    >
      {/* Warm ambient particles */}
      <FloatingParticles count={38} color="160, 120, 54" />

      {/* Central warm glow */}
      <div
        className="absolute inset-0 flex items-center justify-center pointer-events-none"
        aria-hidden="true"
      >
        <div
          className="w-[60vw] h-[60vw] max-w-xl max-h-xl rounded-full glow-pulse"
          style={{
            background:
              "radial-gradient(circle, rgba(201,168,76,0.12) 0%, transparent 68%)",
          }}
        />
      </div>

      {/* Soft vignette */}
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 55%, rgba(245,240,231,0.55) 100%)",
        }}
      />

      {/* Corner ornaments */}
      <CornerOrnament position="tl" />
      <CornerOrnament position="tr" />
      <CornerOrnament position="bl" />
      <CornerOrnament position="br" />

      {/* Main content */}
      <div
        ref={titleRef}
        className="relative z-10 flex flex-col items-center gap-4 px-6 text-center"
      >
        {/* "Walima Reception of" */}
        <motion.p
          initial={{ opacity: 0, letterSpacing: "0.5em" }}
          animate={{ opacity: 0.55, letterSpacing: "0.3em" }}
          transition={{ duration: 1.8, delay: 0.15 }}
          className="text-xs uppercase tracking-widest"
          style={{ fontFamily: "var(--font-cinzel)", color: "var(--text-light)" }}
        >
          Walima Reception of
        </motion.p>

        {/* Groom name */}
        <div className="flex flex-col items-center" aria-label="Mohd Maaz Shaikh">
          <div className="flex gap-2 justify-center flex-wrap">
            {[GROOM_LINE1, GROOM_LINE2].map((word, i) => (
              <span
                key={i}
                className="hero-word inline-block text-4xl sm:text-6xl lg:text-7xl"
                style={{
                  fontFamily: "var(--font-great-vibes)",
                  opacity: 0,
                  color: "var(--text)",
                  textShadow: "0 2px 24px rgba(176,128,48,0.14)",
                }}
              >
                {word}
              </span>
            ))}
          </div>
        </div>

        {/* Ampersand divider */}
        <div className="flex items-center gap-5 w-full max-w-[200px]">
          <div
            className="flex-1 h-px"
            style={{ background: "rgba(176,128,48,0.3)" }}
          />
          <span
            className="text-3xl leading-none"
            style={{ fontFamily: "var(--font-great-vibes)", color: "var(--gold)" }}
          >
            &amp;
          </span>
          <div
            className="flex-1 h-px"
            style={{ background: "rgba(176,128,48,0.3)" }}
          />
        </div>

        {/* Bride name */}
        <div className="flex flex-col items-center" aria-label="Misba Qureshi">
          <div className="flex gap-2 justify-center flex-wrap">
            {[BRIDE_LINE1, BRIDE_LINE2].map((word, i) => (
              <span
                key={i}
                className="hero-word inline-block text-4xl sm:text-6xl lg:text-7xl"
                style={{
                  fontFamily: "var(--font-great-vibes)",
                  opacity: 0,
                  color: "var(--text)",
                  textShadow: "0 2px 24px rgba(176,128,48,0.14)",
                }}
              >
                {word}
              </span>
            ))}
          </div>
        </div>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 1.2 }}
          className="max-w-sm text-sm sm:text-base leading-relaxed italic mt-2"
          style={{ fontFamily: "var(--font-cormorant)", color: "var(--text-muted)" }}
        >
          Together with their families, they invite you to celebrate an evening
          of love, gratitude, and togetherness.
        </motion.p>

        {/* Date block */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.5 }}
          className="flex flex-col items-center gap-3 mt-3"
        >
          <GoldDivider className="w-52" />
          <p
            className="text-xs tracking-[0.28em] uppercase"
            style={{ fontFamily: "var(--font-cinzel)", color: "var(--text-muted)" }}
          >
            Saturday · 14th November 2026
          </p>
          <p
            className="text-xs tracking-widest"
            style={{ fontFamily: "var(--font-cinzel)", color: "var(--gold)" }}
          >
            8:30 PM · Mumbai
          </p>
          <GoldDivider className="w-52 mt-1" />
        </motion.div>

        {/* CTA */}
        <motion.button
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 1.9 }}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          onClick={scrollToNext}
          className="mt-4 px-8 py-3 text-xs tracking-[0.28em] uppercase cursor-pointer transition-all duration-500"
          style={{
            fontFamily: "var(--font-cinzel)",
            border: "1px solid rgba(176,128,48,0.35)",
            color: "var(--text-muted)",
            background: "transparent",
          }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLButtonElement).style.borderColor =
              "rgba(176,128,48,0.65)";
            (e.currentTarget as HTMLButtonElement).style.background =
              "rgba(176,128,48,0.05)";
            (e.currentTarget as HTMLButtonElement).style.color = "var(--text)";
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLButtonElement).style.borderColor =
              "rgba(176,128,48,0.35)";
            (e.currentTarget as HTMLButtonElement).style.background = "transparent";
            (e.currentTarget as HTMLButtonElement).style.color =
              "var(--text-muted)";
          }}
        >
          View Invitation
        </motion.button>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.6, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        aria-hidden="true"
      >
        <p
          className="text-xs tracking-[0.3em] uppercase"
          style={{ fontFamily: "var(--font-cinzel)", color: "rgba(90,74,50,0.35)" }}
        >
          Scroll
        </p>
        <motion.div
          animate={{ y: [0, 7, 0] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
          className="w-px h-7"
          style={{
            background:
              "linear-gradient(to bottom, rgba(176,128,48,0.45), transparent)",
          }}
        />
      </motion.div>
    </section>
  );
}

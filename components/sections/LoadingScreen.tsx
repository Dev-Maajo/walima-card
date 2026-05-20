"use client";

import { useEffect, useState, useRef } from "react";
import { motion } from "framer-motion";

interface LoadingScreenProps {
  onComplete: () => void;
}

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);
  const [reveal, setReveal] = useState(false);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  useEffect(() => {
    const revealTimer = setTimeout(() => setReveal(true), 350);
    const duration = 2400;
    const startTime = Date.now();

    const tick = () => {
      const elapsed = Date.now() - startTime;
      const p = Math.min((elapsed / duration) * 100, 100);
      setProgress(Math.round(p));
      if (p < 100) {
        requestAnimationFrame(tick);
      } else {
        setTimeout(() => onCompleteRef.current(), 700);
      }
    };

    const rafId = requestAnimationFrame(tick);
    return () => {
      clearTimeout(revealTimer);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 1.1, ease: [0.16, 1, 0.3, 1] } }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden"
      style={{ background: "var(--ivory)" }}
    >
      {/* Ambient warm glow */}
      <div
        className="absolute inset-0 flex items-center justify-center pointer-events-none glow-pulse"
        aria-hidden="true"
      >
        <div
          className="w-72 h-72 rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(201,168,76,0.18) 0%, transparent 70%)",
          }}
        />
      </div>

      {/* Soft vignette edges */}
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 50%, rgba(245,240,231,0.6) 100%)",
        }}
      />

      <div className="relative z-10 flex flex-col items-center gap-7 px-8 text-center">
        {/* Top gold line */}
        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
          className="w-24 h-px"
          style={{
            background:
              "linear-gradient(to right, transparent, rgba(176,128,48,0.65), transparent)",
          }}
        />

        {/* Bismillah */}
        <motion.div
          initial={{ opacity: 0, y: 14, filter: "blur(10px)" }}
          animate={
            reveal
              ? { opacity: 1, y: 0, filter: "blur(0px)" }
              : { opacity: 0, y: 14, filter: "blur(10px)" }
          }
          transition={{ duration: 1.3, ease: [0.16, 1, 0.3, 1] }}
        >
          <p
            className="arabic text-4xl sm:text-5xl"
            style={{
              color: "var(--gold)",
              textShadow: "0 2px 20px rgba(176,128,48,0.22)",
              lineHeight: 1.8,
            }}
          >
            بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
          </p>
        </motion.div>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={reveal ? { opacity: 0.6, y: 0 } : { opacity: 0, y: 8 }}
          transition={{ duration: 1, delay: 0.2 }}
          style={{ fontFamily: "var(--font-cinzel)", color: "var(--text-muted)" }}
          className="text-xs tracking-[0.35em] uppercase"
        >
          A Blessed Walima Invitation
        </motion.p>

        {/* Bottom gold line */}
        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.25 }}
          className="w-24 h-px"
          style={{
            background:
              "linear-gradient(to right, transparent, rgba(176,128,48,0.65), transparent)",
          }}
        />

        {/* Progress track */}
        <div
          className="relative mt-1 w-40 h-px overflow-hidden"
          style={{ background: "rgba(176,128,48,0.12)" }}
        >
          <div
            className="absolute inset-y-0 left-0"
            style={{
              width: `${progress}%`,
              background: "linear-gradient(to right, #8B6520, #D4AF55, #8B6520)",
              transition: "width 0.1s linear",
            }}
          />
        </div>
      </div>
    </motion.div>
  );
}

"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { staggerContainer, fadeInUp, blurReveal } from "@/lib/animations";
import FloatingParticles from "@/components/ui/FloatingParticles";

export default function Dua() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-10% 0px" });

  return (
    <section
      ref={ref}
      className="relative min-h-[85vh] flex items-center justify-center py-28 px-6 overflow-hidden"
      style={{ background: "var(--ivory-deep)" }}
    >
      <div className="absolute top-0 inset-x-0 section-divider" aria-hidden="true" />
      <div className="absolute bottom-0 inset-x-0 section-divider" aria-hidden="true" />

      {/* Warm ambient particles */}
      <FloatingParticles count={20} color="160, 120, 54" />

      {/* Radial glow */}
      <div
        className="absolute inset-0 flex items-center justify-center pointer-events-none glow-pulse"
        aria-hidden="true"
      >
        <div
          className="w-[480px] h-[480px] rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(201,168,76,0.1) 0%, transparent 65%)",
          }}
        />
      </div>

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        className="relative z-10 max-w-2xl mx-auto text-center flex flex-col items-center gap-9"
      >
        {/* Label */}
        <motion.p
          variants={fadeInUp}
          className="text-xs tracking-[0.42em] uppercase"
          style={{ fontFamily: "var(--font-cinzel)", color: "var(--gold)" }}
        >
          A Prayer For The Blessed Couple
        </motion.p>

        {/* Arabic Dua */}
        <motion.div variants={blurReveal} className="relative">
          <div
            className="absolute inset-0 blur-3xl opacity-20 pointer-events-none"
            style={{
              background:
                "radial-gradient(circle, rgba(201,168,76,0.5) 0%, transparent 60%)",
            }}
          />
          <p
            className="arabic relative text-3xl sm:text-4xl"
            style={{
              color: "var(--gold)",
              lineHeight: 2,
              textShadow: "0 2px 20px rgba(176,128,48,0.18)",
            }}
          >
            رَبَّنَا هَبْ لَنَا مِنْ أَزْوَاجِنَا وَذُرِّيَّاتِنَا قُرَّةَ أَعْيُنٍ وَاجْعَلْنَا لِلْمُتَّقِينَ إِمَامًا
          </p>
        </motion.div>

        {/* Divider */}
        <motion.div
          variants={fadeInUp}
          className="flex items-center gap-4 w-44"
        >
          <div
            className="flex-1 h-px"
            style={{
              background:
                "linear-gradient(to right, transparent, rgba(176,128,48,0.4))",
            }}
          />
          <div
            className="w-1 h-1 rotate-45"
            style={{ background: "var(--gold-accent)", opacity: 0.75 }}
          />
          <div
            className="flex-1 h-px"
            style={{
              background:
                "linear-gradient(to left, transparent, rgba(176,128,48,0.4))",
            }}
          />
        </motion.div>

        {/* Transliteration */}
        <motion.p
          variants={fadeInUp}
          className="text-sm sm:text-base leading-loose"
          style={{
            fontFamily: "var(--font-cormorant)",
            fontStyle: "italic",
            color: "var(--text-muted)",
            letterSpacing: "0.02em",
          }}
        >
          &ldquo;Rabbana hablana min azwajina wa dhurriyyatina qurrata a&lsquo;yunin
          waj&lsquo;alna lil-muttaqina imama.&rdquo;
        </motion.p>

        {/* Translation */}
        <motion.p
          variants={fadeInUp}
          className="text-sm sm:text-base leading-relaxed max-w-lg"
          style={{ fontFamily: "var(--font-cormorant)", color: "var(--text-light)" }}
        >
          &ldquo;Our Lord, grant us from among our wives and offspring comfort to our
          eyes, and make us an example for the righteous.&rdquo;
        </motion.p>

        {/* Reference */}
        <motion.p
          variants={fadeInUp}
          className="text-xs tracking-widest"
          style={{ fontFamily: "var(--font-cinzel)", color: "var(--gold)" }}
        >
          — Surah Al-Furqan · 25:74
        </motion.p>

        {/* Closing note */}
        <motion.div
          variants={fadeInUp}
          className="w-full mt-2 p-7 glass-card text-center"
        >
          <p
            className="text-sm leading-loose italic"
            style={{ fontFamily: "var(--font-cormorant)", color: "var(--text-light)" }}
          >
            Your presence, prayers, and blessings would be our greatest honour.
            <br />
            May Allah fill this home with love, mercy, and tranquility.
          </p>
          <p
            className="arabic mt-5 text-xl"
            style={{ color: "var(--gold)", opacity: 0.75 }}
          >
            بَارَكَ اللَّهُ لَكُمَا وَبَارَكَ عَلَيْكُمَا
          </p>
          <p
            className="text-xs italic mt-2"
            style={{ fontFamily: "var(--font-cormorant)", color: "var(--text-light)" }}
          >
            May Allah bless you both and shower His blessings upon you
          </p>
        </motion.div>
      </motion.div>
    </section>
  );
}

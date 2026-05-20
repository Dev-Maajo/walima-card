"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { staggerContainer, fadeInUp, blurReveal } from "@/lib/animations";

export default function Bismillah() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-12% 0px" });

  return (
    <section
      id="bismillah"
      ref={ref}
      className="relative min-h-screen flex items-center justify-center overflow-hidden py-28 px-6"
      style={{ background: "var(--ivory-deep)" }}
    >
      {/* Ambient glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none glow-pulse"
        aria-hidden="true"
      >
        <div
          className="w-[480px] h-[480px] rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(201,168,76,0.12) 0%, transparent 68%)",
          }}
        />
      </div>

      {/* Soft top edge */}
      <div className="absolute top-0 inset-x-0 section-divider" aria-hidden="true" />
      <div className="absolute bottom-0 inset-x-0 section-divider" aria-hidden="true" />

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        className="relative z-10 max-w-3xl mx-auto text-center flex flex-col items-center gap-10"
      >
        {/* Label */}
        <motion.p
          variants={fadeInUp}
          className="text-xs tracking-[0.42em] uppercase"
          style={{ fontFamily: "var(--font-cinzel)", color: "var(--gold)" }}
        >
          In The Name of Allah
        </motion.p>

        {/* Bismillah Arabic */}
        <motion.div variants={blurReveal} className="relative">
          <div
            className="absolute inset-0 blur-3xl opacity-25 pointer-events-none"
            style={{
              background:
                "radial-gradient(circle, rgba(201,168,76,0.45) 0%, transparent 60%)",
            }}
          />
          <p
            className="arabic relative text-4xl sm:text-5xl md:text-6xl"
            style={{
              color: "var(--gold)",
              lineHeight: 1.8,
              textShadow: "0 2px 20px rgba(176,128,48,0.2)",
            }}
          >
            بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
          </p>
        </motion.div>

        {/* Divider */}
        <motion.div
          variants={fadeInUp}
          className="flex items-center gap-4 w-52"
        >
          <div
            className="flex-1 h-px"
            style={{
              background:
                "linear-gradient(to right, transparent, rgba(176,128,48,0.4))",
            }}
          />
          <div
            className="w-1.5 h-1.5 rotate-45"
            style={{ background: "var(--gold-accent)", opacity: 0.8 }}
          />
          <div
            className="flex-1 h-px"
            style={{
              background:
                "linear-gradient(to left, transparent, rgba(176,128,48,0.4))",
            }}
          />
        </motion.div>

        {/* Quranic verse */}
        <motion.p
          variants={blurReveal}
          className="arabic text-xl sm:text-2xl md:text-3xl leading-loose"
          style={{ color: "var(--text-muted)" }}
        >
          وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً
        </motion.p>

        {/* Translation */}
        <motion.p
          variants={fadeInUp}
          className="text-sm sm:text-base leading-relaxed italic max-w-xl"
          style={{ fontFamily: "var(--font-cormorant)", color: "var(--text-light)" }}
        >
          &ldquo;And of His signs is that He created for you from yourselves mates that
          you may find tranquility in them; and He placed between you affection
          and mercy.&rdquo;
        </motion.p>

        {/* Reference */}
        <motion.p
          variants={fadeInUp}
          className="text-xs tracking-widest"
          style={{ fontFamily: "var(--font-cinzel)", color: "var(--gold)" }}
        >
          — Surah Ar-Rum · 30:21
        </motion.p>
      </motion.div>
    </section>
  );
}

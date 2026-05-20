"use client";

import { motion } from "framer-motion";

export default function Footer() {
  return (
    <footer
      className="relative py-14 px-6 overflow-hidden"
      style={{ background: "var(--ivory)" }}
    >
      {/* Top border */}
      <div className="absolute top-0 inset-x-0 section-divider" aria-hidden="true" />

      <div className="max-w-xl mx-auto flex flex-col items-center gap-6 text-center">
        {/* Star ornament */}
        <div className="flex items-center gap-3 w-20">
          <div
            className="flex-1 h-px"
            style={{ background: "rgba(176,128,48,0.3)" }}
          />
          <svg
            width="13"
            height="13"
            viewBox="0 0 13 13"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M6.5 0.5L8 5H12.5L9 7.5L10.5 12L6.5 9.5L2.5 12L4 7.5L0.5 5H5Z"
              fill="var(--gold-accent)"
              opacity="0.7"
            />
          </svg>
          <div
            className="flex-1 h-px"
            style={{ background: "rgba(176,128,48,0.3)" }}
          />
        </div>

        {/* Names */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2 }}
          className="text-4xl sm:text-5xl"
          style={{ fontFamily: "var(--font-great-vibes)", color: "var(--text)" }}
        >
          Mohd Maaz &amp; Misba
        </motion.p>

        {/* Date */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.2 }}
          className="text-xs tracking-[0.28em] uppercase"
          style={{ fontFamily: "var(--font-cinzel)", color: "var(--gold)" }}
        >
          14th November 2026 · Mumbai
        </motion.p>

        {/* Mini divider */}
        <div className="flex items-center gap-3 w-16">
          <div
            className="flex-1 h-px"
            style={{ background: "rgba(176,128,48,0.22)" }}
          />
          <div
            className="w-1 h-1 rotate-45"
            style={{ background: "rgba(176,128,48,0.45)" }}
          />
          <div
            className="flex-1 h-px"
            style={{ background: "rgba(176,128,48,0.22)" }}
          />
        </div>

        {/* Arabic blessing */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.3 }}
          className="arabic text-2xl"
          style={{ color: "var(--gold)", opacity: 0.75 }}
        >
          بَارَكَ اللَّهُ لَكُمَا
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.4 }}
          className="text-xs italic"
          style={{ fontFamily: "var(--font-cormorant)", color: "var(--text-light)" }}
        >
          May Allah bless you both
        </motion.p>

        {/* Venue reminder */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.45 }}
          className="text-xs italic"
          style={{ fontFamily: "var(--font-cormorant)", color: "var(--text-light)", opacity: 0.7 }}
        >
          Halai Memon Jamatkhana · Crawford Market · Mumbai
        </motion.p>

        {/* Copyright */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.5 }}
          className="text-xs mt-2"
          style={{ fontFamily: "var(--font-cinzel)", color: "rgba(90,74,50,0.28)" }}
        >
          © 2026 · Crafted with love
        </motion.p>
      </div>
    </footer>
  );
}

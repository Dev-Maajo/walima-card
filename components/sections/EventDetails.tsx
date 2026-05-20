"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { staggerContainer, fadeInUp, scaleIn } from "@/lib/animations";
import GoldDivider from "@/components/ui/GoldDivider";

const details = [
  {
    icon: "◈",
    label: "Date",
    primary: "Saturday",
    secondary: "14th November 2026",
    tertiary: "3rd Jumada Al-Awwal 1448 AH",
  },
  {
    icon: "◉",
    label: "Time",
    primary: "8:30 PM",
    secondary: "Until 11:30 PM",
    tertiary: "Dinner & celebrations to follow",
  },
  {
    icon: "❖",
    label: "Venue",
    primary: "Halai Memon",
    secondary: "Jamatkhana",
    tertiary: "Near Crawford Market, Mumbai",
  },
];

export default function EventDetails() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-8% 0px" });

  return (
    <section
      ref={ref}
      className="relative py-24 md:py-32 px-6 overflow-hidden"
      style={{ background: "var(--ivory)" }}
    >
      {/* Subtle dot pattern */}
      <div
        className="absolute inset-0 opacity-[0.035] pointer-events-none"
        aria-hidden="true"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, rgba(176,128,48,0.9) 1px, transparent 0)",
          backgroundSize: "36px 36px",
        }}
      />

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
            You Are Cordially Invited
          </motion.p>
          <motion.h2
            variants={fadeInUp}
            className="text-3xl sm:text-4xl md:text-5xl"
            style={{
              fontFamily: "var(--font-cinzel)",
              fontWeight: 400,
              color: "var(--text)",
            }}
          >
            Walima Reception
          </motion.h2>
          <GoldDivider className="w-52 mt-1" />
          <motion.p
            variants={fadeInUp}
            className="text-sm sm:text-base max-w-md leading-relaxed italic mt-1"
            style={{ fontFamily: "var(--font-cormorant)", color: "var(--text-light)" }}
          >
            The families of Shaikh and Qureshi request the honour of your
            presence to celebrate this blessed union
          </motion.p>
        </motion.div>

        {/* Cards */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-5"
        >
          {details.map((d, i) => (
            <motion.div
              key={i}
              variants={scaleIn}
              className="glass-card p-8 flex flex-col items-center text-center gap-4 group transition-all duration-500 hover:shadow-[0_8px_32px_rgba(176,128,48,0.12)]"
            >
              <span
                className="text-2xl transition-transform duration-500 group-hover:scale-110"
                style={{ color: "var(--gold)" }}
              >
                {d.icon}
              </span>
              <div
                className="w-8 h-px"
                style={{ background: "rgba(176,128,48,0.3)" }}
              />
              <p
                className="text-xs tracking-widest uppercase"
                style={{ fontFamily: "var(--font-cinzel)", color: "var(--gold)" }}
              >
                {d.label}
              </p>
              <p
                className="text-xl sm:text-2xl"
                style={{
                  fontFamily: "var(--font-cinzel)",
                  fontWeight: 500,
                  color: "var(--text)",
                }}
              >
                {d.primary}
              </p>
              <p
                className="text-sm leading-relaxed"
                style={{ fontFamily: "var(--font-cormorant)", color: "var(--text-muted)" }}
              >
                {d.secondary}
              </p>
              <p
                className="text-xs italic"
                style={{ fontFamily: "var(--font-cormorant)", color: "var(--text-light)" }}
              >
                {d.tertiary}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* Family section */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="mt-16 flex flex-col items-center gap-6 text-center"
        >
          <GoldDivider className="w-52" />

          <motion.p
            variants={fadeInUp}
            className="text-xs tracking-widest uppercase mt-1"
            style={{ fontFamily: "var(--font-cinzel)", color: "var(--text-light)" }}
          >
            Hosted with joy by
          </motion.p>

          {/* Groom's family */}
          <motion.div
            variants={fadeInUp}
            className="flex flex-col items-center gap-1"
          >
            <p
              className="text-xs tracking-widest uppercase"
              style={{ fontFamily: "var(--font-cinzel)", color: "var(--gold)" }}
            >
              Groom&rsquo;s Family
            </p>
            <p
              className="text-lg sm:text-xl"
              style={{
                fontFamily: "var(--font-cormorant)",
                fontStyle: "italic",
                color: "var(--text-muted)",
              }}
            >
              Mohd Yusuf Shaikh &amp; Shagufta Shaikh
            </p>
          </motion.div>

          {/* Divider dot */}
          <motion.div variants={fadeInUp}>
            <div
              className="w-1 h-1 rounded-full mx-auto"
              style={{ background: "rgba(176,128,48,0.45)" }}
            />
          </motion.div>

          {/* Bride's family */}
          <motion.div
            variants={fadeInUp}
            className="flex flex-col items-center gap-1"
          >
            <p
              className="text-xs tracking-widest uppercase"
              style={{ fontFamily: "var(--font-cinzel)", color: "var(--gold)" }}
            >
              Bride&rsquo;s Family
            </p>
            <p
              className="text-lg sm:text-xl"
              style={{
                fontFamily: "var(--font-cormorant)",
                fontStyle: "italic",
                color: "var(--text-muted)",
              }}
            >
              Late Naushad Qureshi
            </p>
            <p
              className="text-base sm:text-lg"
              style={{
                fontFamily: "var(--font-cormorant)",
                fontStyle: "italic",
                color: "var(--text-muted)",
              }}
            >
              &amp; Zainab Qureshi
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

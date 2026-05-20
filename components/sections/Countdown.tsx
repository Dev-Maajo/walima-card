"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { staggerContainer, fadeInUp, scaleIn } from "@/lib/animations";
import GoldDivider from "@/components/ui/GoldDivider";

// 14 November 2026, 8:30 PM IST (UTC+5:30)
const TARGET = new Date("2026-11-14T20:30:00+05:30");

type TimeLeft = { days: number; hours: number; minutes: number; seconds: number };

// Only called inside useEffect — never during render
function getTimeLeft(): TimeLeft {
  const diff = TARGET.getTime() - Date.now();
  if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  return {
    days: Math.floor(diff / 86400000),
    hours: Math.floor((diff % 86400000) / 3600000),
    minutes: Math.floor((diff % 3600000) / 60000),
    seconds: Math.floor((diff % 60000) / 1000),
  };
}

function pad(n: number) {
  return String(n).padStart(2, "0");
}

function CountUnit({ value, label }: { value: number; label: string }) {
  return (
    <motion.div
      variants={scaleIn}
      className="flex flex-col items-center gap-3 glass-card px-5 py-6 sm:px-8 sm:py-8 min-w-[72px] sm:min-w-[90px]"
    >
      {/* Animate the number on every tick */}
      <motion.span
        key={value}
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.32, ease: "easeOut" }}
        className="text-3xl sm:text-4xl md:text-5xl tabular-nums"
        style={{
          fontFamily: "var(--font-cinzel)",
          fontWeight: 500,
          color: "var(--text)",
          lineHeight: 1,
        }}
      >
        {pad(value)}
      </motion.span>

      <div className="w-8 h-px" style={{ background: "rgba(176,128,48,0.35)" }} />

      <span
        className="text-xs tracking-[0.25em] uppercase"
        style={{ fontFamily: "var(--font-cinzel)", color: "var(--gold)" }}
      >
        {label}
      </span>
    </motion.div>
  );
}

const UNITS: { key: keyof TimeLeft; label: string }[] = [
  { key: "days", label: "Days" },
  { key: "hours", label: "Hours" },
  { key: "minutes", label: "Mins" },
  { key: "seconds", label: "Secs" },
];

// Static zeros used for SSR and pre-mount client render
const ZERO_TIME: TimeLeft = { days: 0, hours: 0, minutes: 0, seconds: 0 };

export default function Countdown() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-8% 0px" });

  // mounted stays false on server and on the first synchronous client render,
  // so both renders produce identical HTML → no hydration mismatch
  const [mounted, setMounted] = useState(false);
  const [time, setTime] = useState<TimeLeft>(ZERO_TIME);
  const [eventPassed, setEventPassed] = useState(false);

  useEffect(() => {
    // All Date.now() calls happen here — never during render
    setMounted(true);
    setTime(getTimeLeft());
    setEventPassed(TARGET.getTime() <= Date.now());

    const id = setInterval(() => {
      const next = getTimeLeft();
      setTime(next);
      setEventPassed(TARGET.getTime() <= Date.now());
    }, 1000);

    return () => clearInterval(id);
  }, []);

  return (
    <section
      ref={ref}
      className="relative py-24 md:py-28 px-6 overflow-hidden"
      style={{ background: "var(--ivory)" }}
    >
      {/* Ambient glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none glow-pulse"
        aria-hidden="true"
      >
        <div
          className="w-96 h-96 rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(201,168,76,0.1) 0%, transparent 70%)",
          }}
        />
      </div>

      <div className="max-w-3xl mx-auto">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="flex flex-col items-center gap-10 text-center"
        >
          {/* Header — static text while unmounted, dynamic after mount */}
          <motion.div
            variants={fadeInUp}
            className="flex flex-col items-center gap-3"
          >
            <p
              className="text-xs tracking-[0.42em] uppercase"
              style={{ fontFamily: "var(--font-cinzel)", color: "var(--gold)" }}
            >
              {mounted && eventPassed ? "The Evening Has Begun" : "Counting Down"}
            </p>
            <h2
              className="text-2xl sm:text-3xl"
              style={{
                fontFamily: "var(--font-cinzel)",
                fontWeight: 400,
                color: "var(--text)",
              }}
            >
              {mounted && eventPassed ? "Walima Reception" : "Until The Celebration"}
            </h2>
            <GoldDivider className="w-48 mt-1" />
          </motion.div>

          {/* Countdown units
              - Before mount: render units with 0s (matches SSR exactly)
              - After mount + not passed: live units
              - After mount + passed: "underway" message */}
          {mounted && eventPassed ? (
            <motion.p
              variants={fadeInUp}
              className="text-lg italic"
              style={{
                fontFamily: "var(--font-cormorant)",
                color: "var(--text-muted)",
              }}
            >
              The celebration is now underway. Welcome.
            </motion.p>
          ) : (
            <motion.div
              variants={staggerContainer}
              className="flex gap-3 sm:gap-5 flex-wrap justify-center"
            >
              {UNITS.map((unit) => (
                <CountUnit
                  key={unit.label}
                  value={time[unit.key]}
                  label={unit.label}
                />
              ))}
            </motion.div>
          )}

          {/* Static date reminder — no dynamic values, safe for SSR */}
          <motion.div
            variants={fadeInUp}
            className="flex flex-col items-center gap-2"
          >
            <p
              className="text-xs tracking-widest uppercase"
              style={{ fontFamily: "var(--font-cinzel)", color: "var(--text-light)" }}
            >
              Saturday · 14th November 2026
            </p>
            <p
              className="text-sm italic"
              style={{ fontFamily: "var(--font-cormorant)", color: "var(--text-light)" }}
            >
              8:30 PM — Halai Memon Jamatkhana, Mumbai
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

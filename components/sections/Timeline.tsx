"use client";

import { useRef } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { staggerContainer, fadeInUp } from "@/lib/animations";

const events = [
  {
    title: "Welcome & Reception",
    date: "Saturday · 14th November 2026",
    time: "8:30 PM",
    description:
      "Guests are warmly received as the evening begins with the fragrance of tradition, candlelight, and the warmth of family.",
    side: "left" as const,
  },
  {
    title: "Walima Ceremony",
    date: "Saturday · 14th November 2026",
    time: "9:00 PM",
    description:
      "The blessed Walima — a cherished Sunnah of the Prophet ﷺ — celebrated with gratitude, remembrance, and heartfelt joy.",
    side: "right" as const,
  },
  {
    title: "Dinner & Gathering",
    date: "Saturday · 14th November 2026",
    time: "9:30 PM",
    description:
      "A curated dinner shared with family and dear friends, woven with laughter, memories, and moments to cherish for a lifetime.",
    side: "left" as const,
  },
  {
    title: "Closing Blessings",
    date: "Saturday · 14th November 2026",
    time: "11:00 PM",
    description:
      "The evening concludes with heartfelt du'as and prayers for the blessed couple — may Allah fill their home with love and mercy.",
    side: "right" as const,
  },
];

function EventCard({ event }: { event: (typeof events)[number] }) {
  return (
    <div
      className="p-5 sm:p-7 glass-card"
    >
      <p
        className="text-xs tracking-widest uppercase mb-2"
        style={{ fontFamily: "var(--font-cinzel)", color: "var(--gold)" }}
      >
        {event.time}
      </p>
      <h3
        className="text-xl mb-1.5"
        style={{ fontFamily: "var(--font-cinzel)", fontWeight: 400, color: "var(--text)" }}
      >
        {event.title}
      </h3>
      <p
        className="text-sm mb-3 italic"
        style={{ fontFamily: "var(--font-cormorant)", color: "var(--gold)" }}
      >
        {event.date}
      </p>
      <p
        className="text-base leading-relaxed"
        style={{ fontFamily: "var(--font-cormorant)", color: "var(--text-light)" }}
      >
        {event.description}
      </p>
    </div>
  );
}

function TimelineItem({
  event,
  index,
}: {
  event: (typeof events)[number];
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-12% 0px" });
  const isLeft = event.side === "left";

  return (
    <div
      ref={ref}
      className="relative flex flex-col md:grid md:grid-cols-[1fr_auto_1fr] md:gap-8 items-start md:items-center gap-4"
    >
      {/* Left (desktop) */}
      <motion.div
        initial={{ opacity: 0, x: -44, filter: "blur(8px)" }}
        animate={isInView ? { opacity: 1, x: 0, filter: "blur(0px)" } : {}}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: index * 0.04 }}
        className="hidden md:block"
      >
        {isLeft ? <EventCard event={event} /> : <div />}
      </motion.div>

      {/* Center dot (desktop) */}
      <div className="hidden md:flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.18 + index * 0.04 }}
          className="w-4 h-4 rounded-full flex items-center justify-center z-10"
          style={{
            border: "1px solid rgba(176,128,48,0.5)",
            background: "var(--ivory-deep)",
          }}
        >
          <div
            className="w-1.5 h-1.5 rounded-full"
            style={{ background: "var(--gold)" }}
          />
        </motion.div>
      </div>

      {/* Right (desktop) */}
      <motion.div
        initial={{ opacity: 0, x: 44, filter: "blur(8px)" }}
        animate={isInView ? { opacity: 1, x: 0, filter: "blur(0px)" } : {}}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: index * 0.04 }}
        className="hidden md:block"
      >
        {!isLeft ? <EventCard event={event} /> : <div />}
      </motion.div>

      {/* Mobile layout */}
      <motion.div
        initial={{ opacity: 0, y: 24, filter: "blur(8px)" }}
        animate={isInView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        className="md:hidden flex gap-4 w-full"
      >
        <div className="flex flex-col items-center pt-1 gap-2 shrink-0">
          <div
            className="w-3 h-3 rounded-full flex items-center justify-center"
            style={{
              border: "1px solid rgba(176,128,48,0.5)",
              background: "var(--ivory-deep)",
            }}
          >
            <div
              className="w-1 h-1 rounded-full"
              style={{ background: "var(--gold)" }}
            />
          </div>
          <div
            className="flex-1 w-px"
            style={{ background: "rgba(176,128,48,0.14)" }}
          />
        </div>
        <EventCard event={event} />
      </motion.div>
    </div>
  );
}

export default function Timeline() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-5% 0px" });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const lineHeight = useTransform(scrollYProgress, [0.05, 0.8], ["0%", "100%"]);

  return (
    <section
      ref={sectionRef}
      className="relative py-16 md:py-24 px-6 overflow-hidden"
      style={{ background: "var(--ivory-deep)" }}
    >
      <div className="absolute top-0 inset-x-0 section-divider" aria-hidden="true" />
      <div className="absolute bottom-0 inset-x-0 section-divider" aria-hidden="true" />

      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="text-center mb-12 flex flex-col items-center gap-4"
        >
          <motion.p
            variants={fadeInUp}
            className="text-xs tracking-[0.42em] uppercase"
            style={{ fontFamily: "var(--font-cinzel)", color: "var(--gold)" }}
          >
            Evening Programme
          </motion.p>
          <motion.h2
            variants={fadeInUp}
            className="text-3xl sm:text-4xl"
            style={{ fontFamily: "var(--font-cinzel)", fontWeight: 400, color: "var(--text)" }}
          >
            Order of Celebrations
          </motion.h2>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Track line (desktop) */}
          <div
            className="absolute left-1/2 top-0 bottom-0 -translate-x-1/2 w-px hidden md:block"
            style={{ background: "rgba(176,128,48,0.1)" }}
            aria-hidden="true"
          />
          {/* Animated fill (desktop) */}
          <div
            className="absolute left-1/2 top-0 -translate-x-1/2 w-px overflow-hidden hidden md:block"
            style={{ height: "100%" }}
            aria-hidden="true"
          >
            <motion.div
              className="w-full"
              style={{
                height: lineHeight,
                background:
                  "linear-gradient(to bottom, rgba(176,128,48,0.5), rgba(176,128,48,0.18))",
              }}
            />
          </div>

          <div className="flex flex-col gap-8 md:gap-12">
            {events.map((event, i) => (
              <TimelineItem key={i} event={event} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

export default function GoldDivider({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-5% 0px" });

  return (
    <div ref={ref} className={`flex items-center gap-3 ${className}`}>
      <motion.div
        initial={{ scaleX: 0 }}
        animate={isInView ? { scaleX: 1 } : { scaleX: 0 }}
        transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
        className="flex-1 h-px"
        style={{
          transformOrigin: "right",
          background: "linear-gradient(to right, transparent, rgba(176,128,48,0.45))",
        }}
      />
      <motion.div
        initial={{ opacity: 0, scale: 0, rotate: 0 }}
        animate={isInView ? { opacity: 1, scale: 1, rotate: 45 } : {}}
        transition={{ duration: 0.7, delay: 0.28 }}
        className="w-1.5 h-1.5 shrink-0"
        style={{ background: "var(--gold-accent)" }}
      />
      <motion.div
        initial={{ scaleX: 0 }}
        animate={isInView ? { scaleX: 1 } : { scaleX: 0 }}
        transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
        className="flex-1 h-px"
        style={{
          transformOrigin: "left",
          background: "linear-gradient(to left, transparent, rgba(176,128,48,0.45))",
        }}
      />
    </div>
  );
}

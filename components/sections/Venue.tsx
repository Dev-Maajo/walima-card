"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { staggerContainer, fadeInUp } from "@/lib/animations";
import GoldDivider from "@/components/ui/GoldDivider";

const MAPS_URL = "https://maps.app.goo.gl/GfBmKXzRNwJvsg356";

export default function Venue() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-8% 0px" });
  const [mapHovered, setMapHovered] = useState(false);

  return (
    <section
      ref={ref}
      className="relative py-24 md:py-32 px-6 overflow-hidden"
      style={{ background: "var(--ivory-deep)" }}
    >
      <div className="absolute top-0 inset-x-0 section-divider" aria-hidden="true" />
      <div className="absolute bottom-0 inset-x-0 section-divider" aria-hidden="true" />

      <div className="max-w-2xl mx-auto">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="flex flex-col items-center gap-10"
        >
          {/* Header */}
          <motion.div variants={fadeInUp} className="flex flex-col items-center gap-3 text-center">
            <p
              className="text-xs tracking-[0.42em] uppercase"
              style={{ fontFamily: "var(--font-cinzel)", color: "var(--gold)" }}
            >
              Location
            </p>
            <h2
              className="text-3xl sm:text-4xl"
              style={{ fontFamily: "var(--font-cinzel)", fontWeight: 400, color: "var(--text)" }}
            >
              Venue Details
            </h2>
            <GoldDivider className="w-52 mt-1" />
            <p
              className="text-sm italic mt-1"
              style={{ fontFamily: "var(--font-cormorant)", color: "var(--text-muted)" }}
            >
              Halai Memon Jamatkhana · Crawford Market · Mumbai
            </p>
          </motion.div>

          {/* Interactive map card — fully clickable */}
          <motion.a
            variants={fadeInUp}
            href={MAPS_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open venue location in Google Maps"
            className="relative w-full overflow-hidden cursor-pointer block"
            style={{
              minHeight: "280px",
              borderRadius: "16px",
              border: "1px solid rgba(176,128,48,0.22)",
              boxShadow: "0 8px 40px rgba(0,0,0,0.08), 0 0 0 0.5px rgba(176,128,48,0.1)",
            }}
            onHoverStart={() => setMapHovered(true)}
            onHoverEnd={() => setMapHovered(false)}
            whileHover={{ scale: 1.012 }}
            whileTap={{ scale: 0.985 }}
            transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Map base — street-map aesthetic */}
            <div
              className="absolute inset-0"
              style={{ background: "linear-gradient(135deg, #f0ece1 0%, #ede8da 50%, #e8e2d4 100%)" }}
            />

            {/* Road grid lines */}
            <div
              className="absolute inset-0"
              aria-hidden="true"
              style={{
                backgroundImage: [
                  "linear-gradient(rgba(176,128,48,0.09) 1px, transparent 1px)",
                  "linear-gradient(90deg, rgba(176,128,48,0.09) 1px, transparent 1px)",
                  "linear-gradient(rgba(176,128,48,0.05) 1px, transparent 1px)",
                  "linear-gradient(90deg, rgba(176,128,48,0.05) 1px, transparent 1px)",
                ].join(", "),
                backgroundSize: "60px 60px, 60px 60px, 20px 20px, 20px 20px",
              }}
            />

            {/* Stylized road blocks */}
            <svg
              className="absolute inset-0 w-full h-full opacity-[0.07]"
              aria-hidden="true"
              preserveAspectRatio="xMidYMid slice"
              viewBox="0 0 400 280"
            >
              <rect x="0" y="100" width="400" height="18" fill="rgba(120,90,30,1)" rx="1" />
              <rect x="0" y="162" width="400" height="10" fill="rgba(120,90,30,1)" rx="1" />
              <rect x="130" y="0" width="14" height="280" fill="rgba(120,90,30,1)" rx="1" />
              <rect x="230" y="0" width="8" height="280" fill="rgba(120,90,30,1)" rx="1" />
              <rect x="310" y="0" width="10" height="280" fill="rgba(120,90,30,1)" rx="1" />
              <rect x="60" y="0" width="6" height="280" fill="rgba(120,90,30,1)" rx="1" />
              <rect x="20" y="50" width="400" height="6" fill="rgba(120,90,30,0.5)" rx="1" />
              <rect x="20" y="210" width="400" height="6" fill="rgba(120,90,30,0.5)" rx="1" />
            </svg>

            {/* Center glow behind pin */}
            <div
              className="absolute inset-0 flex items-center justify-center pointer-events-none"
              aria-hidden="true"
            >
              <div
                className="w-40 h-40 rounded-full"
                style={{
                  background: "radial-gradient(circle, rgba(201,168,76,0.2) 0%, transparent 70%)",
                }}
              />
            </div>

            {/* Pulse rings */}
            <div
              className="absolute inset-0 flex items-center justify-center pointer-events-none"
              aria-hidden="true"
            >
              {[0, 0.8, 1.6].map((delay, i) => (
                <motion.div
                  key={i}
                  className="absolute rounded-full"
                  style={{
                    width: 56 + i * 0,
                    height: 56 + i * 0,
                    border: "1.5px solid rgba(176,128,48,0.45)",
                  }}
                  animate={{ scale: [1, 2.4 + i * 0.4], opacity: [0.45, 0] }}
                  transition={{
                    duration: 2.4,
                    repeat: Infinity,
                    ease: "easeOut",
                    delay,
                  }}
                />
              ))}
            </div>

            {/* Location pin */}
            <div className="absolute inset-0 flex items-center justify-center">
              <motion.div
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
                className="relative z-10"
              >
                <svg
                  width="40"
                  height="50"
                  viewBox="0 0 40 50"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M20 0C8.954 0 0 8.954 0 20C0 34.142 20 50 20 50C20 50 40 34.142 40 20C40 8.954 31.046 0 20 0Z"
                    fill="rgba(176,128,48,0.18)"
                    stroke="rgba(176,128,48,0.7)"
                    strokeWidth="1.4"
                  />
                  <circle cx="20" cy="20" r="7" fill="var(--gold-accent)" />
                  <circle cx="20" cy="20" r="3.5" fill="white" opacity="0.85" />
                </svg>
                {/* Shadow under pin */}
                <div
                  className="absolute -bottom-1 left-1/2 -translate-x-1/2 rounded-full"
                  style={{
                    width: 20,
                    height: 6,
                    background: "rgba(0,0,0,0.12)",
                    filter: "blur(3px)",
                  }}
                />
              </motion.div>
            </div>

            {/* "Tap to open" overlay — fades in on hover/always visible on mobile */}
            <motion.div
              className="absolute bottom-0 inset-x-0 flex items-center justify-center gap-2 py-3 pointer-events-none"
              style={{
                background:
                  "linear-gradient(to top, rgba(176,128,48,0.18) 0%, transparent 100%)",
              }}
              animate={{ opacity: mapHovered ? 1 : 0.72 }}
              transition={{ duration: 0.3 }}
            >
              <svg
                width="13"
                height="13"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M12 2C8.134 2 5 5.134 5 9C5 14.25 12 22 12 22C12 22 19 14.25 19 9C19 5.134 15.866 2 12 2ZM12 11.5C10.619 11.5 9.5 10.381 9.5 9C9.5 7.619 10.619 6.5 12 6.5C13.381 6.5 14.5 7.619 14.5 9C14.5 10.381 13.381 11.5 12 11.5Z"
                  fill="rgba(176,128,48,0.9)"
                />
              </svg>
              <span
                className="text-xs tracking-[0.22em] uppercase"
                style={{ fontFamily: "var(--font-cinzel)", color: "rgba(140,100,30,0.9)" }}
              >
                Tap to Open in Google Maps
              </span>
            </motion.div>

            {/* Top-right corner badge */}
            <div
              className="absolute top-4 right-4 px-3 py-1.5 rounded-full"
              style={{
                background: "rgba(255,255,255,0.72)",
                border: "1px solid rgba(176,128,48,0.22)",
                backdropFilter: "blur(8px)",
              }}
            >
              <span
                className="text-xs tracking-wider"
                style={{ fontFamily: "var(--font-cinzel)", color: "var(--gold-dark)", fontSize: "10px" }}
              >
                Mumbai · India
              </span>
            </div>
          </motion.a>

          {/* Venue info card */}
          <motion.div
            variants={fadeInUp}
            className="glass-card w-full p-8 sm:p-10 flex flex-col gap-7"
            style={{ borderRadius: "16px" }}
          >
            {/* Venue name */}
            <div className="flex flex-col gap-1">
              <p
                className="text-xs tracking-[0.3em] uppercase"
                style={{ fontFamily: "var(--font-cinzel)", color: "var(--gold)" }}
              >
                Venue
              </p>
              <h3
                className="text-2xl sm:text-3xl leading-snug mt-1"
                style={{ fontFamily: "var(--font-cinzel)", fontWeight: 400, color: "var(--text)" }}
              >
                Halai Memon Jamatkhana
              </h3>
            </div>

            <div className="w-full h-px" style={{ background: "rgba(176,128,48,0.15)" }} />

            {/* Details grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="flex flex-col gap-1.5">
                <p
                  className="text-xs tracking-[0.28em] uppercase"
                  style={{ fontFamily: "var(--font-cinzel)", color: "var(--gold)", fontSize: "10px" }}
                >
                  Address
                </p>
                <p
                  className="leading-relaxed"
                  style={{
                    fontFamily: "var(--font-cormorant)",
                    color: "var(--text-muted)",
                    fontSize: "17px",
                    lineHeight: "1.7",
                  }}
                >
                  334 &amp; 338, Abdul Rehman Street
                  <br />
                  Near Crawford Market
                  <br />
                  Masjid Bandar, Mumbai — 400003
                </p>
              </div>

              <div className="flex flex-col gap-5">
                <div className="flex flex-col gap-1.5">
                  <p
                    className="text-xs tracking-[0.28em] uppercase"
                    style={{ fontFamily: "var(--font-cinzel)", color: "var(--gold)", fontSize: "10px" }}
                  >
                    Date &amp; Time
                  </p>
                  <p
                    style={{
                      fontFamily: "var(--font-cormorant)",
                      color: "var(--text-muted)",
                      fontSize: "17px",
                      lineHeight: "1.7",
                    }}
                  >
                    Saturday, 14th November 2026
                    <br />
                    8:30 PM — 11:30 PM IST
                  </p>
                </div>

                <div className="flex flex-col gap-1.5">
                  <p
                    className="text-xs tracking-[0.28em] uppercase"
                    style={{ fontFamily: "var(--font-cinzel)", color: "var(--gold)", fontSize: "10px" }}
                  >
                    Entry
                  </p>
                  <p
                    style={{
                      fontFamily: "var(--font-cormorant)",
                      color: "var(--text-muted)",
                      fontSize: "17px",
                    }}
                  >
                    Main Entrance · Ground Floor Hall
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Premium CTA button */}
          <motion.div variants={fadeInUp} className="w-full">
            <motion.a
              href={MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="relative w-full flex items-center justify-center gap-3 py-5 overflow-hidden"
              style={{
                borderRadius: "14px",
                background: "linear-gradient(135deg, #C9A84C 0%, #B08030 40%, #8B6520 100%)",
                boxShadow: "0 4px 24px rgba(176,128,48,0.28), 0 1px 4px rgba(0,0,0,0.12)",
                fontFamily: "var(--font-cinzel)",
                color: "rgba(255,255,255,0.95)",
                textDecoration: "none",
              }}
              whileHover={{
                scale: 1.018,
                boxShadow: "0 8px 40px rgba(176,128,48,0.45), 0 2px 8px rgba(0,0,0,0.14)",
              }}
              whileTap={{ scale: 0.975 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            >
              {/* Shimmer overlay */}
              <motion.div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    "linear-gradient(105deg, transparent 30%, rgba(255,255,255,0.14) 50%, transparent 70%)",
                  backgroundSize: "200% 100%",
                }}
                animate={{ backgroundPosition: ["200% 0", "-200% 0"] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: "linear" }}
              />

              {/* Pin icon */}
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M12 2C8.134 2 5 5.134 5 9C5 14.25 12 22 12 22C12 22 19 14.25 19 9C19 5.134 15.866 2 12 2ZM12 11.5C10.619 11.5 9.5 10.381 9.5 9C9.5 7.619 10.619 6.5 12 6.5C13.381 6.5 14.5 7.619 14.5 9C14.5 10.381 13.381 11.5 12 11.5Z"
                  fill="rgba(255,255,255,0.9)"
                />
              </svg>

              <span className="text-sm tracking-[0.28em] uppercase font-medium">
                Open in Google Maps
              </span>

              {/* Arrow */}
              <motion.svg
                width="14"
                height="14"
                viewBox="0 0 14 14"
                fill="none"
                aria-hidden="true"
                animate={{ x: [0, 3, 0] }}
                transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
              >
                <path
                  d="M1 7H13M7 1L13 7L7 13"
                  stroke="rgba(255,255,255,0.85)"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </motion.svg>
            </motion.a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

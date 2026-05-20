"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { staggerContainer, fadeInUp } from "@/lib/animations";
import GoldDivider from "@/components/ui/GoldDivider";

type FormData = {
  name: string;
  phone: string;
  attending: "yes" | "no";
  guests: string;
  message: string;
};

const inputClass =
  "w-full bg-transparent text-cream text-sm px-4 py-3 outline-none transition-colors duration-300 placeholder-[rgba(245,240,232,0.2)]";
const inputStyle = {
  fontFamily: "var(--font-cormorant)",
  border: "1px solid rgba(201,168,76,0.18)",
};
const inputFocusStyle = { borderColor: "rgba(201,168,76,0.55)" };

export default function RSVP() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-8% 0px" });
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState<FormData>({
    name: "",
    phone: "",
    attending: "yes",
    guests: "1",
    message: "",
  });
  const [focused, setFocused] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section
      ref={ref}
      className="relative py-24 md:py-32 px-6 overflow-hidden"
      style={{ background: "#070604" }}
    >
      {/* Subtle glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
        aria-hidden="true"
      >
        <div
          className="w-[400px] h-[400px] rounded-full opacity-8"
          style={{
            background:
              "radial-gradient(circle, rgba(201,168,76,0.08) 0%, transparent 70%)",
          }}
        />
      </div>

      <div className="max-w-md mx-auto">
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
            style={{ fontFamily: "var(--font-cinzel)", color: "rgba(201,168,76,0.55)" }}
          >
            Kindly Respond
          </motion.p>
          <motion.h2
            variants={fadeInUp}
            className="text-3xl sm:text-4xl text-cream"
            style={{ fontFamily: "var(--font-cinzel)", fontWeight: 400 }}
          >
            RSVP
          </motion.h2>
          <GoldDivider className="w-52" />
          <motion.p
            variants={fadeInUp}
            className="text-xs italic"
            style={{ fontFamily: "var(--font-cormorant)", color: "rgba(245,240,232,0.38)" }}
          >
            Please respond by 20th June 2026
          </motion.p>
        </motion.div>

        <AnimatePresence mode="wait">
          {!submitted ? (
            <motion.form
              key="form"
              variants={staggerContainer}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
              exit={{ opacity: 0, y: -16, transition: { duration: 0.4 } }}
              onSubmit={handleSubmit}
              className="flex flex-col gap-5"
            >
              {/* Name */}
              <motion.div variants={fadeInUp} className="flex flex-col gap-2">
                <label
                  className="text-xs tracking-widest uppercase"
                  style={{ fontFamily: "var(--font-cinzel)", color: "rgba(201,168,76,0.5)" }}
                >
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  onFocus={() => setFocused("name")}
                  onBlur={() => setFocused(null)}
                  className={inputClass}
                  style={{ ...inputStyle, ...(focused === "name" ? inputFocusStyle : {}) }}
                  placeholder="Your full name"
                />
              </motion.div>

              {/* Phone */}
              <motion.div variants={fadeInUp} className="flex flex-col gap-2">
                <label
                  className="text-xs tracking-widest uppercase"
                  style={{ fontFamily: "var(--font-cinzel)", color: "rgba(201,168,76,0.5)" }}
                >
                  Phone Number
                </label>
                <input
                  type="tel"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  onFocus={() => setFocused("phone")}
                  onBlur={() => setFocused(null)}
                  className={inputClass}
                  style={{ ...inputStyle, ...(focused === "phone" ? inputFocusStyle : {}) }}
                  placeholder="+92 300 0000000"
                />
              </motion.div>

              {/* Attending toggle */}
              <motion.div variants={fadeInUp} className="flex flex-col gap-3">
                <label
                  className="text-xs tracking-widest uppercase"
                  style={{ fontFamily: "var(--font-cinzel)", color: "rgba(201,168,76,0.5)" }}
                >
                  Will You Attend?
                </label>
                <div className="grid grid-cols-2 gap-3">
                  {(["yes", "no"] as const).map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setForm({ ...form, attending: opt })}
                      className="py-3 text-xs tracking-widest uppercase transition-all duration-400"
                      style={{
                        fontFamily: "var(--font-cinzel)",
                        border: form.attending === opt
                          ? "1px solid rgba(201,168,76,0.6)"
                          : "1px solid rgba(201,168,76,0.14)",
                        background: form.attending === opt
                          ? "rgba(201,168,76,0.08)"
                          : "transparent",
                        color: form.attending === opt
                          ? "#C9A84C"
                          : "rgba(245,240,232,0.38)",
                      }}
                    >
                      {opt === "yes" ? "Joyfully Accept" : "Regretfully Decline"}
                    </button>
                  ))}
                </div>
              </motion.div>

              {/* Guest count — only when attending */}
              <AnimatePresence>
                {form.attending === "yes" && (
                  <motion.div
                    key="guests"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.4 }}
                    className="flex flex-col gap-2 overflow-hidden"
                  >
                    <label
                      className="text-xs tracking-widest uppercase"
                      style={{ fontFamily: "var(--font-cinzel)", color: "rgba(201,168,76,0.5)" }}
                    >
                      Number of Guests
                    </label>
                    <select
                      value={form.guests}
                      onChange={(e) => setForm({ ...form, guests: e.target.value })}
                      onFocus={() => setFocused("guests")}
                      onBlur={() => setFocused(null)}
                      className={inputClass}
                      style={{
                        ...inputStyle,
                        background: "#070604",
                        ...(focused === "guests" ? inputFocusStyle : {}),
                      }}
                    >
                      {["1", "2", "3", "4", "5+"].map((n) => (
                        <option key={n} value={n} style={{ background: "#070604" }}>
                          {n} Guest{n !== "1" ? "s" : ""}
                        </option>
                      ))}
                    </select>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Message */}
              <motion.div variants={fadeInUp} className="flex flex-col gap-2">
                <label
                  className="text-xs tracking-widest uppercase"
                  style={{ fontFamily: "var(--font-cinzel)", color: "rgba(201,168,76,0.5)" }}
                >
                  Message (Optional)
                </label>
                <textarea
                  rows={3}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  onFocus={() => setFocused("message")}
                  onBlur={() => setFocused(null)}
                  className={`${inputClass} resize-none`}
                  style={{ ...inputStyle, ...(focused === "message" ? inputFocusStyle : {}) }}
                  placeholder="Send your blessings..."
                />
              </motion.div>

              {/* Submit */}
              <motion.button
                variants={fadeInUp}
                type="submit"
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                className="mt-2 py-4 px-8 text-xs tracking-widest uppercase transition-all duration-500 cursor-pointer"
                style={{
                  fontFamily: "var(--font-cinzel)",
                  border: "1px solid rgba(201,168,76,0.35)",
                  color: "rgba(245,240,232,0.75)",
                  background: "transparent",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.borderColor =
                    "rgba(201,168,76,0.65)";
                  (e.currentTarget as HTMLButtonElement).style.background =
                    "rgba(201,168,76,0.05)";
                  (e.currentTarget as HTMLButtonElement).style.color =
                    "rgba(245,240,232,0.95)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.borderColor =
                    "rgba(201,168,76,0.35)";
                  (e.currentTarget as HTMLButtonElement).style.background = "transparent";
                  (e.currentTarget as HTMLButtonElement).style.color =
                    "rgba(245,240,232,0.75)";
                }}
              >
                Confirm Attendance
              </motion.button>
            </motion.form>
          ) : (
            <motion.div
              key="success"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className="text-center py-16 flex flex-col items-center gap-6"
            >
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.6, delay: 0.2, type: "spring", stiffness: 200 }}
                className="text-4xl"
                style={{ color: "#C9A84C" }}
              >
                ✦
              </motion.span>
              <h3
                className="text-2xl text-cream"
                style={{ fontFamily: "var(--font-cinzel)", fontWeight: 400 }}
              >
                JazakAllah Khair
              </h3>
              <p
                className="text-sm leading-loose italic"
                style={{ fontFamily: "var(--font-cormorant)", color: "rgba(245,240,232,0.45)" }}
              >
                Your response has been received.
                <br />
                We look forward to celebrating with you.
              </p>
              <GoldDivider className="w-32 mt-2" />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

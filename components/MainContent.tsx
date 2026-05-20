"use client";

import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import LoadingScreen from "./sections/LoadingScreen";
import Hero from "./sections/Hero";
import Bismillah from "./sections/Bismillah";
import EventDetails from "./sections/EventDetails";
import Timeline from "./sections/Timeline";
import Countdown from "./sections/Countdown";
import Venue from "./sections/Venue";
import Gallery from "./sections/Gallery";
import Dua from "./sections/Dua";
import Footer from "./sections/Footer";

export default function MainContent() {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <>
      <AnimatePresence mode="wait">
        {isLoading && (
          <LoadingScreen key="loading" onComplete={() => setIsLoading(false)} />
        )}
      </AnimatePresence>

      <main
        style={{
          background: "var(--ivory)",
          visibility: isLoading ? "hidden" : "visible",
          opacity: isLoading ? 0 : 1,
          transition: "opacity 0.6s ease",
        }}
      >
        <Hero />
        <Bismillah />
        <EventDetails />
        <Timeline />
        <Countdown />
        <Venue />
        <Gallery />
        <Dua />
        <Footer />
      </main>
    </>
  );
}

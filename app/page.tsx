"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export default function Home() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const sceneScale = useTransform(scrollYProgress, [0, 1], [1, 1.6]);
  const sceneY = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const sunY = useTransform(scrollYProgress, [0, 1], [70, 20]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.4], [1, 0]);

  return (
    <main className="bg-zinc-50">
      {/* Hero section with scroll animation */}
      <div ref={containerRef} className="relative h-[160vh]">
        <div className="sticky top-0 h-screen overflow-hidden flex items-center justify-center bg-gradient-to-b from-[#EEEDFE] to-[#FAECE7]">
          <motion.svg
            style={{ scale: sceneScale, y: sceneY }}
            viewBox="0 0 680 380"
            className="w-full max-w-4xl"
          >
            <motion.circle cy={sunY} cx="560" r="34" fill="#FAC775" />
            <polygon points="120,260 260,90 340,220 400,150 480,260" fill="#AFA9EC" />
            <polygon points="120,260 260,90 300,180 260,260" fill="#7F77DD" />
            <polygon points="260,90 240,140 280,140" fill="#F1EFE8" />
            <polygon points="340,220 400,150 440,260" fill="#F0997B" />
            <polygon points="320,260 400,150 380,260" fill="#D85A30" />
            <rect x="0" y="255" width="680" height="125" fill="#97C459" />
            <rect x="200" y="225" width="34" height="40" fill="#B5D4F4" />
            <polygon points="195,225 217,200 239,225" fill="#185FA5" />
          </motion.svg>

          <motion.div
            style={{ opacity: textOpacity }}
            className="absolute inset-0 flex flex-col items-center justify-center text-center px-6"
          >
            <h1 className="text-5xl sm:text-6xl font-semibold tracking-tight text-zinc-900">
              CarAndFar
            </h1>
            <p className="mt-4 text-lg sm:text-xl text-zinc-700 max-w-md">
              Road trips across the USA, Canada, and Mexico — cities, towns,
              mountains, and everything in between.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Placeholder content section below the hero */}
      <section className="py-24 px-6 max-w-4xl mx-auto text-center">
        <h2 className="text-3xl font-semibold text-zinc-900 mb-4">
          Explore by country
        </h2>
        <p className="text-zinc-600 max-w-lg mx-auto">
          This is where your country/region cards will go next. Scroll back
          up to see the hero animation again.
        </p>
      </section>
    </main>
  );
}
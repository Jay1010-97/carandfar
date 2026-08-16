"use client";

import { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

// ---------- Hero: real photo with scroll-linked zoom ----------

function PhotoHero() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 1.18]);
  const imageY = useTransform(scrollYProgress, [0, 1], [0, -40]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.35], [1, 0]);
  const overlayOpacity = useTransform(scrollYProgress, [0, 1], [0.15, 0.4]);

  return (
    <div ref={containerRef} className="relative h-[180vh]">
      <div className="sticky top-0 h-screen overflow-hidden bg-zinc-900">
        <motion.div
          style={{ scale: imageScale, y: imageY }}
          className="absolute inset-0 h-full w-full"
        >
          <img
            src="/hero-illustration.jpg"
            alt="Illustrated mountain valley with a lake, forest, and stone bridge"
            className="h-full w-full object-cover"
          />
        </motion.div>

        <motion.div
          style={{ opacity: overlayOpacity }}
          className="absolute inset-0 bg-black"
        />

        <motion.div
          style={{ opacity: textOpacity }}
          className="absolute inset-0 flex flex-col items-center justify-center text-center px-6"
        >
          <h1 className="text-5xl sm:text-6xl font-semibold tracking-tight text-white drop-shadow-lg">
            CarAndFar
          </h1>
          <p className="mt-4 text-lg sm:text-xl text-white/90 max-w-md drop-shadow">
            Road trips across the USA, Canada, and Mexico.
          </p>
        </motion.div>
      </div>
    </div>
  );
}

// ---------- Country tilt cards (unchanged) ----------

type Country = { name: string; tagline: string; emoji: string };
const countries: Country[] = [
  { name: "United States", tagline: "50 states, 800+ city guides", emoji: "🇺🇸" },
  { name: "Canada", tagline: "13 provinces and territories", emoji: "🇨🇦" },
  { name: "Mexico", tagline: "32 states, coasts and colonial cities", emoji: "🇲🇽" },
];

function CountryCard({ country }: { country: Country }) {
  const [transform, setTransform] = useState("rotateY(0deg) rotateX(0deg)");
  const [shadow, setShadow] = useState("0 4px 12px rgba(0,0,0,0.06)");

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTransform(
      `rotateY(${(x * 14).toFixed(1)}deg) rotateX(${(-y * 14).toFixed(1)}deg) translateZ(6px)`
    );
    setShadow(
      `0 ${(8 + Math.abs(y * 10)).toFixed(0)}px ${(18 + Math.abs(x * 10)).toFixed(0)}px rgba(0,0,0,0.12)`
    );
  }
  function handleMouseLeave() {
    setTransform("rotateY(0deg) rotateX(0deg) translateZ(0)");
    setShadow("0 4px 12px rgba(0,0,0,0.06)");
  }

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ transform, boxShadow: shadow, transformStyle: "preserve-3d" }}
      className="cursor-pointer rounded-2xl border border-zinc-200 bg-white p-6 transition-transform duration-150 ease-out"
    >
      <div className="text-3xl">{country.emoji}</div>
      <p className="mt-3 text-lg font-medium text-zinc-900">{country.name}</p>
      <p className="mt-1 text-sm text-zinc-500">{country.tagline}</p>
    </div>
  );
}

export default function Home() {
  return (
    <main className="bg-zinc-50">
      <PhotoHero />

      <section className="py-24 px-6 max-w-4xl mx-auto">
        <h2 className="text-3xl font-semibold text-zinc-900 mb-2 text-center">
          Explore by country
        </h2>
        <p className="text-zinc-600 text-center mb-10">
          Move your mouse over a card to feel the tilt.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4" style={{ perspective: "900px" }}>
          {countries.map((c) => (
            <CountryCard key={c.name} country={c} />
          ))}
        </div>
      </section>
    </main>
  );
}
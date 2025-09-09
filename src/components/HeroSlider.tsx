// src/components/HeroSlider.tsx
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import Hero from "./Hero";

type Slide = {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  videoSrc: string;
  posterSrc?: string;
  primaryCta?: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
};

type HeroSliderProps = {
  slides: Slide[];
  intervalMs?: number; // autoplay interval
};

export default function HeroSlider({ slides, intervalMs = 6000 }: HeroSliderProps) {
  const [index, setIndex] = useState(0);
  const timer = useRef<number | null>(null);

  // autoplay
  useEffect(() => {
    if (slides.length <= 1) return;
    timer.current && window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => {
      setIndex((i) => (i + 1) % slides.length);
    }, intervalMs);
    return () => {
      if (timer.current) window.clearTimeout(timer.current);
    };
  }, [index, slides.length, intervalMs]);

  const go = (dir: 1 | -1) => {
    setIndex((i) => (i + dir + slides.length) % slides.length);
  };

  return (
    <section className="relative h-[88vh] min-h-[580px] w-full overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.div
          key={slides[index].id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="absolute inset-0"
        >
          <Hero {...slides[index]} />
        </motion.div>
      </AnimatePresence>

      {/* Dots */}
      <div className="absolute bottom-4 left-0 right-0 z-20 flex justify-center gap-2">
        {slides.map((s, i) => (
          <button
            key={s.id}
            onClick={() => setIndex(i)}
            className={`h-2.5 w-2.5 rounded-full transition ${i === index ? "bg-white" : "bg-white/40 hover:bg-white/70"}`}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>
    </section>
  );
}

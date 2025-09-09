import { motion } from "motion/react";

type HeroProps = {
  title: string;
  eyebrow?: string;
  subtitle?: string;
  videoSrc: string; 
  posterSrc?: string; 
  primaryCta?: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
};

export default function Hero({
  title,
  eyebrow = "",
  subtitle = "",
  videoSrc,
  posterSrc,
  primaryCta = { label: "Explore Yacht", href: "#explore" },
  secondaryCta = { label: "Join The Club", href: "#club" },
}: HeroProps) {
  return (
    <section className="relative h-[88vh] min-h-[580px] w-full overflow-hidden">
      {/* Background video */}
      <video
        className="absolute inset-0 h-full w-full object-cover"
        src={videoSrc}
        poster={posterSrc}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
      />

      {/* Gradient + tint overlay */}
      <div className="absolute inset-0 bg-black/30" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/40 via-black/10 to-black/60" />

      {/* Content */}
      <div className="relative z-10 mx-auto flex h-full max-w-7xl items-center px-6 md:px-8">
        <div className="max-w-3xl text-white">
          {eyebrow ? (
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="mb-4 text-[13px] font-semibold uppercase tracking-widest text-yellow-300"
            >
              {eyebrow}
            </motion.p>
          ) : null}

          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.05 }}
            className="text-4xl font-semibold leading-tight text-white/95 sm:text-5xl lg:text-6xl"
          >
            {title}
          </motion.h1>

          {subtitle ? (
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.12 }}
              className="mt-5 max-w-2xl text-slate-200/90"
            >
              {subtitle}
            </motion.p>
          ) : null}

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.2 }}
            className="mt-8 flex flex-wrap gap-4"
          >
            <a
              href={primaryCta.href}
              className="inline-flex items-center justify-center rounded-lg bg-teal-600 px-5 py-3 text-sm font-semibold text-white hover:bg-teal-500"
            >
              {primaryCta.label}
            </a>
            <a
              href={secondaryCta.href}
              className="inline-flex items-center justify-center rounded-lg border border-white/30 bg-white/0 px-5 py-3 text-sm font-semibold text-white hover:bg-white/10"
            >
              {secondaryCta.label}
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

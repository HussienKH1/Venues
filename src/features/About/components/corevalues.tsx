import React from "react";
import { motion, useScroll, useTransform } from "motion/react";

export default function AboutCoreValues() {
  return (
    <section className="py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4">
        {/* Pill */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          viewport={{ once: false, amount: 0.6 }}
          className="flex items-center justify-center gap-2 text-2xl font-medium text-black mb-3"
        >
          <span className="h-2 w-2 rounded-full bg-amber-400" />
          <span>Our Values</span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.05 }}
          viewport={{ once: false, amount: 0.6 }}
          className="text-center text-3xl md:text-5xl font-semibold tracking-tight text-black"
        >
          Creating Memorable Chalet & Venue Experiences
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
          viewport={{ once: false, amount: 0.6 }}
          className="mx-auto mt-4 max-w-2xl text-center text-base md:text-lg text-gray-700"
        >
          Whether it’s a cozy chalet escape or a grand venue celebration, we believe in comfort,
          elegance, and unforgettable moments.
        </motion.p>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: false, amount: 0.35 }}
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.12 } },
          }}
          className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8"
        >
          <div className="grid grid-rows-2 gap-6 md:gap-8">
            <MotionCard
              title="Luxury Retreats"
              desc="Our chalets are designed to blend nature’s beauty with luxury, offering warm interiors and breathtaking views."
            />
            <MotionCard
              title="Celebrations"
              iconVariant="lifeBuoy"
              desc="From weddings to corporate gatherings, our venues are crafted to host events that leave a lasting impression."
            />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ scale: 1.015 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
            viewport={{ once: false, amount: 0.5 }}
            className="relative rounded-xl md:rounded-2xl overflow-hidden shadow-lg min-h-[420px] md:min-h-[520px]"
          >
            <motion.div
              aria-hidden
              className="absolute inset-0 bg-gradient-to-b from-neutral-900 to-neutral-800"
              initial={{ opacity: 0.8 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: false }}
              transition={{ duration: 0.8 }}
            />
            <ParallaxImage />
            <div className="relative h-full w-full flex items-center justify-center p-10">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.5 }}
                transition={{ duration: 0.7, ease: "easeOut", delay: 0.1 }}
                className="text-[52px] md:text-[84px] leading-none font-serif font-semibold tracking-tight text-white/10 select-none"
              >
                CHALETS
                <br />
                VENUES
              </motion.div>
            </div>
          </motion.div>

          <div className="h-full">
            <MotionCard
              title="Hospitality Philosophy"
              iconVariant="ship"
              tall
              desc="We combine hospitality, design, and service to ensure every guest feels valued and every moment feels special."
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

const cardVariant = {
  hidden: { opacity: 0, y: 18 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: "easeOut" },
  },
};

function ParallaxImage() {
  const ref = React.useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-4%", "4%"]);

  return (
    <motion.div
      ref={ref}
      style={{ y }}
      aria-hidden
      className="absolute inset-0 opacity-30 bg-[url('https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?q=80&w=2080&auto=format&fit=crop')] bg-cover bg-center"
    />
  );
}

function MotionCard(props: CardProps) {
  return (
    <motion.article
      variants={cardVariant as any}
      whileHover={{ y: -6, scale: 1.01 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className="relative overflow-hidden rounded-xl md:rounded-2xl bg-neutral-800 text-gray-100 shadow-sm ring-1 ring-neutral-700 p-6 md:p-8"
    >
      <CornerIcon variant={props.iconVariant ?? "target"} />
      <div className="mt-10">
        <h3 className="text-lg md:text-xl font-semibold text-white">{props.title}</h3>
        <p className="mt-3 text-sm md:text-[15px] leading-relaxed text-gray-300">{props.desc}</p>
      </div>
    </motion.article>
  );
}

function CornerIcon({ variant = "target" }: { variant?: "target" | "lifeBuoy" | "ship" }) {
  return (
    <motion.span
      initial={{ scale: 0.8, opacity: 0 }}
      whileInView={{ scale: 1, opacity: 1 }}
      viewport={{ once: false, amount: 0.8 }}
      transition={{ type: "spring", stiffness: 260, damping: 14 }}
      className="absolute left-5 top-5 inline-flex h-8 w-8 items-center justify-center rounded-md bg-amber-400 text-neutral-900 shadow-sm"
    >
      {variant === "target" && (
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="9" />
          <circle cx="12" cy="12" r="4" />
          <path d="M12 3v3M21 12h-3M12 21v-3M6 12H3" />
        </svg>
      )}
      {variant === "lifeBuoy" && (
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="9" />
          <circle cx="12" cy="12" r="3" />
          <path d="M4.6 7.5 7.5 4.6M16.5 4.6 19.4 7.5M19.4 16.5 16.5 19.4M7.5 19.4 4.6 16.5" />
        </svg>
      )}
      {variant === "ship" && (
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M3 12h18l-2 7H5l-2-7Z" />
          <path d="M12 3v6" />
          <path d="M7 10l5-4 5 4" />
        </svg>
      )}
    </motion.span>
  );
}

type CardProps = {
  title: string;
  desc: string;
  tall?: boolean;
  iconVariant?: "target" | "lifeBuoy" | "ship";
};

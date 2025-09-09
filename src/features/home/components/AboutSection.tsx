import { useEffect, useState, useRef } from "react";
import { motion } from "motion/react";
import { animate, useInView } from "framer-motion";

type Stat = {
  value: number;
  label: string;
  suffix?: string;
};

type AboutSectionProps = {
  badge?: string;
  title: string;
  subtitle: string;
  imageSrc: string;
  stats: Stat[];
  cta?: { label: string; href: string };
  goldHex?: string;
};

function Counter({
  to,
  duration = 1.8,
  className,
  format = (n: number) => Math.round(n).toString(),
}: {
  to: number;
  duration?: number;
  className?: string;
  format?: (n: number) => string;
}) {
  const [val, setVal] = useState(0);
  const ref = useRef<HTMLSpanElement | null>(null);
  const isInView = useInView(ref, { once: false, margin: "-10% 0px" });

  useEffect(() => {
    if (!isInView) return;
    setVal(0);
    const controls = animate(0, to, {
      duration,
      ease: "easeOut",
      onUpdate: (v) => setVal(v),
    });

    return () => controls.stop();
  }, [isInView, to, duration]);

  return (
    <span ref={ref} className={className}>
      {format(val)}
    </span>
  );
}
export default function AboutSection({
  badge = "About",
  title,
  subtitle,
  imageSrc,
  stats,
  cta = { label: "More About Us", href: "#about" },
  goldHex = "#D4AF37",
}: AboutSectionProps) {
  return (
    <section className="bg-white py-16 text-zinc-900 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.4 }}
          className="mb-8"
        >
          <div className="mb-3 flex items-center gap-2 text-sm font-medium">
            <span
              className="inline-block h-2 w-2 rounded-full"
              style={{ backgroundColor: goldHex }}
            />
            <span className="text-zinc-600 text-3xl">{badge}</span>
          </div>

          <h2 className="text-3xl font-semibold leading-tight sm:text-4xl lg:text-5xl">
            {title}
          </h2>

          <p className="mt-3 text-2xl leading-snug text-zinc-500 sm:text-3xl">
            {subtitle}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.5, delay: 0.05 }}
          className="relative overflow-hidden rounded-2xl border border-zinc-200 shadow-sm"
        >
          <img
            src={imageSrc}
            alt=""
            className="h-[420px] w-full object-cover sm:h-[460px]"
          />

          <div className="absolute inset-0 bg-black/45" />

          <div className="absolute inset-x-0 top-0 z-10 flex h-1/2 items-center justify-center px-6 sm:px-10">
            <div className="grid w-full max-w-5xl grid-cols-2 gap-8 sm:grid-cols-4">
              {stats.map((s, i) => (
                <div
                  key={i}
                  className="relative flex flex-col items-center text-center text-white/70"
                >
                  {i < stats.length - 1 && (
                    <span
                      className="pointer-events-none absolute right-[-1rem] hidden h-16 w-px sm:block"
                      style={{ backgroundColor: `${goldHex}66` }}
                    />
                  )}

                  <div className="flex items-baseline gap-1">
                    <Counter
                      to={s.value}
                      className="text-4xl italic sm:text-5xl"
                      format={(n) => Math.round(n).toLocaleString()}
                    />
                    {s.suffix ? (
                      <span className="text-2xl sm:text-3xl">{s.suffix}</span>
                    ) : null}
                  </div>

                  <div
                    className="mt-2 text-sm tracking-wide"
                    style={{ color: `${goldHex}` }}
                  >
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="absolute bottom-4 left-4 z-10">
            <a
              href={cta.href}
              className="rounded-lg border px-4 py-2 text-sm font-medium transition"
              style={{
                borderColor: `${goldHex}`,
                color: "#ffffff",
                background:
                  "linear-gradient(to right, transparent, transparent)",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.background =
                  `${goldHex}33`;
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.background =
                  "linear-gradient(to right, transparent, transparent)";
              }}
            >
              {cta.label}
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// components/Chalets.tsx
"use client";
import { motion } from "framer-motion";
import { ArrowRight, BedDouble, Users, MapPin } from "lucide-react";

export default function Chalets() {
  const chalets = [
    {
      id: 1,
      name: "Seaside Luxury Chalet",
      image:
        "https://images.unsplash.com/photo-1505691938895-1758d7feb511?q=80&w=1400&auto=format&fit=crop",
      rating: 4.7,
      desc: "Modern beachfront chalet with private pool and direct sea access. Ideal for family getaways.",
      bedrooms: "4 Bedrooms",
      guests: "8 Guests",
      location: "Byblos, Lebanon",
    },
    {
      id: 2,
      name: "Mountain Retreat",
      image:
        "https://images.unsplash.com/photo-1519821172141-b5d8b8429b9e?q=80&w=1400&auto=format&fit=crop",
      rating: 4.5,
      desc: "Cozy mountain chalet with panoramic views and fireplace. Perfect for winter escapes.",
      bedrooms: "3 Bedrooms",
      guests: "6 Guests",
      location: "Faraya, Lebanon",
    },
    {
      id: 3,
      name: "Forest Hideaway",
      image:
        "https://images.unsplash.com/photo-1505691723518-36a75f2a5129?q=80&w=1400&auto=format&fit=crop",
      rating: 4.8,
      desc: "A secluded chalet surrounded by pine trees, combining tranquility with luxury comfort.",
      bedrooms: "2 Bedrooms",
      guests: "4 Guests",
      location: "Aley, Lebanon",
    },
  ];
  const ringVariants = {
    rest:  { x:0, pathLength: 0, opacity: 0 },
    hover: { x:2, pathLength: 1, opacity: 1 },
  };
  
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-6xl px-4">
        {/* Eyebrow */}
        <div className="mb-3 flex items-center justify-center gap-2 text-2xl text-zinc-600">
          <span className="inline-block h-2 w-2 rounded-full bg-[#C7A54B]" />
          <span>Chalets</span>
        </div>

        {/* Title + subtitle */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-zinc-900"
        >
          Amazing Chalets for Every Escape
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          viewport={{ once: true }}
          className="mx-auto mt-3 max-w-3xl text-center text-zinc-500"
        >
          From seaside retreats to mountain hideaways, find the perfect chalet
          for your next holiday or weekend escape.
        </motion.p>

        {/* Cards */}
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {chalets.map((c, i) => (
            <motion.div
              key={c.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              viewport={{ once: true }}
              whileHover={{ y: -6 }}
              className="group relative flex flex-col overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-sm transition-shadow hover:shadow-lg"
            >
              {/* Image */}
              <div className="overflow-hidden">
                <img
                  src={c.image}
                  alt={c.name}
                  className="h-56 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
              </div>

              {/* Content */}
              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="text-base font-semibold text-zinc-900">
                      {c.name}
                    </h3>
                    <div className="mt-1 flex items-center gap-1 text-[#C7A54B] text-sm">
                      {renderStars(c.rating)}
                      <span className="ml-1 text-xs text-zinc-500">{c.rating}</span>
                    </div>
                  </div>
                  <motion.span
                    whileHover={{ x: 4, rotate: 15 }}
                    className="rounded-full border border-[#C7A54B] p-2 text-[#C7A54B] transition-colors hover:bg-[#C7A54B] hover:text-white"
                  >
                    <ArrowRight size={18} />
                  </motion.span>
                </div>

                <p className="mt-3 text-sm text-zinc-600 line-clamp-3">{c.desc}</p>

                {/* Specs */}
                <div className="mt-4 flex justify-between border-t pt-3 text-xs text-zinc-600">
                  <Spec icon={<BedDouble size={14} />} label={c.bedrooms} />
                  <Spec icon={<Users size={14} />} label={c.guests} />
                  <Spec icon={<MapPin size={14} />} label={c.location} />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        viewport={{ once: true }}
        className="mt-10 flex justify-center"
        >
  <motion.a
    href="#"
    className="inline-flex items-center gap-2 text-sm font-medium relative"
    whileHover={{ x: 4 }}
    transition={{ type: "spring", stiffness: 300, damping: 20 }}
  >
    {/* text */}
    <motion.span
      initial={{ color: "#000000" }}
      whileHover={{ color: "#C7A54B" }}
      transition={{ duration: 0.3 }}
    >
      Explore More Chalets
    </motion.span>

    {/* arrow + circle */}
    <motion.span
      initial="rest"
      whileHover="hover"
      className="relative inline-flex h-8 w-8 items-center justify-center"
    >
      <motion.svg
        viewBox="0 0 32 32"
        className="pointer-events-none absolute inset-0 h-8 w-8"
        fill="none"
        aria-hidden="true"
      >
        <motion.circle
          cx="16"
          cy="16"
          r="14"
          stroke="#C7A54B"
          strokeWidth="2"
          strokeLinecap="round"
          variants={ringVariants}
          transition={{ duration: 0.8, ease: "easeInOut" }}
        />
      </motion.svg>

      <motion.span
        variants={{
          rest: { x: 0, color: "#000000" },
          hover: { x: 4, color: "#C7A54B" },
        }}
        transition={{ duration: 0.3 }}
      >
        <ArrowRight size={20} />
      </motion.span>
    </motion.span>
  </motion.a>
        </motion.div>

      </div>
    </section>
  );
}

function Spec({ icon, label }: { icon: React.ReactNode; label: string }) {
  return (
    <div className="flex items-center gap-1">
      {icon}
      <span>{label}</span>
    </div>
  );
}

function renderStars(rating: number) {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5;
  return (
    <>
      {Array(full)
        .fill(0)
        .map((_, i) => (
          <span key={i}>★</span>
        ))}
      {half && <span>☆</span>}
    </>
  );
}

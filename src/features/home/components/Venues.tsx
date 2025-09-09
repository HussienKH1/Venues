// components/Venues.tsx
"use client";
import { motion } from "framer-motion";
import { ArrowRight, Users, MapPin, Building2 } from "lucide-react";

export default function Venues() {
  const venues = [
    {
      id: 1,
      name: "Skyline Rooftop",
      image:
        "https://images.unsplash.com/photo-1529078155058-5d716f45d604?q=80&w=1400&auto=format&fit=crop",
      rating: 4.5,
      desc: "A breathtaking rooftop venue overlooking the city skyline. Perfect for weddings and private events.",
      capacity: "200 Guests",
      type: "Rooftop",
      location: "Beirut Downtown",
    },
    {
      id: 2,
      name: "Garden Pavilion",
      image:
        "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=1400&auto=format&fit=crop",
      rating: 4.0,
      desc: "An elegant garden pavilion surrounded by greenery, ideal for ceremonies and cocktail parties.",
      capacity: "150 Guests",
      type: "Outdoor",
      location: "Byblos",
    },
    {
      id: 3,
      name: "Elite Ballroom",
      image:
        "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=1400&auto=format&fit=crop",
      rating: 5.0,
      desc: "Luxury ballroom with state-of-the-art lighting and sound systems for large celebrations.",
      capacity: "350 Guests",
      type: "Indoor",
      location: "Doha",
    },
  ];
  const ringVariants = {
    rest:  { x:0, pathLength: 0, opacity: 0 },
    hover: { x:2, pathLength: 1, opacity: 1 },
  };
  
  const arrowVariants = {
    rest:  { x: 0,  color: "#ffffff" },
    hover: { x: 2,  color: "#fbbf24" },
  };

  return (
    <section className="bg-zinc-950 py-20">
      <div className="mx-auto max-w-6xl px-4">
        {/* Eyebrow */}
        <div className="mb-3 flex items-center justify-center gap-2 text-2xl text-zinc-300">
          <span className="inline-block h-2 w-2 rounded-full bg-amber-400" />
          <span>Venues</span>
        </div>

        {/* Title + subtitle */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-white"
        >
          Elegant Venues for Every Occasion
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          viewport={{ once: true }}
          className="mx-auto mt-3 max-w-3xl text-center text-zinc-400"
        >
          From rooftops to ballrooms, discover premium venues that turn your
          celebrations into unforgettable memories.
        </motion.p>

        {/* Cards */}
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {venues.map((v, i) => (
            <motion.div
              key={v.id}
              initial={{ opacity: 0, y: 50, scale: 0.97 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              viewport={{ once: true }}
              whileHover={{ y: -6, scale: 1.01 }}
              whileTap={{ scale: 0.995 }}
              className="group relative flex flex-col overflow-hidden rounded-lg bg-white shadow-md ring-1 ring-black/5 transition-shadow"
            >
              {/* Image */}
              <div className="overflow-hidden">
                <img
                  src={v.image}
                  alt={v.name}
                  className="h-56 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
              </div>

              {/* Content */}
              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="text-base font-semibold tracking-tight">
                      {v.name}
                    </h3>
                    {/* Rating */}
                    <div className="mt-1 flex items-center gap-1 text-yellow-500 text-sm">
                      {renderStars(v.rating)}
                      <span className="ml-1 text-xs text-zinc-500">{v.rating}</span>
                    </div>
                  </div>

                  <button
                    className="rounded-full bg-black p-2 text-white transition-transform duration-300 group-hover:translate-x-1 group-hover:rotate-12 hover:bg-zinc-800"
                    aria-label="View Venue"
                  >
                    <ArrowRight size={16} />
                  </button>
                </div>

                {/* Description */}
                <p className="mt-3 text-sm text-zinc-600 line-clamp-3">
                  {v.desc}
                </p>

                {/* Specs */}
                <div className="mt-4 flex justify-between border-t pt-3 text-xs">
                  <Spec
                    icon={<Users size={14} className="transition-colors group-hover:text-amber-400" />}
                    label={v.capacity}
                  />
                  <Spec
                    icon={<Building2 size={14} className="transition-colors group-hover:text-amber-400" />}
                    label={v.type}
                  />
                  <Spec
                    icon={<MapPin size={14} className="transition-colors group-hover:text-amber-500" />}
                    label={v.location}
                  />
                </div>
              </div>

              {/* Glow ring on hover */}
              <div className="pointer-events-none absolute inset-0 rounded-lg ring-1 ring-transparent transition group-hover:shadow-[0_10px_40px_-10px_rgba(0,0,0,0.35)] group-hover:ring-black/10" />
            </motion.div>
          ))}
        </div>

        {/* Explore More */}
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
        <motion.span
            initial={{ color: "#ffffff" }}
            whileHover={{ color: "#fbbf24" }}
            transition={{ duration: 0.3 }}
        >
            Explore More Venues
        </motion.span>
        <motion.span
      initial="rest"
      whileHover="hover"
      className="relative inline-flex h-8 w-8 items-center justify-center"
    >
      {/* circular stroke that draws in */}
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
          stroke="#fbbf24"
          strokeWidth="2"
          strokeLinecap="round"
          variants={ringVariants}
          transition={{ duration: 0.8, ease: "easeInOut" }}
        />
      </motion.svg>

      {/* arrow shifts + changes color */}
      <motion.span variants={arrowVariants} transition={{ duration: 0.3 }}>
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
    <div className="flex items-center gap-1 text-zinc-700">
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

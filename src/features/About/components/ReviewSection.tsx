import React from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { FacebookIcon, XIcon } from "lucide-react";

// ============================
// Core Values Section (Chalets & Venues)
// ============================
export default function AboutCoreValues() {
  return (
    <section className="py-20 md:py-28 bg-neutral-950">
      <div className="mx-auto max-w-6xl px-4">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: false, amount: 0.6 }}
          className="flex items-center justify-center gap-2 text-2xl font-medium text-amber-400 mb-3"
        >
          <span className="h-2 w-2 rounded-full bg-amber-400" />
          <span>Our Promise</span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: false, amount: 0.6 }}
          className="text-center text-3xl md:text-5xl font-semibold tracking-tight text-white"
        >
          Experiences That Redefine Chalets & Venues
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          viewport={{ once: false, amount: 0.6 }}
          className="mx-auto mt-4 max-w-2xl text-center text-base md:text-lg text-gray-300"
        >
          From serene chalet getaways to unforgettable venue celebrations, we deliver luxury,
          hospitality, and personalized service that makes every stay and event truly remarkable.
        </motion.p>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          <div className="grid grid-rows-2 gap-6 md:gap-8">
            <MotionCard
              title="Luxury Chalets"
              desc="Stay in elegant chalets designed for comfort and surrounded by nature’s beauty — the perfect retreat for families and couples."
            />
            <MotionCard
              title="Event Venues"
              iconVariant="lifeBuoy"
              desc="Celebrate life’s biggest moments in our venues, crafted to host weddings, corporate events, and private parties."
            />
          </div>

          <motion.div
            variants={cardVariant as any}
            whileHover={{ scale: 1.015 }}
            transition={{ type: "spring", stiffness: 260, damping: 20 }}
            className="relative rounded-xl md:rounded-2xl overflow-hidden shadow-lg min-h-[420px] md:min-h-[520px]"
          >
            <div className="absolute inset-0 bg-gradient-to-b from-neutral-900 to-neutral-800" />
            <ParallaxImage />
            <div className="relative h-full w-full flex items-center justify-center p-10">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false }}
                transition={{ duration: 0.7 }}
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
              title="Our Philosophy"
              iconVariant="ship"
              tall
              desc="We believe every guest deserves to feel special. That’s why we focus on thoughtful details, warm hospitality, and creating moments you’ll cherish."
            />
          </div>
        </div>
      </div>
    </section>
  );
}

// Variants
const cardVariant = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" } },
};

// Parallax Image
function ParallaxImage() {
  const ref = React.useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-4%", "4%"]); 

  return (
    <motion.div
      ref={ref}
      style={{ y }}
      aria-hidden
      className="absolute inset-0 opacity-30 bg-[url('https://images.unsplash.com/photo-1501117716987-c8e1ecb2101f?q=80&w=2080&auto=format&fit=crop')] bg-cover bg-center"
    />
  );
}

// Animated Card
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

// Corner Icon
function CornerIcon({ variant = "target" }: { variant?: "target" | "lifeBuoy" | "ship" }) {
  return (
    <motion.span
      initial={{ scale: 0.8, opacity: 0 }}
      whileInView={{ scale: 1, opacity: 1 }}
      viewport={{ once: false }}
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

export function ReviewsSection() {
  return (
    <section className="py-20 md:py-28 bg-[#FAF8F3]">
      <div className="mx-auto max-w-6xl px-4">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: false }}
          className="flex items-center justify-center gap-2 text-sm font-medium text-teal-900/80 mb-3"
        >
          <span className="h-2 w-2 rounded-full bg-amber-400" />
          <span>Guest Reviews</span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: false }}
          className="text-center text-3xl md:text-5xl font-semibold tracking-tight text-neutral-900"
        >
          What Our Guests Say
        </motion.h2>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-5">
          <ReviewCard
            className="md:col-span-6 bg-amber-50"
            quote="“The chalet was stunning, cozy, and had breathtaking mountain views. A perfect escape for our family!”"
            name="Layla M."
            role="Guest from Qatar"
            avatarUrl="https://i.pravatar.cc/80?img=15"
          />

          <motion.article
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.55 }}
            className="md:col-span-6 rounded-xl md:rounded-2xl bg-amber-100 p-8 shadow-sm ring-1 ring-black/5 flex items-center justify-center text-center"
          >
            <div className="max-w-md">
              <h3 className="text-xl md:text-2xl font-semibold text-neutral-800">
                We listen to every guest and continuously improve to create unforgettable experiences.
              </h3>
            </div>
          </motion.article>

          <motion.article
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.55 }}
            className="md:col-span-4 rounded-xl md:rounded-2xl bg-amber-100 p-8 shadow-sm ring-1 ring-black/5"
          >
            <h4 className="text-neutral-900 text-lg font-semibold">Follow Us</h4>
            <ul className="mt-4 space-y-3 text-neutral-800">
              <SocialRow icon={<InstaIcon />} label="@ChaletVenues" />
              <SocialRow icon={<FacebookIcon />} label="/ChaletVenues" />
              <SocialRow icon={<XIcon />} label="@ChaletVenues" />
              {/* <SocialRow icon={<LinkedInIcon />} label="Chalet & Venues Co" /> */}
            </ul>
          </motion.article>

          <DarkReview
            className="md:col-span-4"
            quote="“Our wedding at the venue was magical. The staff went above and beyond to make our day perfect.”"
            name="Karim & Alia"
            role="Wedding Couple"
            avatarUrl="https://i.pravatar.cc/80?img=32"
          />
          <DarkReview
            className="md:col-span-4"
            quote="“Impeccable service, beautiful interiors, and an unforgettable night with friends. Highly recommended!”"
            name="Samer K."
            role="Event Organizer"
            avatarUrl="https://i.pravatar.cc/80?img=45"
          />
        </div>
      </div>
    </section>
  );
}

// Light review card
function ReviewCard({ className = "", quote, name, role, avatarUrl }: { className?: string; quote: string; name: string; role: string; avatarUrl: string; }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false }}
      transition={{ duration: 0.55 }}
      className={["rounded-xl md:rounded-2xl p-8 shadow-sm ring-1 ring-black/5", className].join(" ")}
    >
      <p className="text-neutral-700 text-[15px] md:text-base">{quote}</p>
      <div className="mt-8 flex items-center justify-between">
        <div>
          <div className="text-neutral-900 font-semibold">{name}</div>
          <div className="text-neutral-600 text-sm">{role}</div>
        </div>
        <img src={avatarUrl} alt={name} className="h-10 w-10 rounded-full object-cover" />
      </div>
    </motion.article>
  );
}

// Dark review card
function DarkReview({ className = "", quote, name, role, avatarUrl }: { className?: string; quote: string; name: string; role: string; avatarUrl: string; }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false }}
      transition={{ duration: 0.55 }}
      className={["rounded-xl md:rounded-2xl bg-neutral-800 text-gray-100 p-8 shadow-sm ring-1 ring-neutral-700", className].join(" ")}
    >
      <p className="text-gray-300 text-[15px] md:text-base">{quote}</p>
      <div className="mt-8 flex items-center justify-between">
        <div>
          <div className="font-semibold text-white">{name}</div>
          <div className="text-gray-300/80 text-sm">{role}</div>
        </div>
        <img src={avatarUrl} alt={name} className="h-10 w-10 rounded-full object-cover" />
      </div>
    </motion.article>
  );
}

// Social row
function SocialRow({ icon, label }: { icon: React.ReactNode; label: string }) {
  return (
    <li className="flex items-center gap-3 text-neutral-800">
      <span className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-neutral-900/90 text-amber-300">
        {icon}
      </span>
      <span className="text-[15px]">{label}</span>
    </li>
  );
}

// Inline icons
function InstaIcon() {
  return <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor"><path d="M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4Zm0 2a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2H7Zm5 3.5A4.5 4.5 0 1 1 7.5 13 4.5 4.5 0 0 1 12 8.5Zm5-1a1 1 0 1 1-1 1 1 1 0 0 1 1-1Z"/></svg>;
}

// components/JoinUs.tsx
"use client";
import { useState } from "react";
import {
  ArrowRight,
  BedDouble,
  Users,
  Waves,
  MapPin,
  CalendarCheck,
  Building2,
  Utensils,
  Music,
  Sparkles,
} from "lucide-react";

type ChaletDetails = {
  bedrooms?: number;
  guests?: number;
  pool?: boolean;
  location?: string;
};

type VenueDetails = {
  capacity?: number;
  type?: string;
  services?: string[];
  location?: string;
};

type CardBase = {
  index: string;
  title: string;
  src: string;
};

type ChaletCard = CardBase & { details: ChaletDetails };
type VenueCard = CardBase & { details: VenueDetails };

export default function JoinUs() {
  const [tab, setTab] = useState<"chalets" | "venues">("chalets");

  return (
    <section className="bg-[#FFFCF3] py-20">
      <div className="mx-auto max-w-6xl px-4">
        {/* Eyebrow */}
        <div className="mb-3 flex items-center justify-center gap-2 text-sm">
          <span className="inline-block h-2 w-2 rounded-full bg-teal-700" />
          <span className="text-zinc-700">Why Join Us</span>
        </div>

        {/* Title + subtitle */}
        <h2 className="text-center text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-zinc-900">
          Become More Privilege and Prestige
        </h2>
        <p className="mx-auto mt-3 max-w-3xl text-center text-zinc-600">
          Fusce ut justo lacinia, dictum dui nec, molestie purus. Maecenas dictum orci vitae
          molestie blandit. Maecenas molestie hendrerit odio nec malesuada.
        </p>

        {/* Tabs */}
        <div className="mt-8 flex justify-center">
          <div className="inline-flex rounded-xl border border-black/10 bg-white p-1">
            <button
              onClick={() => setTab("chalets")}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
                tab === "chalets"
                  ? "bg-black text-white"
                  : "text-zinc-700 hover:bg-zinc-100"
              }`}
            >
              Chalets
            </button>
            <button
              onClick={() => setTab("venues")}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
                tab === "venues"
                  ? "bg-black text-white"
                  : "text-zinc-700 hover:bg-zinc-100"
              }`}
            >
              Venues
            </button>
          </div>
        </div>

        {/* Grid */}
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {tab === "chalets" ? (
            <>
              <ChaletImageCard
                index="01"
                title="Seaside Luxury Chalet"
                src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=1400&auto=format&fit=crop"
                details={{ bedrooms: 4, guests: 8, pool: true, location: "Byblos, Lebanon" }}
              />

              <QuoteCard
                quote={`"We Open Endless Opportunity\nand Turn Impossibility Into\nPossible."`}
                name="Maxime (Founder)"
                avatar="https://images.unsplash.com/photo-1607746882042-944635dfe10e?q=80&w=400&auto=format&fit=crop"
              />

              <ChaletImageCard
                index="02"
                title="Private Cliff Retreat"
                src="https://images.unsplash.com/photo-1505839673365-e3971f8d9184?q=80&w=1400&auto=format&fit=crop"
                details={{ bedrooms: 3, guests: 6, pool: true, location: "Batroun, Lebanon" }}
              />

              <ChaletImageCard
                index="03"
                title="Forest Hideaway"
                src="https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=1400&auto=format&fit=crop"
                details={{ bedrooms: 2, guests: 4, pool: false, location: "Aley, Lebanon" }}
              />

              <CtaCard />

              <ChaletImageCard
                index="04"
                title="Panoramic Mountain Chalet"
                src="https://images.unsplash.com/photo-1529078155058-5d716f45d604?q=80&w=1400&auto=format&fit=crop"
                details={{ bedrooms: 5, guests: 10, pool: true, location: "Faraya, Lebanon" }}
              />
            </>
          ) : (
            <>
              <VenueImageCard
                index="01"
                title="Elite Networking Lounge"
                src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=1400&auto=format&fit=crop"
                details={{
                  capacity: 120,
                  type: "Indoor Lounge",
                  services: ["Catering", "AV Setup", "VIP Area"],
                  location: "Downtown, Doha",
                }}
              />

              <QuoteCard
                quote={`"We Curate Private Events\nthat Feel Effortless Yet Iconic."`}
                name="Rana (Events Lead)"
                avatar="https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=400&auto=format&fit=crop"
              />

              <VenueImageCard
                index="02"
                title="Marina Terrace"
                src="https://images.unsplash.com/photo-1505839673365-e3971f8d9184?q=80&w=1400&auto=format&fit=crop"
                details={{
                  capacity: 300,
                  type: "Seaside Terrace",
                  services: ["Live Music", "Cocktail Bar", "Valet"],
                  location: "Lusail Marina",
                }}
              />

              <VenueImageCard
                index="03"
                title="Garden Pavilion"
                src="https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=1400&auto=format&fit=crop"
                details={{
                  capacity: 180,
                  type: "Outdoor Pavilion",
                  services: ["Buffet", "Stage & Lights", "Bridal Suite"],
                  location: "Katara Hills",
                }}
              />

              <CtaCard />

              <VenueImageCard
                index="04"
                title="Skyline Rooftop"
                src="https://images.unsplash.com/photo-1529078155058-5d716f45d604?q=80&w=1400&auto=format&fit=crop"
                details={{
                  capacity: 220,
                  type: "Rooftop Venue",
                  services: ["VIP Tables", "DJ Booth", "Photo Booth"],
                  location: "West Bay, Doha",
                }}
              />
            </>
          )}
        </div>
      </div>
    </section>
  );
}

/* ---------- Shared Badged title strip ---------- */
function BottomBadge({ index, title }: { index: string; title: string }) {
  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-3 flex items-center rounded-md bg-black/80 px-4 py-3 text-sm text-white backdrop-blur">
      <span className="mr-3 inline-flex h-6 min-w-9 items-center justify-center rounded-sm border border-[#C7A54B] px-2 font-semibold text-[#C7A54B]">
        {index}
      </span>
      <span className="font-medium">{title}</span>
    </div>
  );
}

/* ---------- Chalet Card with details overlay ---------- */
function ChaletImageCard({ index, title, src, details }: ChaletCard) {
  return (
    <div className="group relative overflow-hidden rounded-xl bg-zinc-200 shadow-sm ring-1 ring-black/5">
      <img
        src={src}
        alt={title}
        className="h-[280px] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        loading="lazy"
      />

      {/* Overlay details */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

      <div className="pointer-events-none absolute inset-x-0 top-3 flex justify-end px-3">
        <span className="pointer-events-auto inline-flex items-center gap-1 rounded-md bg-white/90 px-3 py-1 text-xs font-medium text-zinc-800 ring-1 ring-black/10">
          <Waves className="h-4 w-4" />
          {details.pool ? "Private Pool" : "No Pool"}
        </span>
      </div>

      <div className="absolute inset-x-0 bottom-16 px-4">
        <div className="pointer-events-none grid grid-cols-2 gap-2 text-xs text-white">
          <InfoPill icon={<BedDouble className="h-4 w-4" />} label={`${details.bedrooms ?? "-"} Bedrooms`} />
          <InfoPill icon={<Users className="h-4 w-4" />} label={`${details.guests ?? "-"} Guests`} />
          <InfoPill icon={<MapPin className="h-4 w-4" />} label={details.location ?? "—"} colSpan />
        </div>
      </div>

      <BottomBadge index={index} title={title} />
    </div>
  );
}

/* ---------- Venue Card with details overlay ---------- */
function VenueImageCard({ index, title, src, details }: VenueCard) {
  return (
    <div className="group relative overflow-hidden rounded-xl bg-zinc-200 shadow-sm ring-1 ring-black/5">
      <img
        src={src}
        alt={title}
        className="h-[280px] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        loading="lazy"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

      <div className="pointer-events-none absolute inset-x-0 top-3 flex flex-wrap gap-2 px-3">
        <span className="pointer-events-auto inline-flex items-center gap-1 rounded-md bg-white/90 px-3 py-1 text-xs font-medium text-zinc-800 ring-1 ring-black/10">
          <Building2 className="h-4 w-4" />
          {details.type ?? "Venue"}
        </span>
        <span className="pointer-events-auto inline-flex items-center gap-1 rounded-md bg-white/90 px-3 py-1 text-xs font-medium text-zinc-800 ring-1 ring-black/10">
          <CalendarCheck className="h-4 w-4" />
          {details.capacity ? `${details.capacity} Guests` : "Capacity —"}
        </span>
      </div>

      <div className="absolute inset-x-0 bottom-16 px-4">
        <div className="pointer-events-none grid grid-cols-2 gap-2 text-xs text-white">
          <InfoPill icon={<Utensils className="h-4 w-4" />} label={details.services?.[0] ?? "Catering"} />
          <InfoPill icon={<Music className="h-4 w-4" />} label={details.services?.[1] ?? "Entertainment"} />
          <InfoPill icon={<Sparkles className="h-4 w-4" />} label={details.services?.[2] ?? "Decoration"} />
          <InfoPill icon={<MapPin className="h-4 w-4" />} label={details.location ?? "—"} colSpan />
        </div>
      </div>

      <BottomBadge index={index} title={title} />
    </div>
  );
}

/* ---------- Small helper pill ---------- */
function InfoPill({
  icon,
  label,
  colSpan,
}: {
  icon: React.ReactNode;
  label: string;
  colSpan?: boolean;
}) {
  return (
    <div
      className={`flex items-center gap-2 rounded-md bg-black/70 px-2 py-1 ring-1 ring-white/10 ${
        colSpan ? "col-span-2" : ""
      }`}
    >
      {icon}
      <span className="truncate">{label}</span>
    </div>
  );
}

/* ---------- Quote & CTA ---------- */
function QuoteCard({
  quote,
  name,
  avatar,
}: {
  quote: string;
  name: string;
  avatar: string;
}) {
  return (
    <div className="flex h-[280px] flex-col justify-between rounded-xl border border-black/5 bg-[#EED9A0] p-6 text-zinc-900 shadow-sm">
      <p className="whitespace-pre-line text-lg leading-relaxed">{quote}</p>
      <div className="mt-4 flex items-center gap-3">
        <img
          src={avatar}
          alt={name}
          className="h-9 w-9 rounded-full object-cover ring-1 ring-black/10"
          loading="lazy"
        />
        <span className="text-sm text-zinc-800">{name}</span>
      </div>
    </div>
  );
}

function CtaCard() {
  return (
    <div className="flex h-[280px] flex-col items-start justify-center rounded-xl border border-black/5 bg-[#1B6A71] p-8 text-white shadow-sm">
      <h3 className="max-w-[20ch] text-2xl font-semibold leading-snug">
        Let’s Connect with Global Leaders & Yachting Enthusiasts
      </h3>
      <button
        className="mt-6 inline-flex items-center gap-2 rounded-xl border border-white/30 px-5 py-2 text-sm font-medium hover:border-white/60"
        type="button"
      >
        Let’s Talk <ArrowRight size={16} />
      </button>
    </div>
  );
}

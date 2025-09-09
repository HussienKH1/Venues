// components/Footer.tsx
"use client";
import { motion } from "framer-motion";
import {
  Facebook,
  Instagram,
  Mail,
  Phone,
  MapPin,
  ArrowRight,
  Send,
} from "lucide-react";

const gold = "#C7A54B";

export default function Footer() {
  return (
    <footer className="bg-[#0B0B0B] text-zinc-300">
      {/* Top */}
      <div className="mx-auto max-w-6xl px-4 py-14">
        <div className="grid gap-10 md:grid-cols-4">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="space-y-4"
          >
            <div className="flex items-center gap-2">
              <span
                className="inline-block h-3 w-3 rounded-full"
                style={{ backgroundColor: gold }}
              />
              <span className="text-lg font-semibold text-white">OmniCodex Venues</span>
            </div>
            <p className="text-sm text-zinc-400">
              A curated platform for luxury <span style={{ color: gold }}>venues</span> &{" "}
              <span style={{ color: gold }}>chalets</span>—built for exceptional celebrations.
            </p>

            <div className="flex items-center gap-3 pt-2">
              <Social href="#" label="Instagram">
                <Instagram className="h-5 w-5" />
              </Social>
              <Social href="#" label="Facebook">
                <Facebook className="h-5 w-5" />
              </Social>
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.05 }}
          >
            <FooterTitle>Explore</FooterTitle>
            <ul className="mt-3 space-y-2 text-sm">
              <FooterLink href="/venues">Venues</FooterLink>
              <FooterLink href="/chalets">Chalets</FooterLink>
              <FooterLink href="/about">About</FooterLink>
              <FooterLink href="/contact">Contact</FooterLink>
              <FooterLink href="/apply">Apply Now</FooterLink>
            </ul>
          </motion.div>

          {/* Contact */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <FooterTitle>Contact</FooterTitle>
            <ul className="mt-3 space-y-3 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4" style={{ color: gold }} />
                <span>Beirut, Lebanon</span>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4" style={{ color: gold }} />
                <a href="mailto:hello@omnicodex.com" className="hover:text-white">
                  hello@omnicodex.com
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4" style={{ color: gold }} />
                <a href="tel:+96100000000" className="hover:text-white">
                  +961 00 000 000
                </a>
              </li>
            </ul>
          </motion.div>

          {/* Newsletter */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65, delay: 0.15 }}
          >
            <FooterTitle>Stay in the Loop</FooterTitle>
            <p className="mt-3 text-sm text-zinc-400">
              Get new venues & chalets, hand-picked each week.
            </p>
            <form
              onSubmit={(e) => e.preventDefault()}
              className="mt-4 flex overflow-hidden rounded-xl border border-white/10 bg-white/5"
            >
              <input
                type="email"
                required
                placeholder="Your email"
                className="w-full bg-transparent px-3 py-2 text-sm text-white placeholder:text-zinc-500 focus:outline-none"
              />
              <button
                className="flex items-center gap-2 bg-white/10 px-3 text-sm text-white transition hover:bg-white/20"
                aria-label="Subscribe"
              >
                <Send className="h-4 w-4" />
                Subscribe
              </button>
            </form>

            {/* Minimal Apply CTA */}
            <a
              href="/apply"
              className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-white hover:text-[#C7A54B]"
            >
              Apply Now <ArrowRight className="h-4 w-4" />
            </a>
          </motion.div>
        </div>
      </div>

      {/* Bottom */}
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 py-5 text-xs text-zinc-500 md:flex-row">
          <p>© {new Date().getFullYear()} OmniCodex Venues. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <a href="/terms" className="hover:text-white">Terms</a>
            <a href="/privacy" className="hover:text-white">Privacy</a>
            <a href="/cookies" className="hover:text-white">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

/* --- bits --- */
function FooterTitle({ children }: { children: React.ReactNode }) {
  return (
    <h4 className="text-sm font-semibold text-white">
      <span className="mr-2 inline-block h-2 w-2 rounded-full" style={{ backgroundColor: "#C7A54B" }} />
      {children}
    </h4>
  );
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <li>
      <a
        href={href}
        className="group inline-flex items-center gap-2 hover:text-white"
      >
        <span className="relative">
          {children}
          <span
            className="absolute -bottom-0.5 left-0 h-px w-0 bg-white transition-all duration-300 group-hover:w-full"
            aria-hidden
          />
        </span>
      </a>
    </li>
  );
}

function Social({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <motion.a
      href={href}
      aria-label={label}
      whileHover={{ y: -2 }}
      className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-white/80 transition hover:border-white/30 hover:text-white"
    >
      {children}
    </motion.a>
  );
}

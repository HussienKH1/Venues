import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const cn = (...x: (string | false | undefined)[]) => x.filter(Boolean).join(" ");

const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      animate={{
        backgroundColor: scrolled ? "rgba(0,0,0,0.85)" : "rgba(0,0,0,0)",
        boxShadow: scrolled
          ? "0 4px 24px rgba(0,0,0,0.35), inset 0 -1px 0 rgba(255,255,255,0.08)"
          : "0 0 0 rgba(0,0,0,0)",
        backdropFilter: scrolled ? "blur(8px)" : "blur(0px)",
      }}
      transition={{ type: "spring", stiffness: 140, damping: 18 }}
      className={cn(
        "fixed inset-x-0 top-0 z-50",
        "border-b border-transparent"
      )}
      role="navigation"
      aria-label="Main"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <a href="#" className="flex items-center gap-2 group">
            <svg
              viewBox="0 0 64 32"
              className="h-6 w-12 text-yellow-400 group-hover:text-yellow-300 transition-colors"
              aria-hidden
            >
              <path d="M2 24c8-6 16-10 30-10 10 0 18 2 30 8-9 3-17 4-30 4-12 0-20-1-30-2z" fill="currentColor" opacity="0.45" />
              <path d="M6 18c7-5 14-8 26-8 9 0 16 1 26 6-8 2-15 3-26 3-10 0-17-1-26-1z" fill="currentColor" />
            </svg>
            <span className="text-sm tracking-widest font-semibold text-yellow-300 uppercase">
              Havenly
            </span>
          </a>
          <nav className="hidden md:flex items-center gap-1">
            {[
              { label: "Home", href: "#home", highlight: true },
              { label: "About", href: "#about" },
              { label: "Charter", href: "#charter" },
              { label: "Pages", href: "#pages" },
              { label: "Contact", href: "#contact" },
            ].map((item) => (
              <motion.a
                key={item.label}
                href={item.href}
                className={cn(
                  "px-3 py-2 text-sm transition-colors",
                  item.highlight ? "text-yellow-300" : "text-slate-200 hover:text-white"
                )}
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.98 }}
              >
                {item.label}
              </motion.a>
            ))}
          </nav>
          <div className="hidden md:block">
            <motion.a
              href="#get-started"
              className="inline-flex items-center gap-2 rounded-xl border border-white/20 px-4 py-2 text-sm text-slate-100 hover:bg-white/5"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              Get Started
              <svg className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden>
                <path d="M10.75 3.5a.75.75 0 00-1.5 0v9.69L6.3 10.24a.75.75 0 10-1.06 1.06l4.25 4.25a.75.75 0 001.06 0l4.25-4.25a.75.75 0 10-1.06-1.06l-2.95 2.95V3.5z" />
              </svg>
            </motion.a>
          </div>
          <button
            className="md:hidden inline-flex items-center justify-center rounded-lg p-2 text-slate-200 hover:bg-white/10"
            onClick={() => setOpen((o) => !o)}
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            {open ? (
              <svg viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor"><path d="M6 18L18 6M6 6l12 12" /></svg>
            ) : (
              <svg viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor"><path d="M4 6h16M4 12h16M4 18h16" /></svg>
            )}
          </button>
        </div>
        <AnimatePresence>
          {open && (
            <motion.div
              key="mobile"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.18 }}
              className="md:hidden rounded-2xl border border-white/10 bg-black/75 backdrop-blur-md shadow-xl mb-3 overflow-hidden"
            >
              {[
                { label: "Home", href: "#home", highlight: true },
                { label: "About", href: "#about" },
                { label: "Charter", href: "#charter" },
                { label: "Pages", href: "#pages" },
                { label: "Contact", href: "#contact" },
              ].map((it) => (
                <a
                  key={it.label}
                  href={it.href}
                  className={cn(
                    "block px-4 py-3 text-sm hover:bg-white/5",
                    it.highlight ? "text-yellow-300" : "text-slate-200 hover:text-white"
                  )}
                  onClick={() => setOpen(false)}
                >
                  {it.label}
                </a>
              ))}
              <div className="border-t border-white/10 p-3">
                <a
                  href="#get-started"
                  className="flex w-full items-center justify-center gap-2 rounded-xl border border-white/20 px-4 py-2 text-sm text-slate-100 hover:bg-white/5"
                  onClick={() => setOpen(false)}
                >
                  Get Started
                  <svg className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor"><path d="M10.75 3.5a.75.75 0 00-1.5 0v9.69L6.3 10.24a.75.75 0 10-1.06 1.06l4.25 4.25a.75.75 0 001.06 0l4.25-4.25a.75.75 0 10-1.06-1.06l-2.95 2.95V3.5z" /></svg>
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
};
export default Navbar;


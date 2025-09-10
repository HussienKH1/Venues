import React, { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { useLocation, useNavigate } from "react-router-dom";

const cn = (...x: (string | false | undefined)[]) => x.filter(Boolean).join(" ");

type LinkItem = { label: string; href: string; highlight?: boolean };

const LINKS: LinkItem[] = [
  { label: "Home", href: "/", highlight: true },
  { label: "About", href: "/about" },
  { label: "Chalets", href: "/chalets" },
  { label: "Venues", href: "/venues" },
  { label: "Contact", href: "/contact" },
];

const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [hoverKey, setHoverKey] = useState<string | null>(null);
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  const activeKey = useMemo(() => {
    const hit = LINKS.find((l) => isActive(l.href));
    return hit?.href ?? "/";
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const brandPulse = scrolled ? { scale: 1, opacity: 1 } : { scale: 1.02, opacity: 1 };

  return (
    <motion.header
      animate={{
        backgroundColor: scrolled ? "rgba(10,12,15,0.72)" : "rgba(0,0,0,0)",
        boxShadow: scrolled
          ? "0 10px 35px rgba(0,0,0,0.45), inset 0 -1px 0 rgba(255,255,255,0.08)"
          : "0 0 0 rgba(0,0,0,0)",
        backdropFilter: scrolled ? "blur(12px)" : "blur(0px)",
      }}
      transition={{ type: "spring", stiffness: 120, damping: 18 }}
      className="fixed inset-x-0 top-0 z-50 border-b border-transparent"
      role="navigation"
      aria-label="Main"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* top row */}
        <div className="flex h-16 items-center justify-between">
          {/* Brand */}
          <motion.a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              navigate("/");
            }}
            className="group flex items-center gap-2"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            animate={brandPulse}
          >
            <motion.svg
              viewBox="0 0 64 32"
              className="h-6 w-12 text-yellow-400 drop-shadow"
              aria-hidden
              initial={{ rotate: 0 }}
              animate={{ rotate: scrolled ? 0 : 0 }}
              transition={{ type: "spring", stiffness: 100, damping: 12 }}
            >
              <path
                d="M2 24c8-6 16-10 30-10 10 0 18 2 30 8-9 3-17 4-30 4-12 0-20-1-30-2z"
                fill="currentColor"
                opacity="0.45"
              />
              <path
                d="M6 18c7-5 14-8 26-8 9 0 16 1 26 6-8 2-15 3-26 3-10 0-17-1-26-1z"
                fill="currentColor"
              />
            </motion.svg>
            <span
              className={cn(
                "text-sm font-semibold uppercase tracking-[0.3em]",
                "bg-clip-text text-transparent",
                "bg-gradient-to-r from-yellow-300 via-amber-300 to-yellow-200"
              )}
            >
              Havenly
            </span>
          </motion.a>

          <nav className="relative hidden md:flex items-center">
            <div className="relative flex items-center gap-1">
              <AnimatePresence initial={false}>
                {LINKS.map((item) => {
                  const active = isActive(item.href);
                  const hovered = hoverKey === item.href;

                  return (
                    <motion.a
                      key={item.href}
                      href={item.href}
                      onMouseEnter={() => setHoverKey(item.href)}
                      onMouseLeave={() => setHoverKey((k) => (k === item.href ? null : k))}
                      onClick={(e) => {
                        if (item.href.startsWith("/")) {
                          e.preventDefault();
                          navigate(item.href);
                        }
                      }}
                      className={cn(
                        "relative px-3 py-2 text-sm rounded-lg",
                        "transition-colors select-none",
                        active
                          ? "text-amber-300"
                          : "text-slate-200 hover:text-white"
                      )}
                      whileHover={{ y: -2 }}
                      whileTap={{ scale: 0.97 }}
                    >
                      {(active || hovered) && (
                        <motion.span
                          layoutId="nav-pill"
                          className={cn(
                            "absolute inset-0 -z-10 rounded-lg",
                            active
                              ? "bg-white/10 shadow-[0_0_0_1px_rgba(255,255,255,0.12)_inset]"
                              : "bg-white/5"
                          )}
                          transition={{ type: "spring", stiffness: 500, damping: 40, mass: 0.6 }}
                        />
                      )}

                      <span className="relative z-10">{item.label}</span>                      {active && (
                        <motion.span
                          layoutId="nav-underline"
                          className="absolute left-3 right-3 -bottom-0.5 h-[2px] rounded-full bg-gradient-to-r from-amber-300 via-yellow-300 to-amber-200"
                          transition={{ type: "spring", stiffness: 500, damping: 35, mass: 0.4 }}
                        />
                      )}
                    </motion.a>
                  );
                })}
              </AnimatePresence>
            </div>
          </nav>
          <div className="hidden md:block">
            <motion.a
              href="#get-started"
              className={cn(
                "inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm",
                "border border-white/20 text-slate-100 hover:bg-white/10",
                "shadow-[inset_0_0_0_1px_rgba(255,255,255,0.06)]"
              )}
              whileHover={{ scale: 1.03, y: -1 }}
              whileTap={{ scale: 0.98 }}
            >
              Get Started
              <motion.svg
                className="h-4 w-4"
                viewBox="0 0 20 20"
                fill="currentColor"
                initial={{ x: 0 }}
                whileHover={{ x: 2 }}
                transition={{ type: "spring", stiffness: 300, damping: 16 }}
                aria-hidden
              >
                <path d="M10.75 3.5a.75.75 0 00-1.5 0v9.69L6.3 10.24a.75.75 0 10-1.06 1.06l4.25 4.25a.75.75 0 001.06 0l4.25-4.25a.75.75 0 10-1.06-1.06l-2.95 2.95V3.5z" />
              </motion.svg>
            </motion.a>
          </div>

          <motion.button
            className="md:hidden inline-flex items-center justify-center rounded-lg p-2 text-slate-200 hover:bg-white/10"
            onClick={() => setOpen((o) => !o)}
            aria-label="Toggle menu"
            aria-expanded={open}
            whileTap={{ scale: 0.95 }}
          >
            <AnimatePresence mode="wait" initial={false}>
              {open ? (
                <motion.svg
                  key="close"
                  viewBox="0 0 24 24"
                  className="h-6 w-6"
                  fill="currentColor"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.18 }}
                >
                  <path d="M6 18L18 6M6 6l12 12" />
                </motion.svg>
              ) : (
                <motion.svg
                  key="open"
                  viewBox="0 0 24 24"
                  className="h-6 w-6"
                  fill="currentColor"
                  initial={{ rotate: 90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -90, opacity: 0 }}
                  transition={{ duration: 0.18 }}
                >
                  <path d="M4 6h16M4 12h16M4 18h16" />
                </motion.svg>
              )}
            </AnimatePresence>
          </motion.button>
        </div>

        <AnimatePresence>
          {open && (
            <motion.div
              key="mobile"
              initial={{ opacity: 0, y: -8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.2 }}
              className="md:hidden mb-3 overflow-hidden rounded-2xl border border-white/10 bg-black/75 backdrop-blur-md shadow-xl"
            >
              <motion.div
                initial="hidden"
                animate="show"
                exit="hidden"
                variants={{
                  hidden: { transition: { staggerChildren: 0.02, staggerDirection: -1 } },
                  show: { transition: { staggerChildren: 0.04 } },
                }}
              >
                {LINKS.map((it) => {
                  const active = isActive(it.href);
                  return (
                    <motion.a
                      key={it.href}
                      href={it.href}
                      onClick={(e) => {
                        if (it.href.startsWith("/")) {
                          e.preventDefault();
                          navigate(it.href);
                        }
                        setOpen(false);
                      }}
                      className={cn(
                        "relative block px-4 py-3 text-sm",
                        "hover:bg-white/5",
                        active ? "text-amber-300" : "text-slate-200 hover:text-white"
                      )}
                      variants={{
                        hidden: { opacity: 0, x: -8 },
                        show: { opacity: 1, x: 0 },
                      }}
                      whileTap={{ scale: 0.98 }}
                    >
                      {active && (
                        <motion.span
                          layoutId="mobile-active-dot"
                          className="absolute left-2 top-1/2 -translate-y-1/2 h-1.5 w-1.5 rounded-full bg-amber-300"
                          transition={{ type: "spring", stiffness: 600, damping: 40 }}
                        />
                      )}
                      {it.label}
                    </motion.a>
                  );
                })}
              </motion.div>

              <div className="border-t border-white/10 p-3">
                <motion.a
                  href="#get-started"
                  className={cn(
                    "flex w-full items-center justify-center gap-2 rounded-xl border border-white/20 px-4 py-2 text-sm text-slate-100 hover:bg-white/5"
                  )}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setOpen(false)}
                >
                  Get Started
                  <motion.svg
                    className="h-4 w-4"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    initial={{ x: 0 }}
                    whileHover={{ x: 2 }}
                    transition={{ type: "spring", stiffness: 300, damping: 16 }}
                    aria-hidden
                  >
                    <path d="M10.75 3.5a.75.75 0 00-1.5 0v9.69L6.3 10.24a.75.75 0 10-1.06 1.06l4.25 4.25a.75.75 0 001.06 0l4.25-4.25a.75.75 0 10-1.06-1.06l-2.95 2.95V3.5z" />
                  </motion.svg>
                </motion.a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
};

export default Navbar;

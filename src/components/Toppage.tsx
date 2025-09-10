// src/components/PageBanner.tsx
import React from "react";
import { Link, useLocation } from "react-router-dom";

type Crumb = { label: string; href: string };

type Props = {
  title?: string;
  bgImage?: string;
  crumbs?: Crumb[];
  cta?: { label: string; to: string };
  overlay?: number;
};

function toTitle(input: string) {
  return input
    .replace(/[-_]+/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .replace(/\b\w/g, (m) => m.toUpperCase());
}

function buildCrumbs(pathname: string): Crumb[] {
  const parts = pathname.split("/").filter(Boolean);
  const crumbs: Crumb[] = [{ label: "Home", href: "/" }];
  let acc = "";
  parts.forEach((p, i) => {
    acc += `/${p}`;
    crumbs.push({
      label: toTitle(p),
      href: acc,
    });
  });
  return crumbs;
}

const PageBanner: React.FC<Props> = ({
  title,
  bgImage = "/images/banner.jpg",
  crumbs,
  cta,
  overlay = 50,
}) => {
  const { pathname } = useLocation();

  const autoCrumbs = buildCrumbs(pathname);
  const activeCrumbs = crumbs ?? autoCrumbs;

  const derivedTitle =
    title ?? (activeCrumbs.length > 1 ? activeCrumbs.at(-1)!.label : "Home");

  return (
    <section
      className="relative w-full h-150"
      aria-label="Page banner"
      style={{
        backgroundImage: `url("${bgImage}")`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div
        className="absolute inset-0"
        style={{ backgroundColor: `rgba(0,0,0,${overlay / 100})` }}
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-7xl px-6 py-24 sm:py-28">
        <div className="flex items-center justify-end mb-25">
          {cta && (
            <Link
              to={cta.to}
              className="inline-flex items-center gap-2 rounded-2xl border border-white/60 px-5 py-2.5 text-sm font-medium text-white hover:bg-white/10 transition"
            >
              {cta.label} <span aria-hidden>→</span>
            </Link>
          )}
        </div>

        <div className="text-center text-white">
          <h1 className="text-5xl font-semibold tracking-tight sm:text-6xl">
            {derivedTitle}
          </h1>
          <nav
            className="mt-4 inline-flex items-center gap-2 text-white/80"
            aria-label="Breadcrumb"
          >
            {activeCrumbs.map((c, idx) => {
              const isLast = idx === activeCrumbs.length - 1;
              return (
                <span key={c.href} className="inline-flex items-center gap-2">
                  {isLast ? (
                    <span className="font-medium">{c.label}</span>
                  ) : (
                    <Link
                      to={c.href}
                      className="hover:text-white underline-offset-4 hover:underline"
                    >
                      {c.label}
                    </Link>
                  )}
                  {!isLast && <span aria-hidden>›</span>}
                </span>
              );
            })}
          </nav>
        </div>
      </div>
    </section>
  );
};

export default PageBanner;

"use client";

import { useId, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronRight, Menu, ShoppingBag, X } from "lucide-react";
import { useCart } from "@/components/layout/CartDrawer";

const LEFT_NAV_LINKS = [
  { label: "ABOUT", href: "/#about" },
  { label: "MENU", href: "/menu" },
  { label: "CREAMERY", href: "/creamery" },
  { label: "VISIT US", href: "/#visit" },
] as const;

function isRouteActive(pathname: string, href: string) {
  return href !== "/" && !href.startsWith("/#") && pathname.startsWith(href);
}

function BrandEmblem() {
  const [logoFailed, setLogoFailed] = useState(false);
  const topArcId = useId().replace(/:/g, "");

  return (
    <Link
      href="/"
      aria-label="The Little House — Crumbs, Coffee, Creamery Home"
      className="group relative flex items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest"
    >
      <motion.div
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.97 }}
        transition={{ type: "spring", stiffness: 360, damping: 24 }}
        className="relative flex h-16 w-16 items-center justify-center overflow-hidden rounded-full border border-forest/20 bg-cream shadow-xs transition-colors group-hover:border-forest/40 sm:h-[70px] sm:w-[70px]"
      >
        {!logoFailed ? (
          <Image
            src="/images/logo.png"
            alt="THE little HOUSE — Crumbs • Coffee • Creamery"
            width={150}
            height={150}
            quality={95}
            loading="eager"
            fetchPriority="high"
            onError={() => setLogoFailed(true)}
            className="h-full w-full scale-[1.07] object-cover"
          />
        ) : (
          <div className="relative flex h-full w-full items-center justify-center">
            <svg
              viewBox="0 0 120 120"
              className="pointer-events-none absolute inset-0 h-full w-full"
              aria-hidden="true"
            >
              <defs>
                <path
                  id={topArcId}
                  d="M 16,68 A 45,45 0 1,1 104,68"
                  fill="none"
                />
              </defs>
              <circle
                cx="60"
                cy="60"
                r="55"
                fill="none"
                stroke="#23462E"
                strokeOpacity="0.2"
                strokeWidth="0.9"
              />
              <text
                fill="#23462E"
                fontSize="7.4"
                fontWeight="700"
                letterSpacing="2.2"
                className="font-sans uppercase"
              >
                <textPath
                  href={`#${topArcId}`}
                  startOffset="50%"
                  textAnchor="middle"
                >
                  CRUMBS • COFFEE • CREAMERY
                </textPath>
              </text>
            </svg>
            <div className="relative flex flex-col items-center justify-center pt-1 text-center text-forest select-none">
              <span className="text-[6.5px] font-bold uppercase leading-none tracking-[0.26em] text-sage">
                THE
              </span>
              <span className="font-serif text-[13px] font-bold italic leading-tight">
                little
              </span>
              <span className="text-[8.5px] font-extrabold uppercase leading-none tracking-[0.18em]">
                HOUSE
              </span>
            </div>
          </div>
        )}
      </motion.div>
    </Link>
  );
}

export function Navbar() {
  const pathname = usePathname();
  const { totalCount, openCart } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-forest/15 bg-cream/90 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:px-8">
        {/* Left: Desktop Navigation Links / Mobile Drawer Toggle */}
        <div className="flex items-center">
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-forest/20 bg-ivory/60 text-forest transition-colors hover:bg-ivory lg:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-4 w-4" />
            ) : (
              <Menu className="h-4 w-4" />
            )}
          </button>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-6 lg:flex xl:gap-8"
          >
            {LEFT_NAV_LINKS.map((link) => {
              const isActive = isRouteActive(pathname, link.href);
              return (
                <Link
                  key={link.label}
                  href={link.href}
                  className={`relative py-1 text-[11px] font-bold uppercase tracking-[0.16em] transition-colors ${
                    isActive
                      ? "text-caramel"
                      : "text-forest hover:text-sage"
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full bg-caramel" />
                  )}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Center: Circular Brand Emblem */}
        <div className="flex justify-center">
          <BrandEmblem />
        </div>

        {/* Right: Cart Drawer Trigger & Double-Pill ORDER NOW CTA */}
        <div className="flex items-center justify-end gap-2 sm:gap-3">
          <motion.button
            type="button"
            onClick={openCart}
            whileTap={{ scale: 0.94 }}
            aria-label={`Open cart (${totalCount} items)`}
            className="relative inline-flex h-10 w-10 items-center justify-center rounded-full border border-forest/25 bg-cream text-forest transition-colors hover:border-forest/50 hover:bg-ivory"
          >
            <ShoppingBag className="h-4 w-4" />
            {totalCount > 0 && (
              <span className="absolute -top-1 -right-1 inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-caramel px-1 text-[9px] font-bold text-cream">
                {totalCount}
              </span>
            )}
          </motion.button>

          <Link
            href="/menu"
            className="group inline-flex items-center gap-2.5 rounded-full border border-forest/65 bg-cream py-1 pr-1.5 pl-4 text-[11px] font-extrabold uppercase tracking-[0.14em] text-forest transition-all duration-300 hover:border-forest hover:bg-forest hover:text-cream sm:gap-3 sm:py-1.5 sm:pr-1.5 sm:pl-5"
          >
            <span>ORDER NOW</span>
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-forest text-cream transition-all duration-300 group-hover:translate-x-0.5 group-hover:bg-cream group-hover:text-forest sm:h-8 sm:w-8">
              <ChevronRight className="h-3.5 w-3.5 stroke-[2.6]" />
            </span>
          </Link>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            aria-label="Mobile navigation"
            className="overflow-hidden border-t border-forest/10 bg-cream/95 lg:hidden"
          >
            <div className="mx-auto flex max-w-7xl flex-col gap-1 px-5 py-4">
              {LEFT_NAV_LINKS.map((link) => {
                const isActive = isRouteActive(pathname, link.href);
                return (
                  <Link
                    key={link.label}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`rounded-xl px-3 py-2.5 text-xs font-bold uppercase tracking-[0.16em] transition-colors ${
                      isActive
                        ? "bg-ivory text-caramel"
                        : "text-forest hover:bg-ivory/70"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}

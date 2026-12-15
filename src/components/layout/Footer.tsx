"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUp,
  Check,
  ChevronRight,
  MapPin,
  MessageCircle,
} from "lucide-react";

const GOOGLE_MAPS_URL = "https://maps.app.goo.gl/PnPZv7sNquSh9hpb7";
const INSTAGRAM_URL = "https://instagram.com/thelittlehouse_hyd";
const WHATSAPP_URL = "https://wa.me/919999999999";

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

const PAGE_LINKS = [
  { label: "HOME", href: "/" },
  { label: "MENU", href: "/menu" },
  { label: "CREAMERY", href: "/creamery" },
  { label: "VISIT US", href: "/#visit" },
] as const;

const QUICK_LINKS = [
  { label: "ORDER NOW", href: "/menu" },
  { label: "AFTERNOON COMBO", href: "/#afternoon-combo" },
  { label: "STAFF / ADMIN PANEL", href: "/admin" },
] as const;

export function Footer() {
  const [logoFailed, setLogoFailed] = useState(false);
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-forest text-cream">
      {/* Top Row: Brand Emblem + Wordmark & Newsletter Pill Input */}
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 border-b border-cream/15 px-6 pt-16 pb-12 lg:flex-row lg:items-center">
        <div className="flex items-center gap-4 sm:gap-5">
          <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-full border border-cream/30 bg-cream shadow-sm sm:h-20 sm:w-20">
            {!logoFailed ? (
              <Image
                src="/images/logo.png"
                alt="THE little HOUSE Logo"
                width={150}
                height={150}
                quality={95}
                onError={() => setLogoFailed(true)}
                className="h-full w-full scale-[1.07] object-cover"
              />
            ) : (
              <div className="flex flex-col items-center justify-center text-center text-forest select-none">
                <span className="text-[6px] font-bold uppercase tracking-[0.24em] text-sage">
                  THE
                </span>
                <span className="font-serif text-xs font-bold italic leading-tight">
                  little
                </span>
                <span className="text-[8px] font-extrabold uppercase tracking-[0.16em]">
                  HOUSE
                </span>
              </div>
            )}
          </div>

          <div>
            <h2 className="font-poster text-3xl font-black uppercase leading-[0.9] tracking-tight text-cream sm:text-5xl">
              THE LITTLE HOUSE
            </h2>
            <p className="mt-1.5 text-[11px] font-extrabold uppercase tracking-[0.22em] text-ivory/80">
              CRUMBS &bull; COFFEE &bull; CREAMERY
            </p>
          </div>
        </div>

        {/* Right: Newsletter Loop Form */}
        <div className="w-full max-w-md lg:w-auto lg:min-w-[400px]">
          <p className="mb-3 text-sm font-semibold text-cream/90">
            Stay in the loop for fresh bakes &amp; seasonal scoops
          </p>
          <form
            onSubmit={handleSubscribe}
            className="flex items-center rounded-full border border-cream/25 bg-cream/10 p-1.5 backdrop-blur-xs transition-colors focus-within:border-cream/60"
          >
            <label htmlFor="footer-newsletter-email" className="sr-only">
              Your email address
            </label>
            <input
              id="footer-newsletter-email"
              type="email"
              required
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (subscribed) setSubscribed(false);
              }}
              placeholder="YOUR EMAIL ADDRESS"
              className="min-w-0 flex-1 bg-transparent px-4 py-2 text-xs font-bold tracking-wider text-cream placeholder:text-cream/55 focus:outline-none"
            />
            <button
              type="submit"
              aria-label="Subscribe for updates"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-cream text-forest shadow-xs transition-colors hover:bg-ivory"
            >
              {subscribed ? (
                <Check className="h-4 w-4 stroke-[2.8]" />
              ) : (
                <ChevronRight className="h-4 w-4 stroke-[2.8]" />
              )}
            </button>
          </form>
          {subscribed && (
            <p
              role="status"
              className="mt-2 pl-4 text-xs font-medium text-ivory/90"
            >
              You&rsquo;re in! Watch your inbox for warm crumbs &amp; fresh
              scoops.
            </p>
          )}
        </div>
      </div>

      {/* Middle Links Grid */}
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-6 py-12 sm:grid-cols-2 lg:grid-cols-4">
        {/* Column 1: SOCIALS */}
        <div>
          <h3 className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-cream/60">
            SOCIALS
          </h3>
          <div className="mt-4 flex items-center gap-3">
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram @thelittlehouse_hyd"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-cream text-forest shadow-xs transition-transform duration-200 hover:-translate-y-0.5 hover:bg-ivory"
            >
              <InstagramIcon className="h-4 w-4" />
            </a>
            <a
              href={GOOGLE_MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Google Maps Location"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-cream text-forest shadow-xs transition-transform duration-200 hover:-translate-y-0.5 hover:bg-ivory"
            >
              <MapPin className="h-4 w-4" />
            </a>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp Orders"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-cream text-forest shadow-xs transition-transform duration-200 hover:-translate-y-0.5 hover:bg-ivory"
            >
              <MessageCircle className="h-4 w-4" />
            </a>
          </div>
          <p className="mt-4 text-xs font-medium text-cream/70">
            @thelittlehouse_hyd
          </p>
        </div>

        {/* Column 2: PAGES */}
        <div>
          <h3 className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-cream/60">
            PAGES
          </h3>
          <ul className="mt-4 space-y-2.5">
            {PAGE_LINKS.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  className="text-xs font-extrabold uppercase tracking-[0.14em] text-cream/90 transition-colors hover:text-ivory"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 3: QUICK LINKS */}
        <div>
          <h3 className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-cream/60">
            QUICK LINKS
          </h3>
          <ul className="mt-4 space-y-2.5">
            {QUICK_LINKS.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  className="text-xs font-extrabold uppercase tracking-[0.14em] text-cream/90 transition-colors hover:text-ivory"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 4: ADDRESS & OPENING HOURS */}
        <div className="space-y-5">
          <div>
            <h3 className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-cream/60">
              ADDRESS
            </h3>
            <p className="mt-3 text-xs font-extrabold uppercase tracking-wider text-cream">
              THE LITTLE HOUSE / HYDERABAD
            </p>
            <p className="mt-1 text-sm text-cream/85">Hyderabad, Telangana</p>
            <a
              href={GOOGLE_MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-0.5 inline-block text-xs text-ivory/80 underline-offset-4 transition-colors hover:text-cream hover:underline"
            >
              maps.app.goo.gl/PnPZv7sNquSh9hpb7
            </a>
          </div>

          <div>
            <h3 className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-cream/60">
              OPENING HOURS
            </h3>
            <p className="mt-2 text-xs font-extrabold uppercase tracking-wider text-cream/90">
              MON&ndash;SUN 11:00 AM &ndash; 11:00 PM
            </p>
          </div>
        </div>
      </div>

      {/* Bottom Copyright Bar */}
      <div className="border-t border-dashed border-cream/20">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-6 text-[11px] font-bold uppercase tracking-[0.14em] text-cream/70 sm:flex-row">
          <p>&copy; 2026 THE LITTLE HOUSE HYDERABAD. ALL RIGHTS RESERVED.</p>
          <button
            type="button"
            onClick={handleBackToTop}
            className="inline-flex items-center gap-1.5 text-cream/85 transition-colors hover:text-cream"
          >
            <span>BACK TO TOP</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}

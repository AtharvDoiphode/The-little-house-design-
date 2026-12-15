"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, Check, Clock, Copy, MapPin } from "lucide-react";

const GOOGLE_MAPS_URL = "https://maps.app.goo.gl/PnPZv7sNquSh9hpb7";
const INSTAGRAM_URL = "https://instagram.com/thelittlehouse_hyd";

function InstagramOutlineIcon({ className }: { className?: string }) {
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

export function LocationSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyDirections = async () => {
    const shareText = `THE LITTLE HOUSE (Crumbs • Coffee • Creamery) — Hyderabad, Telangana • ${GOOGLE_MAPS_URL}`;
    try {
      await navigator.clipboard.writeText(shareText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="visit" className="bg-cream px-3 py-14 sm:px-6 sm:py-20">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 rounded-[36px] bg-ivory p-7 shadow-xs sm:rounded-[44px] sm:p-12 lg:grid-cols-12 lg:p-16">
        {/* Left Column: Location Details & CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6"
        >
          <span className="-rotate-2 mb-4 inline-block rounded-full bg-forest px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-widest text-cream shadow-xs">
            VISIT US
          </span>

          <h2 className="font-poster text-4xl font-black uppercase leading-[0.94] tracking-tight text-forest sm:text-5xl lg:text-[3.5rem]">
            YOUR NEIGHBOURHOOD CREAMERY STOP
          </h2>

          <p className="mt-4 max-w-md font-serif text-base leading-relaxed text-ink/80 sm:text-lg">
            Drop by for warm cookies straight from the oven, chilled cold-brew
            pours, and small-batch scoops crafted daily.
          </p>

          {/* Details List */}
          <div className="mt-7 space-y-4">
            <div className="flex items-start gap-3">
              <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-forest/10 text-forest">
                <MapPin className="h-4 w-4" />
              </span>
              <div>
                <p className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-sage">
                  Location
                </p>
                <p className="text-sm font-bold text-forest sm:text-base">
                  Hyderabad, Telangana
                </p>
                <p className="text-xs text-ink/60">
                  maps.app.goo.gl/PnPZv7sNquSh9hpb7
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-forest/10 text-forest">
                <Clock className="h-4 w-4" />
              </span>
              <div>
                <p className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-sage">
                  Opening Hours
                </p>
                <p className="text-sm font-bold text-forest sm:text-base">
                  Open Daily &bull; 11:00 AM &ndash; 11:00 PM
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-forest/10 text-forest">
                <InstagramOutlineIcon className="h-4 w-4" />
              </span>
              <div>
                <p className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-sage">
                  Instagram
                </p>
                <p className="text-sm font-bold text-forest sm:text-base">
                  @thelittlehouse_hyd
                </p>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={GOOGLE_MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-forest px-5 py-3 text-xs font-extrabold uppercase tracking-wider text-cream shadow-sm transition-colors hover:bg-sage"
            >
              <span>OPEN IN GOOGLE MAPS</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>

            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-forest/30 bg-cream px-5 py-3 text-xs font-extrabold uppercase tracking-wider text-forest transition-colors hover:border-forest hover:bg-forest hover:text-cream"
            >
              <InstagramOutlineIcon className="h-3.5 w-3.5" />
              <span>FOLLOW @THELITTLEHOUSE_HYD</span>
            </a>
          </div>
        </motion.div>

        {/* Right Column: Interactive Storefront & Map Preview Card */}
        <motion.div
          initial={{ opacity: 0, y: 28, scale: 0.97 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6"
        >
          <div className="relative overflow-hidden rounded-[30px] border border-forest/15 bg-forest p-5 text-cream shadow-xl sm:p-6">
            {/* Subtle Map Grid Pattern Backdrop */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-15"
              style={{
                backgroundImage:
                  "linear-gradient(to right, #F5F2EB 1px, transparent 1px), linear-gradient(to bottom, #F5F2EB 1px, transparent 1px)",
                backgroundSize: "34px 34px",
              }}
            />

            {/* Top Live Status Pill */}
            <div className="relative z-10 flex flex-wrap items-center justify-between gap-3">
              <span className="inline-flex items-center gap-2 rounded-full bg-cream px-3.5 py-1.5 text-[11px] font-extrabold uppercase tracking-wider text-forest shadow-xs">
                <span className="h-2 w-2 animate-pulse rounded-full bg-sage" />
                OPEN NOW (11 AM &ndash; 11 PM)
              </span>

              <button
                type="button"
                onClick={handleCopyDirections}
                className="inline-flex items-center gap-1.5 rounded-full border border-cream/25 bg-cream/10 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-wider text-cream backdrop-blur-xs transition-colors hover:bg-cream/20"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-ivory" />
                    <span>Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Copy Directions</span>
                  </>
                )}
              </button>
            </div>

            {/* Storefront Visual Frame */}
            <div className="relative z-10 mt-5 overflow-hidden rounded-2xl border border-cream/25 bg-[#FCF9F4] shadow-inner">
              {/* Top Storefront Emblem Bar */}
              <div className="flex items-center justify-between border-b border-forest/10 px-4 py-2.5">
                <div className="flex items-center gap-2.5">
                  <div className="relative h-7 w-7 overflow-hidden rounded-full border border-forest/20">
                    <Image
                      src="/images/logo.png"
                      alt=""
                      aria-hidden="true"
                      width={64}
                      height={64}
                      quality={95}
                      className="h-full w-full scale-[1.07] object-cover"
                    />
                  </div>
                  <span className="text-[10px] font-extrabold uppercase tracking-[0.14em] text-forest">
                    Hyderabad Flagship
                  </span>
                </div>
                <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-sage">
                  Our Corner
                </span>
              </div>

              {/* Architectural Storefront Sketch */}
              <div className="relative aspect-[627/482] w-full px-3 pt-2 pb-1 sm:px-4">
                <Image
                  src="/images/place-structure.png"
                  alt="THE LITTLE HOUSE Hyderabad architectural storefront sketch"
                  fill
                  quality={95}
                  sizes="(max-width: 1024px) 90vw, 44vw"
                  className="object-contain p-2"
                />
              </div>

              {/* Bottom Storefront Footer Bar */}
              <div className="flex items-center justify-between gap-4 border-t border-forest/10 bg-ivory/70 px-4 py-3 text-forest">
                <div>
                  <p className="font-serif text-lg font-bold italic leading-tight">
                    The Little House
                  </p>
                  <p className="text-[11px] font-medium text-ink/75">
                    Crumbs &bull; Coffee &bull; Creamery &bull; Hyderabad
                  </p>
                </div>

                <a
                  href={GOOGLE_MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-forest px-3.5 py-2 text-[10px] font-extrabold uppercase tracking-wider text-cream shadow-xs transition-colors hover:bg-sage"
                >
                  <span>Directions</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

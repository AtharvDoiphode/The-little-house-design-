"use client";

import { useEffect, useId, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useScroll,
  useTransform,
} from "framer-motion";
import { ChevronRight } from "lucide-react";

const STAMP_STATES = [
  { top: "GOOD", bottom: "COFFEE" },
  { top: "FRESH", bottom: "CRUMBS" },
] as const;

type DoodleKind = "coffee" | "cookie" | "creamery";

const DOODLE_CYCLE: readonly DoodleKind[] = ["coffee", "cookie", "creamery"];

/**
 * Contoured die-cut vinyl sticker SVG:
 * Renders a crisp thick white outer silhouette behind the illustration
 * so it floats like a physical die-cut sticker rather than a boxy card.
 */
function DieCutSticker({ kind }: { kind: DoodleKind }) {
  const shadowStyle = {
    filter: "drop-shadow(0 8px 12px rgba(28, 43, 33, 0.22))",
  };

  if (kind === "coffee") {
    return (
      <svg
        viewBox="0 0 80 80"
        style={shadowStyle}
        className="h-16 w-16 sm:h-20 sm:w-20 lg:h-24 lg:w-24"
        fill="none"
        aria-hidden="true"
      >
        {/* Die-cut white backing contour */}
        <g stroke="#FFFFFF" strokeWidth="10" strokeLinejoin="round" strokeLinecap="round">
          <path d="M21 28h36l-5 24a4 4 0 0 1-4 3H30a4 4 0 0 1-4-3l-5-24Z" fill="#FFFFFF" />
          <path d="M56 33c6 0 9 4 8 8.5s-5 6.5-9.5 6.5" />
          <ellipse cx="39" cy="59" rx="23" ry="5.5" fill="#FFFFFF" />
        </g>

        {/* Steam wisps */}
        <path
          d="M31 18c0-3.5 2.5-4.5 2.5-8M39 17c0-3.5 2.5-4.5 2.5-8M47 18c0-3 2-4 2-7"
          stroke="#9C6B3B"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        {/* Cup body */}
        <path
          d="M21 28h36l-5 24a4 4 0 0 1-4 3H30a4 4 0 0 1-4-3l-5-24Z"
          fill="#F5F2EB"
          stroke="#1C2B21"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        {/* Fluted dripper ribs */}
        <path
          d="M30 34l2 16M39 34v16M48 34l-2 16"
          stroke="#23462E"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeOpacity="0.6"
        />
        {/* Espresso crema top */}
        <ellipse
          cx="39"
          cy="28"
          rx="18"
          ry="4.2"
          fill="#23462E"
          stroke="#1C2B21"
          strokeWidth="2.4"
        />
        {/* Handle */}
        <path
          d="M56 33c6 0 9 4 8 8.5s-5 6.5-9.5 6.5"
          stroke="#1C2B21"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
        {/* Saucer */}
        <ellipse
          cx="39"
          cy="59"
          rx="23"
          ry="5.5"
          fill="#EDE8DC"
          stroke="#1C2B21"
          strokeWidth="2.5"
        />
      </svg>
    );
  }

  if (kind === "cookie") {
    return (
      <svg
        viewBox="0 0 80 80"
        style={shadowStyle}
        className="h-16 w-16 sm:h-20 sm:w-20 lg:h-24 lg:w-24"
        fill="none"
        aria-hidden="true"
      >
        {/* Die-cut white backing contour */}
        <path
          d="M41 14c14.5-.8 26 10.5 26.5 25.5.5 13-8.5 26-25.5 27-16.5 1-28.5-10-29-25.5-.5-15.5 12-26 28-27Z"
          fill="#FFFFFF"
          stroke="#FFFFFF"
          strokeWidth="10"
          strokeLinejoin="round"
        />
        {/* Baked cookie body */}
        <path
          d="M41 14c14.5-.8 26 10.5 26.5 25.5.5 13-8.5 26-25.5 27-16.5 1-28.5-10-29-25.5-.5-15.5 12-26 28-27Z"
          fill="#E5C59A"
          stroke="#1C2B21"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <path
          d="M22 41c1.5 9 8.5 16 18 17"
          stroke="#9C6B3B"
          strokeWidth="2"
          strokeLinecap="round"
          strokeOpacity="0.55"
        />
        {/* Chocolate chunks */}
        <circle cx="31" cy="30" r="4" fill="#23462E" />
        <circle cx="48" cy="27" r="3.4" fill="#9C6B3B" stroke="#1C2B21" strokeWidth="1.6" />
        <circle cx="41" cy="41" r="4.5" fill="#23462E" />
        <circle cx="28" cy="48" r="3.2" fill="#9C6B3B" stroke="#1C2B21" strokeWidth="1.6" />
        <circle cx="53" cy="46" r="3.8" fill="#23462E" />
        <circle cx="41" cy="55" r="2.6" fill="#23462E" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 80 80"
      style={shadowStyle}
      className="h-16 w-16 sm:h-20 sm:w-20 lg:h-24 lg:w-24"
      fill="none"
      aria-hidden="true"
    >
      {/* Die-cut white backing contour */}
      <g stroke="#FFFFFF" strokeWidth="10" strokeLinejoin="round" strokeLinecap="round">
        <circle cx="40" cy="25" r="14" fill="#FFFFFF" />
        <path d="M24 37c0-6 7-11 16-11s16 5 16 11c0 3-2 5-4.5 5.5H28.5C26 42 24 40 24 37Z" fill="#FFFFFF" />
        <path d="M26 42h28L40 69 26 42Z" fill="#FFFFFF" />
      </g>

      {/* Top botanical scoop */}
      <circle
        cx="40"
        cy="25"
        r="14"
        fill="#5E7C60"
        stroke="#1C2B21"
        strokeWidth="2.5"
      />
      {/* Lower creamery scoop */}
      <path
        d="M24 37c0-6.5 7-11 16-11s16 4.5 16 11c0 3-2 5-4.5 5.4-3 .4-4.8-1-7.2-1-2.5 0-3.8 1.5-6.5 1.5s-4.4-1.3-7-1.2c-3.5.2-6.8-1.6-6.8-4.7Z"
        fill="#F5F2EB"
        stroke="#1C2B21"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      {/* Waffle cone */}
      <path
        d="M26 42h28L40 69 26 42Z"
        fill="#DEB47E"
        stroke="#1C2B21"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path
        d="M30 47l13 11M34 42l12 11M47 47l-11 12M42 42l-11 12"
        stroke="#9C6B3B"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);
  const grainId = useId().replace(/:/g, "");
  const [cycleTick, setCycleTick] = useState(0);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setCycleTick((prev) => prev + 1);
    }, 2200);
    return () => window.clearInterval(interval);
  }, []);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  // Opposite-direction scroll parallax across cup and foreground cutouts
  const cupParallaxY = useTransform(scrollYProgress, [0, 1], [0, 48]);
  const cookieParallaxY = useTransform(scrollYProgress, [0, 1], [0, -42]);
  const beanParallaxY = useTransform(scrollYProgress, [0, 1], [0, -28]);

  const activeStamp = STAMP_STATES[cycleTick % STAMP_STATES.length];
  const activeDoodle = DOODLE_CYCLE[cycleTick % DOODLE_CYCLE.length];

  return (
    <section
      ref={heroRef}
      className="relative flex min-h-[calc(100vh-7.5rem)] items-center overflow-hidden bg-cream pt-8 pb-8 sm:pt-10 sm:pb-10 lg:pt-2 lg:pb-6"
    >
      {/* Subtle tactile paper grain across the warm cream poster canvas */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.045] mix-blend-multiply"
      >
        <filter id={`grain-${grainId}`}>
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.82"
            numOctaves="3"
            stitchTiles="stitch"
          />
        </filter>
        <rect width="100%" height="100%" filter={`url(#grain-${grainId})`} />
      </svg>

      {/* Soft studio warm glow behind right product stage */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_76%_54%,rgba(237,232,220,0.95),transparent_56%)]"
      />

      <div className="relative z-10 mx-auto grid w-full max-w-[1380px] grid-cols-1 items-center gap-8 px-5 sm:px-8 lg:min-h-[calc(100vh-7.5rem)] lg:grid-cols-12 lg:gap-4 lg:px-12">
        {/* LEFT COLUMN (~55% / 7 cols): Stamp + Pro-Size Stacked Display + Sticker + Story + CTA */}
        <div className="relative z-20 flex flex-col items-start pt-4 lg:col-span-7 lg:py-16">
          {/* Cycling Tilted Circular Stamp Badge overlapping top-left of FRESH */}
          <motion.div
            initial={{ opacity: 0, scale: 0.72, rotate: -22 }}
            animate={{ opacity: 1, scale: 1, rotate: -12 }}
            transition={{
              type: "spring",
              stiffness: 280,
              damping: 20,
              delay: 0.06,
            }}
            className="relative z-30 -mb-4 ml-3 sm:-mb-6 sm:ml-6"
          >
            <div className="flex h-16 w-[84px] items-center justify-center rounded-full border-[3px] border-white bg-forest px-2 shadow-md ring-1 ring-forest/30 sm:h-[68px] sm:w-[96px]">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={`${activeStamp.top}-${activeStamp.bottom}`}
                  initial={{ opacity: 0, y: 7 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -7 }}
                  transition={{ duration: 0.28, ease: "easeOut" }}
                  className="flex flex-col items-center justify-center text-center font-poster text-[13px] font-black uppercase leading-[0.9] tracking-[0.02em] text-cream sm:text-[15px]"
                >
                  <span>{activeStamp.top}</span>
                  <span>{activeStamp.bottom}</span>
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>

          {/* Monumental Pro-Scale 2-Line Poster Headline */}
          <div className="relative flex flex-col items-start">
            <motion.h1
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="font-poster text-[4.1rem] font-black uppercase leading-[0.85] tracking-[-0.02em] text-forest sm:text-[6.2rem] md:text-[7.2rem] lg:text-[6.5rem] xl:text-[7.8rem]"
            >
              FRESH CRUMBS
            </motion.h1>

            {/* Tilted Solid Block Banner + Contoured Die-Cut Sticker */}
            <motion.div
              initial={{ opacity: 0, y: 22, rotate: -5 }}
              animate={{ opacity: 1, y: 0, rotate: -2.5 }}
              transition={{
                duration: 0.55,
                delay: 0.14,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="relative z-20 -mt-1.5 inline-flex items-center sm:-mt-2.5"
            >
              <div className="bg-sage px-5 py-2 shadow-[0_14px_28px_rgba(35,70,46,0.16)] sm:px-8 sm:py-3">
                <span className="block font-poster text-[3.2rem] font-black uppercase leading-[0.88] tracking-[-0.015em] text-cream sm:text-[5rem] md:text-[5.9rem] lg:text-[5.2rem] xl:text-[6.3rem]">
                  GOOD COFFEE
                </span>
              </div>

              {/* Cycling Die-Cut Vinyl Sticker at Upper-Right Corner */}
              <motion.div
                initial={{ opacity: 0, scale: 0.65, rotate: 16 }}
                animate={{ opacity: 1, scale: 1, rotate: 7 }}
                transition={{
                  type: "spring",
                  stiffness: 300,
                  damping: 18,
                  delay: 0.28,
                }}
                className="pointer-events-none absolute -top-7 -right-4 z-30 sm:-top-11 sm:-right-10 lg:-top-12 lg:-right-12"
              >
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={activeDoodle}
                    initial={{ opacity: 0, scale: 0.72, rotate: -10 }}
                    animate={{ opacity: 1, scale: 1, rotate: 0 }}
                    exit={{ opacity: 0, scale: 0.78, rotate: 10 }}
                    transition={{ duration: 0.28, ease: "easeOut" }}
                  >
                    <DieCutSticker kind={activeDoodle} />
                  </motion.div>
                </AnimatePresence>
              </motion.div>
            </motion.div>
          </div>

          {/* Editorial Sub-Block ("OUR STORY" + Place Typography) */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.26, ease: "easeOut" }}
            className="mt-8 sm:mt-10"
          >
            <div className="flex items-center gap-2.5">
              <span className="h-0.5 w-6 rounded-full bg-caramel" />
              <p className="text-[11px] font-extrabold uppercase tracking-[0.22em] text-caramel">
                OUR STORY
              </p>
            </div>
            <p className="mt-3 max-w-lg font-serif text-[17px] leading-[1.6] text-ink/90 sm:text-[19px]">
              <span className="italic font-semibold text-forest">
                Hyderabad&rsquo;s neighbourhood corner
              </span>{" "}
              for warm{" "}
              <span className="italic text-forest">freshly baked crumbs</span>,{" "}
              <span className="italic text-forest">specialty coffee pours</span>,
              and{" "}
              <span className="italic text-forest">
                handcrafted creamery scoops
              </span>
              .
            </p>
            <p className="mt-2.5 inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-forest/75">
              <span>Hyderabad, Telangana</span>
              <span className="text-caramel">•</span>
              <span>Open Daily 11 AM &ndash; 11 PM</span>
            </p>
          </motion.div>

          {/* Hero Primary Button ("ORDER NOW") */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.36, ease: "easeOut" }}
            className="mt-6 sm:mt-8"
          >
            <Link
              href="/menu"
              className="group inline-flex items-center gap-3.5 rounded-full bg-forest py-2 pr-2 pl-6 text-xs font-bold uppercase tracking-[0.14em] text-cream shadow-md transition-colors duration-300 hover:bg-sage"
            >
              <span>ORDER NOW</span>
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-cream text-forest transition-transform duration-300 group-hover:translate-x-0.5">
                <ChevronRight className="h-3.5 w-3.5 stroke-[2.8]" />
              </span>
            </Link>
          </motion.div>
        </div>

        {/* RIGHT COLUMN (~45% / 5 cols): Studio Tilted Cup + Caramel Splash + Floating Cookie & Coffee Bean */}
        <div className="relative z-10 flex min-h-[420px] items-end justify-center sm:min-h-[520px] lg:col-span-5 lg:min-h-[600px] lg:self-end">
          {/* Main Centerpiece: Tilted Branded Takeaway Cup + Splash */}
          <motion.div
            style={{ y: cupParallaxY }}
            initial={{ opacity: 0, x: 52, y: 30, rotate: 6 }}
            animate={{ opacity: 1, x: 0, y: 0, rotate: 2 }}
            transition={{
              duration: 0.8,
              delay: 0.1,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative z-10 w-[310px] translate-y-1 sm:w-[420px] sm:translate-y-2 lg:w-[470px] lg:translate-x-5 lg:translate-y-2 xl:w-[520px]"
          >
            <motion.div
              animate={{ y: [-7, 7, -7] }}
              transition={{
                duration: 5.6,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <Image
                src="/images/hero-cup.png"
                alt="THE LITTLE HOUSE signature takeaway cup with botanical sleeve and caramel coffee splash"
                width={649}
                height={780}
                quality={95}
                preload
                sizes="(max-width: 640px) 310px, (max-width: 1024px) 420px, 520px"
                className="h-auto w-full select-none drop-shadow-[0_26px_32px_rgba(28,43,33,0.18)]"
              />
            </motion.div>
          </motion.div>

          {/* Floating Foreground Element 1: Artisanal Chocolate Chip Cookie (Mid-Left Open Space) */}
          <motion.div
            style={{ y: cookieParallaxY }}
            initial={{ opacity: 0, y: 38, scale: 0.78 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.3, ease: "easeOut" }}
            className="pointer-events-none absolute bottom-24 -left-2 z-20 w-28 sm:bottom-28 sm:left-0 sm:w-36 lg:bottom-32 lg:-left-24 lg:w-44 xl:-left-28 xl:w-48"
          >
            <motion.div
              animate={{ y: [7, -8, 7], rotate: [-4, 2, -4] }}
              transition={{
                duration: 4.8,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <Image
                src="/images/hero-cookie.png"
                alt="Artisanal dark chocolate chip cookie"
                width={721}
                height={743}
                quality={95}
                loading="eager"
                sizes="(max-width: 640px) 112px, (max-width: 1024px) 144px, 192px"
                className="h-auto w-full select-none drop-shadow-[0_22px_24px_rgba(28,43,33,0.28)]"
              />
            </motion.div>
          </motion.div>

          {/* Floating Foreground Element 2: Glossy Dark-Roasted Coffee Bean (Lower-Left Rim, Clear of Cup Text) */}
          <motion.div
            style={{ y: beanParallaxY }}
            initial={{ opacity: 0, y: 34, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.4, ease: "easeOut" }}
            className="pointer-events-none absolute bottom-3 left-14 z-20 w-20 sm:bottom-4 sm:left-20 sm:w-24 lg:bottom-4 lg:-left-4 lg:w-28 xl:-left-2"
          >
            <motion.div
              animate={{ y: [-6, 7, -6], rotate: [10, 18, 10] }}
              transition={{
                duration: 5.2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <Image
                src="/images/hero-bean.png"
                alt="Roasted specialty espresso coffee bean"
                width={578}
                height={615}
                quality={95}
                loading="eager"
                sizes="(max-width: 640px) 80px, (max-width: 1024px) 96px, 112px"
                className="h-auto w-full select-none drop-shadow-[0_20px_22px_rgba(28,43,33,0.32)]"
              />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

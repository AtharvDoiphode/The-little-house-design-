"use client";

import { useId, useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown } from "lucide-react";

export function AboutBand() {
  const sectionRef = useRef<HTMLElement>(null);
  const stampPathId = useId().replace(/:/g, "");

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  // 4 distinct vertical parallax speeds for depth layering
  const topLeftSharpY = useTransform(scrollYProgress, [0, 1], [44, -56]);
  const midLeftBlurY = useTransform(scrollYProgress, [0, 1], [20, -28]);
  const topRightBlurY = useTransform(scrollYProgress, [0, 1], [16, -24]);
  const bottomRightSharpY = useTransform(scrollYProgress, [0, 1], [58, -72]);
  const glassY = useTransform(scrollYProgress, [0, 1], [24, -24]);

  const handleDiscoverClick = () => {
    const favoritesEl = document.getElementById("favorites");
    if (favoritesEl) {
      favoritesEl.scrollIntoView({ behavior: "smooth" });
      return;
    }
    window.scrollBy({
      top: Math.round(window.innerHeight * 0.7),
      behavior: "smooth",
    });
  };

  return (
    <section
      id="about"
      ref={sectionRef}
      className="bg-cream px-3 py-4 sm:px-6"
    >
      <div className="relative flex flex-col items-center overflow-hidden rounded-[32px] bg-forest px-6 py-20 text-center shadow-[0_24px_60px_rgba(28,43,33,0.14)] sm:rounded-[44px] sm:py-28">
        {/* Subtle studio glow behind centerpiece */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_52%,rgba(94,124,96,0.24),transparent_58%)]"
        />

        {/* Top Tilted Pill Badge */}
        <motion.div
          initial={{ opacity: 0, y: 16, rotate: -6 }}
          whileInView={{ opacity: 1, y: 0, rotate: -3 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="relative z-10 inline-block rounded-full bg-cream px-4 py-1.5 text-xs font-extrabold uppercase tracking-widest text-forest shadow-sm"
        >
          ABOUT US
        </motion.div>

        {/* Two-Line Stacked Display Headline */}
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 mt-5 max-w-4xl font-poster text-4xl font-black uppercase leading-[0.93] tracking-tight text-cream sm:text-6xl lg:text-[4.5rem]"
        >
          <span className="block">MORE THAN COFFEE</span>
          <span className="mt-1 block text-ivory">
            IT&rsquo;S CRUMBS &amp; CREAMERY
          </span>
        </motion.h2>

        {/* Centerpiece Visual & Multi-Depth Floating Cutouts */}
        <div className="relative my-10 flex w-full max-w-4xl items-center justify-center py-4 sm:my-12 sm:py-6">
          {/* 1. Top-Left Foreground (Sharp) */}
          <motion.div
            style={{ y: topLeftSharpY }}
            className="pointer-events-none absolute top-[10%] left-[4%] z-20 w-16 sm:top-[12%] sm:left-[8%] sm:w-20 lg:w-24 drop-shadow-xl"
          >
            <Image
              src="/images/hero-bean.png"
              alt=""
              aria-hidden="true"
              width={578}
              height={615}
              quality={95}
              className="h-auto w-full -rotate-[18deg] select-none"
            />
          </motion.div>

          {/* 2. Middle-Left Background (Soft Depth Blur) */}
          <motion.div
            style={{ y: midLeftBlurY }}
            className="pointer-events-none absolute bottom-[28%] left-[2%] z-0 w-20 scale-75 opacity-80 blur-[2px] sm:left-[4%] sm:w-24 lg:w-28"
          >
            <Image
              src="/images/hero-cookie.png"
              alt=""
              aria-hidden="true"
              width={721}
              height={743}
              quality={95}
              className="h-auto w-full rotate-12 select-none"
            />
          </motion.div>

          {/* 3. Top-Right Background (Soft Depth Blur) */}
          <motion.div
            style={{ y: topRightBlurY }}
            className="pointer-events-none absolute top-[16%] right-[4%] z-0 w-16 scale-75 opacity-80 blur-[2px] sm:right-[6%] sm:top-[18%] sm:w-20 lg:w-24"
          >
            <Image
              src="/images/hero-bean.png"
              alt=""
              aria-hidden="true"
              width={578}
              height={615}
              quality={95}
              className="h-auto w-full rotate-[26deg] select-none"
            />
          </motion.div>

          {/* 4. Bottom-Right Foreground (Sharp) */}
          <motion.div
            style={{ y: bottomRightSharpY }}
            className="pointer-events-none absolute right-[4%] bottom-[8%] z-20 w-24 sm:right-[8%] sm:bottom-[12%] sm:w-28 lg:w-32 drop-shadow-xl"
          >
            <Image
              src="/images/hero-cookie.png"
              alt=""
              aria-hidden="true"
              width={721}
              height={743}
              quality={95}
              className="h-auto w-full rotate-12 select-none"
            />
          </motion.div>

          {/* Main Centerpiece: Faceted Crystal Iced Latte Swirled with Cream */}
          <motion.div
            style={{ y: glassY }}
            initial={{ opacity: 0, y: 40, scale: 0.94 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-52 sm:w-60 md:w-68 lg:w-72"
          >
            <Image
              src="/images/about-iced-latte.png"
              alt="THE LITTLE HOUSE Signature Iced Latte swirled with cream in a faceted crystal glass"
              width={452}
              height={956}
              quality={95}
              loading="eager"
              sizes="(max-width: 640px) 208px, (max-width: 768px) 240px, 288px"
              className="h-auto w-full select-none drop-shadow-[0_32px_44px_rgba(10,24,15,0.48)]"
            />
          </motion.div>
        </div>

        {/* Bottom Editorial Subcopy */}
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          className="relative z-10 max-w-md font-serif text-base leading-relaxed text-cream/90 sm:text-lg"
        >
          Fresh crumbs, good coffee, and handcrafted creamery scoops made to
          brighten every day.{" "}
          <span className="italic text-ivory">
            Hyderabad&rsquo;s cozy neighbourhood corner
          </span>{" "}
          for warm hospitality and happy hearts.
        </motion.p>

        {/* Rotating Circular "DISCOVER MORE" Stamp */}
        <motion.button
          type="button"
          onClick={handleDiscoverClick}
          whileHover={{ scale: 1.06 }}
          whileTap={{ scale: 0.95 }}
          aria-label="Discover more below"
          className="group relative z-10 mt-8 flex h-24 w-24 items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cream"
        >
          <motion.svg
            viewBox="0 0 100 100"
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 14, ease: "linear" }}
            className="h-24 w-24"
            aria-hidden="true"
          >
            <defs>
              <path
                id={stampPathId}
                d="M 50,50 m -38,0 a 38,38 0 1,1 76,0 a 38,38 0 1,1 -76,0"
              />
            </defs>
            <text
              fill="#F5F2EB"
              fontSize="7.8"
              fontWeight="800"
              letterSpacing="1.95"
              textLength="228"
              className="font-sans uppercase"
            >
              <textPath href={`#${stampPathId}`} startOffset="0%">
                DISCOVER MORE • DISCOVER MORE •
              </textPath>
            </text>
          </motion.svg>

          {/* Static Center Down Arrow */}
          <span className="pointer-events-none absolute inset-0 flex items-center justify-center text-cream transition-transform duration-300 group-hover:translate-y-1">
            <ArrowDown className="h-4 w-4 stroke-[2.2]" />
          </span>
        </motion.button>
      </div>
    </section>
  );
}

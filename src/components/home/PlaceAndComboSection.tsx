"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { ChevronRight, Clock, Leaf, Store } from "lucide-react";
import { useCart } from "@/components/layout/CartDrawer";

export function PlaceAndComboSection() {
  const highlightRef = useRef<HTMLDivElement>(null);
  const { addItem, openCart } = useCart();

  const { scrollYProgress } = useScroll({
    target: highlightRef,
    offset: ["start 85%", "center 50%"],
  });

  const line1Color = useTransform(
    scrollYProgress,
    [0, 1],
    ["rgba(35, 70, 46, 0.25)", "rgba(35, 70, 46, 1)"]
  );

  const handleGetDeal = () => {
    addItem({
      id: "afternoon-combo",
      name: "Afternoon Combo (Latte + Cookie)",
      priceInr: 279,
      category: "Combos & Tubs",
    });
    openCart();
  };

  return (
    <div className="bg-cream">
      {/* PART A — OUR PLACE / WHERE GOOD MOMENTS BEGIN */}
      <section className="mx-auto max-w-7xl px-6 pt-20 pb-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="text-center"
        >
          <span className="-rotate-2 mb-3 inline-block rounded-full bg-forest px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-widest text-cream shadow-xs">
            OUR PLACE
          </span>
          <h2 className="font-poster text-4xl font-black uppercase leading-[0.94] tracking-tight text-forest sm:text-6xl">
            <span className="block">WHERE GOOD</span>
            <span className="block">MOMENTS BEGIN</span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="group mt-10 grid grid-cols-1 overflow-hidden rounded-[32px] border border-forest/15 bg-[#FCF9F4] shadow-md lg:grid-cols-[1.35fr_1fr]"
        >
          {/* Left: Wide Crisp Architectural Sketch Frame */}
          <div className="flex flex-col justify-between p-4 sm:p-6">
            <div className="flex items-center justify-between text-[11px] font-extrabold uppercase tracking-[0.18em] text-sage">
              <span>The Structure</span>
              <span>Hyderabad</span>
            </div>

            <div className="relative my-3 aspect-[627/482] w-full overflow-hidden rounded-2xl lg:my-2 lg:aspect-auto lg:h-[420px]">
              <Image
                src="/images/place-structure.png"
                alt="THE LITTLE HOUSE architectural building illustration — Crumbs, Coffee, Creamery"
                fill
                quality={95}
                sizes="(max-width: 1024px) 92vw, 680px"
                className="object-contain transition-transform duration-700 ease-out group-hover:scale-[1.02]"
              />
            </div>

            <div className="flex items-center justify-center border-t border-forest/10 pt-3">
              <span className="font-serif text-sm italic text-forest">
                THE little HOUSE &mdash; Crumbs &bull; Coffee &bull; Creamery
              </span>
            </div>
          </div>

          {/* Right: Architectural Space Highlights */}
          <div className="flex flex-col justify-between border-t border-forest/10 bg-ivory/65 p-6 sm:p-8 lg:border-t-0 lg:border-l lg:p-10">
            <div>
              <span className="inline-block rounded-full bg-forest/10 px-3 py-1 text-[10px] font-extrabold uppercase tracking-[0.18em] text-forest">
                OUR CORNER
              </span>
              <h3 className="mt-4 font-serif text-2xl font-bold leading-snug text-forest sm:text-3xl">
                A Two-Storey Corner Built for Slow Moments
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-ink/75">
                Tucked beneath shaded street trees and trailing greens in
                Hyderabad, every level invites you to pause over warm bakes and
                chilled pours.
              </p>

              <div className="mt-6 space-y-4">
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-forest/10 text-forest">
                    <Leaf className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-xs font-extrabold uppercase tracking-wider text-forest">
                      Garden-Draped Facade
                    </p>
                    <p className="text-xs text-ink/70">
                      Hanging terrace vines, sage planters &amp; welcoming steps
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-forest/10 text-forest">
                    <Store className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-xs font-extrabold uppercase tracking-wider text-forest">
                      Walk-Up Crumb Counter
                    </p>
                    <p className="text-xs text-ink/70">
                      Oven-fresh cookies, brownies &amp; small-batch scoops
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-forest/10 text-forest">
                    <Clock className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-xs font-extrabold uppercase tracking-wider text-forest">
                      Sunlit Upper Loft
                    </p>
                    <p className="text-xs text-ink/70">
                      Cozy indoor tables open daily, 11:00 AM &ndash; 11:00 PM
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-7 flex items-center justify-between border-t border-forest/12 pt-5">
              <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-sage">
                Fresh Crumbs Daily
              </span>
              <Link
                href="/menu"
                className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-forest transition-colors hover:text-caramel"
              >
                <span>EXPLORE MENU</span>
                <ChevronRight className="h-3.5 w-3.5 stroke-[2.8]" />
              </Link>
            </div>
          </div>
        </motion.div>
      </section>

      {/* PART B — SCROLL-TRIGGERED HIGHLIGHT STATEMENT + RIGHT PRODUCT CUTOUT */}
      <section
        ref={highlightRef}
        className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-6 py-24 lg:grid-cols-12"
      >
        {/* Left Column */}
        <div className="lg:col-span-7">
          <h2 className="font-poster text-4xl font-black uppercase leading-[0.94] tracking-tight sm:text-6xl lg:text-[4.4rem]">
            <motion.span style={{ color: line1Color }} className="block">
              EVERY CUP
            </motion.span>
            <motion.span
              initial={{ opacity: 0, x: -16, rotate: -4 }}
              whileInView={{ opacity: 1, x: 0, rotate: -2 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="my-1.5 inline-block -rotate-2 bg-sage px-4 py-1 text-cream shadow-sm"
            >
              TELLS A STORY
            </motion.span>
            <span className="block text-forest">OF CARE, CRAFT,</span>
            <span className="block text-forest">AND GOOD COFFEE.</span>
          </h2>
        </div>

        {/* Right Column: Faceted Crystal Glass Cutout */}
        <div className="flex justify-center lg:col-span-5">
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.94 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="w-64 sm:w-80"
          >
            <Image
              src="/images/menu-cold-brew-tonic.png"
              alt="Signature chilled craft brew in faceted crystal rocks glass"
              width={508}
              height={739}
              quality={95}
              sizes="(max-width: 640px) 256px, 320px"
              className="h-auto w-full select-none drop-shadow-[0_28px_36px_rgba(28,43,33,0.18)]"
            />
          </motion.div>
        </div>
      </section>

      {/* PART C — SPECIAL OFFER / AFTERNOON COMBO */}
      <section
        id="afternoon-combo"
        className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-6 pb-24 lg:grid-cols-12"
      >
        {/* Left Lifestyle Photo */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="relative h-[380px] overflow-hidden rounded-[32px] shadow-lg sm:h-[440px] lg:col-span-6"
        >
          <Image
            src="/images/pillar-crumbs.jpg"
            alt="Warm freshly baked cookies, butter croissant, and specialty coffee pairing"
            fill
            quality={95}
            sizes="(max-width: 1024px) 94vw, 48vw"
            className="object-cover"
          />
        </motion.div>

        {/* Right Deal Breakdown */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6 lg:pl-6"
        >
          <span className="-rotate-2 mb-3 inline-block rounded-full bg-caramel px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-widest text-cream shadow-xs">
            SPECIAL OFFER
          </span>
          <h2 className="font-poster text-4xl font-black uppercase tracking-tight text-forest sm:text-5xl">
            AFTERNOON COMBO
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-ink/75 sm:text-base">
            Pick your favourite pairing and enjoy a little something extra.
          </p>

          {/* Itemized Breakdown List */}
          <div className="mt-8 divide-y divide-forest/15 border-y border-forest/15">
            <div className="flex items-center justify-between gap-4 py-4">
              <div className="flex items-center gap-3.5">
                <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-xl bg-ivory/70 p-1">
                  <Image
                    src="/images/about-iced-latte.png"
                    alt="Signature Iced Latte"
                    fill
                    quality={95}
                    sizes="44px"
                    className="object-contain p-0.5"
                  />
                </div>
                <span className="text-sm font-bold text-forest sm:text-base">
                  1. Signature Iced Latte
                </span>
              </div>
              <span className="text-sm font-extrabold text-caramel sm:text-base">
                ₹190
              </span>
            </div>

            <div className="flex items-center justify-between gap-4 py-4">
              <div className="flex items-center gap-3.5">
                <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-xl bg-ivory/70 p-1">
                  <Image
                    src="/images/menu-cookie.png"
                    alt="Warm Choc-Chip Cookie"
                    fill
                    quality={95}
                    sizes="44px"
                    className="object-contain p-0.5"
                  />
                </div>
                <span className="text-sm font-bold text-forest sm:text-base">
                  2. Warm Choc-Chip Cookie
                </span>
              </div>
              <span className="text-sm font-extrabold text-caramel sm:text-base">
                ₹140
              </span>
            </div>
          </div>

          {/* Bottom CTA & Bundle Price Row */}
          <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
            <button
              type="button"
              onClick={handleGetDeal}
              className="group inline-flex items-center gap-3 rounded-full bg-forest py-2 pr-2 pl-6 text-xs font-extrabold uppercase tracking-wider text-cream shadow-sm transition-colors hover:bg-sage"
            >
              <span>GET THE DEAL</span>
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-cream text-forest transition-transform duration-300 group-hover:translate-x-0.5">
                <ChevronRight className="h-4 w-4 stroke-[2.8]" />
              </span>
            </button>

            <div className="flex items-baseline gap-3">
              <span className="text-xl font-bold text-forest/40 line-through">
                ₹330
              </span>
              <span className="font-poster text-3xl font-black text-forest sm:text-4xl">
                ₹279
              </span>
            </div>
          </div>
        </motion.div>
      </section>
    </div>
  );
}

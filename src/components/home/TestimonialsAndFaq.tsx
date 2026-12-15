"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronRight, Minus, Plus, Star } from "lucide-react";

interface TestimonialItem {
  id: string;
  name: string;
  initials: string;
  neighborhood: string;
  quote: string;
  image: string;
  imageAlt: string;
  tiltClass: string;
}

const TESTIMONIALS: readonly TestimonialItem[] = [
  {
    id: "rohan",
    name: "Rohan Kulkarni",
    initials: "RK",
    neighborhood: "Jubilee Hills, Hyderabad",
    quote:
      "The Little House has become my favourite evening stop. Warm choc-chip cookies straight from the oven and silky iced lattes every single time.",
    image: "/images/pillar-crumbs.jpg",
    imageAlt:
      "Freshly baked warm choc-chip cookies, butter croissant, and espresso cup at The Little House",
    tiltClass: "md:rotate-0",
  },
  {
    id: "ananya",
    name: "Ananya Reddy",
    initials: "AR",
    neighborhood: "Banjara Hills, Hyderabad",
    quote:
      "The kind of neighbourhood creamery you keep coming back to without even thinking about it. Handcrafted scoops, great coffee, and a warm welcome.",
    image: "/images/pillar-creamery.jpg",
    imageAlt:
      "Handcrafted vanilla bean creamery scoops and warm cookie ice cream sandwich",
    tiltClass: "md:-rotate-2 md:translate-y-3",
  },
  {
    id: "vikram",
    name: "Vikram Rao",
    initials: "VR",
    neighborhood: "Gachibowli, Hyderabad",
    quote:
      "Hands down the best cookie ice cream sandwich in Hyderabad. Cozy green-and-cream vibe and super friendly team.",
    image: "/images/pillar-coffee.jpg",
    imageAlt:
      "Botanical green-and-cream espresso counter at The Little House Hyderabad",
    tiltClass: "md:rotate-2",
  },
];

interface FaqItem {
  question: string;
  answer: string;
}

const FAQ_ITEMS: readonly FaqItem[] = [
  {
    question: "What does The Little House serve?",
    answer:
      "We serve freshly baked crumbs (warm cookies, brownies & pastries), specialty hot and iced coffees, and handcrafted small-batch creamery scoops & sundaes.",
  },
  {
    question: "Can I order crumbs, coffee, or creamery tubs for takeaway?",
    answer:
      "Yes! Tap ORDER NOW anywhere on the site to build your takeaway or party-box order and send it directly to our counter.",
  },
  {
    question: "Do you offer eggless bakes and non-coffee drinks?",
    answer:
      "Absolutely—we bake fresh eggless cookies and brownies daily alongside artisanal ice cream scoops, shakes, and Belgian hot chocolate.",
  },
  {
    question: "Where is The Little House located and what are your timings?",
    answer:
      "We are your neighbourhood creamery stop in Hyderabad, open daily from 11:00 AM to 11:00 PM. Tap Visit Us for direct Google Maps directions.",
  },
];

function MokaPotDoodle() {
  return (
    <svg
      viewBox="0 0 88 88"
      className="h-16 w-16 drop-shadow-[0_10px_16px_rgba(12,26,17,0.3)] sm:h-20 sm:w-20"
      fill="none"
      aria-hidden="true"
    >
      {/* Die-cut white outer sticker contour */}
      <g
        stroke="#F5F2EB"
        strokeWidth="10"
        strokeLinejoin="round"
        strokeLinecap="round"
      >
        <path
          d="M31 20h26l-4 18H35l-4-18ZM35 38h18l5 27H30l5-27ZM57 25c8 0 11 5 10 13-1 5-4 8-8 9M31 23l-5 4h5M41 16h6"
          fill="#F5F2EB"
        />
      </g>
      {/* Moka pot lid & knob */}
      <path
        d="M40 16h8l2 4H38l2-4Z"
        fill="#EDE8DC"
        stroke="#1C2B21"
        strokeWidth="2.3"
        strokeLinejoin="round"
      />
      <circle cx="44" cy="14" r="2.5" fill="#23462E" stroke="#1C2B21" strokeWidth="1.8" />
      {/* Upper chamber */}
      <path
        d="M30 20h28l-5 18H35l-5-18Z"
        fill="#F5F2EB"
        stroke="#1C2B21"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <path d="M40 21v16M48 21v16" stroke="#23462E" strokeWidth="1.5" strokeOpacity="0.45" />
      {/* Spout */}
      <path
        d="M30 22l-6 5 6 2"
        fill="#EDE8DC"
        stroke="#1C2B21"
        strokeWidth="2.3"
        strokeLinejoin="round"
      />
      {/* Handle */}
      <path
        d="M57 24c8 0 11 6 10 14-1 5-4 8-9 9"
        stroke="#1C2B21"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      {/* Center waist band */}
      <rect
        x="34"
        y="37"
        width="20"
        height="4"
        rx="1.5"
        fill="#9C6B3B"
        stroke="#1C2B21"
        strokeWidth="2"
      />
      {/* Lower boiler */}
      <path
        d="M35 41h18l5 24H30l5-24Z"
        fill="#EDE8DC"
        stroke="#1C2B21"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <path d="M40 42l-1 22M48 42l1 22" stroke="#23462E" strokeWidth="1.5" strokeOpacity="0.45" />
    </svg>
  );
}

function SteamingCupDoodle() {
  return (
    <svg
      viewBox="0 0 88 88"
      className="h-16 w-16 drop-shadow-[0_10px_16px_rgba(12,26,17,0.3)] sm:h-20 sm:w-20"
      fill="none"
      aria-hidden="true"
    >
      {/* Die-cut white outer sticker contour */}
      <g
        stroke="#F5F2EB"
        strokeWidth="10"
        strokeLinejoin="round"
        strokeLinecap="round"
      >
        <path
          d="M23 34h38l-5 24a5 5 0 0 1-5 4H33a5 5 0 0 1-5-4l-5-24Z"
          fill="#F5F2EB"
        />
        <path d="M60 39c7 0 10 4 9 9.5s-5.5 7-10.5 7" />
        <ellipse cx="42" cy="66" rx="25" ry="5.5" fill="#F5F2EB" />
        <path d="M33 23c0-4 2.5-5 2.5-9M42 22c0-4 2.5-5 2.5-9M51 23c0-3.5 2-4.5 2-8" />
      </g>
      {/* Steam wisps */}
      <path
        d="M33 23c0-4 2.5-5 2.5-9M42 22c0-4 2.5-5 2.5-9M51 23c0-3.5 2-4.5 2-8"
        stroke="#9C6B3B"
        strokeWidth="2.3"
        strokeLinecap="round"
      />
      {/* Cup body */}
      <path
        d="M23 34h38l-5 24a5 5 0 0 1-5 4H33a5 5 0 0 1-5-4l-5-24Z"
        fill="#F5F2EB"
        stroke="#1C2B21"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      {/* Espresso rim */}
      <ellipse
        cx="42"
        cy="34"
        rx="19"
        ry="4.5"
        fill="#23462E"
        stroke="#1C2B21"
        strokeWidth="2.4"
      />
      {/* Subtle latte heart accent */}
      <path
        d="M42 36.2c-1.8-1.4-4-2.4-4-4a1.9 1.9 0 0 1 3.4-1.1l.6.8.6-.8A1.9 1.9 0 0 1 46 32.2c0 1.6-2.2 2.6-4 4Z"
        fill="#F5F2EB"
      />
      {/* Handle */}
      <path
        d="M60 39c7 0 10 4 9 9.5s-5.5 7-10.5 7"
        stroke="#1C2B21"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      {/* Saucer */}
      <ellipse
        cx="42"
        cy="66"
        rx="25"
        ry="5.5"
        fill="#EDE8DC"
        stroke="#1C2B21"
        strokeWidth="2.5"
      />
    </svg>
  );
}

export function TestimonialsAndFaq() {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const toggleFaq = (idx: number) => {
    setOpenFaqIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <div className="bg-cream">
      {/* PART A — CURVED DARK FOREST-GREEN "TESTIMONIALS" SECTION */}
      <section className="px-3 pt-10 pb-16 sm:px-6">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[36px] bg-forest px-6 py-20 sm:rounded-[48px] sm:px-12">
          {/* Subtle studio glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_18%,rgba(94,124,96,0.22),transparent_60%)]"
          />

          {/* Section Header with Flanking Hand-Drawn Stickers */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto max-w-2xl text-center"
          >
            {/* Left Sticker: Moka Pot */}
            <motion.div
              initial={{ opacity: 0, scale: 0.75, rotate: -18 }}
              whileInView={{ opacity: 1, scale: 1, rotate: -10 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ type: "spring", stiffness: 260, damping: 20, delay: 0.1 }}
              className="pointer-events-none absolute top-4 left-0 hidden sm:block md:-left-6 lg:-left-12"
            >
              <MokaPotDoodle />
            </motion.div>

            {/* Right Sticker: Steaming Cup */}
            <motion.div
              initial={{ opacity: 0, scale: 0.75, rotate: 18 }}
              whileInView={{ opacity: 1, scale: 1, rotate: 10 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ type: "spring", stiffness: 260, damping: 20, delay: 0.15 }}
              className="pointer-events-none absolute top-4 right-0 hidden sm:block md:-right-6 lg:-right-12"
            >
              <SteamingCupDoodle />
            </motion.div>

            <span className="-rotate-2 mb-3 inline-block rounded-full bg-cream px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-widest text-forest shadow-xs">
              TESTIMONIALS
            </span>
            <h2 className="font-poster text-4xl font-black uppercase leading-[0.95] tracking-tight text-cream sm:text-6xl">
              <span className="block">HEAR FROM</span>
              <span className="block">HAPPY HEARTS</span>
            </h2>
          </motion.div>

          {/* Staggered / Tilted Review Cards Track */}
          <div className="relative z-10 mt-14 flex flex-col items-center justify-center gap-8 md:flex-row md:items-stretch">
            {TESTIMONIALS.map((review, idx) => (
              <motion.article
                key={review.id}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.6,
                  delay: idx * 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`flex w-full max-w-[360px] flex-col justify-between rounded-[28px] border border-cream/12 bg-[#2D563A] p-5 shadow-[0_22px_45px_rgba(12,26,17,0.34)] transition-transform duration-300 hover:scale-[1.02] ${review.tiltClass}`}
              >
                <div>
                  {/* Top Rounded Square / 4:3 Photo */}
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl">
                    <Image
                      src={review.image}
                      alt={review.imageAlt}
                      fill
                      quality={95}
                      sizes="(max-width: 768px) 90vw, 320px"
                      className="object-cover"
                    />
                  </div>

                  {/* 5 Caramel-Gold Stars */}
                  <div
                    className="mt-5 flex items-center gap-1"
                    aria-label="5 out of 5 stars"
                  >
                    {Array.from({ length: 5 }).map((_, starIdx) => (
                      <Star
                        key={starIdx}
                        className="h-4 w-4 fill-[#DF9F58] text-[#DF9F58]"
                        aria-hidden="true"
                      />
                    ))}
                  </div>

                  {/* Customer Quote */}
                  <p className="mt-3 text-sm leading-relaxed font-medium text-cream/95 sm:text-[15px]">
                    &ldquo;{review.quote}&rdquo;
                  </p>
                </div>

                {/* Bottom Cream Pill Inset with Avatar & Neighborhood */}
                <div className="mt-6 flex items-center gap-3 rounded-2xl bg-cream p-3 shadow-xs">
                  <div
                    aria-hidden="true"
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-forest text-xs font-extrabold tracking-wider text-cream ring-2 ring-sage/30"
                  >
                    {review.initials}
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-xs font-extrabold uppercase tracking-wider text-forest">
                      {review.name}
                    </p>
                    <p className="truncate text-[11px] font-medium text-ink/70">
                      {review.neighborhood}
                    </p>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>

          {/* Bottom Subcopy */}
          <p className="relative z-10 mx-auto mt-12 max-w-xs text-center text-xs leading-relaxed text-cream/80 sm:text-sm">
            From first-time visitors to daily regulars, hear why our guests keep
            coming back for another scoop.
          </p>
        </div>
      </section>

      {/* PART B — ASYMMETRIC 2-COLUMN "FREQUENTLY ASKED QUESTIONS" (FAQ) */}
      <section className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-12 px-6 py-24 lg:grid-cols-12">
        {/* Left Column */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-4 lg:sticky lg:top-28"
        >
          <span className="-rotate-2 mb-4 inline-block rounded-full bg-forest px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-widest text-cream shadow-xs">
            FAQ
          </span>
          <p className="max-w-xs text-sm leading-relaxed text-ink/75 sm:text-base">
            Everything you need to know about The Little House, from our crumbs
            and coffee to creamery tubs and Hyderabad hours.
          </p>
          <Link
            href="/#visit"
            className="group mt-6 inline-flex items-center gap-2.5 rounded-full bg-forest py-2 pr-2 pl-5 text-xs font-extrabold uppercase tracking-wider text-cream shadow-xs transition-colors hover:bg-sage"
          >
            <span>VISIT / CONTACT US</span>
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-cream text-forest transition-transform duration-300 group-hover:translate-x-0.5">
              <ChevronRight className="h-3.5 w-3.5 stroke-[2.8]" />
            </span>
          </Link>
        </motion.div>

        {/* Right Column */}
        <div className="lg:col-span-8">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="font-poster mb-10 text-4xl font-black uppercase leading-[0.95] tracking-tight text-forest sm:text-6xl"
          >
            <span className="block">FREQUENTLY</span>
            <span className="block">ASKED QUESTIONS</span>
          </motion.h2>

          <div className="space-y-4">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openFaqIndex === idx;
              const panelId = `faq-panel-${idx}`;
              return (
                <div
                  key={item.question}
                  className="overflow-hidden rounded-[20px] bg-ivory transition-colors"
                >
                  <button
                    type="button"
                    onClick={() => toggleFaq(idx)}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-ivory/75 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
                  >
                    <span className="font-serif text-base font-bold text-forest sm:text-lg">
                      {item.question}
                    </span>
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-forest">
                      {isOpen ? (
                        <Minus className="h-4 w-4 stroke-[2.6]" />
                      ) : (
                        <Plus className="h-4 w-4 stroke-[2.6]" />
                      )}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={panelId}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="px-6 pb-5 text-sm leading-relaxed text-ink/80 sm:text-base">
                          {item.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* PART C — FULL-BLEED LIFESTYLE BOTTOM CTA BANNER */}
      <section className="relative flex h-[360px] w-full items-center justify-center overflow-hidden text-center sm:h-[420px]">
        <Image
          src="/images/pillar-coffee.jpg"
          alt="Warm sunlit espresso counter and greenery at The Little House Hyderabad"
          fill
          quality={95}
          sizes="100vw"
          className="object-cover object-[50%_38%]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[#1C2B21]/50"
        />

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 px-6"
        >
          <h2 className="font-poster text-3xl font-black uppercase leading-[0.98] tracking-tight text-cream drop-shadow-sm sm:text-5xl lg:text-6xl">
            <span className="block">COME FIND YOUR NEW</span>
            <span className="block">FAVORITE CREAMERY STOP</span>
          </h2>

          <Link
            href="/menu"
            className="group mt-6 inline-flex items-center gap-3 rounded-full bg-cream py-2 pr-2 pl-6 text-xs font-extrabold uppercase tracking-wider text-forest shadow-lg transition-colors hover:bg-ivory"
          >
            <span>ORDER NOW</span>
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-forest text-cream transition-transform duration-300 group-hover:translate-x-0.5">
              <ChevronRight className="h-4 w-4 stroke-[2.8]" />
            </span>
          </Link>
        </motion.div>
      </section>
    </div>
  );
}

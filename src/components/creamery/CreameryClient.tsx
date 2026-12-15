"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ChevronRight, Plus, Snowflake, Sparkles } from "lucide-react";
import { useCart } from "@/components/layout/CartDrawer";

interface ScoopFlavor {
  id: string;
  name: string;
  notes: string;
  badges: readonly string[];
  singlePrice: number;
  doublePrice: number;
  image: string;
}

const SCOOP_FLAVORS: readonly ScoopFlavor[] = [
  {
    id: "madagascar-vanilla-bean",
    name: "MADAGASCAR VANILLA BEAN",
    notes: "Real bourbon vanilla specks folded into slow-churned sweet cream.",
    badges: ["Signature", "Eggless"],
    singlePrice: 160,
    doublePrice: 280,
    image: "/images/menu-vanilla-scoop.png",
  },
  {
    id: "belgian-dark-chocolate",
    name: "BELGIAN 70% DARK CHOCOLATE",
    notes: "Deep, velvety couverture cocoa fudge churned rich and dense.",
    badges: ["Bestseller", "Eggless"],
    singlePrice: 180,
    doublePrice: 310,
    image: "/images/pillar-creamery.jpg",
  },
  {
    id: "roasted-hazelnut-praline",
    name: "ROASTED HAZELNUT PRALINE",
    notes: "Caramelized Piedmont-style hazelnut crunch in toasted nut cream.",
    badges: ["Signature", "Eggless"],
    singlePrice: 190,
    doublePrice: 330,
    image: "/images/menu-vanilla-scoop.png",
  },
  {
    id: "salted-cookie-dough-crumb",
    name: "SALTED COOKIE DOUGH CRUMB",
    notes:
      "Brown-butter sweet cream loaded with our house choc-chip cookie chunks.",
    badges: ["Bestseller", "Eggless"],
    singlePrice: 190,
    doublePrice: 330,
    image: "/images/menu-cookie-sandwich.png",
  },
  {
    id: "hyderabadi-irani-chai-biscuit",
    name: "HYDERABADI IRANI CHAI & BISCUIT",
    notes:
      "Spiced cardamom tea infusion swirled with caramelized biscuit crumbs.",
    badges: ["Signature", "Eggless"],
    singlePrice: 180,
    doublePrice: 310,
    image: "/images/pillar-coffee.jpg",
  },
  {
    id: "alphonso-mango-sorbet",
    name: "ALPHONSO MANGO SORBET (DAIRY-FREE)",
    notes: "Sun-ripened Ratnagiri mango puree, bright and refreshing.",
    badges: ["Eggless", "Dairy-Free"],
    singlePrice: 170,
    doublePrice: 290,
    image: "/images/pillar-creamery.jpg",
  },
];

const COOKIE_BASES = [
  "Warm Choc-Chip Cookie",
  "Double Fudge Brownie Cookie",
  "Oatmeal Raisin Caramel",
] as const;

const SCOOP_CHOICES = [
  "Madagascar Vanilla",
  "Belgian Dark Choc",
  "Roasted Hazelnut",
  "Irani Chai",
] as const;

const CRUNCH_ROLLS = [
  { label: "None", surcharge: 0 },
  { label: "Roasted Almond Flakes", surcharge: 30 },
  { label: "Dark Choco Chips", surcharge: 30 },
  { label: "Biscoff Crumbs", surcharge: 30 },
] as const;

interface TubPack {
  id: string;
  name: string;
  subtitle: string;
  priceInr: number;
  image: string;
}

const TAKE_HOME_TUBS: readonly TubPack[] = [
  {
    id: "creamery-500ml-pint-tub",
    name: "500ml Pint Tub",
    subtitle: "Serves 3–4 • Choice of any small-batch daily flavour",
    priceInr: 450,
    image: "/images/menu-vanilla-scoop.png",
  },
  {
    id: "creamery-1000ml-family-tub",
    name: "1000ml Family Party Tub",
    subtitle: "Serves 6–8 • Insulated carry pack for weekend tables",
    priceInr: 820,
    image: "/images/pillar-creamery.jpg",
  },
  {
    id: "creamery-house-party-box",
    name: "House Party Box (4 Tubs + 6 Warm Cookies)",
    subtitle: "4 × 500ml creamery tubs paired with 6 oven-warm cookies",
    priceInr: 1999,
    image: "/images/menu-cookie-sandwich.png",
  },
];

const SANDWICH_BASE_PRICE = 240;

export function CreameryClient() {
  const { addItem, openCart, totalCount } = useCart();

  const [cookieBase, setCookieBase] = useState<string>(COOKIE_BASES[0]);
  const [scoopChoice, setScoopChoice] = useState<string>(SCOOP_CHOICES[0]);
  const [crunchRoll, setCrunchRoll] = useState<(typeof CRUNCH_ROLLS)[number]>(
    CRUNCH_ROLLS[0]
  );

  const sandwichTotal = SANDWICH_BASE_PRICE + crunchRoll.surcharge;

  const handleAddScoop = (
    flavor: ScoopFlavor,
    sizeLabel: "SINGLE" | "DOUBLE",
    priceInr: number
  ) => {
    addItem({
      id: `${flavor.id}-${sizeLabel.toLowerCase()}`,
      name: `${flavor.name} (${sizeLabel})`,
      priceInr,
      category: "The Creamery",
    });
    openCart();
  };

  const handleAddCustomSandwich = () => {
    const toppingNote =
      crunchRoll.surcharge > 0 ? ` + ${crunchRoll.label}` : "";
    const slug = `${cookieBase}-${scoopChoice}-${crunchRoll.label}`
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-");

    addItem({
      id: `custom-sandwich-${slug}`,
      name: `Custom Cookie Sandwich (${cookieBase} + ${scoopChoice}${toppingNote})`,
      priceInr: sandwichTotal,
      category: "The Creamery",
    });
    openCart();
  };

  const handleAddTub = (tub: TubPack) => {
    addItem({
      id: tub.id,
      name: tub.name,
      priceInr: tub.priceInr,
      category: "Non-Coffee & Tubs",
    });
    openCart();
  };

  return (
    <div className="min-h-screen bg-cream">
      {/* SECTION 1 — CREAMERY EDITORIAL HERO */}
      <header className="mx-auto max-w-7xl px-6 pt-16 pb-14 text-center">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="-rotate-2 mb-4 inline-block rounded-full bg-forest px-4 py-1 text-[11px] font-extrabold uppercase tracking-widest text-cream shadow-xs">
            THE CREAMERY &bull; SMALL-BATCH HYDERABAD
          </span>

          <h1 className="font-poster text-5xl font-black uppercase leading-[0.92] tracking-tight text-forest sm:text-7xl">
            <span className="block">VELVETY SCOOPS,</span>
            <span className="-rotate-2 mt-2 inline-block bg-sage px-5 py-1.5 text-4xl text-cream shadow-sm sm:text-6xl">
              WARM CRUMBS.
            </span>
          </h1>

          <p className="mx-auto mt-5 max-w-lg text-sm leading-relaxed text-ink/75 sm:text-base">
            Churned fresh in small batches in Hyderabad&mdash;pair our artisan
            scoops with warm choc-chip cookies or take home a chilled party tub.
          </p>

          <nav
            aria-label="Creamery sections"
            className="mt-7 flex flex-wrap items-center justify-center gap-3"
          >
            <a
              href="#todays-scoops"
              className="rounded-full border border-forest/20 bg-ivory px-4 py-2 text-[11px] font-extrabold uppercase tracking-wider text-forest transition-colors hover:border-forest hover:bg-forest hover:text-cream"
            >
              TODAY&apos;S SCOOPS
            </a>
            <a
              href="#build-sandwich"
              className="rounded-full border border-forest/20 bg-ivory px-4 py-2 text-[11px] font-extrabold uppercase tracking-wider text-forest transition-colors hover:border-forest hover:bg-forest hover:text-cream"
            >
              BUILD YOUR SANDWICH
            </a>
            <a
              href="#take-home-tubs"
              className="rounded-full border border-forest/20 bg-ivory px-4 py-2 text-[11px] font-extrabold uppercase tracking-wider text-forest transition-colors hover:border-forest hover:bg-forest hover:text-cream"
            >
              TAKE-HOME TUBS
            </a>
          </nav>
        </motion.div>
      </header>

      {/* SECTION 2 — TODAY'S SMALL-BATCH SCOOP BOARD */}
      <section id="todays-scoops" className="mx-auto max-w-7xl px-6 pt-8 pb-12">
        <div className="flex flex-col items-start justify-between gap-4 pb-6 sm:flex-row sm:items-end">
          <h2 className="font-poster text-2xl font-black uppercase tracking-tight text-forest sm:text-4xl">
            TODAY&apos;S SCOOP COUNTER
          </h2>
          <span className="inline-flex items-center gap-2 rounded-full border border-forest/15 bg-ivory px-3.5 py-1.5 text-xs font-bold text-forest">
            <span className="h-2 w-2 animate-pulse rounded-full bg-sage" />
            CHURNED FRESH DAILY
          </span>
        </div>

        <div className="grid grid-cols-1 border-t border-b border-forest/15 md:grid-cols-3">
          {SCOOP_FLAVORS.map((flavor, idx) => {
            const isCutout = flavor.image.endsWith(".png");
            const isRightColDesktop = idx % 3 === 2;
            const isFirstRowDesktop = idx < 3;
            const isLastMobile = idx === SCOOP_FLAVORS.length - 1;

            return (
              <article
                key={flavor.id}
                className={`group flex flex-col justify-between px-5 py-8 sm:px-7 ${
                  !isRightColDesktop ? "md:border-r md:border-forest/15" : ""
                } ${
                  isFirstRowDesktop ? "md:border-b md:border-forest/15" : ""
                } ${!isLastMobile ? "border-b border-forest/15 md:border-b-0" : ""}`}
              >
                <div>
                  {/* Top Badges & Inline ADD SCOOP + */}
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex flex-wrap gap-1.5">
                      {flavor.badges.map((badge) => (
                        <span
                          key={badge}
                          className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider ${
                            badge === "Eggless" || badge === "Dairy-Free"
                              ? "bg-sage/20 text-forest"
                              : "bg-ivory text-forest"
                          }`}
                        >
                          {badge === "Signature" || badge === "Bestseller" ? (
                            <Sparkles className="h-2.5 w-2.5 text-caramel" />
                          ) : null}
                          {badge}
                        </span>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        handleAddScoop(flavor, "SINGLE", flavor.singlePrice)
                      }
                      className="inline-flex shrink-0 items-center gap-1 text-xs font-extrabold uppercase tracking-wider text-forest transition-colors hover:text-caramel"
                    >
                      <span>ADD SCOOP</span>
                      <Plus className="h-3.5 w-3.5 stroke-[2.8]" />
                    </button>
                  </div>

                  {/* Clean Scoop Visual */}
                  <div className="my-6 flex h-48 items-center justify-center">
                    <Image
                      src={flavor.image}
                      alt={flavor.name}
                      width={360}
                      height={360}
                      quality={95}
                      sizes="(max-width: 768px) 180px, 180px"
                      className={
                        isCutout
                          ? "h-44 w-44 object-contain drop-shadow-[0_18px_24px_rgba(28,43,33,0.16)] transition-transform duration-300 group-hover:scale-105"
                          : "h-44 w-44 rounded-2xl object-cover shadow-sm transition-transform duration-300 group-hover:scale-105"
                      }
                    />
                  </div>

                  {/* Flavor Title & 1-line Tasting Note */}
                  <h3 className="font-poster text-2xl font-black uppercase leading-tight text-forest">
                    {flavor.name}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-ink/75 sm:text-sm">
                    {flavor.notes}
                  </p>
                </div>

                {/* Dual Pricing Row */}
                <div className="mt-6 flex items-center justify-between border-t border-forest/10 pt-4 text-xs font-bold uppercase tracking-wider text-forest">
                  <button
                    type="button"
                    onClick={() =>
                      handleAddScoop(flavor, "SINGLE", flavor.singlePrice)
                    }
                    className="flex-1 border-r border-forest/20 pr-3 text-left transition-opacity hover:opacity-75"
                  >
                    <span>SINGLE :</span>{" "}
                    <span className="text-caramel">₹{flavor.singlePrice}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      handleAddScoop(flavor, "DOUBLE", flavor.doublePrice)
                    }
                    className="flex-1 pl-3 text-right transition-opacity hover:opacity-75 sm:text-left"
                  >
                    <span>DOUBLE :</span>{" "}
                    <span className="text-caramel">₹{flavor.doublePrice}</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* SECTION 3 — INTERACTIVE "BUILD YOUR WARM COOKIE SANDWICH" CONFIGURATOR */}
      <section
        id="build-sandwich"
        className="mx-3 my-12 rounded-[36px] bg-forest p-8 text-cream sm:mx-6 sm:rounded-[48px] sm:p-14"
      >
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 lg:grid-cols-12">
          {/* Left Column: Intro + Live Visual Preview */}
          <div className="lg:col-span-5">
            <span className="-rotate-2 mb-3 inline-block rounded-full bg-cream px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-widest text-forest">
              SIGNATURE PAIRING
            </span>
            <h2 className="font-poster text-3xl font-black uppercase leading-[0.95] sm:text-5xl">
              CRAFT YOUR COOKIE SANDWICH
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-cream/80">
              Pick two warm freshly baked cookies from our oven and sandwich
              your favourite cold creamery scoop right in the middle.
            </p>

            {/* Live Preview Card */}
            <div className="mt-7 rounded-[24px] border border-cream/15 bg-[#2D563A] p-5 shadow-lg">
              <div className="flex items-center justify-between text-[10px] font-extrabold uppercase tracking-[0.18em] text-ivory/80">
                <span>Live Creation</span>
                <span>Pressed Warm</span>
              </div>

              <div className="my-4 flex h-40 items-center justify-center">
                <Image
                  src="/images/menu-cookie-sandwich.png"
                  alt="Custom warm cookie creamery sandwich"
                  width={360}
                  height={360}
                  quality={95}
                  sizes="180px"
                  className="h-36 w-auto object-contain drop-shadow-[0_18px_24px_rgba(10,24,15,0.45)]"
                />
              </div>

              <div className="space-y-1.5 border-t border-cream/15 pt-4 text-xs">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-cream/70">Cookie Base</span>
                  <span className="font-bold text-cream">{cookieBase}</span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-cream/70">Cold Scoop</span>
                  <span className="font-bold text-cream">{scoopChoice}</span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-cream/70">Crunch Roll</span>
                  <span className="font-bold text-ivory">
                    {crunchRoll.label}
                    {crunchRoll.surcharge > 0 ? ` (+₹${crunchRoll.surcharge})` : ""}
                  </span>
                </div>
              </div>

              <div className="mt-4 flex items-baseline justify-between border-t border-cream/15 pt-3">
                <span className="text-[11px] font-extrabold uppercase tracking-wider text-cream/80">
                  Sandwich Total
                </span>
                <span className="font-poster text-3xl font-black text-[#DF9F58]">
                  ₹{sandwichTotal}
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Step Selectors */}
          <div className="rounded-[28px] bg-cream p-6 text-forest shadow-xl sm:p-8 lg:col-span-7">
            <div className="space-y-7">
              {/* Step 1 */}
              <div>
                <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-sage">
                  Step 1 &mdash; Choose Your Warm Cookie Base
                </p>
                <div className="mt-3 flex flex-wrap gap-2.5">
                  {COOKIE_BASES.map((base) => {
                    const active = cookieBase === base;
                    return (
                      <button
                        key={base}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setCookieBase(base)}
                        className={`rounded-full px-4 py-2.5 text-xs font-bold transition-colors ${
                          active
                            ? "bg-forest text-cream shadow-xs"
                            : "border border-forest/20 bg-ivory/70 text-forest hover:bg-ivory"
                        }`}
                      >
                        {base}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 2 */}
              <div>
                <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-sage">
                  Step 2 &mdash; Choose Your Cold Scoop
                </p>
                <div className="mt-3 flex flex-wrap gap-2.5">
                  {SCOOP_CHOICES.map((scoop) => {
                    const active = scoopChoice === scoop;
                    return (
                      <button
                        key={scoop}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setScoopChoice(scoop)}
                        className={`rounded-full px-4 py-2.5 text-xs font-bold transition-colors ${
                          active
                            ? "bg-forest text-cream shadow-xs"
                            : "border border-forest/20 bg-ivory/70 text-forest hover:bg-ivory"
                        }`}
                      >
                        {scoop}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 3 */}
              <div>
                <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-sage">
                  Step 3 &mdash; Choose Your Crunch Roll (Optional +₹30)
                </p>
                <div className="mt-3 flex flex-wrap gap-2.5">
                  {CRUNCH_ROLLS.map((roll) => {
                    const active = crunchRoll.label === roll.label;
                    return (
                      <button
                        key={roll.label}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setCrunchRoll(roll)}
                        className={`rounded-full px-4 py-2.5 text-xs font-bold transition-colors ${
                          active
                            ? "bg-forest text-cream shadow-xs"
                            : "border border-forest/20 bg-ivory/70 text-forest hover:bg-ivory"
                        }`}
                      >
                        {roll.label}
                        {roll.surcharge > 0 ? ` (+₹${roll.surcharge})` : ""}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Bottom Action Row */}
            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-forest/15 pt-6">
              <div>
                <p className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-ink/60">
                  Total Price
                </p>
                <p className="font-poster text-3xl font-black text-caramel">
                  ₹{sandwichTotal}
                </p>
              </div>

              <button
                type="button"
                onClick={handleAddCustomSandwich}
                className="inline-flex items-center gap-2.5 rounded-full bg-forest px-6 py-3.5 text-xs font-extrabold uppercase tracking-wider text-cream shadow-sm transition-colors hover:bg-sage"
              >
                <span>ADD CUSTOM SANDWICH TO ORDER</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4 — TAKE-HOME CREAMERY TUBS & PARTY PACKS */}
      <section id="take-home-tubs" className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid grid-cols-1 items-center gap-10 rounded-[36px] bg-ivory p-7 shadow-xs sm:rounded-[44px] sm:p-12 lg:grid-cols-12 lg:p-14">
          {/* Left Showcase Photo */}
          <div className="relative h-[340px] overflow-hidden rounded-[28px] shadow-md sm:h-[420px] lg:col-span-5">
            <Image
              src="/images/pillar-creamery.jpg"
              alt="Take-home small-batch creamery tubs and warm cookies"
              fill
              quality={95}
              sizes="(max-width: 1024px) 92vw, 38vw"
              className="object-cover"
            />
            <div className="absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-cream/95 px-3.5 py-1.5 text-[10px] font-extrabold uppercase tracking-wider text-forest shadow-sm backdrop-blur-xs">
              <Snowflake className="h-3.5 w-3.5 text-sage" />
              <span>Insulated Chill Pack</span>
            </div>
          </div>

          {/* Right Tubs Breakdown List */}
          <div className="lg:col-span-7 lg:pl-4">
            <span className="-rotate-2 mb-3 inline-block rounded-full bg-caramel px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-widest text-cream shadow-xs">
              TAKE HOME &amp; PARTY PACKS
            </span>
            <h2 className="font-poster text-4xl font-black uppercase tracking-tight text-forest sm:text-5xl">
              TAKE-HOME CREAMERY TUBS
            </h2>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-ink/75 sm:text-base">
              Hand-packed insulated tubs churned the same morning&mdash;perfect
              for dinner tables and weekend gatherings across Hyderabad.
            </p>

            <div className="mt-7 divide-y divide-forest/15 border-y border-forest/15">
              {TAKE_HOME_TUBS.map((tub) => {
                const isCutout = tub.image.endsWith(".png");
                return (
                  <div
                    key={tub.id}
                    className="flex flex-wrap items-center justify-between gap-4 py-4"
                  >
                    <div className="flex items-center gap-3.5">
                      <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-xl bg-cream p-1">
                        <Image
                          src={tub.image}
                          alt={tub.name}
                          fill
                          quality={95}
                          sizes="48px"
                          className={
                            isCutout ? "object-contain p-0.5" : "object-cover"
                          }
                        />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-forest sm:text-base">
                          {tub.name}
                        </p>
                        <p className="text-xs text-ink/65">{tub.subtitle}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-4">
                      <span className="font-poster text-xl font-black text-caramel sm:text-2xl">
                        ₹{tub.priceInr.toLocaleString("en-IN")}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleAddTub(tub)}
                        className="inline-flex items-center gap-1 rounded-full bg-forest px-4 py-2 text-[11px] font-extrabold uppercase tracking-wider text-cream shadow-xs transition-colors hover:bg-sage"
                      >
                        <span>ADD TUB</span>
                        <Plus className="h-3.5 w-3.5 stroke-[2.8]" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5 — ROUNDED BOTTOM LIFESTYLE CTA BANNER */}
      <section className="mx-auto max-w-7xl px-6 pb-20">
        <div className="relative flex h-[320px] flex-col items-center justify-center overflow-hidden rounded-[32px] px-6 text-center sm:h-[380px]">
          <Image
            src="/images/pillar-crumbs.jpg"
            alt="Warm baked cookies and espresso pairing at The Little House"
            fill
            quality={95}
            sizes="(max-width: 1280px) 92vw, 1232px"
            className="object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[#1C2B21]/50"
          />

          <div className="relative z-10">
            <h2 className="font-poster text-3xl font-black uppercase leading-[0.98] tracking-tight text-cream sm:text-5xl">
              <span className="block">COME VISIT OUR HYDERABAD</span>
              <span className="block">SCOOP COUNTER</span>
            </h2>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/menu"
                className="group inline-flex items-center gap-2.5 rounded-full bg-cream py-3 pr-3 pl-6 text-xs font-extrabold uppercase tracking-wider text-forest shadow-lg transition-colors hover:bg-ivory"
              >
                <span>VIEW FULL MENU</span>
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-forest text-cream transition-transform duration-300 group-hover:translate-x-0.5">
                  <ChevronRight className="h-3.5 w-3.5 stroke-[2.8]" />
                </span>
              </Link>

              <button
                type="button"
                onClick={() => {
                  if (totalCount > 0) {
                    openCart();
                    return;
                  }
                  const scoopsEl = document.getElementById("todays-scoops");
                  if (scoopsEl) {
                    scoopsEl.scrollIntoView({ behavior: "smooth" });
                  }
                }}
                className="group inline-flex items-center gap-2.5 rounded-full border border-cream/40 bg-forest/80 py-3 pr-3 pl-6 text-xs font-extrabold uppercase tracking-wider text-cream shadow-lg backdrop-blur-xs transition-colors hover:bg-forest"
              >
                <span>ORDER NOW</span>
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-cream text-forest transition-transform duration-300 group-hover:translate-x-0.5">
                  <ChevronRight className="h-3.5 w-3.5 stroke-[2.8]" />
                </span>
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

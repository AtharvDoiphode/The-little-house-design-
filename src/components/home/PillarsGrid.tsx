"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { Cookie, Leaf } from "lucide-react";

interface PillarCardData {
  id: string;
  badgeTop: string;
  badgeBottom: string;
  badgeTilt: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
}

const PILLAR_CARDS: readonly PillarCardData[] = [
  {
    id: "fresh-crumbs",
    badgeTop: "FRESH",
    badgeBottom: "CRUMBS",
    badgeTilt: "-rotate-2",
    title: "Freshness in every bite",
    description:
      "From warm choc-chip cookies to daily small-batch bakes, everything is crafted from scratch for that just-out-of-the-oven crunch.",
    image: "/images/pillar-crumbs.jpg",
    imageAlt:
      "Freshly baked chocolate chip cookies and croissant on ceramic plate",
  },
  {
    id: "good-coffee",
    badgeTop: "GOOD",
    badgeBottom: "COFFEE",
    badgeTilt: "rotate-1",
    title: "Brewed with intention",
    description:
      "We dial in every espresso pull and slow-steeped cold brew to pair effortlessly with your favourite sweet crumbs.",
    image: "/images/pillar-coffee.jpg",
    imageAlt:
      "Barista pouring milk into iced specialty latte in a sunlit botanical cafe",
  },
  {
    id: "the-creamery",
    badgeTop: "THE",
    badgeBottom: "CREAMERY",
    badgeTilt: "-rotate-1",
    title: "Happy hearts, every scoop",
    description:
      "Hyderabad’s neighbourhood creamery stop—velvety small-batch scoops and warm cookie sandwiches built to come back to.",
    image: "/images/pillar-creamery.jpg",
    imageAlt:
      "Artisan Madagascar vanilla bean scoops in a crystal coupe beside a cookie ice cream sandwich",
  },
];

const MARQUEE_PHRASES = [
  "FRESH CRUMBS",
  "GOOD COFFEE",
  "THE CREAMERY",
  "HAPPY HEARTS",
  "HYDERABAD",
] as const;

function BotanicalPostageBadge() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8, rotate: -14 }}
      whileInView={{ opacity: 1, scale: 1, rotate: -6 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ type: "spring", stiffness: 260, damping: 20 }}
      className="absolute -top-11 left-1/2 z-30 -translate-x-1/2"
    >
      <svg
        viewBox="0 0 110 110"
        className="h-22 w-22 drop-shadow-[0_10px_18px_rgba(28,43,33,0.18)] sm:h-24 sm:w-24"
        fill="none"
        aria-hidden="true"
      >
        {/* Scalloped die-cut white stamp outer silhouette */}
        <path
          d="M16 14 Q21 8 27 14 Q33 8 39 14 Q45 8 51 14 Q57 8 63 14 Q69 8 75 14 Q81 8 87 14 Q94 14 94 21 Q100 27 94 33 Q100 39 94 45 Q100 51 94 57 Q100 63 94 69 Q100 75 94 81 Q100 87 94 94 Q87 100 81 94 Q75 100 69 94 Q63 100 57 94 Q51 100 45 94 Q39 100 33 94 Q27 100 21 94 Q14 94 14 87 Q8 81 14 75 Q8 69 14 63 Q8 57 14 51 Q8 45 14 39 Q8 33 14 27 Q8 21 16 14 Z"
          fill="#FFFFFF"
          stroke="#FFFFFF"
          strokeWidth="6"
          strokeLinejoin="round"
        />
        {/* Stamp paper inner edge */}
        <path
          d="M18 16 Q23 11 28 16 Q33 11 38 16 Q44 11 49 16 Q55 11 60 16 Q66 11 71 16 Q77 11 82 16 Q88 11 92 18 Q97 23 92 28 Q97 34 92 39 Q97 45 92 50 Q97 56 92 61 Q97 67 92 72 Q97 78 92 83 Q97 89 90 92 Q85 97 79 92 Q74 97 68 92 Q63 97 57 92 Q52 97 46 92 Q41 97 35 92 Q30 97 24 92 Q18 97 16 90 Q11 85 16 79 Q11 74 16 68 Q11 63 16 57 Q11 52 16 46 Q11 41 16 35 Q11 30 16 24 Q11 18 18 16 Z"
          fill="#F5F2EB"
          stroke="#23462E"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        {/* Inner botanical art frame */}
        <rect
          x="25"
          y="25"
          width="60"
          height="60"
          rx="4"
          stroke="#23462E"
          strokeWidth="2.2"
        />
        {/* Botanical leaves */}
        <path
          d="M32 76c3-14 12-23 24-25-3 13-12 22-24 25Z"
          fill="#5E7C60"
          fillOpacity="0.28"
          stroke="#23462E"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <path
          d="M54 78c1-12 7-20 19-23-2 11-8 19-19 23Z"
          fill="#5E7C60"
          fillOpacity="0.28"
          stroke="#23462E"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        {/* Coffee bean centerpiece */}
        <ellipse
          cx="49"
          cy="45"
          rx="11"
          ry="15"
          transform="rotate(34 49 45)"
          fill="#23462E"
        />
        <path
          d="M42 35c4 5 5 8 7 11 2 3 3 6 7 10"
          stroke="#F5F2EB"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        {/* Sparkle star */}
        <path
          d="M73 32v10M68 37h10M70 34l6 6M76 34l-6 6"
          stroke="#9C6B3B"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    </motion.div>
  );
}

/**
 * Contoured two-layer die-cut text sticker matching the reference video:
 * Back layer renders a thick #23462E stroke hugging every letter contour;
 * Front layer renders crisp #F5F2EB cream fill directly on top.
 */
function StickerTitle({
  top,
  bottom,
  tilt,
}: {
  top: string;
  bottom: string;
  tilt: string;
}) {
  const sharedClasses =
    "font-poster text-[1.65rem] font-black uppercase leading-[0.88] tracking-tight sm:text-[2.1rem] lg:text-[2.25rem]";

  return (
    <div
      className={`pointer-events-none absolute -top-7 left-1/2 z-30 -translate-x-1/2 select-none transition-transform duration-300 group-hover:-translate-y-0.5 ${tilt}`}
    >
      <div className="relative text-center drop-shadow-[0_6px_12px_rgba(28,43,33,0.22)]">
        {/* Thick contoured botanical green outline */}
        <div
          aria-hidden="true"
          style={{ WebkitTextStroke: "9px #23462E" }}
          className={`${sharedClasses} text-forest`}
        >
          <span className="block whitespace-nowrap">{top}</span>
          <span className="block whitespace-nowrap">{bottom}</span>
        </div>

        {/* Crisp warm cream foreground letters */}
        <div className={`${sharedClasses} absolute inset-0 text-cream`}>
          <span className="block whitespace-nowrap">{top}</span>
          <span className="block whitespace-nowrap">{bottom}</span>
        </div>
      </div>
    </div>
  );
}

function PillarCardVisual({ card }: { card: PillarCardData }) {
  return (
    <div className="group relative">
      <StickerTitle
        top={card.badgeTop}
        bottom={card.badgeBottom}
        tilt={card.badgeTilt}
      />

      <div className="relative h-[400px] overflow-hidden rounded-[28px] shadow-[0_20px_42px_rgba(28,43,33,0.14)] sm:h-[450px] lg:h-[470px]">
        <Image
          src={card.image}
          alt={card.imageAlt}
          fill
          quality={95}
          sizes="(max-width: 768px) 92vw, 44vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-ink/35 via-ink/10 to-transparent"
        />

        {/* Inset Cream Caption Box */}
        <div className="absolute inset-x-0 bottom-0 z-10 m-4 rounded-2xl bg-cream/95 p-5 shadow-sm backdrop-blur-sm">
          <h3 className="font-serif text-lg font-bold text-forest sm:text-xl">
            {card.title}
          </h3>
          <p className="mt-1.5 text-xs leading-relaxed text-ink/80 sm:text-sm">
            {card.description}
          </p>
        </div>
      </div>
    </div>
  );
}

function MarqueeSequence({ prefix }: { prefix: string }) {
  return (
    <div className="flex shrink-0 items-center">
      {MARQUEE_PHRASES.map((phrase, idx) => (
        <div key={`${prefix}-${phrase}`} className="flex items-center">
          <span className="px-5 font-poster text-xl font-black uppercase tracking-wider text-cream sm:px-7 sm:text-2xl">
            {phrase}
          </span>
          <span
            aria-hidden="true"
            className="flex h-6 w-6 items-center justify-center rounded-full bg-cream/10 text-caramel"
          >
            {idx % 2 === 0 ? (
              <Cookie className="h-3.5 w-3.5 text-ivory" />
            ) : (
              <Leaf className="h-3.5 w-3.5 text-sage" />
            )}
          </span>
        </div>
      ))}
    </div>
  );
}

export function PillarsGrid() {
  const runwayRef = useRef<HTMLDivElement>(null);
  const col1Ref = useRef<HTMLDivElement>(null);
  const col2Ref = useRef<HTMLDivElement>(null);

  // Exact pixel offset between Column 2 and Column 1 so Card 2 glides cleanly left on scroll
  const [colShiftPx, setColShiftPx] = useState(560);

  useEffect(() => {
    const updateShift = () => {
      if (!col1Ref.current || !col2Ref.current) return;
      const dist = col2Ref.current.offsetLeft - col1Ref.current.offsetLeft;
      if (dist > 0) setColShiftPx(dist);
    };

    updateShift();
    const observer = new ResizeObserver(updateShift);
    if (runwayRef.current) observer.observe(runwayRef.current);

    return () => observer.disconnect();
  }, []);

  const { scrollYProgress } = useScroll({
    target: runwayRef,
    offset: ["start start", "end end"],
  });

  // Card 1: Spotlight Left -> Pulls back -> Glides out left
  const card1X = useTransform(scrollYProgress, [0, 0.42, 0.88], [0, 0, -colShiftPx]);
  const card1Scale = useTransform(scrollYProgress, [0, 0.42, 0.88], [1, 0.84, 0.74]);
  const card1Opacity = useTransform(
    scrollYProgress,
    [0, 0.42, 0.72, 0.9],
    [1, 0.88, 0.2, 0]
  );

  // Card 2: Staggered Right -> Rises to Focus Right -> Glides horizontally across to Left Column
  const card2X = useTransform(scrollYProgress, [0, 0.45, 0.9], [0, 0, -colShiftPx]);
  const card2Y = useTransform(scrollYProgress, [0, 0.45, 0.9], [110, 12, 0]);
  const card2Scale = useTransform(scrollYProgress, [0, 0.45, 0.9], [0.84, 1, 0.84]);
  const card2Opacity = useTransform(scrollYProgress, [0, 0.45, 0.9], [0.82, 1, 0.88]);

  // Card 3: Enters cleanly into Right Column as Card 2 shifts Left
  const card3X = useTransform(
    scrollYProgress,
    [0, 0.48, 0.9],
    [colShiftPx * 0.2, colShiftPx * 0.14, 0]
  );
  const card3Y = useTransform(scrollYProgress, [0, 0.48, 0.9], [200, 130, 14]);
  const card3Scale = useTransform(scrollYProgress, [0, 0.48, 0.9], [0.76, 0.84, 1]);
  const card3Opacity = useTransform(
    scrollYProgress,
    [0, 0.46, 0.74, 0.92],
    [0, 0, 0.85, 1]
  );

  return (
    <section id="creamery" className="bg-cream px-3 pt-14 pb-6 sm:px-6">
      {/* Inner Soft Ivory Panel */}
      <div className="relative mx-auto max-w-7xl rounded-[36px] bg-ivory px-6 pt-16 pb-16 sm:rounded-[48px] sm:px-12 sm:pb-20">
        {/* Top Straddling Postage-Stamp Sticker Badge */}
        <BotanicalPostageBadge />

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="pt-6 text-center"
        >
          <h2 className="font-poster text-3xl font-black uppercase leading-[0.94] tracking-tight text-forest sm:text-5xl lg:text-[3.6rem]">
            <span className="block">MADE WITH CARE,</span>
            <span className="block">SERVED WITH HEART</span>
          </h2>
          <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-ink/75 sm:text-base">
            From freshly baked crumbs and thoughtfully poured coffee to
            handcrafted creamery scoops, every detail brings extra warmth.
          </p>
        </motion.div>

        {/* MOBILE VIEW (< md): Clean Stacked Cards with Smooth Scroll Reveal */}
        <div className="mt-16 grid grid-cols-1 gap-14 md:hidden">
          {PILLAR_CARDS.map((card, idx) => (
            <motion.article
              key={card.id}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: idx * 0.08 }}
            >
              <PillarCardVisual card={card} />
            </motion.article>
          ))}
        </div>

        {/* DESKTOP VIEW (md+): Exact Reference Video Sticky Scroll-Shift Choreography */}
        <div
          ref={runwayRef}
          className="relative -mx-6 mt-10 hidden h-[215vh] overflow-x-clip px-6 sm:-mx-12 sm:px-12 md:block"
        >
          <div className="sticky top-24 flex h-[calc(100vh-7rem)] max-h-[640px] items-center">
            <div className="grid w-full grid-cols-2 items-start gap-10 lg:gap-14">
              {/* Column 1 Anchor: Card 1 (FRESH CRUMBS) */}
              <div ref={col1Ref} className="col-start-1 row-start-1">
                <motion.article
                  style={{
                    x: card1X,
                    scale: card1Scale,
                    opacity: card1Opacity,
                    transformOrigin: "center center",
                  }}
                >
                  <PillarCardVisual card={PILLAR_CARDS[0]} />
                </motion.article>
              </div>

              {/* Column 2 Anchor: Card 2 (GOOD COFFEE) glides to Column 1 */}
              <div ref={col2Ref} className="col-start-2 row-start-1">
                <motion.article
                  style={{
                    x: card2X,
                    y: card2Y,
                    scale: card2Scale,
                    opacity: card2Opacity,
                    transformOrigin: "center center",
                  }}
                >
                  <PillarCardVisual card={PILLAR_CARDS[1]} />
                </motion.article>
              </div>

              {/* Column 2 Overlay: Card 3 (THE CREAMERY) rises into Column 2 */}
              <div className="pointer-events-none col-start-2 row-start-1">
                <motion.article
                  style={{
                    x: card3X,
                    y: card3Y,
                    scale: card3Scale,
                    opacity: card3Opacity,
                    transformOrigin: "center center",
                  }}
                  className="pointer-events-auto"
                >
                  <PillarCardVisual card={PILLAR_CARDS[2]} />
                </motion.article>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Full-Width Rounded Scrolling Marquee Strip */}
      <div
        aria-label="Fresh Crumbs, Good Coffee, The Creamery, Happy Hearts, Hyderabad"
        className="mx-auto mt-6 flex max-w-7xl items-center overflow-hidden rounded-2xl bg-forest py-4 text-cream shadow-sm"
      >
        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
          className="flex w-max shrink-0 items-center"
        >
          <MarqueeSequence prefix="a" />
          <MarqueeSequence prefix="b" />
        </motion.div>
      </div>
    </section>
  );
}

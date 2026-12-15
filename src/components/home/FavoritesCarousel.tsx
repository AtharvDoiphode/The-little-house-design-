"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, type PanInfo } from "framer-motion";
import { Check, ChevronRight, Plus } from "lucide-react";
import { useCart } from "@/components/layout/CartDrawer";
import { HOUSE_FAVORITES, type MenuItem } from "@/data/menuData";

const CAROUSEL_SLIDES = [...HOUSE_FAVORITES, ...HOUSE_FAVORITES];
const TOTAL_ITEMS = HOUSE_FAVORITES.length;

export function FavoritesCarousel() {
  const { addItem, openCart } = useCart();

  const firstSlideRef = useRef<HTMLDivElement>(null);
  const toastTimerRef = useRef<number | null>(null);

  const [stepPx, setStepPx] = useState(0);
  const [virtualIndex, setVirtualIndex] = useState(0);
  const [instantReset, setInstantReset] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Measure exact slide width across responsive breakpoints
  useEffect(() => {
    const el = firstSlideRef.current;
    if (!el) return;

    const updateStep = () => {
      setStepPx(el.getBoundingClientRect().width);
    };

    updateStep();
    const observer = new ResizeObserver(updateStep);
    observer.observe(el);

    return () => observer.disconnect();
  }, []);

  // Re-enable smooth easing immediately after silent loop reset
  useEffect(() => {
    if (!instantReset) return;
    const raf = window.requestAnimationFrame(() => {
      setInstantReset(false);
    });
    return () => window.cancelAnimationFrame(raf);
  }, [instantReset]);

  const advanceNext = useCallback(() => {
    setInstantReset(false);
    setVirtualIndex((prev) => (prev >= TOTAL_ITEMS ? 0 : prev + 1));
  }, []);

  const stepPrev = useCallback(() => {
    setInstantReset(false);
    setVirtualIndex((prev) => (prev <= 0 ? TOTAL_ITEMS - 1 : prev - 1));
  }, []);

  // Auto-advance one card every 3.2s when not hovered or touched
  useEffect(() => {
    if (isPaused || stepPx === 0) return;

    const timer = window.setInterval(() => {
      advanceNext();
    }, 3200);

    return () => window.clearInterval(timer);
  }, [isPaused, stepPx, advanceNext]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const handleTrackAnimationComplete = () => {
    if (virtualIndex >= TOTAL_ITEMS) {
      setInstantReset(true);
      setVirtualIndex(virtualIndex % TOTAL_ITEMS);
    }
  };

  const handlePanEnd = (
    _event: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo
  ) => {
    if (info.offset.x < -42) {
      advanceNext();
    } else if (info.offset.x > 42) {
      stepPrev();
    }
  };

  const handleQuickAdd = (item: MenuItem) => {
    const defaultVariant = item.variants?.[0] ?? {
      label: "STANDARD",
      priceInr: item.price,
    };

    addItem({
      id: `${item.id}-${defaultVariant.label.toLowerCase()}`,
      name: `${item.name} (${defaultVariant.label})`,
      priceInr: defaultVariant.priceInr,
      category: item.category,
    });

    setToastMessage(
      `Added ${item.name} (${defaultVariant.label}) — ₹${defaultVariant.priceInr}`
    );

    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 2800);
  };

  const activeIndex = virtualIndex % TOTAL_ITEMS;

  return (
    <section
      id="favorites"
      className="relative overflow-hidden bg-cream pb-20 sm:pb-24"
    >
      {/* Section Header Row */}
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-6 pt-20 pb-12 sm:flex-row sm:items-end">
        <div>
          <span className="-rotate-2 mb-3 inline-block rounded-full bg-forest px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-widest text-cream shadow-xs">
            OUR MENU
          </span>
          <h2 className="font-poster text-4xl font-black uppercase leading-[0.94] tracking-tight text-forest sm:text-6xl">
            <span className="block">CRUMBS, COFFEE</span>
            <span className="block">&amp; CREAMERY</span>
          </h2>
        </div>

        <Link
          href="/menu"
          className="group inline-flex items-center gap-2.5 rounded-full bg-forest py-2 pr-2 pl-5 text-xs font-bold uppercase tracking-wider text-cream shadow-xs transition-colors hover:bg-sage"
        >
          <span>VIEW ALL MENU</span>
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-cream text-forest transition-transform duration-300 group-hover:translate-x-0.5">
            <ChevronRight className="h-3.5 w-3.5 stroke-[2.8]" />
          </span>
        </Link>
      </div>

      {/* Auto-Moving Stepped Carousel Track */}
      <div
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onTouchStart={() => setIsPaused(true)}
        onTouchEnd={() => setIsPaused(false)}
        className="w-full overflow-hidden pl-0 lg:pl-[max(0px,calc((100vw-80rem)/2-1rem))]"
      >
        <motion.div
          onPanEnd={handlePanEnd}
          animate={{ x: stepPx > 0 ? -virtualIndex * stepPx : 0 }}
          transition={
            instantReset
              ? { duration: 0 }
              : { duration: 0.72, ease: [0.22, 1, 0.36, 1] }
          }
          onAnimationComplete={handleTrackAnimationComplete}
          className="flex cursor-grab touch-pan-y select-none active:cursor-grabbing"
        >
          {CAROUSEL_SLIDES.map((item, idx) => {
            const leftVariant = item.variants?.[0] ?? {
              label: "SINGLE",
              priceInr: item.price,
            };
            const rightVariant = item.variants?.[1];

            return (
              <article
                key={`${item.id}-${idx}`}
                ref={idx === 0 ? firstSlideRef : undefined}
                className="group flex w-[86%] shrink-0 flex-col justify-between border-r border-forest/15 px-6 py-4 md:w-[64%] lg:w-[42%] sm:px-10"
              >
                {/* Card Top Row */}
                <div className="flex items-start justify-between gap-4">
                  <h3 className="max-w-[195px] font-poster text-2xl font-black uppercase leading-[0.96] tracking-tight text-forest sm:text-[1.7rem]">
                    {item.name}
                  </h3>

                  <button
                    type="button"
                    onClick={() => handleQuickAdd(item)}
                    className="inline-flex shrink-0 items-center gap-1 border-b border-forest/35 pb-0.5 text-[11px] font-extrabold uppercase tracking-wider text-forest transition-colors hover:border-caramel hover:text-caramel"
                  >
                    <span>ORDER NOW</span>
                    <Plus className="h-3.5 w-3.5 stroke-[2.6]" />
                  </button>
                </div>

                {/* Card Center Visual */}
                <div className="my-8 flex h-64 items-center justify-center sm:h-72">
                  <Image
                    src={item.image}
                    alt={item.name}
                    width={640}
                    height={640}
                    quality={95}
                    draggable={false}
                    sizes="(max-width: 768px) 80vw, (max-width: 1024px) 58vw, 38vw"
                    className="max-h-full w-auto object-contain drop-shadow-[0_18px_24px_rgba(28,43,33,0.14)] transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                {/* Card Bottom Variant Row */}
                <div className="flex items-center justify-between gap-3 pt-4 text-xs font-bold uppercase tracking-wider text-forest">
                  <div className="flex-1 pr-3">
                    <span>{leftVariant.label} :</span>{" "}
                    <span className="text-caramel">₹{leftVariant.priceInr}</span>
                  </div>

                  {rightVariant && (
                    <>
                      <span
                        aria-hidden="true"
                        className="h-4 w-px shrink-0 bg-forest/20"
                      />
                      <div className="flex-1 pl-3 text-right sm:text-left">
                        <span>{rightVariant.label} :</span>{" "}
                        <span className="text-caramel">
                          ₹{rightVariant.priceInr}
                        </span>
                      </div>
                    </>
                  )}
                </div>
              </article>
            );
          })}
        </motion.div>
      </div>

      {/* Bottom Pagination Indicator */}
      <div className="mt-8 flex items-center justify-center px-6">
        <div
          role="tablist"
          aria-label="Menu showcase slides"
          className="inline-flex items-center gap-2 rounded-full bg-forest/10 px-3 py-2"
        >
          {HOUSE_FAVORITES.map((item, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={`Show ${item.name}`}
                onClick={() => {
                  setInstantReset(false);
                  setVirtualIndex(idx);
                }}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  isActive
                    ? "w-6 bg-forest"
                    : "w-1.5 bg-forest/25 hover:bg-forest/55"
                }`}
              />
            );
          })}
        </div>
      </div>

      {/* Quick-Add Confirmation Toast */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            role="status"
            aria-live="polite"
            className="fixed right-5 bottom-5 z-50 flex items-center gap-3 rounded-full border border-cream/20 bg-forest py-2.5 pr-3 pl-4 text-xs font-semibold text-cream shadow-xl"
          >
            <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-sage text-cream">
              <Check className="h-3 w-3 stroke-[2.8]" />
            </span>
            <span className="max-w-[220px] truncate sm:max-w-xs">
              {toastMessage}
            </span>
            <button
              type="button"
              onClick={() => {
                setToastMessage(null);
                openCart();
              }}
              className="rounded-full bg-cream px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-forest transition-colors hover:bg-ivory"
            >
              View Bag
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

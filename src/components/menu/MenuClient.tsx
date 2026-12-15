"use client";

import { useMemo, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronRight, Plus } from "lucide-react";
import { useCart } from "@/components/layout/CartDrawer";
import {
  MENU_CATEGORIES,
  MENU_ITEMS,
  STORAGE_KEYS,
  type MenuCategory,
  type MenuItem,
} from "@/data/menuData";

type CategoryFilter = "All" | MenuCategory;

const CATEGORY_TABS: readonly CategoryFilter[] = ["All", ...MENU_CATEGORIES];

function subscribeStock(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener("tlh-stock-updated", callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener("tlh-stock-updated", callback);
  };
}

function getStockSnapshot(): string {
  if (typeof window === "undefined") return "{}";
  return window.localStorage.getItem(STORAGE_KEYS.MENU_STOCK) ?? "{}";
}

function getServerStockSnapshot(): string {
  return "{}";
}

function CoffeeBeanMark() {
  return (
    <svg
      viewBox="0 0 20 20"
      className="h-4 w-4 shrink-0 text-caramel"
      fill="none"
      aria-hidden="true"
    >
      <ellipse
        cx="10"
        cy="10"
        rx="6"
        ry="8.2"
        transform="rotate(24 10 10)"
        fill="currentColor"
      />
      <path
        d="M7.5 4.2c1.4 2.4 1.8 4 2.5 5.8.7 1.8 1.1 3.4 2.5 5.8"
        stroke="#F5F2EB"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

function MenuGridCard({
  item,
  index,
  onOrderVariant,
}: {
  item: MenuItem;
  index: number;
  onOrderVariant: (item: MenuItem, label: string, priceInr: number) => void;
}) {
  const isLeftCol = index % 2 === 0;
  const isCutout = item.image.endsWith(".png");

  return (
    <article
      className={`flex flex-col justify-between border-b border-forest/10 px-4 py-8 sm:px-8 ${
        isLeftCol ? "md:border-r md:border-forest/15" : ""
      } ${item.inStock ? "" : "opacity-65"}`}
    >
      {/* Top Row: Bold 2-line Item Title + Inline ORDER NOW + */}
      <div className="flex items-start justify-between gap-3">
        <h3 className="max-w-[190px] font-poster text-xl font-black uppercase leading-tight text-forest sm:text-2xl">
          {item.name}
        </h3>

        {item.inStock ? (
          <button
            type="button"
            onClick={() =>
              onOrderVariant(item, item.variant1Label, item.variant1Price)
            }
            className="inline-flex shrink-0 items-center gap-1 text-xs font-extrabold uppercase tracking-wider text-forest transition-colors hover:text-caramel"
          >
            <span>ORDER NOW</span>
            <Plus className="h-3.5 w-3.5 stroke-[2.8]" />
          </button>
        ) : (
          <span className="shrink-0 text-xs font-extrabold uppercase tracking-wider text-forest/45">
            SOLD OUT
          </span>
        )}
      </div>

      {/* Center Product Image */}
      <div className="my-7 flex h-60 items-center justify-center">
        <div className="relative flex h-56 w-56 items-center justify-center">
          <Image
            src={item.image}
            alt={item.name}
            width={448}
            height={448}
            quality={95}
            sizes="(max-width: 768px) 224px, 224px"
            className={
              isCutout
                ? "h-56 w-56 object-contain drop-shadow-[0_18px_24px_rgba(28,43,33,0.14)] transition-transform duration-300 hover:scale-105"
                : "h-56 w-56 rounded-2xl object-cover shadow-sm transition-transform duration-300 hover:scale-105"
            }
          />
        </div>
      </div>

      {/* Bottom Dual-Variant Row */}
      <div className="flex items-center justify-between pt-2 text-xs font-bold uppercase tracking-wider text-forest">
        <button
          type="button"
          disabled={!item.inStock}
          onClick={() =>
            onOrderVariant(item, item.variant1Label, item.variant1Price)
          }
          className="flex-1 border-r border-forest/20 pr-4 text-left transition-opacity hover:opacity-80 disabled:cursor-not-allowed"
        >
          <span>{item.variant1Label} :</span>{" "}
          <span className="text-caramel">₹{item.variant1Price}</span>
        </button>

        <button
          type="button"
          disabled={!item.inStock}
          onClick={() =>
            onOrderVariant(item, item.variant2Label, item.variant2Price)
          }
          className="flex-1 pl-4 text-right transition-opacity hover:opacity-80 disabled:cursor-not-allowed sm:text-left"
        >
          <span>{item.variant2Label} :</span>{" "}
          <span className="text-caramel">₹{item.variant2Price}</span>
        </button>
      </div>
    </article>
  );
}

export function MenuClient() {
  const { addItem, openCart, totalCount } = useCart();
  const [selectedCategory, setSelectedCategory] =
    useState<CategoryFilter>("All");

  const stockJson = useSyncExternalStore(
    subscribeStock,
    getStockSnapshot,
    getServerStockSnapshot
  );

  const itemsWithStock = useMemo<MenuItem[]>(() => {
    let overrides: Record<string, boolean> = {};
    try {
      overrides = JSON.parse(stockJson) as Record<string, boolean>;
    } catch {
      overrides = {};
    }
    return MENU_ITEMS.map((item) => ({
      ...item,
      inStock:
        typeof overrides[item.id] === "boolean"
          ? overrides[item.id]
          : item.inStock,
    }));
  }, [stockJson]);

  const visibleSections = useMemo(() => {
    const categoriesToShow: readonly MenuCategory[] =
      selectedCategory === "All" ? MENU_CATEGORIES : [selectedCategory];

    return categoriesToShow.map((category) => ({
      category,
      items: itemsWithStock.filter((item) => item.category === category),
    }));
  }, [selectedCategory, itemsWithStock]);

  const handleOrderVariant = (
    item: MenuItem,
    variantLabel: string,
    variantPrice: number
  ) => {
    if (!item.inStock) return;
    addItem({
      id: `${item.id}-${variantLabel.toLowerCase().replace(/\s+/g, "-")}`,
      name: `${item.name} (${variantLabel})`,
      priceInr: variantPrice,
      category: item.category,
    });
    openCart();
  };

  const handleBannerOrderClick = () => {
    if (totalCount > 0) {
      openCart();
      return;
    }
    const gridEl = document.getElementById("menu-grid");
    if (gridEl) {
      gridEl.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen bg-cream">
      {/* Page Header */}
      <header className="mx-auto max-w-7xl px-6 pt-16 pb-12">
        <span className="-rotate-2 mb-4 inline-block rounded-full bg-forest px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-widest text-cream shadow-xs">
          OUR MENU
        </span>
        <h1 className="font-poster text-5xl font-black uppercase leading-[0.92] tracking-tight text-forest sm:text-7xl">
          <span className="block">THE TASTE OF</span>
          <span className="-rotate-2 mt-1 inline-block bg-sage px-4 py-1 text-4xl text-cream shadow-sm sm:text-6xl">
            CRUMBS &amp; COFFEE
          </span>
        </h1>
      </header>

      {/* 2-Column Sticky Sidebar + Borderless Product Grid */}
      <div
        id="menu-grid"
        className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-12 px-6 pb-20 lg:grid-cols-12"
      >
        {/* Left Sticky Category Sidebar Card */}
        <aside className="self-start lg:sticky lg:top-28 lg:col-span-3">
          <div className="rounded-[28px] bg-ivory p-6">
            <h2 className="mb-3 border-b border-forest/15 pb-4 text-xs font-extrabold uppercase tracking-widest text-forest">
              CATEGORY
            </h2>
            <nav aria-label="Menu categories" className="space-y-1">
              {CATEGORY_TABS.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    aria-current={active ? "true" : undefined}
                    className={
                      active
                        ? "flex w-full items-center gap-2.5 rounded-full bg-cream px-4 py-2.5 text-left text-sm font-extrabold text-forest shadow-sm"
                        : "w-full px-4 py-2.5 text-left text-sm font-semibold text-forest/75 transition-colors hover:text-forest"
                    }
                  >
                    {active && <CoffeeBeanMark />}
                    <span>{category}</span>
                  </button>
                );
              })}
            </nav>
          </div>
        </aside>

        {/* Right Borderless Product Display Area */}
        <div className="lg:col-span-9">
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedCategory}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-16"
            >
              {visibleSections.map((section) => (
                <section key={section.category}>
                  <h2 className="font-poster mb-8 text-3xl font-black uppercase tracking-tight text-forest sm:text-5xl">
                    {section.category}
                  </h2>

                  <div className="grid grid-cols-1 border-t border-forest/10 md:grid-cols-2">
                    {section.items.map((item, idx) => (
                      <MenuGridCard
                        key={item.id}
                        item={item}
                        index={idx}
                        onOrderVariant={handleOrderVariant}
                      />
                    ))}
                  </div>
                </section>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Rounded Bottom Lifestyle Banner Right Above Footer */}
      <section className="mx-auto max-w-7xl px-6 pb-20">
        <div className="relative flex h-[320px] flex-col items-center justify-center overflow-hidden rounded-[32px] px-6 text-center sm:h-[380px]">
          <Image
            src="/images/pillar-creamery.jpg"
            alt="Handcrafted creamery scoops and warm cookie sandwich at The Little House"
            fill
            quality={95}
            sizes="(max-width: 1280px) 92vw, 1232px"
            className="object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[#1C2B21]/45"
          />

          <div className="relative z-10">
            <h2 className="font-poster text-3xl font-black uppercase leading-[0.98] tracking-tight text-cream sm:text-5xl">
              <span className="block">COME FIND YOUR NEW</span>
              <span className="block">FAVORITE CREAMERY STOP</span>
            </h2>

            <button
              type="button"
              onClick={handleBannerOrderClick}
              className="group mt-6 inline-flex items-center gap-2.5 rounded-full bg-cream py-3 pr-3 pl-6 text-xs font-extrabold uppercase tracking-wider text-forest shadow-lg transition-colors hover:bg-ivory"
            >
              <span>ORDER NOW</span>
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-forest text-cream transition-transform duration-300 group-hover:translate-x-0.5">
                <ChevronRight className="h-3.5 w-3.5 stroke-[2.8]" />
              </span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

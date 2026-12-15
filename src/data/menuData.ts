export type MenuCategory =
  | "Coffee Bar"
  | "Fresh Crumbs"
  | "The Creamery"
  | "Non-Coffee & Tubs";

export interface MenuVariant {
  label: string;
  priceInr: number;
}

export interface MenuItem {
  id: string;
  name: string;
  category: MenuCategory;
  image: string;
  variant1Label: string;
  variant1Price: number;
  variant2Label: string;
  variant2Price: number;
  price: number;
  variants: [MenuVariant, MenuVariant];
  inStock: boolean;
}

export interface OrderRecord {
  id: string;
  customerName: string;
  orderType: "Pickup (15 mins)" | "Dine-In";
  items: Array<{
    name: string;
    quantity: number;
    priceInr: number;
  }>;
  subtotalInr: number;
  createdAt: string;
  status: "Pending" | "Preparing" | "Completed";
}

export const STORAGE_KEYS = {
  MENU_STOCK: "tlh_menu_stock_v1",
  ORDERS: "tlh_orders_v1",
} as const;

export const MENU_CATEGORIES: readonly MenuCategory[] = [
  "Coffee Bar",
  "Fresh Crumbs",
  "The Creamery",
  "Non-Coffee & Tubs",
] as const;

interface MenuItemSeed {
  id: string;
  name: string;
  category: MenuCategory;
  image: string;
  variant1Label: string;
  variant1Price: number;
  variant2Label: string;
  variant2Price: number;
  inStock: boolean;
}

function createMenuItem(seed: MenuItemSeed): MenuItem {
  return {
    ...seed,
    price: seed.variant1Price,
    variants: [
      { label: seed.variant1Label, priceInr: seed.variant1Price },
      { label: seed.variant2Label, priceInr: seed.variant2Price },
    ],
  };
}

export const MENU_ITEMS: MenuItem[] = [
  // Coffee Bar
  createMenuItem({
    id: "signature-iced-latte",
    name: "SIGNATURE ICED LATTE",
    category: "Coffee Bar",
    image: "/images/about-iced-latte.png",
    variant1Label: "12 OZ",
    variant1Price: 190,
    variant2Label: "16 OZ",
    variant2Price: 230,
    inStock: true,
  }),
  createMenuItem({
    id: "classic-espresso",
    name: "CLASSIC ESPRESSO",
    category: "Coffee Bar",
    image: "/images/hero-cup.png",
    variant1Label: "SINGLE",
    variant1Price: 130,
    variant2Label: "DOUBLE",
    variant2Price: 160,
    inStock: true,
  }),
  createMenuItem({
    id: "coffee-affogato",
    name: "COFFEE AFFOGATO",
    category: "Coffee Bar",
    image: "/images/pillar-coffee.jpg",
    variant1Label: "SINGLE SCOOP",
    variant1Price: 220,
    variant2Label: "DOUBLE SCOOP",
    variant2Price: 280,
    inStock: true,
  }),
  createMenuItem({
    id: "cold-brew-tonic",
    name: "COLD BREW TONIC",
    category: "Coffee Bar",
    image: "/images/menu-cold-brew-tonic.png",
    variant1Label: "12 OZ",
    variant1Price: 200,
    variant2Label: "16 OZ",
    variant2Price: 240,
    inStock: true,
  }),

  // Fresh Crumbs
  createMenuItem({
    id: "warm-choc-chip-cookie",
    name: "WARM CHOC-CHIP COOKIE",
    category: "Fresh Crumbs",
    image: "/images/menu-cookie.png",
    variant1Label: "SINGLE",
    variant1Price: 140,
    variant2Label: "BOX OF 3",
    variant2Price: 390,
    inStock: true,
  }),
  createMenuItem({
    id: "sea-salt-fudge-brownie",
    name: "SEA-SALT FUDGE BROWNIE",
    category: "Fresh Crumbs",
    image: "/images/hero-cookie.png",
    variant1Label: "CLASSIC",
    variant1Price: 160,
    variant2Label: "WITH SCOOP",
    variant2Price: 240,
    inStock: true,
  }),
  createMenuItem({
    id: "burnt-basque-cheesecake",
    name: "BURNT BASQUE CHEESECAKE",
    category: "Fresh Crumbs",
    image: "/images/pillar-crumbs.jpg",
    variant1Label: "SLICE",
    variant1Price: 240,
    variant2Label: "BERRY TOPPED",
    variant2Price: 280,
    inStock: true,
  }),
  createMenuItem({
    id: "almond-butter-croissant",
    name: "ALMOND BUTTER CROISSANT",
    category: "Fresh Crumbs",
    image: "/images/pillar-crumbs.jpg",
    variant1Label: "REGULAR",
    variant1Price: 160,
    variant2Label: "WARM GLAZED",
    variant2Price: 190,
    inStock: true,
  }),

  // The Creamery
  createMenuItem({
    id: "madagascar-vanilla-scoop",
    name: "MADAGASCAR VANILLA SCOOP",
    category: "The Creamery",
    image: "/images/menu-vanilla-scoop.png",
    variant1Label: "SINGLE",
    variant1Price: 160,
    variant2Label: "DOUBLE",
    variant2Price: 280,
    inStock: true,
  }),
  createMenuItem({
    id: "belgian-dark-choc-scoop",
    name: "BELGIAN DARK CHOC SCOOP",
    category: "The Creamery",
    image: "/images/pillar-creamery.jpg",
    variant1Label: "SINGLE",
    variant1Price: 180,
    variant2Label: "DOUBLE",
    variant2Price: 310,
    inStock: true,
  }),
  createMenuItem({
    id: "cookie-creamery-sandwich",
    name: "COOKIE CREAMERY SANDWICH",
    category: "The Creamery",
    image: "/images/menu-cookie-sandwich.png",
    variant1Label: "CLASSIC",
    variant1Price: 240,
    variant2Label: "LOADED",
    variant2Price: 290,
    inStock: true,
  }),

  // Non-Coffee & Tubs
  createMenuItem({
    id: "belgian-hot-chocolate",
    name: "BELGIAN HOT CHOCOLATE",
    category: "Non-Coffee & Tubs",
    image: "/images/hero-cup.png",
    variant1Label: "10 OZ",
    variant1Price: 210,
    variant2Label: "14 OZ",
    variant2Price: 250,
    inStock: true,
  }),
  createMenuItem({
    id: "creamery-take-home-tub",
    name: "CREAMERY TAKE-HOME TUB",
    category: "Non-Coffee & Tubs",
    image: "/images/pillar-creamery.jpg",
    variant1Label: "500 ML",
    variant1Price: 450,
    variant2Label: "1000 ML",
    variant2Price: 820,
    inStock: true,
  }),
];

export const INITIAL_MENU_ITEMS: MenuItem[] = MENU_ITEMS;

export const HOUSE_FAVORITES: MenuItem[] = [
  MENU_ITEMS[4], // WARM CHOC-CHIP COOKIE
  MENU_ITEMS[0], // SIGNATURE ICED LATTE
  MENU_ITEMS[8], // MADAGASCAR VANILLA SCOOP
  MENU_ITEMS[10], // COOKIE CREAMERY SANDWICH
  MENU_ITEMS[3], // COLD BREW TONIC
];

export function readStockOverrides(): Record<string, boolean> {
  if (typeof window === "undefined") return {};
  try {
    const raw = window.localStorage.getItem(STORAGE_KEYS.MENU_STOCK);
    if (!raw) return {};
    return JSON.parse(raw) as Record<string, boolean>;
  } catch {
    return {};
  }
}

export function saveOrderToStorage(order: OrderRecord): void {
  if (typeof window === "undefined") return;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEYS.ORDERS);
    const existing = raw ? (JSON.parse(raw) as OrderRecord[]) : [];
    const updated = [order, ...existing];
    window.localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(updated));
    window.dispatchEvent(new Event("tlh-orders-updated"));
  } catch {
    // Ignore storage quota errors in restricted browsing contexts
  }
}

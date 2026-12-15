"use client";

import React, { createContext, useContext, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from "lucide-react";
import { saveOrderToStorage, type OrderRecord } from "@/data/menuData";

export interface CartItem {
  id: string;
  name: string;
  priceInr: number;
  quantity: number;
  category?: string;
}

interface CartContextValue {
  items: CartItem[];
  totalCount: number;
  subtotalInr: number;
  isOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  toggleCart: () => void;
  addItem: (item: Omit<CartItem, "quantity">) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isOpen, setIsOpen] = useState(false);

  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotalInr = items.reduce(
    (sum, item) => sum + item.priceInr * item.quantity,
    0
  );

  const openCart = () => setIsOpen(true);
  const closeCart = () => setIsOpen(false);
  const toggleCart = () => setIsOpen((prev) => !prev);

  const addItem = (newItem: Omit<CartItem, "quantity">) => {
    setItems((prev) => {
      const existing = prev.find((i) => i.id === newItem.id);
      if (existing) {
        return prev.map((i) =>
          i.id === newItem.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...prev, { ...newItem, quantity: 1 }];
    });
  };

  const removeItem = (id: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  const updateQuantity = (id: string, quantity: number) => {
    if (quantity <= 0) {
      removeItem(id);
      return;
    }
    setItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, quantity } : item))
    );
  };

  const clearCart = () => setItems([]);

  return (
    <CartContext.Provider
      value={{
        items,
        totalCount,
        subtotalInr,
        isOpen,
        openCart,
        closeCart,
        toggleCart,
        addItem,
        removeItem,
        updateQuantity,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}

type OrderType = "Pickup (15 mins)" | "Dine-In";

export function CartDrawer() {
  const {
    isOpen,
    closeCart,
    items,
    subtotalInr,
    updateQuantity,
    removeItem,
    clearCart,
  } = useCart();

  const [customerName, setCustomerName] = useState("");
  const [orderType, setOrderType] = useState<OrderType>("Pickup (15 mins)");
  const [nameError, setNameError] = useState(false);
  const [orderSent, setOrderSent] = useState(false);

  const handleCheckoutWhatsApp = () => {
    const trimmed = customerName.trim();
    if (!trimmed) {
      setNameError(true);
      return;
    }
    setNameError(false);

    const orderRecord: OrderRecord = {
      id: `TLH-${Date.now().toString().slice(-5)}`,
      customerName: trimmed,
      orderType,
      items: items.map((item) => ({
        name: item.name,
        quantity: item.quantity,
        priceInr: item.priceInr,
      })),
      subtotalInr,
      createdAt: new Date().toISOString(),
      status: "Pending",
    };

    saveOrderToStorage(orderRecord);

    const lines = items.map(
      (i) => `• ${i.quantity}x ${i.name} — ₹${i.priceInr * i.quantity}`
    );
    const message = [
      `Hi *THE LITTLE HOUSE* Hyderabad!`,
      `Order ID: *${orderRecord.id}*`,
      `Name: *${trimmed}*`,
      `Order Type: *${orderType}*`,
      ``,
      ...lines,
      ``,
      `*Total: ₹${subtotalInr}*`,
    ].join("\n");

    const whatsappUrl = `https://wa.me/919999999999?text=${encodeURIComponent(
      message
    )}`;
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");

    setOrderSent(true);
    clearCart();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Your Order Bag"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => {
              setOrderSent(false);
              closeCart();
            }}
            className="fixed inset-0 bg-ink/45 backdrop-blur-xs"
          />

          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 340, damping: 34 }}
            className="relative z-10 flex h-full w-full max-w-md flex-col border-l border-forest/15 bg-cream text-ink shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-forest/15 px-6 py-5">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-sage">
                  THE little HOUSE • Hyderabad
                </p>
                <h2 className="font-serif text-xl font-bold text-forest">
                  Your Crumb Bag
                </h2>
              </div>
              <button
                type="button"
                onClick={() => {
                  setOrderSent(false);
                  closeCart();
                }}
                aria-label="Close bag"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-forest/15 text-forest transition-colors hover:bg-ivory"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {orderSent ? (
              <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-forest text-cream shadow-md">
                  <CheckCircle2 className="h-8 w-8" />
                </div>
                <h3 className="mt-5 font-serif text-2xl font-bold text-forest">
                  Order Ready in WhatsApp!
                </h3>
                <p className="mt-2 max-w-xs text-sm leading-relaxed text-ink/75">
                  Your order has been logged for{" "}
                  <span className="font-semibold text-forest">
                    {customerName || "you"}
                  </span>{" "}
                  ({orderType}) and formatted in WhatsApp for instant
                  confirmation.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setOrderSent(false);
                    closeCart();
                  }}
                  className="mt-6 rounded-full bg-forest px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-cream transition-colors hover:bg-sage"
                >
                  Back to Browsing
                </button>
              </div>
            ) : items.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-ivory text-forest">
                  <ShoppingBag className="h-6 w-6" />
                </div>
                <p className="mt-5 font-serif text-xl font-semibold text-forest">
                  Your bag is currently empty
                </p>
                <p className="mt-2 max-w-xs text-sm leading-relaxed text-ink/70">
                  Add warm cookies, iced pours, or creamery scoops from our
                  menu to checkout in one tap via WhatsApp.
                </p>
                <Link
                  href="/menu"
                  onClick={closeCart}
                  className="mt-6 inline-flex items-center gap-2 rounded-full bg-forest px-5 py-2.5 text-xs font-bold uppercase tracking-[0.14em] text-cream transition-colors hover:bg-sage"
                >
                  Explore Full Menu
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            ) : (
              <>
                {/* Item List */}
                <div className="flex-1 space-y-3 overflow-y-auto px-6 py-5">
                  {items.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between gap-4 rounded-2xl border border-forest/12 bg-ivory/70 p-4"
                    >
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-xs font-extrabold uppercase tracking-wide text-forest">
                          {item.name}
                        </p>
                        <p className="mt-1 text-xs font-semibold text-caramel">
                          ₹{item.priceInr} &times; {item.quantity} = ₹
                          {item.priceInr * item.quantity}
                        </p>
                      </div>

                      <div className="flex items-center gap-2">
                        <div className="inline-flex items-center rounded-full border border-forest/20 bg-cream px-1 py-0.5">
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(item.id, item.quantity - 1)
                            }
                            aria-label={`Decrease ${item.name} quantity`}
                            className="flex h-6 w-6 items-center justify-center rounded-full text-forest transition-colors hover:bg-ivory"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="min-w-6 text-center text-xs font-bold text-forest">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(item.id, item.quantity + 1)
                            }
                            aria-label={`Increase ${item.name} quantity`}
                            className="flex h-6 w-6 items-center justify-center rounded-full text-forest transition-colors hover:bg-ivory"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => removeItem(item.id)}
                          aria-label={`Remove ${item.name}`}
                          className="flex h-7 w-7 items-center justify-center rounded-full text-ink/50 transition-colors hover:bg-ivory hover:text-forest"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Checkout Form & WhatsApp Action */}
                <div className="border-t border-forest/15 bg-ivory/50 px-6 py-5 space-y-4">
                  {/* Order Type Toggle */}
                  <div>
                    <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.18em] text-forest/70">
                      Order Preference
                    </p>
                    <div className="grid grid-cols-2 gap-2 rounded-full bg-cream p-1 border border-forest/15">
                      {(["Pickup (15 mins)", "Dine-In"] as const).map((type) => {
                        const active = orderType === type;
                        return (
                          <button
                            key={type}
                            type="button"
                            onClick={() => setOrderType(type)}
                            className={`rounded-full py-2 text-[11px] font-bold uppercase tracking-wider transition-colors ${
                              active
                                ? "bg-forest text-cream shadow-xs"
                                : "text-forest hover:bg-ivory/70"
                            }`}
                          >
                            {type}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Customer Name */}
                  <div>
                    <label
                      htmlFor="cart-customer-name"
                      className="mb-1.5 block text-[10px] font-bold uppercase tracking-[0.18em] text-forest/70"
                    >
                      Your Name
                    </label>
                    <input
                      id="cart-customer-name"
                      type="text"
                      value={customerName}
                      onChange={(e) => {
                        setCustomerName(e.target.value);
                        if (nameError) setNameError(false);
                      }}
                      placeholder="e.g. Aarav / Diya"
                      className={`w-full rounded-xl border bg-cream px-3.5 py-2.5 text-sm text-ink placeholder:text-ink/40 focus:outline-none focus:ring-2 focus:ring-forest/30 ${
                        nameError ? "border-caramel" : "border-forest/20"
                      }`}
                    />
                    {nameError && (
                      <p className="mt-1 text-[11px] font-semibold text-caramel">
                        Please enter your name for the kitchen ticket.
                      </p>
                    )}
                  </div>

                  {/* Subtotal */}
                  <div className="flex items-center justify-between border-t border-forest/10 pt-3 text-sm font-bold text-forest">
                    <span className="uppercase tracking-wider">Subtotal</span>
                    <span className="text-lg font-extrabold text-caramel">
                      ₹{subtotalInr}
                    </span>
                  </div>

                  <div className="flex flex-col gap-2">
                    <button
                      type="button"
                      onClick={handleCheckoutWhatsApp}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-forest py-3.5 text-xs font-extrabold uppercase tracking-[0.14em] text-cream shadow-sm transition-colors hover:bg-sage"
                    >
                      <MessageCircle className="h-4 w-4" />
                      SEND ORDER ON WHATSAPP
                    </button>
                    <button
                      type="button"
                      onClick={clearCart}
                      className="text-[11px] font-semibold uppercase tracking-wider text-ink/55 transition-colors hover:text-forest"
                    >
                      Clear Bag
                    </button>
                  </div>
                </div>
              </>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}

"use client";

import { useState } from "react";

export type CartItem = { slug: string; qty: number };
export const CART_KEY = "veltron-cart";

export function addProductToCart(slug: string) {
  try {
    const current: CartItem[] = JSON.parse(localStorage.getItem(CART_KEY) || "[]");
    const found = current.find((item) => item.slug === slug);
    const next = found
      ? current.map((item) => item.slug === slug ? { ...item, qty: item.qty + 1 } : item)
      : [...current, { slug, qty: 1 }];
    localStorage.setItem(CART_KEY, JSON.stringify(next));
    window.dispatchEvent(new Event("veltron-cart-updated"));
    return next;
  } catch {
    localStorage.setItem(CART_KEY, JSON.stringify([{ slug, qty: 1 }]));
    window.dispatchEvent(new Event("veltron-cart-updated"));
    return [{ slug, qty: 1 }];
  }
}

export default function ProductPurchase({ slug, compact = false }: { slug: string; compact?: boolean }) {
  const [added, setAdded] = useState(false);
  return (
    <button className={`gold-button purchase-button${compact ? " compact" : ""}`} onClick={() => {
      addProductToCart(slug);
      setAdded(true);
      window.setTimeout(() => setAdded(false), 1800);
    }}>
      {added ? "ADDED TO BAG ✓" : "ADD TO BAG +"}
    </button>
  );
}

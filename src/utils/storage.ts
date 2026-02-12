// src/utils/storage.ts
import { defaultProducts } from "../data/defaultProducts";

const PRODUCTS_KEY = "products";
const CART_KEY = "cart";

// ✅ Products
export function getProducts(): any[] {
  if (typeof window === "undefined") return [];

  const stored = localStorage.getItem(PRODUCTS_KEY);
  if (!stored) {
    localStorage.setItem(PRODUCTS_KEY, JSON.stringify(defaultProducts));
    return defaultProducts;
  }

  try {
    const parsed = JSON.parse(stored);
    return parsed;
  } catch {
    localStorage.setItem(PRODUCTS_KEY, JSON.stringify(defaultProducts));
    return defaultProducts;
  }
}

export function saveProducts(products: any[]): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(PRODUCTS_KEY, JSON.stringify(products));
}

// ✅ Cart
export function getCart(): any[] {
  if (typeof window === "undefined") return [];
  return JSON.parse(localStorage.getItem(CART_KEY) || "[]");
}

// Add to cart with quantity
export function addToCart(product: any): void {
  const cart = getCart();

  // Check if product already exists
  const existing = cart.find((p) => p.id === product.id);
  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ ...product, quantity: 1 });
  }

  localStorage.setItem(CART_KEY, JSON.stringify(cart));
}

// Remove product from cart
export function removeFromCart(productId: number | string): void {
  const updated = getCart().filter((p) => p.id !== productId);
  localStorage.setItem(CART_KEY, JSON.stringify(updated));
}

// Update quantity
export function updateCartQuantity(productId: number | string, quantity: number): void {
  const updated = getCart().map((p) =>
    p.id === productId ? { ...p, quantity } : p
  );
  localStorage.setItem(CART_KEY, JSON.stringify(updated));
}

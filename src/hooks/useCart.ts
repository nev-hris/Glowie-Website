import { useState } from "react";
import { findProduct, type Product } from "../data/products";

// One line in the cart: which drink, and how many
export type CartItem = {
  product: Product;
  quantity: number;
};

// All the cart logic in one place.
// The cart is stored as quantities by product id, e.g. { "matcha-mint": 2 }
export function useCart() {
  const [quantities, setQuantities] = useState<Record<string, number>>({});

  function addToCart(productId: string) {
    setQuantities((current) => ({ ...current, [productId]: (current[productId] ?? 0) + 1 }));
  }

  // change is +1 or -1. Going down to 0 removes the drink.
  function changeQuantity(productId: string, change: number) {
    setQuantities((current) => {
      const updated = { ...current, [productId]: current[productId] + change };
      if (updated[productId] <= 0) delete updated[productId];
      return updated;
    });
  }

  function removeFromCart(productId: string) {
    setQuantities((current) => {
      const updated = { ...current };
      delete updated[productId];
      return updated;
    });
  }

  function clearCart() {
    setQuantities({});
  }

  // Turn { id: quantity } into a list of { product, quantity } for showing in the cart
  const items: CartItem[] = Object.entries(quantities).flatMap(([productId, quantity]) => {
    const product = findProduct(productId);
    return product ? [{ product, quantity }] : [];
  });

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  return { items, totalItems, totalPrice, addToCart, changeQuantity, removeFromCart, clearCart };
}

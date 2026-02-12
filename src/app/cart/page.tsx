"use client";

import { useEffect, useState } from "react";
import { getCart, removeFromCart, updateCartQuantity } from "@/utils/storage";

export default function CartPage() {
  const [cart, setCart] = useState<any[]>([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setCart(getCart());
  }, []);

  if (!mounted) return null;

  const handleRemove = (id: number | string) => {
    removeFromCart(id);
    setCart(getCart());
  };

  const handleQuantityChange = (id: number | string, quantity: number) => {
    if (quantity < 1) return;
    updateCartQuantity(id, quantity);
    setCart(getCart());
  };

  return (
    <div className="p-10">
      <h2 className="text-2xl font-bold mb-4">Your Cart</h2>

      {cart.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <div className="flex flex-col gap-4">
          {cart.map((item) => (
            <div
              key={item.id}
              className="border p-4 rounded flex justify-between items-center"
            >
              <div>
                <h3 className="font-semibold">{item.name}</h3>
                <p>Rs {item.price}</p>
                <div className="flex items-center gap-2 mt-1">
                  Quantity:
                  <input
                    type="number"
                    className="border p-1 w-16"
                    value={item.quantity}
                    onChange={(e) =>
                      handleQuantityChange(item.id, parseInt(e.target.value))
                    }
                  />
                </div>
              </div>
              <button
                className="bg-red-500 text-white py-1 px-2 rounded"
                onClick={() => handleRemove(item.id)}
              >
                Remove
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

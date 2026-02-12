"use client";

import { addToCart } from "@/utils/storage";

interface ProductCardProps {
  product: {
    id: string | number;
    name: string;
    price: number;
    image: string;
    category: string;
  };
}

export default function ProductCard({ product }: ProductCardProps) {
  const handleAddToCart = () => {
    addToCart(product);
    alert(`${product.name} added to cart!`); // Optional: confirmation
  };

  return (
    <div className="border rounded-lg p-4 bg-white shadow">
      <img
        src={product.image}
        alt={product.name}
        className="h-40 w-full object-cover rounded"
      />
      <h3 className="mt-2 font-semibold">{product.name}</h3>
      <p className="text-sm text-gray-500">Rs {product.price}</p>

      <button
        type="button" // ✅ ensure button doesn't submit form
        onClick={handleAddToCart}
        className="mt-3 w-full bg-black text-white py-2 rounded"
      >
        Add to Cart
      </button>
    </div>
  );
}

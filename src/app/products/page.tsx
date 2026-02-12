"use client";

import { useEffect, useState } from "react";
import { getProducts } from "@/utils/storage";
import ProductCard from "@/components/ProductCard";

export default function ProductsPage() {
  const [products, setProducts] = useState<any[]>([]);

  useEffect(() => {
    setProducts(getProducts());
  }, []);

  return (
    <div className="p-10">
      <h1 className="text-3xl font-bold mb-8">Hijab & Abayas Collection</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}

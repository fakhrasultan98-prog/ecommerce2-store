"use client";

import { useEffect, useState } from "react";
import { getProducts, saveProducts } from "@/utils/storage";
import { useRouter } from "next/navigation";

export default function AdminDashboard() {
  const router = useRouter();
  const [products, setProducts] = useState<any[]>([]);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [image, setImage] = useState("");
  const [category, setCategory] = useState<"hijab" | "abaya">("hijab");

  useEffect(() => {
    // ✅ Check if admin
    const isAdmin = localStorage.getItem("isAdmin");
    if (!isAdmin) router.push("/login");

    setProducts(getProducts());
  }, [router]);

  const addProduct = () => {
    if (!name || !price || !image) return alert("All fields are required");

    const newProduct = {
      id: Date.now(),
      name,
      price: parseInt(price),
      image,
      category,
    };

    const updatedProducts = [...products, newProduct];
    saveProducts(updatedProducts);
    setProducts(updatedProducts);

    setName("");
    setPrice("");
    setImage("");
    setCategory("hijab");
  };

  const deleteProduct = (id: number) => {
    const updated = products.filter((p) => p.id !== id);
    saveProducts(updated);
    setProducts(updated);
  };

  return (
    <div className="p-10">
      <h1 className="text-2xl font-bold mb-4">Admin Dashboard</h1>

      {/* Add Product Form */}
      <div className="flex flex-col gap-2 mb-6 max-w-sm">
        <input
          placeholder="Product Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="border p-2 rounded"
        />
        <input
          placeholder="Price"
          type="number"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          className="border p-2 rounded"
        />
        <input
          placeholder="Image URL"
          value={image}
          onChange={(e) => setImage(e.target.value)}
          className="border p-2 rounded"
        />
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value as "hijab" | "abaya")}
          className="border p-2 rounded"
        >
          <option value="hijab">Hijab</option>
          <option value="abaya">Abaya</option>
        </select>
        <button
          type="button"
          onClick={addProduct}
          className="bg-black text-white py-2 rounded mt-2"
        >
          Add Product
        </button>
      </div>

      {/* Products List */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {products.map((p) => (
          <div key={p.id} className="border p-4 rounded shadow">
            <img
              src={p.image}
              alt={p.name}
              className="h-40 w-full object-cover"
            />
            <h3 className="mt-2 font-semibold">{p.name}</h3>
            <p>Rs {p.price}</p>
            <p className="text-sm text-gray-500">{p.category}</p>
            <button
              onClick={() => deleteProduct(p.id)}
              className="mt-2 bg-red-500 text-white py-1 px-2 rounded"
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

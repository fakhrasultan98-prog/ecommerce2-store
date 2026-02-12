"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    // ✅ Default admin credentials
    if (email === "noore@.com" && password === "1234") {
      localStorage.setItem("isAdmin", "true");
      router.push("/admin"); // redirect to admin dashboard
    } else {
      alert("Invalid email or password");
    }
  };

  return (
    <div className="p-10 max-w-md mx-auto">
      <h1 className="text-2xl font-bold mb-4">Admin Login</h1>
      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="border p-2 rounded w-full mb-2"
      />
      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        className="border p-2 rounded w-full mb-2"
      />
      <button
        type="button"
        onClick={handleLogin}
        className="bg-black text-white py-2 rounded w-full"
      >
        Login
      </button>
    </div>
  );
}

// src/components/Navbar.tsx
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { isAdminLoggedIn, logoutAdmin } from "@/utils/auth";

export default function Navbar() {
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    setIsAdmin(isAdminLoggedIn());
  }, []);

  const handleLogout = () => {
    logoutAdmin();
    setIsAdmin(false);
  };

  return (
    <nav className="w-full px-8 py-4 flex justify-between items-center bg-white shadow">
      {/* Logo */}
      <Link href="/" className="text-xl font-bold tracking-wide">
        Nooré
      </Link>

      {/* Links */}
      <div className="flex gap-6 items-center">
        <Link href="/products" className="hover:text-gray-600">
          Products
        </Link>

        <Link href="/cart" className="hover:text-gray-600">
          Cart
        </Link>

        {!isAdmin && (
          <Link
            href="/admin/login"
            className="px-4 py-2 border rounded hover:bg-black hover:text-white"
          >
            Admin
          </Link>
        )}

        {isAdmin && (
          <>
            <Link
              href="/admin/dashboard"
              className="hover:text-gray-600"
            >
              Dashboard
            </Link>

            <button
              onClick={handleLogout}
              className="px-4 py-2 bg-black text-white rounded"
            >
              Logout
            </button>
          </>
        )}
      </div>
    </nav>
  );
}

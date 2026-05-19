"use client";

import React from "react";
import Link from "next/link";
import { BiHeart, BiSearch, BiShoppingBag, BiUser } from "react-icons/bi";
import { BsMenuApp } from "react-icons/bs";

export default function Header() {
  // Navigation categories list
  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Gold", href: "#" },
    { name: "Silver", href: "#" },
    { name: "Imitation", href: "#" },
    { name: "Women Wear", href: "#" },
    { name: "Rings", href: "#" },
    { name: "Chains", href: "#" },
    { name: "Earrings", href: "#" },
    { name: "New Arrivals", href: "#" },
    { name: "Offers", href: "#" },
  ];

  return (
    <header className="w-full bg-white border-b border-gray-100">
      
      {/* 1. TOP ANNOUNCEMENT BAR (Hidden on mobile phones, visible on tablets/desktop) */}
      <div className="hidden md:flex justify-between items-center py-2 text-xs text-amber-900 bg-amber-50 px-3 rounded-b-md">
        <span>📦 Free Shipping on Orders Above ₹999</span>
        <span>✨ 20% Off Code: <strong className="font-semibold">PAHADI20</strong></span>
        <span>📞 Support: +91 98765 43210</span>
      </div>

      {/* 2. MAIN MIDDLE BRANDING & LOGO ROW */}
      <div className="flex items-center justify-between py-4 gap-4">
        
        {/* Left Side: Logo */}
        <Link href="/" className="flex flex-col">
          <span className="text-xl md:text-2xl font-bold tracking-wide text-gray-800">
            Pahadi<span className="text-amber-600">Collection</span>
          </span>
          <span className="text-[10px] tracking-widest text-gray-400 uppercase -mt-0.5">
            Shine with Elegance
          </span>
        </Link>

        {/* Center: Search Bar (Hidden on Mobile phones, shown on computers) */}
        <div className="hidden md:flex flex-1 max-w-md items-center border border-gray-300 rounded-md overflow-hidden bg-gray-50 focus-within:border-amber-600 transition">
          <input
            type="text"
            placeholder="Search for jewelry, rings, dresses..."
            className="w-full px-3 py-2 bg-transparent text-xs focus:outline-none"
          />
          <button className="p-2.5 bg-black text-white hover:bg-amber-600 transition">
            <BiSearch className="w-4 h-4" />
          </button>
        </div>

        {/* Right Side: Action Utilities */}
        <div className="flex items-center gap-4 text-gray-700">
          {/* User Account Link */}
          <Link href="#" className="flex items-center gap-1 hover:text-amber-600">
            <BiUser className="w-5 h-5" />
            <span className="hidden lg:inline text-xs font-medium">Login / Sign Up</span>
          </Link>
          
          {/* Wishlist Link */}
          <Link href="#" className="relative hover:text-amber-600">
            <BiHeart className="w-5 h-5" />
            <span className="absolute -top-1.5 -right-1.5 bg-amber-600 text-white text-[9px] font-bold rounded-full w-4 h-4 flex items-center justify-center">0</span>
          </Link>
          
          {/* Shopping Cart Link */}
          <Link href="#" className="relative hover:text-amber-600">
            <BiShoppingBag className="w-5 h-5" />
            <span className="absolute -top-1.5 -right-1.5 bg-black text-white text-[9px] font-bold rounded-full w-4 h-4 flex items-center justify-center">0</span>
          </Link>

          {/* Hamburger Menu Icon (Only visible on mobile phones to drop down navigation later) */}
          <button className="md:hidden p-1 hover:text-amber-600">
            <BsMenuApp className="w-6 h-6" />
          </button>
        </div>
      </div>

      {/* 3. DESKTOP NAVIGATION BAR (Hidden on tiny mobile screens, horizontal scrolling enabled if screen is tightly packed) */}
      <nav className="hidden md:flex items-center gap-2 py-2.5 border-t border-gray-100 overflow-x-auto scrollbar-none">
        <button className="bg-black text-white text-xs px-3.5 py-1.5 font-medium rounded flex items-center gap-1.5 hover:bg-amber-600 shrink-0">
          <BsMenuApp className="w-3.5 h-3.5" /> Shop By Category
        </button>
        
        {navLinks.map((link, index) => (
          <Link
            key={index}
            href={link.href}
            className="text-xs font-medium text-gray-600 hover:text-amber-600 px-3 py-1.5 whitespace-nowrap transition"
          >
            {link.name}
          </Link>
        ))}
      </nav>
    </header>
  );
}
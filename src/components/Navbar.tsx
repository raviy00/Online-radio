"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useState } from "react";

const navItems = [
  { name: "Home", href: "/" },
  { name: "Listen", href: "#listen" },
  { name: "Shows", href: "#shows" },
  { name: "Schedule", href: "#schedule" },
  { name: "Podcasts", href: "#podcasts" },
  { name: "News", href: "#news" },
  { name: "Contact", href: "#contact" },
];

export function Navbar() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-4 backdrop-blur-md bg-black/50 border-b border-white/10">
      <Link href="/" className="text-2xl font-bold tracking-tighter text-white">
        RADIOFLOW
      </Link>

      <div className="hidden md:flex items-center space-x-1">
        {navItems.map((item, index) => (
          <Link
            key={item.name}
            href={item.href}
            className="relative px-4 py-2 text-sm font-medium text-gray-200 transition-colors hover:text-white"
            onMouseEnter={() => setHoveredIndex(index)}
            onMouseLeave={() => setHoveredIndex(null)}
          >
            <span className="relative z-10">{item.name}</span>
            {hoveredIndex === index && (
              <motion.div
                layoutId="nav-hover"
                className="absolute inset-0 bg-white/10 rounded-full"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
              />
            )}
          </Link>
        ))}
      </div>

      <button className="px-4 py-2 text-sm font-bold text-black bg-white rounded-full hover:bg-gray-200 transition-colors">
        Login
      </button>
    </nav>
  );
}

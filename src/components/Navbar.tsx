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
    <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-4 bg-jules-bg border-b border-jules-border">
      <Link href="/" className="text-2xl font-bold font-pixel tracking-widest text-jules-cyan hover:text-jules-pink transition-colors">
        <span className="text-jules-pink mr-1">{">"}</span>RADIOFLOW<span className="animate-pulse">_</span>
      </Link>

      <div className="hidden md:flex items-center space-x-4">
        {navItems.map((item, index) => (
          <Link
            key={item.name}
            href={item.href}
            className="relative px-3 py-1 text-sm text-jules-text-muted transition-colors hover:text-jules-cyan"
            onMouseEnter={() => setHoveredIndex(index)}
            onMouseLeave={() => setHoveredIndex(null)}
          >
            <span className="relative z-10">{item.name}</span>
            {hoveredIndex === index && (
              <motion.div
                layoutId="nav-hover"
                className="absolute inset-0 border-b-2 border-jules-cyan"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
              />
            )}
          </Link>
        ))}
      </div>

      <button className="px-4 py-2 text-sm font-bold text-jules-bg bg-jules-yellow rounded-sm border-2 border-transparent hover:bg-jules-bg hover:text-jules-yellow hover:border-jules-yellow transition-all">
        Login
      </button>
    </nav>
  );
}

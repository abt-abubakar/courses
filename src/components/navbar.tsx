"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronDown, Menu, X } from "lucide-react";
import { motion } from "motion/react";

const navItems = ["Adult", "Junior", "Camp", "Experience"];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full bg-white">
      <nav className="mx-auto flex h-[72px] w-full max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-8">
        <Link href="/" className="shrink-0">
          <Image
            src="/logo.svg"
            alt="Logo"
            width={150}
            height={45}
            priority
            className="h-auto w-[125px] object-contain"
          />
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => (
            <button
              key={item}
              type="button"
              className="flex items-center gap-1.5 text-[13px] font-medium text-gray-700 hover:text-purple-600"
            >
              {item}
              <ChevronDown size={14} />
            </button>
          ))}
        </div>

        <motion.button
          whileTap={{ scale: 0.9 }}
          type="button"
          className="relative hidden overflow-hidden rounded-full bg-purple-600 px-5 py-2.5 text-[12px] font-semibold text-white before:absolute before:inset-0 before:origin-right before:scale-x-0 before:bg-[#330072] before:transition-transform before:duration-300 before:ease-out hover:before:scale-x-100 md:inline-flex"
        >
          <span className="relative z-10">Talk to an advisor</span>
        </motion.button>

        <button
          type="button"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
          className="rounded-md p-2 text-gray-700 hover:bg-gray-100 md:hidden"
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {menuOpen && (
        <div className="border-t border-gray-100 px-5 py-4 md:hidden">
          {navItems.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setMenuOpen(false)}
              className="flex w-full items-center justify-between rounded-md px-3 py-3 text-left text-sm text-gray-700 hover:bg-purple-50"
            >
              {item}
              <ChevronDown size={16} />
            </button>
          ))}

          <motion.button
            whileTap={{ scale: 0.9 }}
            type="button"
            className="mt-3 w-full rounded-full bg-purple-600 px-5 py-3 text-sm font-semibold text-white hover:bg-purple-700"
          >
            Talk to an advisor
          </motion.button>
        </div>
      )}
    </header>
  );
}
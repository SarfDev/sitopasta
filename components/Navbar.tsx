"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const navLinks = [
  { label: "Prodotti", href: "/prodotto" },
  { label: "Chi siamo", href: "/chi-siamo" },
  { label: "Contatti", href: "/contatti" },
  { label: "Dove siamo", href: "/dove-siamo" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="bg-[#F2EDE4] border-b border-[#1A1A1A]/10 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link
          href="/"
          className="font-[family-name:var(--font-playfair)] italic text-2xl text-[#1A1A1A] font-semibold"
        >
          Logo
        </Link>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="text-sm font-semibold uppercase tracking-wide text-[#1A1A1A] hover:opacity-60 transition-opacity"
            >
              {l.label}
            </Link>
          ))}
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-1"
          onClick={() => setOpen(true)}
          aria-label="Apri menu"
        >
          <span className="block w-6 h-0.5 bg-[#1A1A1A]" />
          <span className="block w-6 h-0.5 bg-[#1A1A1A]" />
          <span className="block w-6 h-0.5 bg-[#1A1A1A]" />
        </button>
      </div>

      {/* Mobile overlay */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "tween", duration: 0.3 }}
            className="fixed inset-0 bg-[#F2EDE4] z-50 flex flex-col px-6 py-4"
          >
            <div className="flex items-center justify-between">
              <Link
                href="/"
                className="font-[family-name:var(--font-playfair)] italic text-2xl text-[#1A1A1A] font-semibold"
                onClick={() => setOpen(false)}
              >
                Logo
              </Link>
              <button
                onClick={() => setOpen(false)}
                aria-label="Chiudi menu"
                className="text-2xl font-light text-[#1A1A1A]"
              >
                ✕
              </button>
            </div>
            <div className="flex flex-col gap-6 mt-12">
              {navLinks.map((l, i) => (
                <motion.div
                  key={l.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.07 }}
                >
                  <Link
                    href={l.href}
                    className="text-3xl font-bold uppercase tracking-wide text-[#1A1A1A]"
                    onClick={() => setOpen(false)}
                  >
                    {l.label}
                  </Link>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

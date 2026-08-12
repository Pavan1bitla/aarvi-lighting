"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { Menu, X, ArrowUpRight } from "lucide-react";

const navItems = [
  { label: "Solutions", href: "#solutions" },
  { label: "Products", href: "#products" },
  { label: "Projects", href: "#projects" },
  { label: "About", href: "#about" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const closeMenu = () => setMobileOpen(false);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50">
        <div className="mx-auto max-w-[1600px] px-4 pt-4 sm:px-6 lg:px-8">
          <div className="flex h-[72px] items-center justify-between rounded-full border border-white/[0.08] bg-black/50 px-5 backdrop-blur-2xl md:px-7">
            {/* Logo */}
            <Link
              href="/"
              className="group flex items-center gap-3"
              onClick={closeMenu}
            >
              <div className="relative flex h-9 w-9 items-center justify-center">
                <span className="absolute h-2 w-2 rounded-full bg-[#f7d58a] shadow-[0_0_25px_8px_rgba(247,213,138,0.35)]" />

                <span className="absolute h-7 w-7 rounded-full border border-[#f7d58a]/20" />
              </div>

              <div>
                <p className="text-[15px] font-medium tracking-[0.32em]">
                  AARVI
                </p>

                <p className="text-[7px] tracking-[0.35em] text-white/40">
                  LIGHTING SOLUTIONS
                </p>
              </div>
            </Link>

            {/* Desktop navigation */}
            <nav className="hidden items-center gap-8 lg:flex">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="group relative text-[13px] text-white/55 transition-colors hover:text-white"
                >
                  {item.label}

                  <span className="absolute -bottom-2 left-0 h-px w-0 bg-[#f7d58a] transition-all duration-300 group-hover:w-full" />
                </Link>
              ))}
            </nav>

            {/* Desktop CTA */}
            <div className="hidden lg:block">
              <Link
                href="#contact"
                className="group flex items-center gap-2 rounded-full bg-white px-5 py-3 text-[12px] font-medium text-black transition-all duration-300 hover:bg-[#f7d58a]"
              >
                Book a Consultation

                <ArrowUpRight
                  size={14}
                  className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </Link>
            </div>

            {/* Mobile button */}
            <button
              type="button"
              onClick={() => setMobileOpen((value) => !value)}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 lg:hidden"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
            >
              {mobileOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-x-4 top-[100px] z-40 rounded-3xl border border-white/10 bg-[#0b0b0b]/95 p-6 shadow-2xl backdrop-blur-2xl lg:hidden"
          >
            <nav className="flex flex-col">
              {navItems.map((item, index) => (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <Link
                    href={item.href}
                    onClick={closeMenu}
                    className="block border-b border-white/[0.06] py-5 text-xl font-light text-white/80"
                  >
                    {item.label}
                  </Link>
                </motion.div>
              ))}

              <Link
                href="#contact"
                onClick={closeMenu}
                className="mt-5 flex items-center justify-between rounded-2xl bg-white px-5 py-4 text-sm font-medium text-black"
              >
                Book a Consultation

                <ArrowUpRight size={18} />
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
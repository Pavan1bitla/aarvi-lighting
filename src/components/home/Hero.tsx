"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowDown, ArrowUpRight } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-[#080808]" />

      {/* Large architectural glow */}
      <motion.div
        initial={{ opacity: 0, scale: 0.7 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 2, ease: "easeOut" }}
        className="absolute right-[-15%] top-[8%] h-[700px] w-[700px] rounded-full bg-[#f7d58a]/[0.08] blur-[100px]"
      />

      {/* Small light source */}
      <motion.div
        animate={{
          opacity: [0.45, 0.8, 0.45],
          scale: [1, 1.08, 1],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute right-[15%] top-[30%] h-3 w-3 rounded-full bg-[#ffe9b3] shadow-[0_0_80px_35px_rgba(247,213,138,0.25)]"
      />

      {/* Architectural lines */}
      <div className="absolute inset-y-0 left-[8%] hidden w-px bg-white/[0.05] md:block" />

      <div className="absolute inset-y-0 right-[8%] hidden w-px bg-white/[0.05] md:block" />

      <div className="relative z-10 mx-auto flex min-h-screen max-w-[1600px] items-end px-5 pb-20 pt-40 sm:px-8 md:pb-24 lg:px-12">
        <div className="w-full">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <p className="mb-7 text-[10px] uppercase tracking-[0.45em] text-[#f7d58a]/70 sm:text-xs">
              Architectural · Decorative · Technical
            </p>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.15 }}
            className="max-w-[1100px] text-[16vw] font-extralight leading-[0.86] tracking-[-0.055em] text-white sm:text-[12vw] md:text-[10vw] lg:text-[9vw]"
          >
            Lighting
            <br />
            <span className="text-white/25">changes</span>
            <br />
            everything.
          </motion.h1>

          <div className="mt-10 flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="max-w-lg text-sm leading-7 text-white/45 sm:text-base"
            >
              Premium lighting solutions for spaces that deserve more than
              illumination. Designed for architecture, atmosphere and
              experience.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex flex-wrap gap-3"
            >
              <Link
                href="#projects"
                className="group flex items-center gap-3 rounded-full bg-white px-6 py-3.5 text-xs font-medium text-black transition-colors hover:bg-[#f7d58a]"
              >
                Explore Our Work

                <ArrowUpRight
                  size={15}
                  className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </Link>

              <Link
                href="#contact"
                className="rounded-full border border-white/15 px-6 py-3.5 text-xs text-white/75 transition hover:border-white/30 hover:bg-white/5 hover:text-white"
              >
                Request a Live Demo
              </Link>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 text-[9px] uppercase tracking-[0.35em] text-white/30 md:flex"
      >
        <span>Scroll</span>

        <motion.div
          animate={{ y: [0, 5, 0] }}
          transition={{
            duration: 1.8,
            repeat: Infinity,
          }}
        >
          <ArrowDown size={14} />
        </motion.div>
      </motion.div>
    </section>
  );
}
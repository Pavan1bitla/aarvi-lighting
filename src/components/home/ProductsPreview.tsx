"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";

import SectionHeading from "../ui/SectionHeading";
import Reveal from "../ui/Reveal";

const categories = [
  {
    number: "01",
    title: "Downlights",
    description: "Clean, precise illumination for modern interiors.",
  },
  {
    number: "02",
    title: "Spotlights",
    description: "Focused beams designed to reveal architectural detail.",
  },
  {
    number: "03",
    title: "Linear Lighting",
    description: "Continuous lines of light for contemporary spaces.",
  },
  {
    number: "04",
    title: "Profile Lighting",
    description: "Integrated lighting for refined architectural details.",
  },
  {
    number: "05",
    title: "Decorative",
    description: "Statement fixtures that become part of the space.",
  },
  {
    number: "06",
    title: "Outdoor",
    description: "Durable lighting engineered for exterior environments.",
  },
];

export default function ProductsPreview() {
  return (
    <section
      id="products"
      className="border-t border-white/[0.06] bg-[#080808] py-28 sm:py-36"
    >
      <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12">
        <Reveal>
          <SectionHeading
            eyebrow="Product collection"
            title={
              <>
                Precision in every
                <br />
                <span className="text-white/25">detail.</span>
              </>
            }
            description="A curated range of premium lighting solutions for architects, designers, consultants and projects."
          />
        </Reveal>

        <div className="mt-16 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category, index) => (
            <Reveal key={category.title} delay={index * 0.04}>
              <motion.div
                whileHover={{ y: -5 }}
                className="group relative min-h-[250px] overflow-hidden rounded-3xl border border-white/[0.07] bg-[#0d0d0d] p-7 transition-colors duration-500 hover:border-[#f7d58a]/20"
              >
                <div className="absolute right-0 top-0 h-40 w-40 rounded-full bg-[#f7d58a]/[0.04] blur-3xl transition-opacity duration-500 group-hover:bg-[#f7d58a]/[0.09]" />

                <div className="relative z-10 flex h-full flex-col">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] tracking-[0.25em] text-white/25">
                      {category.number}
                    </span>

                    <ArrowUpRight
                      size={17}
                      className="text-white/25 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#f7d58a]"
                    />
                  </div>

                  <div className="mt-auto">
                    <h3 className="text-2xl font-light">
                      {category.title}
                    </h3>

                    <p className="mt-3 max-w-xs text-sm leading-6 text-white/35">
                      {category.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.2}>
          <div className="mt-10">
            <Link
              href="/products"
              className="group inline-flex items-center gap-3 border-b border-white/20 pb-2 text-xs uppercase tracking-[0.25em] text-white/50 transition-colors hover:border-[#f7d58a] hover:text-[#f7d58a]"
            >
              Explore complete collection

              <ArrowUpRight
                size={14}
                className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
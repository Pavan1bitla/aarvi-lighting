"use client";

import { motion } from "motion/react";
import SectionHeading from "../ui/SectionHeading";
import Reveal from "../ui/Reveal";

const steps = [
  {
    number: "01",
    title: "Discover",
    description:
      "We understand your space, project requirements, design intent and lighting goals.",
  },
  {
    number: "02",
    title: "Recommend",
    description:
      "We identify suitable products, specifications, applications and lighting approaches.",
  },
  {
    number: "03",
    title: "Demonstrate",
    description:
      "Experience selected products through our portable live demonstration kit.",
  },
  {
    number: "04",
    title: "Deliver",
    description:
      "We support product supply, technical coordination and project execution.",
  },
  {
    number: "05",
    title: "Support",
    description:
      "Our relationship continues through warranty and dedicated after-sales support.",
  },
];

export default function Process() {
  return (
    <section className="border-t border-white/[0.06] bg-[#0b0b0b] py-28 sm:py-36">
      <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12">
        <Reveal>
          <SectionHeading
            eyebrow="How we work"
            title={
              <>
                From idea
                <br />
                <span className="text-white/25">to atmosphere.</span>
              </>
            }
          />
        </Reveal>

        <div className="relative mt-20">
          <div className="absolute left-0 right-0 top-5 hidden h-px bg-white/[0.08] lg:block" />

          <div className="grid gap-12 lg:grid-cols-5 lg:gap-6">
            {steps.map((step, index) => (
              <Reveal key={step.number} delay={index * 0.08}>
                <motion.div
                  whileHover={{ y: -5 }}
                  className="relative"
                >
                  <div className="relative z-10 flex h-10 w-10 items-center justify-center rounded-full border border-[#f7d58a]/30 bg-[#0b0b0b]">
                    <div className="h-2 w-2 rounded-full bg-[#f7d58a] shadow-[0_0_20px_5px_rgba(247,213,138,0.3)]" />
                  </div>

                  <p className="mt-8 text-[9px] uppercase tracking-[0.3em] text-[#f7d58a]/60">
                    Step {step.number}
                  </p>

                  <h3 className="mt-3 text-2xl font-light">
                    {step.title}
                  </h3>

                  <p className="mt-4 text-sm leading-6 text-white/35">
                    {step.description}
                  </p>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
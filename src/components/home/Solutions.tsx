"use client";

import { motion } from "motion/react";
import {
  Home,
  Building2,
  Hotel,
  Landmark,
  Trees,
  Sun,
} from "lucide-react";

import SectionHeading from "../ui/SectionHeading";
import Reveal from "../ui/Reveal";

const solutions = [
  {
    number: "01",
    title: "Residential",
    description:
      "Warm, elegant lighting designed around the way you live.",
    icon: Home,
  },
  {
    number: "02",
    title: "Commercial",
    description:
      "Lighting that creates productive, welcoming and memorable spaces.",
    icon: Building2,
  },
  {
    number: "03",
    title: "Hospitality",
    description:
      "Atmospheric lighting for hotels, restaurants and experiences.",
    icon: Hotel,
  },
  {
    number: "04",
    title: "Architectural",
    description:
      "Light integrated with architecture to reveal form and detail.",
    icon: Landmark,
  },
  {
    number: "05",
    title: "Landscape",
    description:
      "Outdoor lighting that extends architectural character beyond the walls.",
    icon: Trees,
  },
  {
    number: "06",
    title: "Outdoor",
    description:
      "Reliable, performance-driven lighting built for exterior environments.",
    icon: Sun,
  },
];

export default function Solutions() {
  return (
    <section
      id="solutions"
      className="border-t border-white/[0.06] bg-[#080808] py-28 sm:py-36"
    >
      <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12">
        <Reveal>
          <SectionHeading
            eyebrow="Lighting solutions"
            title={
              <>
                Light for every
                <br />
                <span className="text-white/25">kind of space.</span>
              </>
            }
            description="From intimate residences to large architectural projects, we create lighting systems that balance performance, beauty and atmosphere."
          />
        </Reveal>

        <div className="mt-16 grid border-l border-t border-white/[0.08] sm:grid-cols-2 lg:grid-cols-3">
          {solutions.map((solution, index) => {
            const Icon = solution.icon;

            return (
              <Reveal key={solution.title} delay={index * 0.04}>
                <motion.div
                  whileHover="hover"
                  className="group relative min-h-[290px] overflow-hidden border-b border-r border-white/[0.08] p-7 sm:p-9"
                >
                  <motion.div
                    variants={{
                      hover: {
                        scale: 1.1,
                        opacity: 0.12,
                      },
                    }}
                    transition={{ duration: 0.5 }}
                    className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-[#f7d58a] blur-3xl"
                  />

                  <div className="relative z-10 flex h-full flex-col">
                    <div className="flex items-start justify-between">
                      <span className="text-[10px] tracking-[0.2em] text-white/25">
                        {solution.number}
                      </span>

                      <Icon
                        size={21}
                        strokeWidth={1}
                        className="text-white/30 transition-colors duration-300 group-hover:text-[#f7d58a]"
                      />
                    </div>

                    <div className="mt-auto">
                      <h3 className="text-2xl font-light">
                        {solution.title}
                      </h3>

                      <p className="mt-4 max-w-sm text-sm leading-6 text-white/35">
                        {solution.description}
                      </p>

                      <span className="mt-7 inline-block text-[10px] uppercase tracking-[0.25em] text-white/30 transition-colors group-hover:text-[#f7d58a]">
                        Discover
                      </span>
                    </div>
                  </div>
                </motion.div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
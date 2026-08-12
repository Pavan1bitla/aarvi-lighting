"use client";

import { motion } from "motion/react";
import SectionHeading from "../ui/SectionHeading";
import Reveal from "../ui/Reveal";

export default function LightingDifference() {
  return (
    <section
      id="lighting-experience"
      className="overflow-hidden border-t border-white/[0.06] bg-[#0b0b0b] py-28 sm:py-36"
    >
      <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12">
        <Reveal>
          <SectionHeading
            eyebrow="The lighting experience"
            title={
              <>
                See the difference
                <br />
                <span className="text-white/25">
                  light can make.
                </span>
              </>
            }
            description="A space can feel ordinary, dramatic, intimate or extraordinary. Often, the difference is simply how it is illuminated."
          />
        </Reveal>

        <Reveal delay={0.15}>
          <div className="relative mt-16 aspect-[16/9] min-h-[400px] overflow-hidden rounded-[28px] border border-white/10 bg-[#111] sm:rounded-[40px]">
            {/* Dark room */}
            <div className="absolute inset-0 bg-gradient-to-br from-[#121212] via-[#0c0c0c] to-[#050505]" />

            {/* Architectural panels */}
            <div className="absolute left-[10%] top-[15%] h-[65%] w-[30%] border border-white/[0.04]" />

            <div className="absolute right-[10%] top-[20%] h-[60%] w-[25%] border border-white/[0.04]" />

            {/* Warm lighting */}
            <motion.div
              animate={{
                opacity: [0.55, 0.85, 0.55],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute left-[30%] top-[30%] h-[15%] w-[5%] rounded-full bg-[#ffe7a8] shadow-[0_0_100px_45px_rgba(247,213,138,0.2)]"
            />

            <motion.div
              animate={{
                opacity: [0.35, 0.65, 0.35],
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 1,
              }}
              className="absolute right-[28%] top-[25%] h-[10%] w-[4%] rounded-full bg-[#ffe7a8] shadow-[0_0_100px_40px_rgba(247,213,138,0.15)]"
            />

            {/* Center text */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <p className="text-[9px] uppercase tracking-[0.4em] text-white/30">
                  Interactive experience
                </p>

                <p className="mt-3 text-2xl font-light text-white/70 sm:text-4xl">
                  Without lighting
                  <span className="mx-3 text-white/20">→</span>
                  With Aarvi
                </p>

                <p className="mt-5 text-xs text-white/25">
                  Interactive before / after experience coming next.
                </p>
              </div>
            </div>

            {/* Bottom label */}
            <div className="absolute bottom-5 left-5 rounded-full border border-white/10 bg-black/40 px-4 py-2 text-[9px] uppercase tracking-[0.25em] text-white/40 backdrop-blur-md sm:bottom-7 sm:left-7">
              Lighting transforms experience
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
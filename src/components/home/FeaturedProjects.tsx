"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";

import SectionHeading from "../ui/SectionHeading";
import Reveal from "../ui/Reveal";

const projects = [
  {
    title: "Private Residence",
    location: "Hyderabad",
    category: "Residential",
  },
  {
    title: "Hospitality Interior",
    location: "Hyderabad",
    category: "Hospitality",
  },
  {
    title: "Contemporary Villa",
    location: "Telangana",
    category: "Architectural",
  },
  {
    title: "Commercial Interior",
    location: "Andhra Pradesh",
    category: "Commercial",
  },
];

export default function FeaturedProjects() {
  return (
    <section
      id="projects"
      className="border-t border-white/[0.06] bg-[#0b0b0b] py-28 sm:py-36"
    >
      <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12">
        <Reveal>
          <SectionHeading
            eyebrow="Selected work"
            title={
              <>
                Projects where
                <br />
                <span className="text-white/25">light leads.</span>
              </>
            }
            description="Explore how carefully considered lighting changes the character, depth and atmosphere of a space."
          />
        </Reveal>

        <div className="mt-16 grid gap-5 md:grid-cols-2">
          {projects.map((project, index) => (
            <Reveal key={project.title} delay={index * 0.06}>
              <Link href="/projects">
                <motion.article
                  whileHover="hover"
                  className="group relative aspect-[4/3] overflow-hidden rounded-[28px] border border-white/[0.07] bg-[#111]"
                >
                  {/* Placeholder architectural scene */}
                  <div className="absolute inset-0 bg-gradient-to-br from-[#171717] via-[#101010] to-[#050505]" />

                  <motion.div
                    variants={{
                      hover: {
                        scale: 1.05,
                      },
                    }}
                    transition={{ duration: 0.8 }}
                    className="absolute inset-0"
                  >
                    <div className="absolute left-[18%] top-[20%] h-[55%] w-[2px] bg-[#f7d58a]/20 shadow-[0_0_60px_15px_rgba(247,213,138,0.08)]" />

                    <div className="absolute right-[22%] top-[30%] h-[40%] w-[2px] bg-[#f7d58a]/20 shadow-[0_0_60px_15px_rgba(247,213,138,0.08)]" />

                    <div className="absolute bottom-0 left-0 h-[35%] w-full bg-gradient-to-t from-black/80 to-transparent" />
                  </motion.div>

                  <div className="absolute inset-x-6 bottom-6 flex items-end justify-between sm:inset-x-8 sm:bottom-8">
                    <div>
                      <p className="text-[9px] uppercase tracking-[0.3em] text-[#f7d58a]/60">
                        {project.category}
                      </p>

                      <h3 className="mt-2 text-xl font-light sm:text-2xl">
                        {project.title}
                      </h3>

                      <p className="mt-1 text-xs text-white/35">
                        {project.location}
                      </p>
                    </div>

                    <div className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-black/30 backdrop-blur-md">
                      <ArrowUpRight
                        size={15}
                        className="text-white/50 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white"
                      />
                    </div>
                  </div>
                </motion.article>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
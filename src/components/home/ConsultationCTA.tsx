"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowUpRight, Phone } from "lucide-react";

import Reveal from "../ui/Reveal";

export default function ConsultationCTA() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden border-t border-white/[0.06] bg-[#080808] py-32 sm:py-44"
    >
      <div className="absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#f7d58a]/[0.06] blur-[120px]" />

      <div className="relative mx-auto max-w-5xl px-5 text-center sm:px-8">
        <Reveal>
          <p className="text-[10px] uppercase tracking-[0.4em] text-[#f7d58a]/70 sm:text-xs">
            Have a project?
          </p>

          <h2 className="mt-6 text-5xl font-extralight leading-[0.95] tracking-[-0.04em] sm:text-6xl md:text-8xl">
            Let's bring
            <br />
            <span className="text-white/25">your space to life.</span>
          </h2>

          <p className="mx-auto mt-8 max-w-xl text-sm leading-7 text-white/40 sm:text-base">
            Tell us about your project. We can bring our lighting demo kit
            directly to your office or project site.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href="tel:+919652834836"
              className="group flex w-full items-center justify-center gap-3 rounded-full bg-white px-7 py-4 text-xs font-medium text-black transition-colors hover:bg-[#f7d58a] sm:w-auto"
            >
              <Phone size={15} />

              Call Aarvi

              <ArrowUpRight
                size={14}
                className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </Link>

            <Link
              href="https://wa.me/919652834836"
              target="_blank"
              rel="noreferrer"
              className="w-full rounded-full border border-white/15 px-7 py-4 text-xs text-white/70 transition hover:border-white/30 hover:bg-white/5 hover:text-white sm:w-auto"
            >
              WhatsApp Us
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
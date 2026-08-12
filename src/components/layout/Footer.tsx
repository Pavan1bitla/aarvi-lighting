import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { FaInstagram, FaLinkedinIn } from "react-icons/fa6";

export default function Footer() {
  return (
    <footer className="border-t border-white/[0.06] bg-[#050505]">
      <div className="mx-auto max-w-[1600px] px-5 py-16 sm:px-8 lg:px-12">
        <div className="grid gap-12 lg:grid-cols-[2fr_1fr_1fr_1fr]">

          {/* Brand */}
          <div>
            <div className="flex items-center gap-3">
              <div className="relative flex h-9 w-9 items-center justify-center">
                <span className="absolute h-2 w-2 rounded-full bg-[#f7d58a] shadow-[0_0_25px_8px_rgba(247,213,138,0.3)]" />

                <span className="absolute h-7 w-7 rounded-full border border-[#f7d58a]/20" />
              </div>

              <div>
                <p className="text-lg tracking-[0.3em]">
                  AARVI
                </p>

                <p className="text-[7px] tracking-[0.35em] text-white/35">
                  LIGHTING SOLUTIONS
                </p>
              </div>
            </div>

            <p className="mt-8 max-w-sm text-sm leading-7 text-white/35">
              Premium architectural and decorative lighting solutions
              for residential, commercial and hospitality spaces.
            </p>

            {/* Social Media */}
            <div className="mt-7 flex gap-3">

              {/* Instagram */}
              <Link
                href="https://www.instagram.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-white/40 transition-all duration-300 hover:border-[#f7d58a]/40 hover:bg-[#f7d58a]/10 hover:text-[#f7d58a]"
              >
                <FaInstagram size={17} />
              </Link>

              {/* LinkedIn */}
              <Link
                href="https://www.linkedin.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-white/40 transition-all duration-300 hover:border-[#f7d58a]/40 hover:bg-[#f7d58a]/10 hover:text-[#f7d58a]"
              >
                <FaLinkedinIn size={16} />
              </Link>

            </div>
          </div>

          {/* Explore */}
          <div>
            <p className="text-[9px] uppercase tracking-[0.3em] text-white/25">
              Explore
            </p>

            <div className="mt-6 flex flex-col gap-4 text-sm text-white/45">
              <Link
                href="#solutions"
                className="transition-colors hover:text-white"
              >
                Solutions
              </Link>

              <Link
                href="#products"
                className="transition-colors hover:text-white"
              >
                Products
              </Link>

              <Link
                href="#projects"
                className="transition-colors hover:text-white"
              >
                Projects
              </Link>

              <Link
                href="#about"
                className="transition-colors hover:text-white"
              >
                About
              </Link>
            </div>
          </div>

          {/* Contact */}
          <div>
            <p className="text-[9px] uppercase tracking-[0.3em] text-white/25">
              Contact
            </p>

            <div className="mt-6 flex flex-col gap-4 text-sm text-white/45">
              <a
                href="tel:+919652834836"
                className="transition-colors hover:text-white"
              >
                +91 96528 34836
              </a>

              <a
                href="https://wa.me/919652834836"
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-white"
              >
                WhatsApp
              </a>

              <Link
                href="#contact"
                className="transition-colors hover:text-white"
              >
                Request a Demo
              </Link>
            </div>
          </div>

          {/* Professionals */}
          <div>
            <p className="text-[9px] uppercase tracking-[0.3em] text-white/25">
              For professionals
            </p>

            <p className="mt-6 text-sm leading-6 text-white/35">
              Architects, consultants, interior designers and project
              teams can request product information and project pricing.
            </p>

            <Link
              href="#contact"
              className="group mt-6 inline-flex items-center gap-2 text-xs text-white/60 transition-colors hover:text-white"
            >
              Work with Aarvi

              <ArrowUpRight
                size={13}
                className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </Link>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="mt-16 flex flex-col justify-between gap-4 border-t border-white/[0.06] pt-7 text-[10px] uppercase tracking-[0.2em] text-white/20 sm:flex-row">
          <p>
            © {new Date().getFullYear()} Aarvi Lighting Solutions
          </p>

          <p>
            Architectural · Decorative · Technical
          </p>
        </div>
      </div>
    </footer>
  );
}
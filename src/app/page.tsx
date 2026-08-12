const solutions = [
  "Residential",
  "Commercial",
  "Hospitality",
  "Architectural",
  "Landscape",
  "Outdoor",
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0a0a0a] text-white">
      {/* Navigation */}
      <header className="fixed top-0 z-50 w-full border-b border-white/10 bg-black/60 backdrop-blur-xl">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
          <div>
            <p className="text-lg font-semibold tracking-[0.25em]">
              AARVI
            </p>

            <p className="text-[10px] tracking-[0.3em] text-white/50">
              LIGHTING SOLUTIONS
            </p>
          </div>

          <nav className="hidden gap-8 text-sm text-white/70 md:flex">
            <a href="#solutions" className="transition hover:text-white">
              Solutions
            </a>

            <a href="#products" className="transition hover:text-white">
              Products
            </a>

            <a href="#projects" className="transition hover:text-white">
              Projects
            </a>

            <a href="#about" className="transition hover:text-white">
              About
            </a>

            <a href="#contact" className="transition hover:text-white">
              Contact
            </a>
          </nav>

          <a
            href="#contact"
            className="rounded-full border border-white/20 px-5 py-2 text-sm transition hover:bg-white hover:text-black"
          >
            Book a Consultation
          </a>
        </div>
      </header>

      {/* Hero */}
      <section className="relative flex min-h-screen items-center overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_40%,rgba(255,190,70,0.15),transparent_35%)]" />

        <div className="relative mx-auto w-full max-w-7xl px-6 pt-32">
          <div className="max-w-4xl">
            <p className="mb-6 text-sm uppercase tracking-[0.4em] text-white/50">
              Architectural • Decorative • Technical
            </p>

            <h1 className="text-5xl font-light leading-[1.05] tracking-tight md:text-8xl">
              We don't just
              <br />
              <span className="text-white/50">illuminate spaces.</span>
              <br />
              We shape how
              <br />
              they feel.
            </h1>

            <p className="mt-8 max-w-2xl text-lg leading-8 text-white/60">
              Premium architectural and decorative lighting solutions
              designed for residential, commercial and hospitality spaces.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="#projects"
                className="rounded-full bg-white px-7 py-3 text-sm font-medium text-black transition hover:bg-white/80"
              >
                Explore Our Lighting
              </a>

              <a
                href="#contact"
                className="rounded-full border border-white/20 px-7 py-3 text-sm transition hover:bg-white/10"
              >
                Request a Live Demo
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Lighting Difference */}
      <section className="border-t border-white/10 py-32">
        <div className="mx-auto max-w-7xl px-6">
          <p className="text-sm uppercase tracking-[0.3em] text-white/40">
            The Aarvi Difference
          </p>

          <h2 className="mt-4 max-w-3xl text-4xl font-light md:text-6xl">
            See what the right lighting can do.
          </h2>

          <p className="mt-6 max-w-2xl text-white/50">
            Experience the transformation from an ordinary space to an
            atmosphere designed around light.
          </p>

          <div className="mt-12 grid min-h-[500px] place-items-center rounded-3xl border border-white/10 bg-white/[0.03]">
            <div className="text-center">
              <p className="text-sm uppercase tracking-[0.3em] text-white/30">
                Before / After Experience
              </p>

              <p className="mt-4 text-2xl text-white/60">
                Coming in Phase 7
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Solutions */}
      <section id="solutions" className="py-32">
        <div className="mx-auto max-w-7xl px-6">
          <p className="text-sm uppercase tracking-[0.3em] text-white/40">
            Solutions
          </p>

          <h2 className="mt-4 text-4xl font-light md:text-6xl">
            Lighting for every environment.
          </h2>

          <div className="mt-16 grid gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 md:grid-cols-3">
            {solutions.map((solution) => (
              <div
                key={solution}
                className="group bg-[#0a0a0a] p-10 transition hover:bg-white/[0.05]"
              >
                <h3 className="text-xl font-light">
                  {solution}
                </h3>

                <p className="mt-4 text-sm leading-6 text-white/40">
                  Tailored lighting solutions designed for your space,
                  application and architectural vision.
                </p>

                <span className="mt-8 inline-block text-sm text-white/50 transition group-hover:text-white">
                  Explore →
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="border-t border-white/10 py-32">
        <div className="mx-auto max-w-7xl px-6">
          <p className="text-sm uppercase tracking-[0.3em] text-white/40">
            Selected Projects
          </p>

          <h2 className="mt-4 text-4xl font-light md:text-6xl">
            Light becomes architecture.
          </h2>

          <div className="mt-16 grid gap-6 md:grid-cols-2">
            {[1, 2, 3, 4].map((project) => (
              <div
                key={project}
                className="group aspect-[4/3] overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03]"
              >
                <div className="flex h-full items-end p-8">
                  <div>
                    <p className="text-xs uppercase tracking-[0.3em] text-white/30">
                      Project {project}
                    </p>

                    <h3 className="mt-2 text-2xl font-light text-white/70">
                      Featured Lighting Project
                    </h3>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section id="contact" className="border-t border-white/10 py-32">
        <div className="mx-auto max-w-5xl px-6 text-center">
          <p className="text-sm uppercase tracking-[0.3em] text-white/40">
            Your Project. Our Lighting.
          </p>

          <h2 className="mt-6 text-5xl font-light md:text-7xl">
            Let's create the right atmosphere.
          </h2>

          <p className="mx-auto mt-8 max-w-2xl text-white/50">
            We bring our lighting demo kit directly to your office or
            project site.
          </p>

          <a
            href="tel:+919652834836"
            className="mt-10 inline-block rounded-full bg-white px-8 py-4 text-sm font-medium text-black"
          >
            Talk to Aarvi
          </a>
        </div>
      </section>

      <footer className="border-t border-white/10 py-10">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 px-6 text-sm text-white/40 md:flex-row">
          <p>AARVI LIGHTING SOLUTIONS</p>

          <p>© {new Date().getFullYear()} Aarvi Lighting Solutions</p>
        </div>
      </footer>
    </main>
  );
}
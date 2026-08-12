import SectionHeading from "../ui/SectionHeading";
import Reveal from "../ui/Reveal";

const advantages = [
  {
    number: "01",
    title: "Premium LED technology",
    description:
      "Reliable lighting built around high-performance LED chips and quality drivers.",
  },
  {
    number: "02",
    title: "3-year on-site warranty",
    description:
      "Replacement support designed to give clients confidence beyond installation.",
  },
  {
    number: "03",
    title: "Technical expertise",
    description:
      "Lighting recommendations that consider application, performance, aesthetics and architecture.",
  },
  {
    number: "04",
    title: "Live product demonstrations",
    description:
      "We bring our portable lighting demo kit directly to your office or project site.",
  },
  {
    number: "05",
    title: "Project pricing",
    description:
      "Competitive project pricing and special benefits for architects and consultants.",
  },
  {
    number: "06",
    title: "After-sales support",
    description:
      "Dedicated support from product selection through installation and beyond.",
  },
];

export default function WhyAarvi() {
  return (
    <section
      id="about"
      className="border-t border-white/[0.06] bg-[#080808] py-28 sm:py-36"
    >
      <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12">
        <Reveal>
          <SectionHeading
            eyebrow="Why Aarvi"
            title={
              <>
                Lighting expertise
                <br />
                <span className="text-white/25">with purpose.</span>
              </>
            }
            description="We combine premium products, technical knowledge and hands-on project support to make lighting decisions easier."
          />
        </Reveal>

        <div className="mt-16 grid border-l border-t border-white/[0.08] md:grid-cols-2 lg:grid-cols-3">
          {advantages.map((item, index) => (
            <Reveal key={item.title} delay={index * 0.04}>
              <div className="min-h-[250px] border-b border-r border-white/[0.08] p-7 sm:p-9">
                <span className="text-[10px] tracking-[0.25em] text-[#f7d58a]/60">
                  {item.number}
                </span>

                <h3 className="mt-12 max-w-xs text-xl font-light">
                  {item.title}
                </h3>

                <p className="mt-4 max-w-sm text-sm leading-6 text-white/35">
                  {item.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
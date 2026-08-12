import { ReactNode } from "react";

interface SectionHeadingProps {
  eyebrow: string;
  title: ReactNode;
  description?: string;
  align?: "left" | "center";
}

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
}: SectionHeadingProps) {
  const centered = align === "center";

  return (
    <div className={centered ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      <p className="text-[10px] uppercase tracking-[0.4em] text-[#f7d58a]/70 sm:text-xs">
        {eyebrow}
      </p>

      <h2 className="mt-5 text-4xl font-extralight leading-[1.05] tracking-[-0.035em] text-white sm:text-5xl md:text-6xl lg:text-7xl">
        {title}
      </h2>

      {description && (
        <p className="mt-6 max-w-2xl text-sm leading-7 text-white/40 sm:text-base">
          {description}
        </p>
      )}
    </div>
  );
}
import type { ReactNode } from "react";

type SectionHeadingProps = {
  index: string;
  kicker: string;
  title: ReactNode;
  children?: ReactNode;
  invert?: boolean;
};

export default function SectionHeading({
  index,
  kicker,
  title,
  children,
  invert = false,
}: SectionHeadingProps) {
  return (
    <header className="mb-10 md:mb-14 max-w-3xl">
      <p className={`section-kicker mb-4 ${invert ? "text-highlight" : ""}`}>
        <span className="tabular-nums tracking-[0.22em]">{index}</span>
        {kicker}
      </p>
      <h2
        className={`font-display text-[1.65rem] sm:text-3xl md:text-4xl lg:text-[2.75rem] font-semibold leading-[1.15] ${
          invert ? "text-light" : "text-primary"
        }`}
      >
        {title}
      </h2>
      {children ? (
        <p
          className={`mt-3 md:mt-4 text-sm md:text-lg leading-relaxed max-w-2xl ${
            invert ? "text-light/75" : "text-muted"
          }`}
        >
          {children}
        </p>
      ) : null}
    </header>
  );
}

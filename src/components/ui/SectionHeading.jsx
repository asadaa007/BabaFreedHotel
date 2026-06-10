import Reveal from "./Reveal";

export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  light = false,
  align = "center",
}) {
  const alignment =
    align === "center" ? "items-center text-center mx-auto" : "items-start text-left";
  return (
    <div className={`flex max-w-2xl flex-col ${alignment}`}>
      {eyebrow && (
        <Reveal>
          <span className="eyebrow">{eyebrow}</span>
        </Reveal>
      )}
      <Reveal delay={0.08}>
        <h2
          className={`heading-display mt-4 text-3xl sm:text-4xl md:text-5xl ${
            light ? "text-cream" : "text-maroon"
          }`}
        >
          {title}
        </h2>
      </Reveal>
      {subtitle && (
        <Reveal delay={0.16}>
          <p
            className={`mt-4 text-base leading-relaxed sm:text-lg ${
              light ? "text-cream/70" : "text-ink/65"
            }`}
          >
            {subtitle}
          </p>
        </Reveal>
      )}
      <Reveal delay={0.2}>
        <span
          className={`mt-6 block h-1 w-24 rounded-full bg-gold-gradient ${
            align === "center" ? "" : ""
          }`}
        />
      </Reveal>
    </div>
  );
}

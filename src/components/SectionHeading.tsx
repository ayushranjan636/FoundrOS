import Reveal from "./Reveal";

export default function SectionHeading({
  eyebrow,
  title,
  highlight,
  description,
  align = "center",
}: {
  eyebrow?: string;
  title: string;
  highlight?: string;
  description?: string;
  align?: "center" | "left";
}) {
  const alignment =
    align === "center" ? "text-center mx-auto" : "text-left";

  return (
    <Reveal className={`max-w-2xl ${alignment}`}>
      {eyebrow && (
        <p className="mb-3 text-[13px] font-semibold uppercase tracking-[0.18em] text-ios-blue">
          {eyebrow}
        </p>
      )}
      <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-[2.75rem] md:leading-[1.1]">
        {title}
        {highlight && (
          <>
            {" "}
            <span className="ios-gradient-text">{highlight}</span>
          </>
        )}
      </h2>
      {description && (
        <p className="mt-5 text-[17px] leading-relaxed text-faint">
          {description}
        </p>
      )}
    </Reveal>
  );
}

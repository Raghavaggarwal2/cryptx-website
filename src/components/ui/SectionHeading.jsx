export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  className = "",
}) {
  const alignment =
    align === "center" ? "mx-auto items-center text-center" : "items-start text-left";
  return (
    <div className={`flex max-w-2xl flex-col gap-3 ${alignment} ${className}`}>
      {eyebrow ? <span className="cx-eyebrow">{eyebrow}</span> : null}
      <h2 className="text-3xl font-semibold leading-[1.12] tracking-[-0.025em] text-ink sm:text-4xl lg:text-[44px] dark:text-[#f4f4f5]">
        {title}
      </h2>
      {description ? (
        <p className="text-pretty text-base leading-relaxed text-slatey sm:text-lg dark:text-[#a3a9b8]">
          {description}
        </p>
      ) : null}
    </div>
  );
}

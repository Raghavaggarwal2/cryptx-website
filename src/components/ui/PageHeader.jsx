export default function PageHeader({ eyebrow, title, description, children, tone = "light" }) {
  const bg =
    tone === "dark"
      ? "border-b border-[#eef0f5]/[0.08] bg-[#11141c] text-[#eef0f5]"
      : "border-b border-ink/[0.08] bg-white dark:border-[#eef0f5]/[0.08] dark:bg-[#11141c]";

  return (
    <section className={`relative overflow-hidden ${bg}`}>
      <div className="cx-container py-12 sm:py-16">
        {eyebrow ? (
          <span className={tone === "dark" ? "cx-eyebrow text-[#a3a9b8]" : "cx-eyebrow"}>
            {eyebrow}
          </span>
        ) : null}
        <h1
          className={`mt-3 text-3xl font-medium tracking-tight sm:text-4xl lg:text-[42px] lg:leading-[1.15] ${
            tone === "dark" ? "text-[#eef0f5]" : "text-ink dark:text-[#eef0f5]"
          }`}
        >
          {title}
        </h1>
        {description ? (
          <p
            className={`mt-4 max-w-2xl text-pretty text-lg leading-relaxed ${
              tone === "dark" ? "text-[#a3a9b8]" : "text-slatey dark:text-[#a3a9b8]"
            }`}
          >
            {description}
          </p>
        ) : null}
        {children ? <div className="mt-6">{children}</div> : null}
      </div>
    </section>
  );
}

type MarkProps = {
  className?: string;
  ring?: string;
  grain?: string;
  title?: string;
};

/** The Indus Foods emblem: a grain of rice rising from the river, inside a ring. */
export function LogoMark({
  className,
  ring = "var(--color-teal)",
  grain = "var(--color-saffron)",
  title,
}: MarkProps) {
  const leaves = [31, 40, 49];
  return (
    <svg
      viewBox="0 0 100 100"
      className={className}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      <circle cx="50" cy="50" r="45" fill="none" stroke={ring} strokeWidth="4.5" />
      <g fill={grain}>
        <line x1="50" y1="24" x2="50" y2="62" stroke={grain} strokeWidth="2.4" strokeLinecap="round" />
        <ellipse cx="50" cy="18.5" rx="3.6" ry="6" />
        {leaves.map((y) => (
          <g key={y}>
            <ellipse cx="44.2" cy={y} rx="3.3" ry="5.6" transform={`rotate(-38 44.2 ${y})`} />
            <ellipse cx="55.8" cy={y} rx="3.3" ry="5.6" transform={`rotate(38 55.8 ${y})`} />
          </g>
        ))}
      </g>
      <g fill="none" stroke={ring} strokeWidth="3.6" strokeLinecap="round">
        <path d="M21 66 q7.25 -6 14.5 0 t14.5 0 t14.5 0 t14.5 0" />
        <path d="M30 75.5 q5 -5 10 0 t10 0 t10 0 t10 0" />
      </g>
    </svg>
  );
}

type LogoProps = {
  tone?: "light" | "dark";
  className?: string;
};

/** Horizontal lockup. "light" = on cream, "dark" = reverse on teal. */
export function Logo({ tone = "light", className = "" }: LogoProps) {
  const dark = tone === "dark";
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <LogoMark
        className="h-10 w-10 shrink-0"
        ring={dark ? "var(--color-cream)" : "var(--color-teal)"}
      />
      <span className="flex flex-col whitespace-nowrap leading-none">
        <span
          className={`font-display text-[1.15rem] font-bold tracking-[0.06em] ${dark ? "text-cream" : "text-teal"}`}
        >
          INDUS FOODS
        </span>
        <span
          className={`mt-1 text-[0.55rem] font-semibold tracking-[0.32em] ${dark ? "text-saffron" : "text-ink"}`}
        >
          IMPORT · EXPORT · LLC
        </span>
      </span>
    </span>
  );
}

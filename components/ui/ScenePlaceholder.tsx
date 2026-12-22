type ScenePlaceholderProps = {
  label: string;
  /** Size / aspect-ratio classes, e.g. "aspect-[4/3] lg:aspect-[5/4]". */
  className?: string;
  /** Fill the edge of a card: no own border or rounding. */
  bleed?: boolean;
};

/**
 * Stand-in for one of the reference's 3D WebGL scenes. Decorative, like the
 * reference's canvas, so screen readers skip it (aria-hidden).
 */
export function ScenePlaceholder({ label, className = "", bleed = false }: ScenePlaceholderProps) {
  return (
    <div
      aria-hidden="true"
      className={`flex w-full items-center justify-center bg-blue-wash ${bleed ? "" : "rounded-xl border border-line"} ${className}`}
    >
      <span className="font-mono text-xs text-soft">{label}</span>
    </div>
  );
}

type ScenePlaceholderProps = {
  label: string;
  /** Size / aspect-ratio classes, e.g. "aspect-[4/3] lg:aspect-[5/4]". */
  className?: string;
};

/** Stand-in for one of the reference's 3D WebGL scenes. */
export function ScenePlaceholder({ label, className = "" }: ScenePlaceholderProps) {
  return (
    <div
      className={`flex w-full items-center justify-center rounded-xl border border-line bg-blue-wash ${className}`}
    >
      <span className="font-mono text-xs text-soft">{label}</span>
    </div>
  );
}

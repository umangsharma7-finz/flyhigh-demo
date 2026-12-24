import type { ReactNode } from "react";

/** Frosted mono label sitting on the dark portrait panel. */
function PhotoChip({ children, className = "" }: { children: string; className?: string }) {
  return (
    <p
      className={`rounded-full border border-white/35 bg-[#0b1d338c] px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.1em] text-white backdrop-blur-[6px] ${className}`}
    >
      {children}
    </p>
  );
}

/**
 * Warris Sayed's portrait on a dark panel (the reference's `.portrait`), with a
 * grey photo placeholder, a "Since 2017" chip and a "Sahar Cargo, Mumbai" chip.
 * `caption` sits bottom-left, next to the Sahar Cargo chip.
 */
export function Portrait({ caption }: { caption: ReactNode }) {
  return (
    <div className="relative isolate min-h-[440px] overflow-hidden bg-[radial-gradient(circle_at_50%_34%,#1f5f96,#123459_55%,#0b1d33)] lg:min-h-[520px]">
      {/* Photo placeholder, announced with the reference photo's alt text. */}
      <div
        role="img"
        aria-label="Warris Sayed, who runs FlyHigh Freight Services"
        className="absolute bottom-0 left-1/2 flex h-[92%] w-[62%] -translate-x-1/2 items-center justify-center rounded-t-[999px] bg-[#8a96a8]"
      >
        <span aria-hidden="true" className="font-mono text-xs text-[#0b1d33]">Photo: Warris Sayed</span>
      </div>
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#0b1d33] to-transparent" />
      <PhotoChip className="absolute top-4 left-4 sm:top-6 sm:left-6">Since 2017</PhotoChip>
      <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-3 sm:inset-x-6 sm:bottom-6">
        {caption}
        <PhotoChip className="shrink-0">Sahar Cargo, Mumbai</PhotoChip>
      </div>
    </div>
  );
}

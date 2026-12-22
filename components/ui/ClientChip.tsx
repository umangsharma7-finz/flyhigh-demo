import { clientLogos } from "@/lib/industries";

const SKIP = new Set(["pvt", "ltd", "llp", "p.", "&"]);

/** "Kabir Khan Films Pvt Ltd" -> "KK", "AR Power Solutions India" -> "AP", "Atul Ltd" -> "AT". */
export function initials(name: string) {
  const words = name
    .split(/\s+/)
    .filter((w) => !SKIP.has(w.toLowerCase()) && /^[a-z]/i.test(w));
  const letters =
    words.length > 1 ? words[0][0] + words[1][0] : words[0].slice(0, 2);
  return letters.toUpperCase();
}

// The reference rotates the initials-mark colour by position: navy, deep blue, dark gold.
const markColours = ["bg-navy", "bg-blue-deep", "bg-tan-deep"];

type ClientChipProps = {
  name: string;
  index: number;
};

/**
 * The reference's `.plate`: a client name with its logo (84x48 box) or, when it has
 * no logo, a 36px initials mark. We have no logos, so the logo box holds the initials
 * as a placeholder; the box size keeps the chip at the reference's 66px height.
 */
export function ClientChip({ name, index }: ClientChipProps) {
  const logo = clientLogos[name];
  return (
    <li className="flex items-center gap-2.5 rounded-xl border border-line bg-paper py-2 pr-2.5 pl-2 text-[15px] leading-[1.25] font-medium transition-[border-color,transform] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:translate-x-0.5 hover:border-blue">
      {logo ? (
        <span
          aria-hidden="true"
          className={`grid h-12 w-[84px] flex-none place-items-center overflow-hidden rounded-[9px] border px-2 py-1.5 font-display text-[13px] font-bold tracking-[0.02em] ${
            logo === "dark" ? "border-navy bg-navy text-white" : "border-line bg-white text-soft"
          }`}
        >
          {initials(name)}
        </span>
      ) : (
        <span
          aria-hidden="true"
          className={`grid size-9 flex-none place-items-center rounded-[9px] font-display text-[13px] font-bold tracking-[0.02em] text-white ${markColours[index % 3]}`}
        >
          {initials(name)}
        </span>
      )}
      <span>{name}</span>
    </li>
  );
}

import { GlossaryText } from "@/components/ui/GlossaryText";

/** One plain line for places that mention ATA Carnets without explaining them. */
export const carnetNote = (
  <GlossaryText text="An [ATA Carnet] is a customs document for goods that leave the country for a short time and come back." />
);

export function CarnetNote({ className = "" }: { className?: string }) {
  return <p className={`text-soft ${className}`}>{carnetNote}</p>;
}

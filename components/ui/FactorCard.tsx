type FactorCardProps = {
  title: string;
  text: string;
};

export function FactorCard({ title, text }: FactorCardProps) {
  return (
    <li className="rounded-2xl border border-line bg-white p-6">
      <p className="font-display text-xl font-bold">{title}</p>
      <p className="mt-1 text-soft">{text}</p>
    </li>
  );
}

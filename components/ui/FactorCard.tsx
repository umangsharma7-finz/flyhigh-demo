type FactorCardProps = {
  number: string;
  title: string;
  text: string;
};

export function FactorCard({ number, title, text }: FactorCardProps) {
  return (
    <li className="rounded-2xl border border-line bg-white p-6">
      <span className="font-mono text-[12px] font-medium uppercase tracking-[0.12em] text-blue-deep">
        {number}
      </span>
      <p className="mt-2 font-display text-xl font-bold">{title}</p>
      <p className="mt-1 text-soft">{text}</p>
    </li>
  );
}

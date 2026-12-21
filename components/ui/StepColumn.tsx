type StepColumnProps = {
  step: number;
  title: string;
  text: string;
};

export function StepColumn({ step, title, text }: StepColumnProps) {
  return (
    <li className="border-t-2 border-blue pt-3">
      <span className="font-mono text-[12px] font-medium uppercase tracking-[0.12em] text-blue-deep">
        Step {step}
      </span>
      <p className="mt-1 font-display text-lg font-bold">{title}</p>
      <p className="text-[15px] text-soft">{text}</p>
    </li>
  );
}

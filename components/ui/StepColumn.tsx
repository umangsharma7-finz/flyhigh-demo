type StepColumnProps = {
  step: number;
  title: string;
  text: string;
};

export function StepColumn({ step, title, text }: StepColumnProps) {
  return (
    <li className="border-t-2 border-blue pt-3">
      <p className="font-display text-lg font-bold">
        {step}. {title}
      </p>
      <p className="text-[15px] text-soft">{text}</p>
    </li>
  );
}

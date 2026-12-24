type StepColumnProps = {
  step: number;
  title: string;
  text: string;
};

export function StepColumn({ step, title, text }: StepColumnProps) {
  return (
    <li className="border-t-2 border-blue pt-3">
      <h3 className="text-lg">
        {step}. {title}
      </h3>
      <p className="mt-1.5 text-[15px] text-soft">{text}</p>
    </li>
  );
}

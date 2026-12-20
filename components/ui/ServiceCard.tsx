import Link from "next/link";
import type { ReactNode } from "react";

type ServiceCardProps = {
  number: string;
  title: string;
  text: string;
  illustration: ReactNode;
  href?: string;
};

export function ServiceCard({
  number,
  title,
  text,
  illustration,
  href = "#",
}: ServiceCardProps) {
  return (
    <Link
      href={href}
      className="service-card flex flex-col rounded-2xl border border-line bg-white p-4 transition-[border-color,transform,box-shadow] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-[3px] hover:border-blue hover:shadow-[0_14px_30px_-22px_#0c1b2e8c] sm:p-5"
    >
      {illustration}
      <span className="mt-5 font-mono text-xs font-medium uppercase tracking-[0.12em] text-blue-deep">
        {number}
      </span>
      <h3 className="mt-2 text-2xl">{title}</h3>
      <p className="mt-2 flex-1 text-soft">{text}</p>
      <span className="mt-5 font-semibold text-blue-deep underline decoration-[1.5px] underline-offset-[3px] hover:text-navy">
        Read more<span className="sr-only"> about {title}</span>
      </span>
    </Link>
  );
}

import Link from "next/link";
import type { ReactNode } from "react";
import { cardClasses } from "@/components/ui/Card";

type ServiceCardProps = {
  title: string;
  text: string;
  illustration: ReactNode;
  href: string;
};

export function ServiceCard({
  title,
  text,
  illustration,
  href,
}: ServiceCardProps) {
  return (
    <Link
      href={href}
      className={`service-card ${cardClasses} flex flex-col p-4 sm:p-5`}
    >
      {illustration}
      <h3 className="mt-5 text-2xl">{title}</h3>
      <p className="mt-2 flex-1 text-soft">{text}</p>
      <span className="mt-5 font-semibold text-blue-deep underline decoration-[1.5px] underline-offset-[3px] hover:text-navy">
        Read more<span className="sr-only"> about {title}</span>
      </span>
    </Link>
  );
}

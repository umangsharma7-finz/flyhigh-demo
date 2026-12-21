import { cardClasses } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

const benefits = [
  {
    title: "Fast worldwide delivery",
    text: "Delivered to your door, factory or warehouse, in Africa, Europe or anywhere else you name.",
  },
  {
    title: "End-to-end",
    text: "More than one mode of transport on a job, from origin to destination.",
  },
  {
    title: "Safety and compliance",
    text: "Trained people handle every package, so it travels and arrives safe.",
  },
  {
    title: "Customer satisfaction",
    text: "Cost-effective service, done with care. It's one of the main reasons the business has grown.",
  },
];

export function WhatClientsGet() {
  return (
    <section className="mt-24">
      <Container>
        <SectionHeading eyebrow="Why FlyHigh" title="What clients get" />
        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {benefits.map((b) => (
            <div key={b.title} className={`${cardClasses} p-6`}>
              <h3 className="text-xl">{b.title}</h3>
              <p className="mt-2 text-soft">{b.text}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

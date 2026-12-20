import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";

const stats = [
  { value: "2017", label: "The year FlyHigh was formed" },
  { value: "Pan India", label: "Pickup and delivery across the country" },
  { value: "Air and sea", label: "Freight to and from ports and airports worldwide" },
  { value: "100+", label: "Countries where the businesses we serve are based" },
];

export function Hero() {
  return (
    <section>
      <Container className="pt-10 sm:pt-14">
        <div className="grid items-center gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <Eyebrow>Sahar Cargo, Mumbai · Since 2017</Eyebrow>
            <h1 className="mt-4 text-[2.6rem] sm:text-6xl lg:text-[4.25rem]">
              Freight forwarding from Mumbai, door to door.
            </h1>
            <p className="mt-6 max-w-[62ch] text-lg text-soft">
              FlyHigh Freight Services moves export and import cargo by air and
              sea. One team picks it up, clears customs at both ends and
              delivers it.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button href="#">Get a quote</Button>
              <Button href="#" variant="secondary">
                See the services
              </Button>
            </div>
          </div>

          {/* 3D port scene placeholder */}
          <div className="relative flex aspect-[4/3] w-full items-center justify-center rounded-xl border border-line bg-blue-wash lg:aspect-[5/4]">
            <span className="font-mono text-xs text-soft">3D: port scene</span>
          </div>
        </div>

        <dl className="mt-10 grid grid-cols-2 overflow-hidden rounded-2xl border border-line bg-white lg:grid-cols-4">
          {stats.map((stat) => (
            <div
              key={stat.value}
              className="border-line p-5 sm:p-6 [&:nth-child(-n+2)]:border-b [&:nth-child(odd)]:border-r lg:[&:not(:last-child)]:border-r lg:[&:nth-child(-n+2)]:border-b-0"
            >
              <dt className="font-display text-2xl font-bold sm:text-3xl">
                {stat.value}
              </dt>
              <dd className="mt-1 text-sm text-soft sm:text-[15px]">
                {stat.label}
              </dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}

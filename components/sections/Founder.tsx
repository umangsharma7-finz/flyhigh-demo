import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Portrait } from "@/components/ui/Portrait";

export function Founder() {
  return (
    <section className="mt-24">
      <Container>
        <div className="grid overflow-hidden rounded-2xl border border-line bg-white lg:grid-cols-[0.85fr_1.15fr]">
          <Portrait caption={<span aria-hidden="true" className="mb-3 h-px flex-1 bg-white/30" />} />

          <div className="flex flex-col justify-center p-6 sm:p-10 lg:p-14">
            <Eyebrow>The person you deal with</Eyebrow>
            <h2 className="mt-3 text-3xl sm:text-5xl">Warris Sayed</h2>
            <span aria-hidden="true" className="mt-6 block h-1 w-14 rounded bg-tan" />
            <p className="mt-6 text-xl leading-9 text-ink">
              To be the forwarder clients stay with for years. We learn each
              client&apos;s business well enough that they can get on with their
              own work while their goods move quickly and without trouble.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button href="tel:+919322627766">Call +91 93226 27766</Button>
              <Button href="/about" variant="secondary">
                About FlyHigh
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

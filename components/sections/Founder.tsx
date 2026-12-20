import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";

/** Frosted mono label sitting on the dark portrait panel. */
function PhotoChip({ children, className = "" }: { children: string; className?: string }) {
  return (
    <p
      className={`rounded-full border border-white/35 bg-[#0b1d338c] px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.1em] text-white backdrop-blur-[6px] ${className}`}
    >
      {children}
    </p>
  );
}

export function Founder() {
  return (
    <section className="mt-24">
      <Container>
        <div className="grid overflow-hidden rounded-2xl border border-line bg-white lg:grid-cols-[0.85fr_1.15fr]">
          {/* Portrait panel: dark backdrop with a grey photo placeholder */}
          <div className="relative isolate min-h-[440px] overflow-hidden bg-[radial-gradient(circle_at_50%_34%,#1f5f96,#123459_55%,#0b1d33)] lg:min-h-[520px]">
            <div className="absolute bottom-0 left-1/2 flex h-[92%] w-[62%] -translate-x-1/2 items-center justify-center rounded-t-[999px] bg-[#8a96a8]">
              <span className="font-mono text-xs text-white/80">Photo: Warris Sayed</span>
            </div>
            <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#0b1d33] to-transparent" />
            <PhotoChip className="absolute top-4 left-4 sm:top-6 sm:left-6">Since 2017</PhotoChip>
            <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-3 sm:inset-x-6 sm:bottom-6">
              <span aria-hidden="true" className="mb-3 h-px flex-1 bg-white/30" />
              <PhotoChip className="shrink-0">Sahar Cargo, Mumbai</PhotoChip>
            </div>
          </div>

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
              <Button href="#" variant="secondary">
                About FlyHigh
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

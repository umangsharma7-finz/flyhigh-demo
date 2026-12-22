import { initials } from "@/components/ui/ClientChip";
import { clientLogos } from "@/lib/industries";

type ClientMarqueeProps = {
  names: string[];
  /** Seconds per loop. The reference runs its 22 clients in 60s. */
  duration?: number;
};

/**
 * The reference's `.ticker`: an endless sideways scroll of clients. Clients with a
 * logo show it in a 44px white box (we draw their initials there as a placeholder,
 * announced by name like the reference's logo alt text); the rest show their name
 * after a gold dot. The second row is a copy for the seamless loop.
 */
export function ClientMarquee({ names, duration = 60 }: ClientMarqueeProps) {
  return (
    <div
      className="marquee flex overflow-hidden border-y border-line py-3.5"
      aria-label="Clients FlyHigh has shipped for"
    >
      {[false, true].map((isCopy) => (
        <ul
          key={String(isCopy)}
          aria-hidden={isCopy || undefined}
          className="marquee-row flex flex-none items-center"
          style={{ animationDuration: `${duration}s` }}
        >
          {names.map((name) => {
            const logo = clientLogos[name];
            return (
              <li
                key={name}
                className="flex items-center whitespace-nowrap pr-7 font-display text-[1.0625rem] font-semibold text-soft"
              >
                {logo ? (
                  <span
                    role="img"
                    aria-label={name}
                    className={`grid h-11 min-w-[96px] place-items-center rounded-[10px] border px-3 py-1.5 text-[15px] ${
                      logo === "dark" ? "border-navy bg-navy text-white" : "border-line bg-white"
                    }`}
                  >
                    <span aria-hidden="true">{initials(name)}</span>
                  </span>
                ) : (
                  <>
                    <span className="mr-7 size-1.5 rounded-full bg-tan" />
                    {name}
                  </>
                )}
              </li>
            );
          })}
        </ul>
      ))}
    </div>
  );
}

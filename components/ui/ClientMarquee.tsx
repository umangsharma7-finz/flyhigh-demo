type ClientMarqueeProps = {
  names: string[];
  /**
   * Seconds per loop. The reference runs its 22 names in 60s; the homepage list
   * (9 names, from content.md) uses 25s to keep roughly the same speed.
   */
  duration?: number;
};

/** Endless sideways scroll of client names. The second row is a copy for the seamless loop. */
export function ClientMarquee({ names, duration = 25 }: ClientMarqueeProps) {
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
          {names.map((name) => (
            <li
              key={name}
              className="flex items-center whitespace-nowrap pr-7 font-display text-[1.0625rem] font-semibold text-soft"
            >
              <span className="mr-7 size-1.5 rounded-full bg-tan" />
              {name}
            </li>
          ))}
        </ul>
      ))}
    </div>
  );
}

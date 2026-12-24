"use client";

import { useRef, useSyncExternalStore, type CSSProperties } from "react";
import SquishSwitch from "@/components/ui/SquishSwitch";
import { isDark, subscribeTheme, switchTheme } from "@/lib/theme";

const WIDTH = 48;
const HEIGHT = 28;
const INSET = 3; // SquishSwitch's own inset at this height

const noChange = () => () => {};

/** The dark mode switch in the header. The theme itself is handled in lib/theme.ts. */
export function ThemeSwitch() {
  const wrapper = useRef<HTMLSpanElement>(null);
  const dark = useSyncExternalStore(subscribeTheme, isDark, () => false);
  // The server cannot know the theme. Once in the browser, `key` starts the switch afresh in
  // its right position, instead of sliding there on every page load.
  const inBrowser = useSyncExternalStore(noChange, () => true, () => false);

  return (
    <span
      ref={wrapper}
      title="Dark mode"
      data-waiting={inBrowser ? undefined : ""}
      className="theme-switch flex shrink-0"
      style={{ "--thumb-on": `${WIDTH - HEIGHT + INSET}px` } as CSSProperties}
    >
      <SquishSwitch
        key={String(inBrowser)}
        checked={dark}
        onChange={(next) => wrapper.current && switchTheme(next, wrapper.current)}
        ariaLabel="Dark mode"
        width={WIDTH}
        height={HEIGHT}
        stretch={100} // the thumb travels only 20px here, so it needs the full setting to show
        trackColor="var(--color-soft)"
        thumbColor="var(--color-card)"
        trackOnColor="var(--color-blue-deep)"
        thumbOnColor="var(--color-card)"
      />
    </span>
  );
}

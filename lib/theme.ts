/*
 * Light and dark theme. data-theme on <html> is the one source of truth: globals.css reads it
 * for the colours, ThemeSwitch for its position. A manual choice is kept in localStorage;
 * without one the site follows the visitor's system setting.
 */

const KEY = "theme";
const SYSTEM_DARK = "(prefers-color-scheme: dark)";
const WIPE_MS = 600;

/** Runs in <head> before the first paint (app/layout.tsx), so it is plain, old-style JavaScript. */
export const themeScript = `(function () {
  var t = null;
  try { t = localStorage.getItem("${KEY}"); } catch (e) {}
  if (t !== "dark" && t !== "light") t = matchMedia("${SYSTEM_DARK}").matches ? "dark" : "light";
  document.documentElement.dataset.theme = t;
})();`;

/** The visitor's own choice, or null if they never used the switch. */
function savedTheme() {
  try {
    const saved = localStorage.getItem(KEY);
    return saved === "dark" || saved === "light" ? saved : null;
  } catch {
    return null; // storage blocked
  }
}

export function isDark() {
  return document.documentElement.dataset.theme === "dark";
}

function apply(dark: boolean) {
  document.documentElement.dataset.theme = dark ? "dark" : "light";
}

/** Calls back when the theme changes, and follows the system setting and other open tabs. */
export function subscribeTheme(onChange: () => void) {
  const system = window.matchMedia(SYSTEM_DARK);
  const follow = () => apply((savedTheme() ?? (system.matches ? "dark" : "light")) === "dark");
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributeFilter: ["data-theme"] });
  system.addEventListener("change", follow);
  window.addEventListener("storage", follow);
  return () => {
    observer.disconnect();
    system.removeEventListener("change", follow);
    window.removeEventListener("storage", follow);
  };
}

let latest = 0;

/**
 * Sets and remembers the theme. The new one spreads as a circle from the middle of `origin`
 * (the switch) until it covers the page. Without View Transitions, or with reduced motion,
 * it changes at once.
 */
export function switchTheme(dark: boolean, origin: Element) {
  const root = document.documentElement;
  try {
    localStorage.setItem(KEY, dark ? "dark" : "light");
  } catch {
    // Storage blocked: the choice lasts until the page is reloaded.
  }

  if (!document.startViewTransition || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    apply(dark);
    return;
  }

  const box = origin.getBoundingClientRect();
  const x = box.left + box.width / 2;
  const y = box.top + box.height / 2;
  // Far enough to reach the corner furthest from the switch.
  const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));

  const turn = ++latest;
  root.classList.add("theme-switching");
  const transition = document.startViewTransition(() => apply(dark));
  transition.ready
    .then(() => {
      root.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        { duration: WIPE_MS, easing: "ease-out", fill: "both", pseudoElement: "::view-transition-new(root)" },
      );
    })
    .catch(() => {}); // skipped, e.g. flipped again mid-wipe: the theme itself is still set
  transition.finished.finally(() => {
    if (turn === latest) root.classList.remove("theme-switching");
  });
}

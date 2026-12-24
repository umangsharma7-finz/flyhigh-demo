/*
 * Scenes open one at a time, once the page has loaded and the browser is idle, so two never
 * mount in the same frame and the first one does not compete with the page's own text.
 */

/** Open at the latest this long (ms) after its turn came, however busy the page is. */
const IDLE_TIMEOUT = 100;
/** A scene that has not mounted by now (failed, or very slow) stops holding up the rest. */
const TURN_TIMEOUT = 4000;

type Turn = { start: () => void; over: boolean };
const waiting: Turn[] = [];
let current: Turn | null = null;

function whenLoaded(run: () => void) {
  if (document.readyState === "complete") run();
  else window.addEventListener("load", run, { once: true });
}

function whenIdle(run: () => void) {
  if ("requestIdleCallback" in window) window.requestIdleCallback(run, { timeout: IDLE_TIMEOUT });
  else setTimeout(run, 50); // Safari
}

function finish(turn: Turn) {
  if (turn.over) return;
  turn.over = true;
  if (current === turn) current = null;
  else waiting.splice(waiting.indexOf(turn), 1);
  openNext();
}

function openNext() {
  if (current) return;
  const turn = waiting.shift();
  if (!turn) return;
  current = turn;
  whenLoaded(() =>
    whenIdle(() => {
      if (turn.over) return;
      turn.start();
      setTimeout(() => finish(turn), TURN_TIMEOUT);
    }),
  );
}

/**
 * Calls `start` when it is this scene's turn. Call the returned function once the scene has
 * mounted, or when it is no longer wanted: the next one can then open.
 */
export function queueOpening(start: () => void) {
  const turn: Turn = { start, over: false };
  waiting.push(turn);
  openNext();
  return () => finish(turn);
}

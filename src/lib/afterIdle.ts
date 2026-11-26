/**
 * Run `cb` once the page has fully loaded and the main thread is idle.
 * Used to start heavy, non-critical work (scroll animations) without
 * blocking first paint or input. Returns a cancel function.
 */
export function afterIdle(cb: () => void, timeout = 2500): () => void {
  let cancel = () => {};

  const idle = () => {
    if ("requestIdleCallback" in window) {
      const id = window.requestIdleCallback(cb, { timeout });
      cancel = () => window.cancelIdleCallback(id);
    } else {
      // Safari has no requestIdleCallback.
      const id = setTimeout(cb, 1200);
      cancel = () => clearTimeout(id);
    }
  };

  if (document.readyState === "complete") {
    idle();
  } else {
    window.addEventListener("load", idle, { once: true });
    cancel = () => window.removeEventListener("load", idle);
  }

  return () => cancel();
}

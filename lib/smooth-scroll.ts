const MIN_DURATION = 700;
const MAX_DURATION = 1800;
const MIN_DISTANCE = 200;
const MAX_DISTANCE = 6000;

function easeInOutQuint(t: number): number {
  return t < 0.5 ? 16 * t ** 5 : 1 - Math.pow(-2 * t + 2, 5) / 2;
}

function getAdaptiveDuration(distance: number): number {
  const clamped = Math.min(Math.max(distance, MIN_DISTANCE), MAX_DISTANCE);
  const progress = (clamped - MIN_DISTANCE) / (MAX_DISTANCE - MIN_DISTANCE);
  return MIN_DURATION + progress * (MAX_DURATION - MIN_DURATION);
}

let activeFrame: number | null = null;
let cancelListenersAttached = false;

function cancelActiveScroll() {
  if (activeFrame !== null) {
    cancelAnimationFrame(activeFrame);
    activeFrame = null;
  }
}

// Once the user grabs the page (touch drag or wheel), our animation must
// get out of the way immediately — otherwise the forced window.scrollTo()
// on every frame fights the browser's native touch/momentum scrolling,
// which is what makes mobile scrolling feel choppy.
function ensureCancelListeners() {
  if (cancelListenersAttached || typeof window === "undefined") return;
  cancelListenersAttached = true;
  window.addEventListener("touchstart", cancelActiveScroll, { passive: true });
  window.addEventListener("wheel", cancelActiveScroll, { passive: true });
}

export function smoothScrollTo(targetY: number) {
  ensureCancelListeners();
  cancelActiveScroll();

  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  const clampedTarget = Math.min(Math.max(targetY, 0), Math.max(maxScroll, 0));

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    window.scrollTo(0, clampedTarget);
    return;
  }

  const startY = window.scrollY;
  const distance = clampedTarget - startY;
  const duration = getAdaptiveDuration(Math.abs(distance));
  const startTime = performance.now();

  function step(now: number) {
    const elapsed = now - startTime;
    const t = Math.min(elapsed / duration, 1);
    const eased = easeInOutQuint(t);
    window.scrollTo(0, startY + distance * eased);

    if (t < 1) {
      activeFrame = requestAnimationFrame(step);
    } else {
      activeFrame = null;
    }
  }

  activeFrame = requestAnimationFrame(step);
}

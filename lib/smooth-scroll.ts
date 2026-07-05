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

export function smoothScrollTo(targetY: number) {
  if (activeFrame !== null) {
    cancelAnimationFrame(activeFrame);
    activeFrame = null;
  }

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

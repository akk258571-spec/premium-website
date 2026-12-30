const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

function getMotionMediaQuery(): MediaQueryList | null {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return null;
  }

  return window.matchMedia(REDUCED_MOTION_QUERY);
}

export function subscribeToMotionPreference(onStoreChange: () => void) {
  const mediaQuery = getMotionMediaQuery();

  if (!mediaQuery) return () => undefined;

  mediaQuery.addEventListener("change", onStoreChange);
  return () => mediaQuery.removeEventListener("change", onStoreChange);
}

export function getMotionPreferenceSnapshot(): boolean {
  return getMotionMediaQuery()?.matches ?? true;
}

export function getServerMotionPreferenceSnapshot(): boolean {
  return true;
}

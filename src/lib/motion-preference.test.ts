import { afterEach, describe, expect, it, vi } from "vitest";
import {
  getMotionPreferenceSnapshot,
  getServerMotionPreferenceSnapshot,
  subscribeToMotionPreference,
} from "./motion-preference";

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("motion preference store", () => {
  it("uses the reduced-motion fallback during server rendering", () => {
    expect(getServerMotionPreferenceSnapshot()).toBe(true);
  });

  it("reads the current browser preference", () => {
    const matchMedia = vi.fn().mockReturnValue({ matches: false });
    vi.stubGlobal("window", { matchMedia });

    expect(getMotionPreferenceSnapshot()).toBe(false);
    expect(matchMedia).toHaveBeenCalledWith("(prefers-reduced-motion: reduce)");
  });

  it("subscribes to preference changes and removes the listener", () => {
    const mediaQueryList = {
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    };
    const matchMedia = vi.fn().mockReturnValue(mediaQueryList);
    vi.stubGlobal("window", { matchMedia });

    const onChange = vi.fn();
    const unsubscribe = subscribeToMotionPreference(onChange);

    expect(matchMedia).toHaveBeenCalledWith("(prefers-reduced-motion: reduce)");
    expect(mediaQueryList.addEventListener).toHaveBeenCalledWith("change", onChange);

    unsubscribe();

    expect(mediaQueryList.removeEventListener).toHaveBeenCalledWith("change", onChange);
  });
});

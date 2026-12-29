"use client";

import { Component, useEffect, useState } from "react";
import type { ErrorInfo, ReactNode } from "react";
import dynamic from "next/dynamic";
import { HeroFallback } from "./hero-fallback";

const HeroScene = dynamic(() => import("./hero-scene"), {
  ssr: false,
  loading: () => <HeroFallback />,
});

class WebGLErrorBoundary extends Component<
  { children: ReactNode; fallback: ReactNode },
  { failed: boolean }
> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(_error: Error, _info: ErrorInfo) {
    // The static fallback keeps the hero usable when WebGL initialization fails.
  }

  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

export function HeroVisual() {
  const [webglAvailable, setWebglAvailable] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const canvas = document.createElement("canvas");
    const context =
      canvas.getContext("webgl2", { powerPreference: "low-power" }) ??
      canvas.getContext("webgl", { powerPreference: "low-power" });

    if (!context) return;
    context.getExtension("WEBGL_lose_context")?.loseContext();
    setWebglAvailable(true);
  }, []);

  if (!webglAvailable) return <HeroFallback />;

  return (
    <WebGLErrorBoundary fallback={<HeroFallback />}>
      <HeroScene />
    </WebGLErrorBoundary>
  );
}

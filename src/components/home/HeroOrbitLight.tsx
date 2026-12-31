"use client";

import { useEffect, useRef } from "react";

/**
 * Continuous orbital backlight for the hero panel.
 *
 * A concentrated pink-to-yellow light travels clockwise around the panel's
 * rounded-rectangular perimeter: a small star-like head, a short fading
 * trail behind it, and a soft diffused glow that penetrates the dark panel
 * surface beneath the content, like candlelight under translucent fabric.
 *
 * Technique: one responsive SVG whose rounded-rect path is written in real
 * pixel geometry (kept in sync by a ResizeObserver, never a per-frame loop)
 * and normalised with pathLength=100. Every layer is the same path stroked
 * with a different dash pattern; a single CSS stroke-dashoffset animation
 * (100 -> 0) moves all dashes forward around the perimeter, so head, trail
 * and glow stay perfectly coordinated. Trail layers use small positive
 * animation delays, which phase-lag them behind the head; each trail dash
 * length equals the distance the head covers in its delay, so every trail
 * segment ends exactly at the head. The pattern period equals the path
 * length, so the loop is seamless.
 */

/** Distance of the light path inside the panel border, in pixels. */
const INSET = 3;
/** Corner radius of the path; the panel radius is 28px minus the border and inset. */
const RADIUS = 24;
/** Seconds for one complete circuit (owner specification: 9 to 12 seconds). */
const DURATION = 10.5;

function roundedRectPath(x: number, y: number, width: number, height: number, r: number): string {
  return [
    `M ${x + r} ${y}`,
    `H ${x + width - r}`,
    `A ${r} ${r} 0 0 1 ${x + width} ${y + r}`,
    `V ${y + height - r}`,
    `A ${r} ${r} 0 0 1 ${x + width - r} ${y + height}`,
    `H ${x + r}`,
    `A ${r} ${r} 0 0 1 ${x} ${y + height - r}`,
    `V ${y + r}`,
    `A ${r} ${r} 0 0 1 ${x + r} ${y}`,
    "Z",
  ].join(" ");
}

/**
 * Trail geometry: delay (seconds) and matching dash length, where
 * length = 100 * delay / DURATION so the segment ends at the head.
 */
const TRAIL_LAYERS = [0.14, 0.3, 0.5, 0.75].map((delay) => ({
  delay,
  length: (100 * delay) / DURATION,
}));

type LayerProps = {
  className: string;
  dash: string;
  delay: number;
};

function OrbitLayer({ className, dash, delay }: LayerProps) {
  return (
    <path
      className={`hero-orbit-path ${className}`}
      pathLength={100}
      style={{ strokeDasharray: dash, animationDelay: `${delay}s` }}
      d="M 0 0"
    />
  );
}

export function HeroOrbitLight() {
  const svgRef = useRef<SVGSVGElement | null>(null);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) {
      return;
    }
    const paths = svg.querySelectorAll<SVGPathElement>(".hero-orbit-path");

    const update = () => {
      const box = svg.getBoundingClientRect();
      const width = box.width - INSET * 2;
      const height = box.height - INSET * 2;
      if (width < RADIUS * 2 || height < RADIUS * 2) {
        return;
      }
      const d = roundedRectPath(INSET, INSET, width, height, RADIUS);
      paths.forEach((path) => path.setAttribute("d", d));
    };

    update();
    const observer = new ResizeObserver(update);
    observer.observe(svg);
    return () => observer.disconnect();
  }, []);

  return (
    <svg
      ref={svgRef}
      className="hero-orbit"
      aria-hidden="true"
      focusable="false"
      data-testid="hero-orbit"
    >
      {/* Diffused glow beneath the panel surface, following the head. */}
      <OrbitLayer className="hero-orbit-glow" dash="5 95" delay={0} />
      <OrbitLayer className="hero-orbit-glow-warm" dash="2.4 97.6" delay={0.05} />
      {/* Fading trail: yellow-white near the head, pink farther back. */}
      {TRAIL_LAYERS.map((layer, index) => (
        <OrbitLayer
          key={layer.delay}
          className={`hero-orbit-trail-${index + 1}`}
          dash={`${layer.length} ${100 - layer.length}`}
          delay={layer.delay}
        />
      ))}
      {/* Star-like head: wide soft halo plus a bright core. */}
      <OrbitLayer className="hero-orbit-head-halo" dash="1.5 98.5" delay={0} />
      <OrbitLayer className="hero-orbit-head" dash="0.9 99.1" delay={0} />
    </svg>
  );
}

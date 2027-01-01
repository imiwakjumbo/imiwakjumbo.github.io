"use client";

import Image from "next/image";
import { useRef } from "react";
import type { PortraitAsset } from "@/content/assets";
import { PerimeterLight, type PerimeterLayer } from "@/components/ui/PerimeterLight";

type PortraitFrameProps = {
  asset: PortraitAsset;
  /** Optional frame accent: rose keyline (default) or gold. */
  accent?: "rose" | "gold";
  /** Adds the RGB perimeter backlight behind the frame (homepage hero). */
  backlight?: "rgb";
  /** Screen-reader description of where the photo sits in the layout. */
  describedById?: string;
};

/**
 * RGB workstation-style backlight travelling clockwise around the portrait
 * frame. Every layer animates its stroke colour through magenta, cyan, violet
 * and a hint of warm gold over one revolution; because trail layers are
 * phase-lagged by the same delay as their dash pattern, the colour fades
 * smoothly along the trail as well as around the frame.
 */
const portraitLayers: PerimeterLayer[] = [
  { className: "portrait-light__halo", length: 96 },
  { className: "portrait-light__glow", length: 58 },
  { className: "portrait-light__trail portrait-light__trail--tail", length: 128 },
  { className: "portrait-light__trail portrait-light__trail--far", length: 92 },
  { className: "portrait-light__trail portrait-light__trail--near", length: 60 },
  { className: "portrait-light__trail portrait-light__trail--core", length: 32 },
  { className: "portrait-light__head", length: 9 },
];

/** Seconds per revolution (owner specification: 6 to 9 seconds). */
const PORTRAIT_REVOLUTION_SECONDS = 7.5;

/**
 * Premium portrait frame. The supplied photos are 4:5, so the frame shows the
 * full photograph without cropping: object-fit cover only guards against
 * sub-pixel rounding, and the face and shoulders are never clipped.
 *
 * The backlight SVG is painted behind the photograph wrapper. The wrapper is
 * opaque and clips to its radius, so the light is visible only around the
 * frame's edge and never over the subject.
 */
export function PortraitFrame({ asset, accent = "rose", backlight }: PortraitFrameProps) {
  const keyline =
    accent === "rose" ? "border-rose/60" : "border-gold-warm/60";
  const frameRef = useRef<HTMLDivElement | null>(null);

  return (
    <div className="relative mx-auto w-full max-w-[400px]">
      {backlight === "rgb" ? (
        <PerimeterLight
          className="portrait-light"
          duration={PORTRAIT_REVOLUTION_SECONDS}
          layers={portraitLayers}
          // The photograph wrapper is opaque, so the light is centred just
          // outside the frame edge: the full stroke and halo stay visible
          // around the frame and nothing is painted over the subject.
          inset={-1}
          measureRef={frameRef}
          staticGradient={[
            { offset: 0, color: "#ff5c93" },
            { offset: 0.38, color: "#3fd6ff" },
            { offset: 0.68, color: "#a78bfa" },
            { offset: 1, color: "#ffd98a" },
          ]}
          testId="portrait-light"
        />
      ) : null}
      <div
        aria-hidden="true"
        className={`absolute -inset-px rounded-2xl border ${keyline} opacity-70`}
      />
      <div
        ref={frameRef}
        className="relative overflow-hidden rounded-2xl border border-line bg-surface shadow-[0_24px_60px_-30px_rgb(0_0_0/0.8)]"
      >
        <Image
          src={asset.file}
          alt={asset.alt}
          width={asset.width}
          height={asset.height}
          sizes="(max-width: 768px) 92vw, (max-width: 1200px) 45vw, 400px"
          className="aspect-[4/5] w-full object-cover object-top"
        />
      </div>
    </div>
  );
}

"use client";

import { useEffect, useId, useRef, type CSSProperties, type RefObject } from "react";

export type PerimeterLayer = {
  /** Class name selecting this layer's stroke, width, blur and opacity. */
  className: string;
  /** Length of the luminous segment in CSS pixels, kept constant at every size. */
  length: number;
};

export type GradientStop = {
  /** 0 to 1 along the gradient. */
  offset: number;
  color: string;
};

type PerimeterLightProps = {
  /** Variant namespace, for example "panel-light" or "portrait-light". */
  className: string;
  /** Seconds for one clockwise revolution. */
  duration: number;
  /** Luminous segments in painting order; later layers paint on top. */
  layers: PerimeterLayer[];
  /**
   * Distance of the stroke centre inside the target's border-box edge, in
   * pixels. 0.5 centres the light on a 1px border line.
   */
  inset?: number;
  /** Gradient for the static reduced-motion border (diagonal, top-left to bottom-right). */
  staticGradient: GradientStop[];
  /**
   * Element to measure instead of the SVG's parent. Use when the SVG lives
   * in a borderless wrapper of the framed element (so the wrapper cannot clip
   * the halo); the wrapper and the measured element must share the same
   * border-box origin.
   */
  measureRef?: RefObject<HTMLElement | null>;
  testId?: string;
};

/**
 * Perimeter-following light for one element's border box.
 *
 * The component must be rendered as a direct child of the element whose
 * border it should trace (that element needs `position: relative`), or inside
 * a borderless positioned wrapper of that element with `measureRef` set. It draws
 * an SVG whose box is set, in pixels, to the target's measured border box
 * (borders included) and a single rounded-rectangle path placed at the
 * target's real corner radius, read from its computed style. A
 * ResizeObserver re-measures on layout changes; nothing runs per frame.
 *
 * Every layer is the same path with `pathLength=100`, so dash units are
 * percentages of the perimeter and the light moves at a constant speed,
 * corners included. One shared keyframe animation moves every dash pattern
 * forward (clockwise). A layer whose segment is L units long receives the
 * negative delay `-duration * (1 - L / 100)`, which places its segment so it
 * ends exactly at the reference point, behind the head, with no start-up
 * gap. Segment lengths are converted from pixels at measure time, so the
 * trail keeps its visual length at every responsive size.
 */
export function PerimeterLight({
  className,
  duration,
  layers,
  inset = 0.5,
  staticGradient,
  measureRef,
  testId,
}: PerimeterLightProps) {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const gradientId = `perimeter-static-${useId().replace(/[^a-zA-Z0-9]/g, "")}`;

  useEffect(() => {
    const svg = svgRef.current;
    const target = measureRef?.current ?? svg?.parentElement;
    if (!svg || !target) {
      return;
    }
    const paths = Array.from(svg.querySelectorAll<SVGPathElement>("[data-layer]"));
    const lengths = new Map<SVGPathElement, number>();
    paths.forEach((path) => {
      lengths.set(path, Number(path.dataset.layer) || 0);
    });

    const update = () => {
      const box = target.getBoundingClientRect();
      const style = getComputedStyle(target);
      const radius = parseFloat(style.borderTopLeftRadius) || 0;
      const width = box.width;
      const height = box.height;
      if (width < 20 || height < 20) {
        return;
      }

      // The SVG box is set to exactly the target's border box. Absolute
      // positioning is relative to the containing block's padding box, so
      // offset by the measured distance between the two origins.
      const container = (svg as unknown as HTMLElement).offsetParent ?? svg.parentElement;
      if (!container) {
        return;
      }
      const containerBox = container.getBoundingClientRect();
      svg.style.left = `${box.left - (containerBox.left + container.clientLeft)}px`;
      svg.style.top = `${box.top - (containerBox.top + container.clientTop)}px`;
      svg.style.width = `${width}px`;
      svg.style.height = `${height}px`;
      svg.setAttribute("viewBox", `0 0 ${width} ${height}`);

      const r = Math.max(
        0,
        Math.min(radius - inset, (width - inset * 2) / 2, (height - inset * 2) / 2)
      );
      const d = roundedRectPath(inset, inset, width - inset * 2, height - inset * 2, r);
      svg.querySelectorAll("path").forEach((path) => path.setAttribute("d", d));

      const reference = paths[0];
      if (!reference) {
        return;
      }
      const perimeter = reference.getTotalLength();
      if (perimeter <= 0) {
        return;
      }
      paths.forEach((path) => {
        const pixels = lengths.get(path) ?? 0;
        const units = Math.max(0.05, Math.min(100, (pixels / perimeter) * 100));
        path.style.strokeDasharray = `${units} ${100 - units}`;
        path.style.setProperty("--len", units.toFixed(4));
      });
    };

    update();
    const observer = new ResizeObserver(update);
    observer.observe(target);
    return () => observer.disconnect();
  }, [inset, measureRef]);

  return (
    <svg
      ref={svgRef}
      className={`perimeter-light ${className}`}
      aria-hidden="true"
      focusable="false"
      data-testid={testId}
    >
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
          {staticGradient.map((stop) => (
            <stop key={`${stop.offset}-${stop.color}`} offset={stop.offset} stopColor={stop.color} />
          ))}
        </linearGradient>
      </defs>
      <path className="perimeter-light__static" d="M 0 0" stroke={`url(#${gradientId})`} />
      {layers.map((layer) => (
        <path
          key={layer.className}
          className={`perimeter-light__moving ${layer.className}`}
          d="M 0 0"
          pathLength={100}
          data-layer={layer.length}
          style={{ "--dur": `${duration}s` } as CSSProperties}
        />
      ))}
    </svg>
  );
}

/** Clockwise rounded rectangle starting on the top edge, after the top-left corner. */
export function roundedRectPath(
  x: number,
  y: number,
  width: number,
  height: number,
  r: number
): string {
  const right = x + width;
  const bottom = y + height;
  return [
    `M ${x + r} ${y}`,
    `H ${right - r}`,
    `A ${r} ${r} 0 0 1 ${right} ${y + r}`,
    `V ${bottom - r}`,
    `A ${r} ${r} 0 0 1 ${right - r} ${bottom}`,
    `H ${x + r}`,
    `A ${r} ${r} 0 0 1 ${x} ${bottom - r}`,
    `V ${y + r}`,
    `A ${r} ${r} 0 0 1 ${x + r} ${y}`,
    "Z",
  ].join(" ");
}

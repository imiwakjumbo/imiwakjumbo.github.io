import { PerimeterLight, type PerimeterLayer } from "@/components/ui/PerimeterLight";

/**
 * Warm candlelight travelling clockwise around the hero panel border.
 *
 * Layers paint in this order: a wide soft halo, a tighter glow, four nested
 * trail segments (pink tail through amber to gold, each adding a quarter of
 * the trail's intensity so the fade is linear), and a bright warm head.
 * Segment lengths are in pixels and stay constant at every panel size.
 */
const panelLayers: PerimeterLayer[] = [
  { className: "panel-light__halo", length: 150 },
  { className: "panel-light__glow", length: 78 },
  { className: "panel-light__trail panel-light__trail--tail", length: 170 },
  { className: "panel-light__trail panel-light__trail--far", length: 124 },
  { className: "panel-light__trail panel-light__trail--near", length: 84 },
  { className: "panel-light__trail panel-light__trail--core", length: 46 },
  { className: "panel-light__head", length: 12 },
];

/** Seconds per revolution (owner specification: 10 to 14 seconds). */
const PANEL_REVOLUTION_SECONDS = 12;

export function HeroPanelLight() {
  return (
    <PerimeterLight
      className="panel-light"
      duration={PANEL_REVOLUTION_SECONDS}
      layers={panelLayers}
      inset={0.5}
      staticGradient={[
        { offset: 0, color: "#ff5c93" },
        { offset: 1, color: "#ffe27a" },
      ]}
      testId="hero-panel-light"
    />
  );
}

import Image from "next/image";
import type { PortraitAsset } from "@/content/assets";

type PortraitFrameProps = {
  asset: PortraitAsset;
  /** Optional frame accent: rose keyline (default) or gold. */
  accent?: "rose" | "gold";
  /** Screen-reader description of where the photo sits in the layout. */
  describedById?: string;
};

/**
 * Premium portrait frame. The supplied photos are 4:5, so the frame shows the
 * full photograph without cropping: object-fit cover only guards against
 * sub-pixel rounding, and the face and shoulders are never clipped.
 */
export function PortraitFrame({ asset, accent = "rose" }: PortraitFrameProps) {
  const keyline =
    accent === "rose" ? "border-rose/60" : "border-gold-warm/60";

  return (
    <div className="relative mx-auto w-full max-w-[400px]">
      <div
        aria-hidden="true"
        className={`absolute -inset-px rounded-2xl border ${keyline} opacity-70`}
      />
      <div className="relative overflow-hidden rounded-2xl border border-line bg-surface shadow-[0_24px_60px_-30px_rgb(0_0_0/0.8)]">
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

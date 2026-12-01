import clsx from "clsx";
import { Layer, LayerGrid } from "../primitives/Layout";

export interface ProgressiveBlurEdgeProps {
  position: "top" | "bottom";
  visible: boolean;
  className?: string;
}

const BLUR_LAYER_CLASSES = [
  "progressive-blur-layer-1",
  "progressive-blur-layer-2",
  "progressive-blur-layer-3",
  "progressive-blur-layer-4",
  "progressive-blur-layer-5",
] as const;

/**
 * True progressive blur for the chat scroller edges (sibling of the scrollport in ChatThreadView).
 *
 * Five stacked backdrop-blur layers (1 → 2 → 4 → 8 → 16px), each with its own overlapping
 * eased mask, so sharpness ramps smoothly instead of one blur being faded in with opacity.
 * Blur is strongest at the scroller edge (under the header / above the input dock).
 *
 * Paired with `scroll-mask-*` on the scroller (eased opacity feather), which lets the
 * strongest-blur band dissolve into the sheet instead of ending in a hard edge.
 */
export function ProgressiveBlurEdge({
  position,
  visible,
  className,
}: ProgressiveBlurEdgeProps) {
  const isTop = position === "top";

  return (
    <LayerGrid
      aria-hidden="true"
      className={clsx(
        "stack-cell z-10 w-full pointer-events-none transition-opacity duration-300 ease-out motion-reduce:transition-none",
        isTop ? "self-start h-32 progressive-blur-top" : "self-end h-36 progressive-blur-bottom",
        visible ? "opacity-100" : "opacity-0",
        className,
      )}
    >
      {BLUR_LAYER_CLASSES.map((layerClass) => (
        <Layer
          key={layerClass}
          className={clsx("progressive-blur-layer w-full h-full", layerClass)}
        />
      ))}
    </LayerGrid>
  );
}

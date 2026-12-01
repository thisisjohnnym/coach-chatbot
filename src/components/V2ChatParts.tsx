import clsx from "clsx";
import { motion } from "motion/react";
import { BAG_MATCH_META, type BagProduct } from "../data/catalog";
import {
  blurScaleVariants,
  staggerCardsVariants,
} from "../motion/presets";
import { Box, Cluster, LayerGrid, Stack } from "../primitives/Layout";

/** v2: small "why it matches" pill that sits above a recommendation card. */
export function MatchTagPill({ label }: { label: string }) {
  return (
    <span className="inline-flex items-center h-20 px-8 rounded-pill bg-surface text-ink text-micro font-medium tracking-xs whitespace-nowrap shadow-bubble">
      {label}
    </span>
  );
}

/** v2: colorway dots + "+N". Dot fills are catalog data, so they use a logged inline style. */
export function ColorSwatches({
  swatches,
  moreColors = 0,
}: {
  swatches: string[];
  moreColors?: number;
}) {
  return (
    <Cluster className="gap-4 items-center" aria-hidden="true">
      {swatches.map((hex) => (
        <span
          key={hex}
          className="size-10 rounded-pill border border-border-subtle shrink-0"
          // design-system-escape: swatch fill is per-product catalog data, not a design token
          style={{ backgroundColor: hex }}
        />
      ))}
      {moreColors > 0 && (
        <span className="text-micro text-ink-muted tabular-nums">
          +{moreColors}
        </span>
      )}
    </Cluster>
  );
}

/** v2: match tag above, name may wrap to 2 lines, swatches under the price. Same 132px card width as v1. */
export function V2BagCard({
  bag,
  onInspect,
}: {
  bag: BagProduct;
  onInspect?: (bag: BagProduct) => void;
}) {
  const meta = BAG_MATCH_META[bag.id];

  return (
    <motion.div
      variants={blurScaleVariants}
      className="w-132 shrink-0 flex flex-col gap-6 items-start"
    >
      <MatchTagPill label={meta?.matchTag ?? bag.specs.style} />
      <button
        type="button"
        onClick={() => onInspect?.(bag)}
        className="w-full bg-surface rounded-card overflow-hidden flex flex-col text-left press-scale motion-reduce:transition-none shadow-bubble"
      >
        <LayerGrid className="w-full h-176 bg-surface-muted overflow-hidden">
          <img
            src={bag.image}
            alt={bag.name}
            className="stack-cell w-full h-176 object-cover"
          />
        </LayerGrid>
        <img
          src="/assets/figma/card-slider-bar.svg"
          alt=""
          className="w-full h-2 object-cover"
        />
        <Stack className="p-10 gap-4 bg-surface w-full">
          <p className="text-caption text-ink line-clamp-2 min-h-30 text-pretty m-0">
            {bag.name}
          </p>
          <p className="text-caption text-ink tabular-nums m-0">
            {bag.priceFormatted}
          </p>
          {meta && meta.swatches.length > 0 && (
            <ColorSwatches
              swatches={meta.swatches}
              moreColors={meta.moreColors}
            />
          )}
        </Stack>
      </button>
    </motion.div>
  );
}

/** v2: "Best next steps" — horizontally scrollable compact pill chips. Same data + handler as the v1 option tiles. */
export function V2FollowUpPills({
  options,
  selectedOptions,
  onSelect,
}: {
  options: string[];
  selectedOptions: string[];
  onSelect: (option: string) => void;
}) {
  return (
    <Box className="w-full flex flex-col gap-6 pt-2 min-w-0">
      <span className="text-micro text-ink-sheet-muted">Best next steps</span>
      <motion.div
        variants={staggerCardsVariants}
        className="flex flex-row gap-6 w-full min-w-0 overflow-x-auto no-scrollbar py-2"
      >
        {options.map((opt) => {
          const isSelected = selectedOptions.includes(opt);
          return (
            <motion.button
              key={opt}
              type="button"
              variants={blurScaleVariants}
              aria-pressed={isSelected}
              onClick={() => onSelect(opt)}
              className={clsx(
                "shrink-0 h-32 pl-8 pr-10 rounded-pill border border-border-glass flex flex-row items-center gap-5 text-caption tracking-xs whitespace-nowrap press-scale motion-reduce:transition-none",
                isSelected
                  ? "bg-surface-user text-ink-user"
                  : "bg-surface-tile text-ink-sheet hover:bg-surface-tile-hover",
              )}
            >
              <img
                src="/assets/figma/icon-ai-white.svg"
                alt=""
                width={14}
                height={14}
                className={clsx(
                  "w-14 h-14 shrink-0 motion-reduce:transition-none",
                  isSelected ? "icon-user-fg" : "icon-sheet-fg",
                )}
              />
              <span>{opt}</span>
            </motion.button>
          );
        })}
      </motion.div>
    </Box>
  );
}

import clsx from "clsx";
import { motion } from "motion/react";
import { BAG_MATCH_META, type BagProduct } from "../data/catalog";
import { IS_V2 } from "../lib/v2";
import {
  blurScaleVariants,
  EASE_PREMIUM,
  staggerCardsVariants,
} from "../motion/presets";
import { Box, Cluster, LayerGrid, Stack } from "../primitives/Layout";

/** Coach AI text bubble corners. v2 mirrors the user bubble: sharp corner on the speaker's side (top-left). */
export const ASSISTANT_BUBBLE_SHAPE = IS_V2
  ? "rounded-tl-sharp rounded-tr-bubble rounded-br-bubble rounded-bl-bubble"
  : "rounded-bubble";

/** User bubble fill. v2 uses quiet glass so it reads apart from the white Coach AI bubbles and product cards. */
export const USER_BUBBLE_SURFACE = IS_V2
  ? "bg-surface-glass text-ink-sheet border border-border-glass-soft"
  : "bg-surface-user text-ink-user shadow-bubble";

/** Body text inside user and Coach AI bubbles. v2 reads at 14px. */
export const BUBBLE_TEXT = IS_V2 ? "text-body" : "text-caption";

/** Speaker label above a Coach AI turn. v2 adds the Coach mark and a 12px Medium label. */
export function AssistantLabel({
  label = "Coach AI",
  muted = false,
}: {
  label?: string;
  muted?: boolean;
}) {
  if (!IS_V2) {
    return (
      <span className={clsx("text-micro", muted ? "text-ink-sheet-muted" : "text-ink-sheet")}>
        {label}
      </span>
    );
  }
  return (
    <Cluster className={clsx("gap-5", muted && "opacity-60")}>
      <img
        src="/assets/figma/icon-ai-white.svg"
        alt=""
        width={14}
        height={14}
        className="w-14 h-14 shrink-0 icon-sheet-fg motion-reduce:transition-none"
      />
      <span className="text-caption font-medium text-ink-sheet tracking-xs">{label}</span>
    </Cluster>
  );
}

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

/**
 * Shared-element id: a follow-up pill and the user bubble it turns into carry the same id,
 * so the pill morphs into the bubble. `sourceKey` is the choice group key (`${turnId}:options`).
 */
export function followUpMorphId(sourceKey: string, text: string): string {
  return `follow-up:${sourceKey}:${text}`;
}

export const FOLLOW_UP_MORPH_TRANSITION = {
  layout: { duration: 0.5, ease: EASE_PREMIUM },
} as const;

/**
 * v2: props that make a user bubble the landing spot of a follow-up pill morph.
 * Returns undefined for bubbles that did not come from a "Best next steps" pill (and always in v1).
 */
export function followUpBubbleMorph(turn: {
  anchorChoiceGroupKey?: string;
  userPrompt: string;
}) {
  if (!IS_V2 || !turn.anchorChoiceGroupKey?.endsWith(":options")) {
    return undefined;
  }
  return {
    layoutId: followUpMorphId(turn.anchorChoiceGroupKey, turn.userPrompt),
    transition: FOLLOW_UP_MORPH_TRANSITION,
  };
}

/**
 * v2: "Best next steps" — stacked pills, all visible at once. Same data + handler as the v1 option tiles.
 * A picked pill leaves the list once its user bubble exists (`consumedOptions`) and morphs into that bubble.
 */
export function V2FollowUpPills({
  sourceKey,
  options,
  selectedOptions,
  consumedOptions,
  onSelect,
}: {
  sourceKey: string;
  options: string[];
  selectedOptions: string[];
  consumedOptions: string[];
  onSelect: (option: string) => void;
}) {
  return (
    <Box className="w-full flex flex-col gap-6 pt-2 min-w-0">
      <span className="text-micro text-ink-sheet-muted">Best next steps</span>
      <motion.div
        variants={staggerCardsVariants}
        className="flex flex-col items-start gap-6 w-full min-w-0 py-2"
      >
        {options
          .filter((opt) => !consumedOptions.includes(opt))
          .map((opt) => {
          const isSelected = selectedOptions.includes(opt);
          return (
            <motion.button
              key={opt}
              layoutId={followUpMorphId(sourceKey, opt)}
              transition={FOLLOW_UP_MORPH_TRANSITION}
              type="button"
              variants={blurScaleVariants}
              aria-pressed={isSelected}
              onClick={() => onSelect(opt)}
              className={clsx(
                "max-w-full min-h-32 py-6 pl-8 pr-10 rounded-pill border border-border-glass flex flex-row items-center gap-5 text-caption tracking-xs text-left press-scale motion-reduce:transition-none",
                isSelected
                  ? "bg-surface-glass text-ink-sheet"
                  : "bg-surface-tile text-ink-sheet hover:bg-surface-tile-hover",
              )}
            >
              <img
                src="/assets/figma/icon-ai-white.svg"
                alt=""
                width={14}
                height={14}
                className="w-14 h-14 shrink-0 icon-sheet-fg motion-reduce:transition-none"
              />
              <span>{opt}</span>
            </motion.button>
          );
        })}
      </motion.div>
    </Box>
  );
}

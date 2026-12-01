import clsx from "clsx";
import { useEffect, useRef, useState, type CSSProperties } from "react";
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

/** Drop shadow on Coach AI message bubbles. v2 sits flat. */
export const ASSISTANT_BUBBLE_SHADOW = IS_V2 ? "" : "shadow-bubble";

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

/** v2: choice groups that use "Best next steps" pills. Chat options, compare confirm, compare follow-up. */
const V2_PILL_GROUP_SUFFIX = /:(options|confirm|followup)$/;

/**
 * v2: props that make a user bubble the landing spot of a follow-up pill morph.
 * Returns undefined for bubbles that did not come from a "Best next steps" pill (and always in v1).
 */
export function followUpBubbleMorph(turn: {
  anchorChoiceGroupKey?: string;
  userPrompt: string;
}) {
  const groupKey = turn.anchorChoiceGroupKey;
  if (!IS_V2 || !groupKey || !V2_PILL_GROUP_SUFFIX.test(groupKey)) {
    return undefined;
  }
  return {
    layoutId: followUpMorphId(groupKey, turn.userPrompt),
    transition: FOLLOW_UP_MORPH_TRANSITION,
  };
}

/**
 * v2: prompts already sent from a choice group. A picked pill leaves the list once its user bubble exists,
 * so the pill can morph into that bubble.
 */
export function consumedChoiceOptions(
  turns: Array<{
    showUserBubble: boolean;
    anchorChoiceGroupKey?: string;
    userPrompt: string;
  }>,
  sourceKey: string,
): string[] {
  return turns
    .filter((t) => t.showUserBubble && t.anchorChoiceGroupKey === sourceKey)
    .map((t) => t.userPrompt);
}

/**
 * v2: "Best next steps" — stacked pills, all visible at once. Same data + handler as the v1 option tiles.
 * A picked pill leaves the list once its user bubble exists (`consumedOptions`) and morphs into that bubble.
 */
/**
 * v2 pill light sweep: one continuous diagonal band from the top-left corner of the first pill
 * to the bottom-right corner of the last pill. It plays once, when the group comes into view.
 * The CSS timing (1.8s travel, 0.5s lead) lives in `.pill-light-sweep` in index.css.
 */
const SWEEP_IN_VIEW_THRESHOLD = 0.6;

/**
 * Per-pill band positions for one continuous sweep. A pill's own band is measured in its own
 * corner-to-corner percent (0% top-left, 100% bottom-right). Every pill shares the same
 * group-level diagonal line, so the band lines up across the gap between pills.
 */
function buildPillSweepVars(list: HTMLElement): Record<string, CSSProperties> {
  const pills = Array.from(list.children).filter(
    (el): el is HTMLElement => el instanceof HTMLElement,
  );
  const geo = pills.map((el) => ({
    key: el.dataset.sweepKey ?? "",
    // Diagonal offset of the pill's top-left corner from the group's top-left corner (x + y).
    origin: el.offsetLeft - list.offsetLeft + (el.offsetTop - list.offsetTop),
    // Corner-to-corner span of the pill (width + height), the unit for its percent positions.
    span: el.offsetWidth + el.offsetHeight,
  }));
  if (geo.length === 0) return {};

  const first = geo[0];
  const last = geo[geo.length - 1];
  // Start and end one band-width outside the corners, so the band enters and leaves fully off the pills.
  const band = 0.1 * first.span;
  const start = first.origin - band;
  const end = last.origin + last.span + band;

  const vars: Record<string, CSSProperties> = {};
  for (const g of geo) {
    const from = ((start - g.origin) / g.span) * 100;
    const to = ((end - g.origin) / g.span) * 100;
    // design-system-escape: per-pill band positions are runtime layout geometry, not design tokens
    vars[g.key] = {
      "--pill-sweep-from": `${from}%`,
      "--pill-sweep-to": `${to}%`,
    } as CSSProperties;
  }
  return vars;
}

export function V2FollowUpPills({
  sourceKey,
  options,
  selectedOptions,
  consumedOptions,
  onSelect,
  playSweep = true,
}: {
  sourceKey: string;
  options: string[];
  selectedOptions: string[];
  consumedOptions: string[];
  onSelect: (option: string) => void;
  /** Play the one-time light sweep. Pass false when the group was already seen, like the entrance. */
  playSweep?: boolean;
}) {
  // Read once on mount: a re-render or reopening the sheet must not restart the hint.
  const [sweepOnMount] = useState(playSweep);
  // Null until the group comes into view. Then it holds each pill's band position, and the sweep runs once.
  const [sweepVars, setSweepVars] = useState<Record<string, CSSProperties> | null>(
    null,
  );
  const listRef = useRef<HTMLDivElement>(null);
  const visible = options.filter((opt) => !consumedOptions.includes(opt));

  useEffect(() => {
    const list = listRef.current;
    if (!sweepOnMount || !list) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        observer.disconnect();
        setSweepVars(buildPillSweepVars(list));
      },
      { threshold: SWEEP_IN_VIEW_THRESHOLD },
    );
    observer.observe(list);
    return () => observer.disconnect();
  }, [sweepOnMount]);

  return (
    <Box className="w-full flex flex-col gap-6 pt-2 min-w-0">
      <span className="text-micro text-ink-sheet-muted">Best next steps</span>
      <motion.div
        ref={listRef}
        variants={staggerCardsVariants}
        className="flex flex-col items-start gap-10 w-full min-w-0 py-2"
      >
        {visible.map((opt) => {
          const isSelected = selectedOptions.includes(opt);
          return (
            <motion.button
              key={opt}
              data-sweep-key={opt}
              layoutId={followUpMorphId(sourceKey, opt)}
              transition={FOLLOW_UP_MORPH_TRANSITION}
              type="button"
              variants={blurScaleVariants}
              aria-pressed={isSelected}
              onClick={() => onSelect(opt)}
              className={clsx(
                "max-w-full min-h-44 py-10 pl-14 pr-18 rounded-pill border border-border-glass flex flex-row items-center gap-8 text-caption tracking-xs text-left press-scale motion-reduce:transition-none",
                sweepVars && "pill-light-sweep",
                isSelected
                  ? "bg-surface-glass text-ink-sheet"
                  : "bg-surface-tile text-ink-sheet hover:bg-surface-tile-hover",
              )}
              // design-system-escape: per-pill sweep band positions are set from measured layout (see buildPillSweepVars)
              style={sweepVars?.[opt]}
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

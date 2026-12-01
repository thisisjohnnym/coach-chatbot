import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import clsx from "clsx";
import { motion } from "motion/react";
import {
  BAG_CATALOG,
  DEFAULT_RECENT_COMPARE_BAGS,
  type BagProduct,
} from "../data/catalog";
import {
  TRANSITION_PICKER_CLOSE,
  TRANSITION_PICKER_OPEN,
  TRANSITION_PICKER_SCRIM_OPEN,
  pickerCardVariants,
  pickerGridVariants,
} from "../motion/presets";
import { Box, Cluster, Layer, LayerGrid, Stack } from "../primitives/Layout";
import type { ProductPickerModalProps } from "./ProductPickerModal";

/**
 * v2 "AI-filtered picker sheet" (audit row 5, variant A).
 * Photo grid + filter chips + sticky Compare CTA. Selecting a card only stages the pick;
 * the CTA applies it through the same `onPickBag` flow as v1.
 */

type PickerFilter = "all" | "recent" | "ai" | "under400";

const UNDER_PRICE = 400;
const AI_TOP_PICK_COUNT = 4;
const FOCUSABLE_SELECTOR =
  "button:not([disabled]), [href], input:not([disabled]), [tabindex]:not([tabindex='-1'])";

/** Deterministic 82-97 score from catalog data (anchor = the bag already in the comparison). */
function getAiMatchScore(bag: BagProduct, anchor?: BagProduct): number {
  let score = 80;
  if (bag.category === "top") score += 4;
  if (bag.category === "foryou") score += 3;
  if (anchor) {
    if (Math.abs(bag.price - anchor.price) <= 100) score += 4;
    if (bag.specs.size.split(" ")[0] === anchor.specs.size.split(" ")[0]) score += 3;
    if (bag.specs.carry.split(" ")[0] === anchor.specs.carry.split(" ")[0]) score += 2;
  }
  // Stable tiebreaker so equal bags never reorder between renders
  const idHash = [...bag.id].reduce((sum, char) => sum + char.charCodeAt(0), 0);
  score += idHash % 3;
  return Math.min(97, Math.max(82, score));
}

export function ProductPickerSheetV2({
  slot = "A",
  excludeBagId,
  recentBags = DEFAULT_RECENT_COMPARE_BAGS,
  onPickBag,
  onClose,
}: ProductPickerModalProps) {
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const [filter, setFilter] = useState<PickerFilter>("all");
  const [pendingId, setPendingId] = useState<string | null>(null);

  const lockedBag = useMemo(
    () => BAG_CATALOG.find((bag) => bag.id === excludeBagId),
    [excludeBagId],
  );
  const pendingBag = useMemo(
    () => BAG_CATALOG.find((bag) => bag.id === pendingId),
    [pendingId],
  );
  const recentIds = useMemo(
    () => new Set(recentBags.map((bag) => bag.id)),
    [recentBags],
  );

  const orderedBags = useMemo(() => {
    const recentFirst = [...recentBags].reverse();
    const rank = (bag: BagProduct) => {
      if (bag.id === excludeBagId) return 0;
      const recentIdx = recentFirst.findIndex((r) => r.id === bag.id);
      return recentIdx === -1 ? 100 : 1 + recentIdx;
    };
    return [...BAG_CATALOG].sort((a, b) => rank(a) - rank(b));
  }, [excludeBagId, recentBags]);

  const scoreById = useMemo(() => {
    const anchor = lockedBag ?? recentBags[0];
    return new Map(
      BAG_CATALOG.map((bag) => [bag.id, getAiMatchScore(bag, anchor)] as const),
    );
  }, [lockedBag, recentBags]);

  const aiRanked = useMemo(
    () =>
      orderedBags
        .filter((bag) => bag.id !== excludeBagId)
        .sort((a, b) => (scoreById.get(b.id) ?? 0) - (scoreById.get(a.id) ?? 0)),
    [excludeBagId, orderedBags, scoreById],
  );
  const bestMatchId = aiRanked[0]?.id;

  const visibleBags = useMemo(() => {
    switch (filter) {
      case "recent":
        return orderedBags.filter((bag) => recentIds.has(bag.id));
      case "ai":
        return aiRanked.slice(0, AI_TOP_PICK_COUNT);
      case "under400":
        return orderedBags.filter((bag) => bag.price < UNDER_PRICE);
      default:
        return orderedBags;
    }
  }, [aiRanked, filter, orderedBags, recentIds]);

  const filters: Array<{ id: PickerFilter; label: string }> = [
    { id: "all", label: `All (${orderedBags.length})` },
    { id: "recent", label: "Recently viewed" },
    { id: "ai", label: "AI top picks" },
    { id: "under400", label: `Under $${UNDER_PRICE}` },
  ];

  const selectedCount = (lockedBag ? 1 : 0) + (pendingBag ? 1 : 0);
  const canApply = Boolean(pendingBag);
  const [firstBag, secondBag] =
    slot === "A" ? [pendingBag, lockedBag] : [lockedBag, pendingBag];
  const ctaLabel = !lockedBag && pendingBag
    ? `Use ${pendingBag.shortName}`
    : `Compare ${firstBag?.shortName ?? "Select 1st bag"} + ${secondBag?.shortName ?? "Select 2nd bag"}`;

  const handleApply = useCallback(() => {
    if (pendingBag) onPickBag(pendingBag);
  }, [onPickBag, pendingBag]);

  // Focus trap + Escape (v2 only). Restores focus to the opener on unmount.
  useEffect(() => {
    const dialog = dialogRef.current;
    const opener = document.activeElement as HTMLElement | null;
    dialog?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key !== "Tab" || !dialog) return;
      const focusable = Array.from(
        dialog.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR),
      );
      if (focusable.length === 0) {
        event.preventDefault();
        return;
      }
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;
      if (!dialog.contains(active)) {
        event.preventDefault();
        first.focus();
      } else if (event.shiftKey && (active === first || active === dialog)) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      opener?.focus?.();
    };
  }, [onClose]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1, transition: TRANSITION_PICKER_SCRIM_OPEN }}
      exit={{ opacity: 0, pointerEvents: "none", transition: TRANSITION_PICKER_CLOSE }}
      onClick={onClose}
      className="stack-cell w-full h-full min-h-0 bg-surface-modal-scrim backdrop-blur-subtle px-16 pt-16 pb-safe-modal flex items-center justify-center overflow-hidden"
    >
      <motion.div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="product-picker-title"
        tabIndex={-1}
        initial={{ opacity: 0, scale: 0.96, filter: "blur(4px)", y: 8 }}
        animate={{
          opacity: 1,
          scale: 1,
          filter: "blur(0px)",
          y: 0,
          transition: TRANSITION_PICKER_OPEN,
        }}
        exit={{
          opacity: 0,
          scale: 0.97,
          filter: "blur(3px)",
          y: 6,
          transition: TRANSITION_PICKER_CLOSE,
        }}
        onClick={(event) => event.stopPropagation()}
        className="w-full max-w-390 max-h-modal min-w-0 min-h-0 bg-surface rounded-tile overflow-hidden flex flex-col shadow-fab outline-none"
      >
        <Cluster className="pt-14 pb-10 px-14 gap-8 justify-between bg-surface shrink-0 min-w-0">
          <h3
            id="product-picker-title"
            className="text-subhead text-ink tracking-tight-title font-normal text-balance m-0 min-w-0"
          >
            Select bags to compare ({selectedCount}/2)
          </h3>

          <button
            type="button"
            aria-label="Close product picker"
            onClick={onClose}
            className="w-40 h-40 -mr-2 shrink-0 rounded-pill flex items-center justify-center press-scale motion-reduce:transition-none hover:bg-surface-muted"
          >
            <img
              src="/assets/figma/icon-close-modal.svg"
              alt=""
              width={24}
              height={24}
              className="w-24 h-24"
            />
          </button>
        </Cluster>

        <Box
          role="group"
          aria-label="Filter bags"
          className="flex flex-row gap-6 px-14 pb-10 overflow-x-auto no-scrollbar shrink-0"
        >
          {filters.map((chip) => {
            const isActive = filter === chip.id;
            return (
              <button
                key={chip.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => setFilter(chip.id)}
                className={clsx(
                  "h-28 px-10 shrink-0 rounded-pill border text-caption tracking-xs whitespace-nowrap press-scale motion-reduce:transition-none",
                  isActive
                    ? "bg-ink text-ink-inverse border-border-strong"
                    : "bg-surface text-ink border-border-chip hover:bg-surface-muted",
                )}
              >
                {chip.label}
              </button>
            );
          })}
        </Box>

        <motion.div
          key={filter}
          variants={pickerGridVariants}
          initial="hidden"
          animate="visible"
          className="w-full flex-1 min-h-0 grid grid-cols-2 auto-rows-max gap-8 px-14 pt-2 pb-14 overflow-y-auto sheet-scrollbar"
        >
          {visibleBags.length === 0 ? (
            <p className="col-span-2 text-caption text-ink-muted text-center py-24 m-0">
              Nothing here yet.
            </p>
          ) : (
            visibleBags.map((bag) => {
              const isLocked = bag.id === excludeBagId;
              const isSelected = isLocked || bag.id === pendingId;
              const isRecent = recentIds.has(bag.id);
              const isBestMatch = bag.id === bestMatchId;
              return (
                <motion.button
                  key={bag.id}
                  type="button"
                  variants={pickerCardVariants}
                  disabled={isLocked}
                  aria-pressed={isSelected}
                  aria-label={`${bag.name}, ${bag.priceFormatted}${isLocked ? ", already in comparison" : ""}`}
                  onClick={() =>
                    setPendingId((current) => (current === bag.id ? null : bag.id))
                  }
                  className={clsx(
                    "min-w-0 bg-surface rounded-card overflow-hidden flex flex-col text-left border press-scale motion-reduce:transition-none",
                    isSelected
                      ? "border-border-strong ring-1 ring-border-strong"
                      : "border-border-subtle",
                    isLocked && "cursor-default",
                  )}
                >
                  <LayerGrid className="w-full aspect-picker-card bg-surface-muted overflow-hidden shrink-0 image-outline">
                    <img
                      src={bag.image}
                      alt=""
                      className="stack-cell w-full h-full object-cover"
                    />
                    <Layer className="self-start justify-self-start m-4 flex flex-col items-start gap-3 pointer-events-none">
                      {isSelected && (
                        <span className="px-6 py-2 rounded-pill bg-ink text-ink-inverse font-roman text-micro tracking-xs">
                          Picked ✓
                        </span>
                      )}
                      {isRecent && !isSelected && (
                        <span className="px-6 py-2 rounded-pill bg-surface/95 backdrop-blur-subtle text-ink border border-border-chip shadow-bubble font-roman text-micro tracking-xs">
                          Viewed
                        </span>
                      )}
                      {isBestMatch && !isSelected && (
                        <span className="px-6 py-2 rounded-pill bg-surface-recommend text-ink-inverse font-roman text-micro tracking-xs">
                          {scoreById.get(bag.id)}% AI match
                        </span>
                      )}
                    </Layer>
                  </LayerGrid>
                  <Stack className="pt-6 pb-8 px-8 gap-2 text-left w-full min-w-0 shrink-0">
                    <p className="text-caption text-ink truncate m-0">
                      {bag.shortName}
                    </p>
                    <p className="text-caption text-ink-muted tabular-nums m-0">
                      {bag.priceFormatted}
                    </p>
                  </Stack>
                </motion.button>
              );
            })
          )}
        </motion.div>

        <Box className="px-14 pt-10 pb-14 bg-surface border-t border-border-faint shrink-0">
          <button
            type="button"
            disabled={!canApply}
            onClick={handleApply}
            className={clsx(
              "w-full h-48 px-16 rounded-pill text-body font-medium tracking-xs truncate press-scale motion-reduce:transition-none",
              canApply
                ? "bg-ink text-ink-inverse"
                : "bg-surface-muted text-ink-muted cursor-not-allowed",
            )}
          >
            {ctaLabel}
          </button>
        </Box>
      </motion.div>
    </motion.div>
  );
}

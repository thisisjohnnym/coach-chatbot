import { useState } from "react";
import clsx from "clsx";
import { AnimatePresence, motion } from "motion/react";
import type { BagProduct } from "../data/catalog";
import {
  blurScaleVariants,
  compareSlotSwapVariants,
  contextualIconVariants,
  staggerCardsVariants,
} from "../motion/presets";
import { Box, Cluster, LayerGrid, Stack } from "../primitives/Layout";

/**
 * v2 compare results (audit row 3, variant A): "Diff toggle + shared rows + split verdict".
 * Rendered only when IS_V2; v1 keeps the original markup in CompareFlowView.
 */

export interface CompareResultsV2Props {
  turnId: string;
  slotA: BagProduct;
  slotB: BagProduct;
  feedback: "up" | "down" | null;
  bagIdsInCart: string[];
  followUpQuestion: string;
  onOpenPicker: (turnId: string, slot: "A" | "B") => void;
  onToggleBagItem?: (bag: BagProduct) => void;
  onViewBagDetails?: (bag: BagProduct) => void;
  onFeedback: (turnId: string, vote: "up" | "down") => void;
}

function formatMoney(amount: number): string {
  return `$${amount}`;
}

/** What one bag is best for, phrased against the other bag so the two lines read as a tradeoff. */
function describeWant(bag: BagProduct, other: BagProduct): string {
  const { specs } = bag;
  const lead =
    specs.style !== other.specs.style
      ? `a ${specs.style.toLowerCase()} style`
      : specs.color !== other.specs.color
        ? `the ${specs.color} colorway`
        : `${specs.carry.toLowerCase()} carry`;
  const size =
    specs.size !== other.specs.size ? ` in a ${specs.size.toLowerCase()} size` : "";
  const occasion = ` for ${specs.bestFor.toLowerCase().replace(" / ", " or ")}`;
  const priceGap = Math.abs(bag.price - other.price);
  const price =
    priceGap === 0
      ? ""
      : bag.price < other.price
        ? `, and save ${formatMoney(priceGap)}`
        : `; it’s ${formatMoney(priceGap)} more`;
  return `${lead}${size}${occasion}${price}`;
}

export function getCompareVerdict(a: BagProduct, b: BagProduct) {
  return {
    a: `Pick ${a.shortName} if you want ${describeWant(a, b)}.`,
    b: `Pick ${b.shortName} if you want ${describeWant(b, a)}.`,
  };
}

export function CompareResultsV2({
  turnId,
  slotA,
  slotB,
  feedback,
  bagIdsInCart,
  followUpQuestion,
  onOpenPicker,
  onToggleBagItem,
  onViewBagDetails,
  onFeedback,
}: CompareResultsV2Props) {
  const [diffOnly, setDiffOnly] = useState(false);

  const slots = [
    { slot: "A" as const, bag: slotA },
    { slot: "B" as const, bag: slotB },
  ];

  const specRows = [
    { label: "Price", valueA: slotA.priceFormatted, valueB: slotB.priceFormatted },
    { label: "Style", valueA: slotA.specs.style, valueB: slotB.specs.style },
    { label: "Size", valueA: slotA.specs.size, valueB: slotB.specs.size },
    { label: "Carry", valueA: slotA.specs.carry, valueB: slotB.specs.carry },
    { label: "Best for", valueA: slotA.specs.bestFor, valueB: slotB.specs.bestFor },
    { label: "Color", valueA: slotA.specs.color, valueB: slotB.specs.color },
  ];

  const verdict = getCompareVerdict(slotA, slotB);

  return (
    <>
      {/* 2. Side-by-side cards: body opens details, chip changes the bag */}
      <motion.div
        variants={staggerCardsVariants}
        className="flex flex-row gap-10 w-full"
      >
        {slots.map(({ slot, bag }) => (
          <motion.div
            key={slot}
            variants={blurScaleVariants}
            className="flex-1 min-w-0 stack-grid"
          >
            <AnimatePresence initial={false}>
              <motion.div
                key={bag.id}
                variants={compareSlotSwapVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                className="stack-cell w-full stack-grid"
              >
                <button
                  type="button"
                  aria-label={`View details for ${bag.name}`}
                  onClick={() => onViewBagDetails?.(bag)}
                  className="stack-cell w-full bg-surface rounded-slot overflow-hidden flex flex-col text-left press-scale motion-reduce:transition-none shadow-bubble"
                >
                  <LayerGrid className="w-full aspect-slot-card bg-surface-muted overflow-hidden shrink-0">
                    <img
                      src={bag.image}
                      alt=""
                      className="stack-cell w-full h-full object-cover"
                    />
                  </LayerGrid>
                  <Stack className="p-10 gap-4 bg-surface w-full min-w-0">
                    <p className="text-caption text-ink truncate m-0">{bag.name}</p>
                    <p className="text-caption text-ink tabular-nums m-0">
                      {bag.priceFormatted}
                    </p>
                  </Stack>
                </button>
                <button
                  type="button"
                  aria-label={`Change ${bag.name} in compare slot`}
                  onClick={() => onOpenPicker(turnId, slot)}
                  className="stack-cell self-start justify-self-end m-6 h-24 pl-6 pr-8 rounded-pill bg-surface/90 backdrop-blur-subtle border border-border-chip text-ink text-micro tracking-xs flex flex-row items-center gap-3 shadow-bubble press-scale motion-reduce:transition-none"
                >
                  <img
                    src="/assets/figma/icon-change-black.svg"
                    alt=""
                    width={16}
                    height={16}
                    className="w-16 h-16 max-w-none"
                  />
                  <span>Change</span>
                </button>
              </motion.div>
            </AnimatePresence>
          </motion.div>
        ))}
      </motion.div>

      {/* 3. Shared spec rows with a "Differences only" switch */}
      <motion.div
        variants={staggerCardsVariants}
        className="flex flex-col w-full text-ink-sheet"
      >
        <motion.div
          variants={blurScaleVariants}
          className="flex flex-row items-center justify-between gap-10 pb-8 border-b border-border-divider"
        >
          <span className="text-body text-ink-sheet">Spec breakdown</span>
          <button
            type="button"
            role="switch"
            aria-checked={diffOnly}
            onClick={() => setDiffOnly((current) => !current)}
            className="flex flex-row items-center gap-8 text-micro text-ink-sheet-muted tracking-xs press-scale motion-reduce:transition-none"
          >
            <span>Differences only</span>
            <LayerGrid
              className={clsx(
                "w-36 h-20 p-2 rounded-pill border items-center transition-toggle motion-reduce:transition-none",
                diffOnly
                  ? "bg-surface-user border-border-glass"
                  : "bg-surface-glass border-border-glass",
              )}
            >
              <span
                aria-hidden="true"
                className={clsx(
                  "stack-cell w-14 h-14 rounded-pill transition-toggle motion-reduce:transition-none",
                  diffOnly
                    ? "bg-ink-user translate-x-16"
                    : "bg-surface-user translate-x-0",
                )}
              />
            </LayerGrid>
          </button>
        </motion.div>

        {specRows.map((row) => {
          const hidden = diffOnly && row.valueA === row.valueB;
          return (
            <motion.div key={row.label} variants={blurScaleVariants}>
              <div
                inert={hidden}
                aria-hidden={hidden}
                className={clsx(
                  "disclosure-grid motion-reduce:transition-none",
                  hidden
                    ? "disclosure-closed duration-200"
                    : "disclosure-open duration-300",
                )}
              >
                <div className="min-h-0 overflow-hidden">
                  <Stack className="py-10 gap-4 border-b border-border-divider">
                    <span className="text-micro uppercase tracking-items text-ink-sheet-muted">
                      {row.label}
                    </span>
                    <Box className="flex flex-row gap-15 w-full">
                      <span className="flex-1 min-w-0 text-subhead text-ink-sheet tabular-nums">
                        {row.valueA}
                      </span>
                      <span className="flex-1 min-w-0 text-subhead text-ink-sheet tabular-nums">
                        {row.valueB}
                      </span>
                    </Box>
                  </Stack>
                </div>
              </div>
            </motion.div>
          );
        })}
      </motion.div>

      {/* 4. AI verdict + feedback, then the two add-to-bag buttons */}
      <motion.div
        variants={staggerCardsVariants}
        className="flex flex-col gap-10 w-full min-w-0"
      >
        <motion.div
          variants={blurScaleVariants}
          className="w-full bg-surface-recommend/15 border border-surface-recommend/50 rounded-bubble p-12 flex flex-col gap-8 text-ink-sheet"
        >
          <Cluster className="gap-6">
            <span
              aria-hidden="true"
              className="size-6 rounded-pill bg-surface-recommend shrink-0"
            />
            <span className="text-micro tracking-xs">
              AI verdict · Which fits you better?
            </span>
          </Cluster>
          <p className="text-caption tracking-xs text-pretty m-0">{verdict.a}</p>
          <p className="text-caption tracking-xs text-pretty m-0">{verdict.b}</p>
          <Cluster className="gap-5">
            <span className="text-micro text-ink-sheet-muted">
              How was my answer?
            </span>
            <Cluster>
              {(
                [
                  {
                    vote: "up" as const,
                    label: "Helpful comparison",
                    icon: "/assets/figma/icon-thumb-up.svg",
                  },
                  {
                    vote: "down" as const,
                    label: "Unhelpful comparison",
                    icon: "/assets/figma/icon-thumb-down.svg",
                  },
                ]
              ).map(({ vote, label, icon }) => (
                <button
                  key={vote}
                  type="button"
                  aria-label={label}
                  aria-pressed={feedback === vote}
                  onClick={() => onFeedback(turnId, vote)}
                  className={clsx(
                    "w-34 h-34 rounded-pill flex items-center justify-center press-scale motion-reduce:transition-none",
                    feedback === vote ? "bg-surface-active" : "hover:bg-surface-glass",
                  )}
                >
                  <img
                    src={icon}
                    alt=""
                    width={24}
                    height={24}
                    className="w-24 h-24 icon-sheet-fg"
                  />
                </button>
              ))}
            </Cluster>
          </Cluster>
        </motion.div>

        <motion.div
          variants={blurScaleVariants}
          className="flex flex-row gap-10 w-full"
        >
          {slots.map(({ slot, bag }) => {
            const isInBag = bagIdsInCart.includes(bag.id);
            return (
              <button
                key={slot}
                type="button"
                aria-pressed={isInBag}
                aria-label={
                  isInBag
                    ? `Remove ${bag.shortName} from bag`
                    : `Add ${bag.shortName} to bag`
                }
                onClick={() => onToggleBagItem?.(bag)}
                className={clsx(
                  "flex-1 min-w-0 h-40 px-10 rounded-pill border flex flex-row items-center justify-center gap-6 text-caption font-medium tracking-xs shadow-bubble press-scale motion-reduce:transition-none",
                  isInBag
                    ? "bg-ink text-ink-inverse border-border-glass"
                    : "bg-surface text-ink border-surface",
                )}
              >
                <LayerGrid className="w-15 h-15 place-items-center shrink-0">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.img
                      key={isInBag ? "added-check" : "bag-icon"}
                      variants={contextualIconVariants}
                      initial="hidden"
                      animate="visible"
                      exit="exit"
                      src={
                        isInBag
                          ? "/assets/figma/icon-check-white.svg"
                          : "/assets/figma/icon-bag-black.svg"
                      }
                      alt=""
                      width={15}
                      height={15}
                      className="stack-cell w-15 h-15"
                    />
                  </AnimatePresence>
                </LayerGrid>
                <span className="truncate">
                  {isInBag ? "Added" : `Add ${bag.shortName}`}
                </span>
              </button>
            );
          })}
        </motion.div>

        <motion.div variants={blurScaleVariants} className="w-full">
          <Box className="w-296 max-w-full bg-surface p-10 rounded-bubble shadow-bubble text-caption text-ink tracking-xs text-pretty">
            {followUpQuestion}
          </Box>
        </motion.div>
      </motion.div>
    </>
  );
}

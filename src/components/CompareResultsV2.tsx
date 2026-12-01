import clsx from "clsx";
import { AnimatePresence, motion } from "motion/react";
import { BAG_HARDWARE_DETAIL, type BagProduct } from "../data/catalog";
import {
  blurScaleVariants,
  compareSlotSwapVariants,
  contextualIconVariants,
  staggerCardsVariants,
} from "../motion/presets";
import { Box, Cluster, LayerGrid, Stack } from "../primitives/Layout";
import { ASSISTANT_BUBBLE_SHAPE, BUBBLE_TEXT } from "./V2ChatParts";

/**
 * v2 compare results (audit row 3, variant A, as edited in Figma 2371:14801): shared spec rows + neutral split verdict.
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
  const slots = [
    { slot: "A" as const, bag: slotA },
    { slot: "B" as const, bag: slotB },
  ];

  const priceGap = slotB.price - slotA.price;
  const withGap = (bag: BagProduct, gap: number) =>
    gap > 0 ? `${bag.priceFormatted} (+${formatMoney(gap)})` : bag.priceFormatted;
  const specRows = [
    {
      label: "Price",
      valueA: withGap(slotA, -priceGap),
      valueB: withGap(slotB, priceGap),
    },
    {
      label: "Silhouette & carry",
      valueA: `${slotA.specs.style} · ${slotA.specs.carry}`,
      valueB: `${slotB.specs.style} · ${slotB.specs.carry}`,
    },
    {
      label: "Hardware & detail",
      valueA: BAG_HARDWARE_DETAIL[slotA.id] ?? slotA.specs.color,
      valueB: BAG_HARDWARE_DETAIL[slotB.id] ?? slotB.specs.color,
    },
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
                  className="stack-cell w-full bg-surface rounded-card overflow-hidden flex flex-col text-left press-scale motion-reduce:transition-none shadow-bubble"
                >
                  <LayerGrid className="w-full h-100 bg-surface-photo overflow-hidden shrink-0">
                    <img
                      src={bag.image}
                      alt=""
                      className="stack-cell w-full h-full object-contain"
                    />
                  </LayerGrid>
                  <Stack className="px-10 pt-8 pb-9 gap-2 bg-surface w-full min-w-0">
                    <p className="text-caption font-medium text-ink truncate m-0">{bag.name}</p>
                    <p className="text-caption text-ink tabular-nums m-0">
                      {bag.priceFormatted}
                    </p>
                  </Stack>
                </button>
                <button
                  type="button"
                  aria-label={`Change ${bag.name} in compare slot`}
                  onClick={() => onOpenPicker(turnId, slot)}
                  className="stack-cell self-start justify-self-end m-8 py-5 pl-8 pr-10 rounded-pill bg-surface text-ink text-micro font-medium tracking-xs flex flex-row items-center gap-4 press-scale motion-reduce:transition-none"
                >
                  <img
                    src="/assets/figma/icon-change-black.svg"
                    alt=""
                    width={12}
                    height={12}
                    className="w-12 h-12 max-w-none"
                  />
                  <span>Change</span>
                </button>
              </motion.div>
            </AnimatePresence>
          </motion.div>
        ))}
      </motion.div>

      {/* 3. Shared spec rows: one label per row, both values beneath */}
      <motion.div
        variants={staggerCardsVariants}
        className="flex flex-col w-full text-ink-sheet"
      >
        {specRows.map((row) => (
          <motion.div
            key={row.label}
            variants={blurScaleVariants}
            className="flex flex-col gap-6 pt-8 pb-10 border-b border-border-divider/50"
          >
            <span className="text-micro font-medium uppercase tracking-items text-ink-sheet-muted">
              {row.label}
            </span>
            <Box className="flex flex-row gap-14 w-full">
              <span className="flex-1 min-w-0 text-caption text-ink-sheet">
                {row.valueA}
              </span>
              <span className="flex-1 min-w-0 text-caption text-ink-sheet">
                {row.valueB}
              </span>
            </Box>
          </motion.div>
        ))}
      </motion.div>

      {/* 4. AI verdict + feedback, then the two add-to-bag buttons */}
      <motion.div
        variants={staggerCardsVariants}
        className="flex flex-col gap-10 w-full min-w-0"
      >
        <motion.div
          variants={blurScaleVariants}
          className="w-full bg-surface-glass border border-border-glass-soft/30 rounded-bubble p-12 flex flex-col gap-6 text-ink-sheet"
        >
          <span className="text-caption font-medium tracking-xs">
            AI Verdict · Which fits you better?
          </span>
          <p className="text-micro tracking-xs text-pretty m-0">• {verdict.a}</p>
          <p className="text-micro tracking-xs text-pretty m-0">• {verdict.b}</p>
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
                  "flex-1 min-w-0 h-40 px-10 rounded-pill border flex flex-row items-center justify-center gap-6 text-caption tracking-xs shadow-bubble press-scale motion-reduce:transition-none",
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
          <Box className={clsx("w-296 max-w-full bg-surface p-10 shadow-bubble text-ink tracking-xs text-pretty", ASSISTANT_BUBBLE_SHAPE, BUBBLE_TEXT)}>
            {followUpQuestion}
          </Box>
        </motion.div>
      </motion.div>
    </>
  );
}

import { useEffect, useRef, type RefObject } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  DEFAULT_ENTRY_POINT,
  DEFAULT_RECENT_COMPARE_BAGS,
  DEFAULT_DEMO_USE_CASE,
  DEMO_USE_CASES,
  PLP_COMPARE_ROWS,
  PLP_ROWS,
  type BagProduct,
  type ContentSpotMode,
  type DemoUseCase,
  type EntryPoint,
} from "../data/catalog";
import { contextualIconVariants } from "../motion/presets";
import { Box, Cluster, LayerGrid, Stack } from "../primitives/Layout";
import { ContentSpotAd } from "./ContentSpotAd";
import {
  ContentSpotStories,
  type StoriesSpotAction,
} from "./ContentSpotStories";
import { PromptRail } from "./PromptRail";

export interface PlpListingProps {
  scrollRef: RefObject<HTMLDivElement | null>;
  entryPoint?: EntryPoint;
  useCase?: DemoUseCase;
  contentSpotMode: ContentSpotMode;
  contentSpotDismissed: boolean;
  storiesVariant?: boolean;
  storiesPaused?: boolean;
  bagCount?: number;
  recentComparePair?: [BagProduct, BagProduct];
  onOpenAssistant: (mode: ContentSpotMode, prompt?: string) => void;
  onTriggerStoriesAction?: (action: StoriesSpotAction) => void;
  onDismissContentSpot: () => void;
  onSelectBagFromGrid?: (bag: BagProduct) => void;
  onSelectRailPrompt?: (prompt: string) => void;
  onAskCoachAi?: () => void;
  onPastFourRowsChange?: (past: boolean) => void;
}

interface ProductTileProps {
  bag: BagProduct;
  showViewedBadge?: boolean;
  onSelect?: (bag: BagProduct) => void;
}

function ProductTile({
  bag,
  showViewedBadge = false,
  onSelect,
}: ProductTileProps) {
  return (
    <Stack
      as="article"
      onClick={onSelect ? () => onSelect(bag) : undefined}
      className="flex-1 min-w-0 bg-paper cursor-pointer"
    >
      <LayerGrid className="w-full aspect-plp-card bg-well overflow-hidden">
        <img
          src={bag.image}
          alt={bag.name}
          className="stack-cell w-full h-full object-cover"
        />
        <AnimatePresence initial={false}>
          {showViewedBadge && (
            <motion.span
              key="viewed-badge"
              variants={contextualIconVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="stack-cell self-start justify-self-start m-8 px-8 py-3 rounded-full bg-paper/90 backdrop-blur-subtle text-ink text-micro tracking-xs shadow-bubble pointer-events-none"
            >
              Viewed
            </motion.span>
          )}
        </AnimatePresence>
      </LayerGrid>

      <img
        src="/assets/figma/card-slider-bar.svg"
        alt=""
        className="w-full h-2 object-cover pointer-events-none"
      />

      <Stack className="p-12 gap-12 bg-paper">
        <LayerGrid className="w-full overflow-hidden">
          <p className="stack-cell min-w-0 text-caption font-medium text-ink-soft truncate pr-24">
            {bag.name}
          </p>
          <Box className="stack-cell justify-self-end w-30 h-20 name-fade-right pointer-events-none" />
        </LayerGrid>

        <img
          src="/assets/figma/card-swatch.svg"
          alt=""
          width={16}
          height={20}
          className="w-16 h-20"
        />

        <p className="text-caption text-ink tabular-nums">{bag.priceFormatted}</p>
      </Stack>
    </Stack>
  );
}

export function PlpListing({
  scrollRef,
  entryPoint = DEFAULT_ENTRY_POINT,
  useCase = DEFAULT_DEMO_USE_CASE,
  contentSpotMode,
  contentSpotDismissed,
  storiesVariant = false,
  storiesPaused = false,
  bagCount = 0,
  recentComparePair = DEFAULT_RECENT_COMPARE_BAGS,
  onOpenAssistant,
  onTriggerStoriesAction,
  onDismissContentSpot,
  onSelectBagFromGrid,
  onSelectRailPrompt,
  onAskCoachAi,
  onPastFourRowsChange,
}: PlpListingProps) {
  const fourRowsSentinelRef = useRef<HTMLDivElement | null>(null);
  const isContentSpot = entryPoint === "content-spot";
  const isCompareScenario =
    isContentSpot && !storiesVariant && contentSpotMode === "compare";
  const useCaseCopy = DEMO_USE_CASES[useCase];
  // The Tabby-heavy grid only makes sense for the Tabby journey; the others compare
  // bags that already sit in the default grid.
  const activeRows =
    isCompareScenario && useCase === "product-name" ? PLP_COMPARE_ROWS : PLP_ROWS;
  const recentIds = isCompareScenario
    ? new Set([recentComparePair[0].id, recentComparePair[1].id])
    : null;
  const upperRows = activeRows.slice(0, 4);
  const lowerRows = activeRows.slice(4);

  // Detect when the shopper has scrolled down to (or past) the end of the first 4 product rows.
  useEffect(() => {
    const sentinel = fourRowsSentinelRef.current;
    const root = scrollRef.current;
    if (!sentinel || !onPastFourRowsChange) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[entries.length - 1];
        if (!entry) return;
        const rootTop = entry.rootBounds?.top ?? 0;
        const isPast =
          entry.isIntersecting || entry.boundingClientRect.top < rootTop;
        onPastFourRowsChange(isPast);
      },
      { root, threshold: 0 },
    );
    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [onPastFourRowsChange, scrollRef]);

  return (
    <div
      ref={scrollRef}
      // layout-relative-needed: motion's useScroll measures the Content Spot against this container and requires a positioned ancestor
      className="relative stack-cell h-full w-full overflow-y-auto no-scrollbar bg-paper pb-120"
    >
      {/* Top brand tab bar */}
      <Cluster className="bg-ink-soft h-48 w-full min-w-0 px-10 pt-8 justify-between gap-6">
        <Cluster className="items-end min-w-0 shrink">
          <LayerGrid
            as="button"
            type="button"
            aria-label="Coach"
            aria-current="page"
            className="w-102 max-w-full min-w-0 h-40 shrink press-scale"
          >
            <img
              src="/assets/figma/retail-tab-bg.svg"
              alt=""
              width={102}
              height={40}
              className="stack-cell w-full h-40 object-fill pointer-events-none"
            />
            <img
              src="/assets/figma/coach-logo.svg"
              alt="Coach"
              width={74}
              height={8}
              className="stack-cell place-self-center w-74 max-w-full px-6 h-8 object-contain pointer-events-none"
            />
          </LayerGrid>

          <LayerGrid
            as="button"
            type="button"
            aria-label="Coach Outlet"
            className="w-152 max-w-full min-w-0 h-40 shrink press-scale"
          >
            <img
              src="/assets/figma/outlet-tab-bg.svg"
              alt=""
              width={152}
              height={40}
              className="stack-cell w-full h-40 object-fill pointer-events-none"
            />
            <img
              src="/assets/figma/coach-outlet-logo.svg"
              alt="Coach Outlet"
              width={124}
              height={8}
              className="stack-cell place-self-center w-124 max-w-full px-8 h-8 object-contain pointer-events-none"
            />
          </LayerGrid>
        </Cluster>

        <Cluster className="gap-4 pb-4 pr-2 shrink-0">
          <LayerGrid
            as="button"
            type="button"
            aria-label={
              bagCount > 0 ? `Shopping bag, ${bagCount} items` : "Shopping bag"
            }
            className="w-36 h-36 place-items-center press-scale motion-reduce:transition-none"
          >
            <img
              src="/assets/figma/icon-bag-white.svg"
              alt=""
              width={24}
              height={24}
              className="stack-cell w-24 h-24"
            />
            <AnimatePresence initial={false}>
              {bagCount > 0 && (
                <motion.span
                  key="bag-count-badge"
                  variants={contextualIconVariants}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  className="stack-cell self-start justify-self-end mt-2 mr-1 min-w-16 h-16 px-4 rounded-full bg-paper text-ink text-micro font-medium tabular-nums flex items-center justify-center"
                >
                  {bagCount}
                </motion.span>
              )}
            </AnimatePresence>
          </LayerGrid>
          <button
            type="button"
            aria-label="Navigation menu"
            className="w-36 h-36 flex items-center justify-center press-scale"
          >
            <img
              src="/assets/figma/icon-menu.svg"
              alt=""
              width={24}
              height={18}
              className="w-24 h-18"
            />
          </button>
        </Cluster>
      </Cluster>

      {/* Search bar */}
      <Box className="p-12 w-full bg-paper">
        <Cluster
          role="search"
          className="h-40 w-full rounded-full border border-line-strong px-16 gap-6"
        >
          <img
            src="/assets/figma/icon-search.svg"
            alt=""
            width={16}
            height={16}
            className="w-16 h-16 shrink-0"
          />
          {/* The demo starts mid-journey, so the search field already holds her query */}
          <span className="text-caption text-ink">{useCaseCopy.query}</span>
        </Cluster>
      </Box>

      {/* Search results headline */}
      <Box className="px-12 py-16 border-b border-line text-ink">
        <h1 className="text-subhead font-medium tracking-sm m-0">
          {useCaseCopy.resultsHeadline}
        </h1>
      </Box>

      {/* Filter & Sort bar */}
      <Cluster className="bg-paper border-b border-line-faint px-12 py-6 justify-start">
        <button
          type="button"
          className="min-h-36 flex flex-row items-center gap-6 press-scale text-ink"
        >
          <svg
            width={15}
            height={10}
            viewBox="0 0 15 10"
            fill="none"
            aria-hidden="true"
            className="w-15 h-10 shrink-0"
          >
            <line
              x1="0.5"
              y1="2.5"
              x2="14.5"
              y2="2.5"
              stroke="currentColor"
              strokeWidth="1"
            />
            <circle
              cx="5"
              cy="2.5"
              r="2"
              fill="var(--color-paper)"
              stroke="currentColor"
              strokeWidth="1"
            />
            <line
              x1="0.5"
              y1="7.5"
              x2="14.5"
              y2="7.5"
              stroke="currentColor"
              strokeWidth="1"
            />
            <circle
              cx="10"
              cy="7.5"
              r="2"
              fill="var(--color-paper)"
              stroke="currentColor"
              strokeWidth="1"
            />
          </svg>
          <span className="text-caption text-ink">Filter &amp; Sort</span>
        </button>
      </Cluster>

      {/* Rows 0–3 (first 8 handbags) */}
      <Stack className="w-full">
        {upperRows.map((row, rowIndex) => (
          <Box key={`upper-row-${rowIndex}`} className="flex flex-row gap-4 w-full">
            {row.map((bag) => (
              <ProductTile
                key={`upper-${rowIndex}-${bag.id}`}
                bag={bag}
                showViewedBadge={Boolean(recentIds?.has(bag.id))}
                onSelect={onSelectBagFromGrid}
              />
            ))}
          </Box>
        ))}
      </Stack>

      {/* Sentinel at the bottom of row 4 for scroll-triggered entry points (e.g. floating CTA) */}
      <div
        ref={fourRowsSentinelRef}
        aria-hidden="true"
        className="h-1 w-full pointer-events-none"
      />

      {/*
        Inline entry point after 8 products. Only one can be live at a time:
        the content spot (Stories variant on /2, classic ad otherwise) or the prompt rail.
        The floating-button entry point renders nothing here — it lives in the FAB overlay.
      */}
      {entryPoint === "prompt-rail" && onSelectRailPrompt && onAskCoachAi && (
        <PromptRail
          layout="inline"
          prompts={useCaseCopy.prompts}
          scrollContainerRef={scrollRef}
          onSelectPrompt={onSelectRailPrompt}
          onAskCoachAi={onAskCoachAi}
        />
      )}

      {isContentSpot &&
        (storiesVariant && onTriggerStoriesAction ? (
          <ContentSpotStories
            dismissed={contentSpotDismissed}
            paused={storiesPaused}
            scrollRef={scrollRef}
            onTriggerAction={onTriggerStoriesAction}
            onDismiss={onDismissContentSpot}
          />
        ) : (
          <ContentSpotAd
            mode={contentSpotMode}
            useCase={useCase}
            dismissed={contentSpotDismissed}
            recentComparePair={recentComparePair}
            scrollRef={scrollRef}
            onOpenAssistant={onOpenAssistant}
            onDismiss={onDismissContentSpot}
          />
        ))}

      {/* Rows 4–6 below Content Spot */}
      <Stack className="w-full">
        {lowerRows.map((row, rowIndex) => (
          <Box key={`lower-row-${rowIndex}`} className="flex flex-row gap-4 w-full">
            {row.map((bag) => (
              <ProductTile
                key={`lower-${rowIndex}-${bag.id}`}
                bag={bag}
                showViewedBadge={Boolean(recentIds?.has(bag.id))}
                onSelect={onSelectBagFromGrid}
              />
            ))}
          </Box>
        ))}
      </Stack>
    </div>
  );
}

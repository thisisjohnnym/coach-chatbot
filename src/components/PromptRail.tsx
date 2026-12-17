import { useEffect, useRef, useState, type RefObject } from "react";
import clsx from "clsx";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  type Variants,
} from "motion/react";
import {
  EASE_PREMIUM,
  blurScaleVariants,
  staggerCardsVariants,
} from "../motion/presets";
import { Box, Cluster, LayerGrid } from "../primitives/Layout";

/**
 * Contextual prompt chips from Figma "SRP 2 Entry Points" (node 2221:49717).
 *
 * Two layouts share the same chip and the same "Ask Coach AI" button:
 * - `inline` sits between PLP rows and scrolls sideways (node 2221:49736)
 * - `floating` stacks above the chat FAB (node 2758:161426)
 *
 * These live on the light retail page, not inside the assistant sheet, so they use
 * light-chrome tokens and do not change with the sheet theme.
 */

/** The rail track is authored at 800px in Figma so chips spill past the 430px frame edge. */
const INLINE_TRACK_WIDTH = "w-800";

const floatingPromptListVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.07,
      staggerDirection: -1,
    },
  },
  exit: {
    transition: {
      staggerChildren: 0.045,
      staggerDirection: 1,
    },
  },
};

const floatingPromptChipVariants: Variants = {
  hidden: {
    opacity: 0,
    scale: 0.94,
    filter: "blur(4px)",
    y: 16,
  },
  visible: {
    opacity: 1,
    scale: 1,
    filter: "blur(0px)",
    y: 0,
    transition: { duration: 0.52, ease: EASE_PREMIUM },
    transitionEnd: { filter: "none" },
  },
  exit: {
    opacity: 0,
    scale: 0.95,
    filter: "blur(3px)",
    y: 10,
    transition: { duration: 0.34, ease: EASE_PREMIUM },
  },
};

function AskCoachAiButton({
  onClick,
  strokeRunId = 0,
  delayStroke = false,
}: {
  onClick: () => void;
  strokeRunId?: number;
  delayStroke?: boolean;
}) {
  return (
    <LayerGrid
      as="button"
      type="button"
      onClick={onClick}
      className="h-40 shrink-0 rounded-xs bg-paper border border-line-strong press-scale motion-reduce:transition-none"
    >
      <Cluster className="stack-cell place-self-center px-8 pt-2 gap-4">
        <img
          src="/assets/figma/sparkle-rail.svg"
          alt=""
          width={19}
          height={18}
          className="w-19 h-18 shrink-0"
        />
        <span className="text-caption text-ink tracking-xs whitespace-nowrap">
          Ask Coach AI
        </span>
      </Cluster>

      {/* Two opposing black gradient strokes that loop around the CTA border as a hint */}
      {strokeRunId > 0 && (
        <span
          key={strokeRunId}
          aria-hidden="true"
          className={clsx(
            "stack-cell cta-stroke-ring pointer-events-none",
            delayStroke && "cta-stroke-ring-delayed",
          )}
        />
      )}
    </LayerGrid>
  );
}

function PromptChip({
  prompt,
  onSelect,
  borderClass,
  variants = blurScaleVariants,
}: {
  prompt: string;
  onSelect: (prompt: string) => void;
  borderClass: string;
  variants?: Variants;
}) {
  return (
    <motion.button
      type="button"
      variants={variants}
      onClick={() => onSelect(prompt)}
      className={clsx(
        "h-40 shrink-0 px-12 rounded-xs bg-paper border shadow-prompt-chip text-caption text-ink tracking-xs whitespace-nowrap press-scale motion-reduce:transition-none",
        borderClass,
      )}
    >
      {prompt}
    </motion.button>
  );
}

export interface PromptRailProps {
  layout: "inline" | "floating";
  prompts: string[];
  onSelectPrompt: (prompt: string) => void;
  onAskCoachAi: () => void;
  /** Inline rail: scroll container used to detect when the rail and CTA come into view. */
  scrollContainerRef?: RefObject<HTMLDivElement | null>;
  /** Floating layout: whether the suggested prompts above the CTA are currently spawned. */
  showPrompts?: boolean;
  /** Floating layout: increment to replay the black two-stroke hint on the CTA. */
  strokeRunId?: number;
}

export function PromptRail({
  layout,
  prompts,
  onSelectPrompt,
  onAskCoachAi,
  scrollContainerRef,
  showPrompts = true,
  strokeRunId = 0,
}: PromptRailProps) {
  const prefersReducedMotion = useReducedMotion();
  const railRef = useRef<HTMLDivElement | null>(null);
  const ctaRef = useRef<HTMLDivElement | null>(null);
  const wasCtaInViewRef = useRef(false);
  const [inlineEntered, setInlineEntered] = useState(false);
  const [inlineStrokeRunId, setInlineStrokeRunId] = useState(0);

  // Inline rail: wait until the user scrolls 4 rows down so the staggered entrance is seen.
  useEffect(() => {
    if (layout !== "inline") return;
    const rail = railRef.current;
    if (!rail) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        setInlineEntered(true);
        observer.disconnect();
      },
      {
        root: scrollContainerRef?.current ?? null,
        threshold: 0.3,
      },
    );
    observer.observe(rail);
    return () => observer.disconnect();
  }, [layout, scrollContainerRef]);

  // Inline rail: replay the black two-stroke hint every time the Ask Coach AI CTA enters view.
  useEffect(() => {
    if (layout !== "inline") return;
    const cta = ctaRef.current;
    if (!cta) return;

    wasCtaInViewRef.current = false;
    const observer = new IntersectionObserver(
      (entries) => {
        const isInView = entries.some((entry) => entry.isIntersecting);
        if (isInView && !wasCtaInViewRef.current) {
          setInlineStrokeRunId((n) => n + 1);
        }
        wasCtaInViewRef.current = isInView;
      },
      {
        root: scrollContainerRef?.current ?? null,
        threshold: 0.5,
      },
    );
    observer.observe(cta);
    return () => observer.disconnect();
  }, [layout, scrollContainerRef]);

  if (layout === "floating") {
    return (
      <Box className="flex flex-col items-start gap-10 min-w-0">
        <AnimatePresence initial={false}>
          {showPrompts && prompts.length > 0 && (
            <motion.div
              key="floating-prompts-stack"
              variants={prefersReducedMotion ? undefined : floatingPromptListVariants}
              initial={prefersReducedMotion ? false : "hidden"}
              animate={prefersReducedMotion ? { opacity: 1 } : "visible"}
              exit={
                prefersReducedMotion
                  ? { opacity: 0, transition: { duration: 0 } }
                  : "exit"
              }
              className="flex flex-col items-start gap-4 min-w-0"
            >
              {prompts.map((prompt) => (
                <PromptChip
                  key={prompt}
                  prompt={prompt}
                  onSelect={onSelectPrompt}
                  borderClass="border-line"
                  variants={
                    prefersReducedMotion ? undefined : floatingPromptChipVariants
                  }
                />
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        <AskCoachAiButton onClick={onAskCoachAi} strokeRunId={strokeRunId} />
      </Box>
    );
  }

  return (
    <div
      ref={railRef}
      aria-label="Ask Coach AI about these bags"
      className="w-full min-w-0 py-24 bg-paper overflow-x-auto no-scrollbar"
    >
      <motion.div
        variants={prefersReducedMotion ? undefined : staggerCardsVariants}
        initial={prefersReducedMotion ? false : "hidden"}
        animate={
          prefersReducedMotion || inlineEntered ? "visible" : "hidden"
        }
        className={clsx(
          "flex flex-row flex-wrap content-center items-center gap-8 px-12",
          INLINE_TRACK_WIDTH,
        )}
      >
        <motion.div
          ref={ctaRef}
          variants={prefersReducedMotion ? undefined : blurScaleVariants}
        >
          <AskCoachAiButton
            onClick={onAskCoachAi}
            strokeRunId={inlineStrokeRunId}
            delayStroke={inlineStrokeRunId === 1}
          />
        </motion.div>
        {prompts.map((prompt) => (
          <PromptChip
            key={prompt}
            prompt={prompt}
            onSelect={onSelectPrompt}
            borderClass="border-line-bold"
          />
        ))}
      </motion.div>
    </div>
  );
}

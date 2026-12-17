import { useEffect, useRef, useState } from "react";
import clsx from "clsx";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  type Variants,
} from "motion/react";
import { PromptRail } from "./PromptRail";
import {
  EASE_PREMIUM,
  RESUME_PILL_DELAY_MS,
  blurScaleVariants,
  resumePillAnnounceVariants,
  resumeSparkleAnnounceVariants,
} from "../motion/presets";
import { Box, Cluster, LayerGrid, Stack } from "../primitives/Layout";

const FLOATING_PROMPTS_SPAWN_DELAY_MS = 2000;
const FLOATING_PROMPTS_VISIBLE_MS = 2000;

export interface ClosedFloatingOverlayProps {
  visible: boolean;
  showResumePill: boolean;
  /** True once the shopper has scrolled past 4 PLP rows in the floating-button entry point. */
  floatingEntryVisible: boolean;
  /** Contextual prompts stacked above the floating CTA; empty unless the floating-button entry point is live. */
  floatingPrompts: string[];
  onSelectFloatingPrompt: (prompt: string) => void;
  onResumeChat: () => void;
  onScrollTop: () => void;
  onOpenFreshChat: () => void;
}

const closedOverlayVariants: Variants = {
  hidden: blurScaleVariants.hidden,
  visible: blurScaleVariants.visible,
  exit: {
    opacity: 0,
    filter: "blur(3px)",
    scale: 0.96,
    y: 10,
    transition: { duration: 0.42, ease: EASE_PREMIUM },
  },
};

export function ClosedFloatingOverlay({
  visible,
  showResumePill,
  floatingEntryVisible,
  floatingPrompts,
  onSelectFloatingPrompt,
  onResumeChat,
  onScrollTop,
  onOpenFreshChat,
}: ClosedFloatingOverlayProps) {
  const prefersReducedMotion = useReducedMotion();
  const [pillAnnounceReady, setPillAnnounceReady] = useState(false);
  const [floatingPromptsVisible, setFloatingPromptsVisible] = useState(false);
  const [floatingStrokeRunId, setFloatingStrokeRunId] = useState(0);
  const hasRunFloatingHintRef = useRef(false);

  useEffect(() => {
    if (!visible || !showResumePill) {
      setPillAnnounceReady(false);
      return;
    }

    if (prefersReducedMotion) {
      setPillAnnounceReady(true);
      return;
    }

    const timerId = window.setTimeout(() => {
      setPillAnnounceReady(true);
    }, RESUME_PILL_DELAY_MS);

    return () => {
      window.clearTimeout(timerId);
    };
  }, [visible, showResumePill, prefersReducedMotion]);

  // Floating-button choreography after scrolling 4 rows:
  // FAB appears -> 2s -> suggested prompts spawn from CTA + stroke hint plays -> 2s -> prompts hide, FAB remains.
  useEffect(() => {
    if (!floatingEntryVisible || floatingPrompts.length === 0) {
      hasRunFloatingHintRef.current = false;
      setFloatingPromptsVisible(false);
      return;
    }

    if (!visible || hasRunFloatingHintRef.current) {
      return;
    }

    hasRunFloatingHintRef.current = true;
    const spawnTimerId = window.setTimeout(() => {
      setFloatingPromptsVisible(true);
      setFloatingStrokeRunId((n) => n + 1);
    }, FLOATING_PROMPTS_SPAWN_DELAY_MS);

    const hideTimerId = window.setTimeout(() => {
      setFloatingPromptsVisible(false);
    }, FLOATING_PROMPTS_SPAWN_DELAY_MS + FLOATING_PROMPTS_VISIBLE_MS);

    return () => {
      window.clearTimeout(spawnTimerId);
      window.clearTimeout(hideTimerId);
    };
  }, [floatingEntryVisible, floatingPrompts.length, visible]);

  const shouldRenderFloatingCta =
    floatingEntryVisible && floatingPrompts.length > 0;
  const shouldRenderResumePill =
    showResumePill && pillAnnounceReady && !shouldRenderFloatingCta;

  return (
    <Box
      inert={!visible || undefined}
      className="w-full min-w-0 flex flex-col justify-end pointer-events-none"
    >
      <AnimatePresence mode="wait" initial={false}>
        {visible ? (
          <motion.div
            key="closed-floating-overlay"
            inert={!visible || undefined}
            variants={prefersReducedMotion ? undefined : closedOverlayVariants}
            initial={prefersReducedMotion ? false : "hidden"}
            animate={prefersReducedMotion ? { opacity: 1 } : "visible"}
            exit={
              prefersReducedMotion
                ? { opacity: 0, transition: { duration: 0 } }
                : "exit"
            }
            transition={prefersReducedMotion ? { duration: 0 } : undefined}
            className="stack-cell self-end z-20 pointer-events-none w-full min-w-0 pb-safe-overlay flex flex-col"
          >
            <Box className="flex flex-row items-end justify-between gap-8 w-full min-w-0 px-12">
              {/* Left slot: single floating CTA (either floating-button entry point with prompts, or resume pill) */}
              <Box className="flex items-end min-w-0">
                <AnimatePresence mode="wait">
                  {shouldRenderFloatingCta ? (
                    <motion.div
                      key="floating-prompt-rail"
                      variants={prefersReducedMotion ? undefined : blurScaleVariants}
                      initial={prefersReducedMotion ? false : "hidden"}
                      animate={prefersReducedMotion ? { opacity: 1 } : "visible"}
                      exit={
                        prefersReducedMotion
                          ? { opacity: 0, transition: { duration: 0 } }
                          : "exit"
                      }
                      className={clsx(
                        visible ? "pointer-events-auto" : "pointer-events-none",
                        "min-w-0 flex flex-col items-start",
                      )}
                    >
                      <PromptRail
                        layout="floating"
                        prompts={floatingPrompts.slice(0, 3)}
                        showPrompts={floatingPromptsVisible}
                        strokeRunId={floatingStrokeRunId}
                        onSelectPrompt={onSelectFloatingPrompt}
                        onAskCoachAi={onOpenFreshChat}
                      />
                    </motion.div>
                  ) : shouldRenderResumePill ? (
                    <motion.div
                      key="resume-chat-pill"
                      role="region"
                      aria-label="Resume Coach AI chat"
                      variants={
                        prefersReducedMotion
                          ? undefined
                          : resumePillAnnounceVariants
                      }
                      initial={prefersReducedMotion ? false : "hidden"}
                      animate={prefersReducedMotion ? { opacity: 1 } : "visible"}
                      exit={
                        prefersReducedMotion
                          ? { opacity: 0, transition: { duration: 0 } }
                          : "exit"
                      }
                      transition={prefersReducedMotion ? { duration: 0 } : undefined}
                      className="shrink-0 pointer-events-none"
                    >
                      <LayerGrid
                        as="button"
                        type="button"
                        onClick={onResumeChat}
                        className={clsx(
                          visible ? "pointer-events-auto" : "pointer-events-none",
                          "h-40 rounded-full bg-paper border border-line-strong shadow-resume-pill press-scale motion-reduce:transition-none",
                        )}
                      >
                        <Cluster
                          as="span"
                          className="stack-cell place-self-center pl-13 pr-15 gap-6"
                        >
                          <motion.img
                            variants={
                              prefersReducedMotion
                                ? undefined
                                : resumeSparkleAnnounceVariants
                            }
                            src="/assets/figma/sparkle-black.svg"
                            alt=""
                            width={16}
                            height={16}
                            className="w-16 h-16 shrink-0"
                          />
                          <span className="text-caption text-ink tracking-xs pt-1 whitespace-nowrap">
                            Coach AI
                          </span>
                        </Cluster>
                        <span
                          aria-hidden="true"
                          className="stack-cell cta-stroke-ring cta-stroke-ring-delayed pointer-events-none"
                        />
                      </LayerGrid>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </Box>

              <Stack
                className={clsx(
                  visible ? "pointer-events-auto" : "pointer-events-none",
                  "gap-16 items-center",
                )}
              >
                <button
                  type="button"
                  onClick={onOpenFreshChat}
                  className="w-40 h-40 rounded-full bg-paper shadow-fab flex items-center justify-center press-scale motion-reduce:transition-none"
                >
                  <img
                    src="/assets/figma/icon-fab-chat.svg"
                    alt="Open Coach AI"
                    width={22}
                    height={20}
                    className="w-22 h-20"
                  />
                </button>

                <button
                  type="button"
                  onClick={onScrollTop}
                  className="w-40 h-40 rounded-full bg-paper shadow-fab flex items-center justify-center press-scale motion-reduce:transition-none"
                >
                  <img
                    src="/assets/figma/icon-fab-up.svg"
                    alt="Back to top"
                    width={16}
                    height={16}
                    className="w-16 h-16"
                  />
                </button>
              </Stack>
            </Box>

          </motion.div>
        ) : null}
      </AnimatePresence>
    </Box>
  );
}

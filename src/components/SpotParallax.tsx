import type { ReactNode, RefObject } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";

/**
 * Scrubbed parallax for the inline Content Spot.
 *
 * Progress is 0 when the spot's top edge enters the bottom of the scroll
 * viewport and 1 when the spot is centered (its midpoint reaches 50% of the
 * viewport height). Layers stop moving at 1 and stay put afterward.
 */
const SCROLL_OFFSET: ["start end", "center center"] = [
  "start end",
  "center center",
];

/** Spring that gives the scrub momentum: layers glide after the finger stops. */
const MOMENTUM_SPRING = {
  stiffness: 90,
  damping: 22,
  mass: 0.9,
  restDelta: 0.0005,
} as const;

/** Extra start delay per layer, as a share of total progress (the stagger). */
const STAGGER_STEP = 0.1;

export function useSpotParallax(
  scrollRef: RefObject<HTMLElement | null> | undefined,
  targetRef: RefObject<HTMLElement | null>,
): MotionValue<number> {
  const { scrollYProgress } = useScroll({
    container: scrollRef,
    target: targetRef,
    offset: SCROLL_OFFSET,
  });
  return useSpring(scrollYProgress, MOMENTUM_SPRING);
}

export interface ParallaxItemProps {
  progress: MotionValue<number>;
  /** Layer order from top of the spot. Higher order starts later and travels farther. */
  order: number;
  /** Starting vertical offset in px before the layer settles at rest. */
  distance: number;
  className?: string;
  children?: ReactNode;
}

export function ParallaxItem({
  progress,
  order,
  distance,
  className,
  children,
}: ParallaxItemProps) {
  const prefersReducedMotion = useReducedMotion();
  const start = Math.min(order * STAGGER_STEP, 0.6);
  const y = useTransform(
    progress,
    [start, 1],
    [prefersReducedMotion ? 0 : distance, 0],
  );

  return (
    <motion.div
      // design-system-escape: scroll-scrubbed MotionValue transform cannot be expressed as a Tailwind class
      style={{ y }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

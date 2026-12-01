import clsx from "clsx";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { IS_V2 } from "../lib/v2";
import { OUTFIT_MATCH_REPLY, OUTFIT_SELFIE_PREVIEW } from "../data/catalog";
import {
  EASE_PREMIUM,
  TYPING_CONTEXT_GAP,
  TYPING_CONTEXT_STRIP_HEIGHT,
  TYPING_CONTEXT_TITLE_HEIGHT,
} from "../motion/presets";
import { Stack } from "../primitives/Layout";
import { ASSISTANT_BUBBLE_SHAPE, AssistantLabel, USER_BUBBLE_SURFACE } from "./V2ChatParts";
import { COMPARE_FOLLOW_UP_QUESTION, getCompareSelectingCopy } from "./CompareFlowView";
import type { ThreadTurn } from "./ChatThreadView";
import { OUTFIT_AWAITING_SELFIE_COPY } from "./OutfitFlowView";

/**
 * What the sheet shows above the dock while the keyboard is open, so the user keeps
 * visual context without leaving typing mode (Figma 2029:39306, 2344:26942, 2344:27939).
 */
export type TypingContext =
  | { kind: "title" }
  | { kind: "assistant"; paragraphs: string[]; /** v2 only: the prior user question shown above the snippet */ userText?: string }
  | { kind: "user-text"; text: string }
  | { kind: "user-image"; src: string; alt: string };

/** v2: attach the user's question to an assistant context so the strip can show both. */
function describeTurn(turn: ThreadTurn): TypingContext | null {
  const base = describeTurnBase(turn);
  if (IS_V2 && base?.kind === "assistant" && turn.showUserBubble && turn.userPrompt) {
    return { ...base, userText: turn.userPrompt };
  }
  return base;
}

function describeTurnBase(turn: ThreadTurn): TypingContext | null {
  const userBubble: TypingContext | null =
    turn.showUserBubble && turn.userPrompt
      ? { kind: "user-text", text: turn.userPrompt }
      : null;

  if (turn.kind === "chat") {
    if (turn.status === "answered" && turn.reply) {
      // Text only: rich parts (bags, options, featured card) stay out of the strip.
      const paragraphs = [
        ...turn.reply.leadParagraphs,
        ...(turn.reply.followUpNote ? [turn.reply.followUpNote] : []),
      ].filter(Boolean);
      return paragraphs.length > 0 ? { kind: "assistant", paragraphs } : userBubble;
    }
    // Coach is still thinking: show what the user just asked.
    return userBubble;
  }

  if (turn.kind === "compare") {
    if (turn.stage === "selecting") {
      return {
        kind: "assistant",
        paragraphs: [
          getCompareSelectingCopy(
            Boolean(turn.prefilledFromRecent),
            Boolean(turn.slotA && turn.slotB),
          ),
        ],
      };
    }
    if (turn.stage === "compared") {
      return { kind: "assistant", paragraphs: [COMPARE_FOLLOW_UP_QUESTION] };
    }
    return userBubble;
  }

  // Outfit flow
  if (turn.selfiePicked && turn.stage !== "matched") {
    // Selfie sent and Coach has not answered yet: the user's image is the latest message.
    return {
      kind: "user-image",
      src: OUTFIT_SELFIE_PREVIEW.image,
      alt: "Your outfit photo",
    };
  }
  if (turn.stage === "matched") {
    return { kind: "assistant", paragraphs: OUTFIT_MATCH_REPLY.leadParagraphs };
  }
  if (turn.stage === "awaiting-selfie") {
    return { kind: "assistant", paragraphs: [OUTFIT_AWAITING_SELFIE_COPY] };
  }
  return userBubble;
}

/** Latest displayable message wins; falls back to the cold-start title. */
export function getTypingContext(turns: ThreadTurn[]): TypingContext {
  for (let i = turns.length - 1; i >= 0; i -= 1) {
    const described = describeTurn(turns[i]);
    if (described) return described;
  }
  return { kind: "title" };
}

/** Stage height reserved for the strip, including the 10px gaps above and below it. */
export function getTypingContextStageHeight(context: TypingContext): number {
  const contentHeight =
    context.kind === "title" ? TYPING_CONTEXT_TITLE_HEIGHT : TYPING_CONTEXT_STRIP_HEIGHT;
  return contentHeight + TYPING_CONTEXT_GAP * 2;
}

function getContextSignature(context: TypingContext): string {
  switch (context.kind) {
    case "title":
      return "title";
    case "assistant":
      return `assistant:${context.userText ?? ""}:${context.paragraphs.join("|")}`;
    case "user-text":
      return `user-text:${context.text}`;
    case "user-image":
      return `user-image:${context.src}`;
  }
}

export interface TypingContextPreviewProps {
  context: TypingContext;
  visible: boolean;
}

export function TypingContextPreview({ context, visible }: TypingContextPreviewProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <AnimatePresence mode="wait" initial={false}>
      {visible && (
        <motion.div
          key={getContextSignature(context)}
          initial={
            prefersReducedMotion
              ? { opacity: 1 }
              : { opacity: 0, y: 8, filter: "blur(4px)" }
          }
          animate={{
            opacity: 1,
            y: 0,
            filter: "blur(0px)",
            transition: prefersReducedMotion
              ? { duration: 0 }
              : { duration: 0.34, delay: 0.12, ease: EASE_PREMIUM },
            transitionEnd: { filter: "none" },
          }}
          exit={{
            opacity: 0,
            filter: "blur(3px)",
            transition: prefersReducedMotion
              ? { duration: 0 }
              : { duration: 0.16, ease: EASE_PREMIUM },
          }}
          className="w-full h-full min-w-0 pl-10 pr-14 py-10 will-change-transform"
        >
          {context.kind === "title" ? (
            <h2 className="text-heading text-ink-sheet tracking-sm font-normal text-balance text-center m-0">
              How can I help?
            </h2>
          ) : context.kind === "user-image" ? (
            <Stack className="h-146 overflow-hidden items-end">
              <img
                src={context.src}
                alt={context.alt}
                className="w-213 h-146 shrink-0 object-cover object-top"
              />
            </Stack>
          ) : (
            <Stack
              className={
                context.kind === "assistant"
                  ? "h-146 overflow-hidden items-start scroll-mask-bottom"
                  : "h-146 overflow-hidden items-end scroll-mask-bottom"
              }
            >
              {context.kind === "assistant" && IS_V2 && context.userText ? (
                // v2: prior question on top (user tokens), assistant answer as a muted one-line snippet below
                <Stack className="w-296 max-w-full shrink-0 gap-8 items-stretch">
                  <p className={clsx("self-end shrink-0 p-8 rounded-tl-bubble rounded-bl-bubble rounded-br-bubble rounded-tr-sharp max-w-210 text-caption tracking-xs text-balance m-0", USER_BUBBLE_SURFACE)}>
                    {context.userText}
                  </p>
                  <Stack className="gap-5 items-start min-w-0 w-full">
                    <AssistantLabel muted />
                    <p className={clsx("w-full bg-surface p-8 text-caption text-ink-muted tracking-xs truncate m-0", ASSISTANT_BUBBLE_SHAPE)}>
                      {context.paragraphs[0]}
                    </p>
                  </Stack>
                </Stack>
              ) : context.kind === "assistant" ? (
                <Stack className="w-296 max-w-full shrink-0 bg-surface p-8 rounded-bubble gap-15 text-caption text-ink tracking-xs text-balance">
                  {context.paragraphs.map((paragraph) => (
                    <p key={paragraph} className="m-0">
                      {paragraph}
                    </p>
                  ))}
                </Stack>
              ) : (
                <p
                  className={clsx(
                    "shrink-0 p-8 rounded-tl-bubble rounded-bl-bubble rounded-br-bubble rounded-tr-sharp max-w-210 text-caption tracking-xs text-balance m-0",
                    // v2: the prior user message uses the user bubble tokens so it stays legible in both themes
                    IS_V2 ? USER_BUBBLE_SURFACE : "bg-surface text-ink",
                  )}
                >
                  {context.text}
                </p>
              )}
            </Stack>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

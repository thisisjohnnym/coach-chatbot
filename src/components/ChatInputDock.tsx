import {
  useLayoutEffect,
  useRef,
  type FormEvent,
  type KeyboardEvent,
  type MouseEvent,
  type RefObject,
} from "react";
import clsx from "clsx";
import { Box, Cluster, Layer, LayerGrid, Stack } from "../primitives/Layout";
import { IS_V2 } from "../lib/v2";
import { useTheme } from "../theme/ThemeProvider";

export type ChatInputDockVariant = "dock" | "floating-pill";

export interface ChatInputDockProps {
  value: string;
  onChange: (val: string) => void;
  onSubmit: (prompt: string) => void;
  onVoiceSample?: () => void;
  focused?: boolean;
  isFollowUp?: boolean;
  onFocusChange?: (focused: boolean) => void;
  inputRef?: RefObject<HTMLTextAreaElement | null>;
  disabled?: boolean;
  variant?: ChatInputDockVariant;
}

export function ChatInputDock({
  value,
  onChange,
  onSubmit,
  onVoiceSample,
  focused = false,
  isFollowUp = false,
  onFocusChange,
  inputRef,
  disabled = false,
  variant,
}: ChatInputDockProps) {
  const { theme } = useTheme();
  const isFloatingPill = (variant ?? (theme === "beige" ? "floating-pill" : "dock")) === "floating-pill";
  const fallbackRef = useRef<HTMLTextAreaElement | null>(null);
  const resolvedRef = inputRef ?? fallbackRef;
  const hasPrompt = value.trim().length > 0;
  const placeholderCopy = isFollowUp
    ? "Ask a follow up"
    : IS_V2
      ? "Ask Coach AI anything…"
      : "Ask our AI a question";

  useLayoutEffect(() => {
    const el = resolvedRef.current;
    if (!el) return;
    if (typeof CSS !== "undefined" && CSS.supports("field-sizing", "content")) {
      return;
    }
    el.style.height = "auto";
    el.style.height = value ? `${Math.min(el.scrollHeight, 96)}px` : "";
  }, [resolvedRef, value]);

  const triggerSubmit = () => {
    if (disabled) return;
    const trimmed = value.trim();
    if (!trimmed) return;
    onSubmit(trimmed);
    resolvedRef.current?.blur();
  };

  const handleFormSubmit = (e: FormEvent<HTMLElement>) => {
    e.preventDefault();
    triggerSubmit();
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Escape") {
      e.preventDefault();
      e.currentTarget.blur();
      return;
    }
    if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
      e.preventDefault();
      triggerSubmit();
    }
  };

  const handleDockMouseDown = (e: MouseEvent<HTMLElement>) => {
    if (disabled) return;
    const target = e.target as HTMLElement | null;
    if (!target || target === resolvedRef.current) return;

    // Keep textarea focus stable when pressing dock chrome/buttons; focus textarea when tapping dock surface
    e.preventDefault();
    if (!target.closest("button")) {
      resolvedRef.current?.focus();
    }
  };

  const handleVoiceClick = () => {
    if (disabled) return;
    resolvedRef.current?.focus();
    onVoiceSample?.();
  };

  return (
    <Stack
      as="footer"
      onMouseDown={handleDockMouseDown}
      className={clsx(
        "w-full transition-dock-focus motion-reduce:transition-none cursor-text",
        isFloatingPill
          ? clsx(
              "px-20 pt-10 gap-10",
              focused ? "pb-dock-focused" : "pb-dock-resting",
            )
          : clsx(
              "bg-dock border-t border-x border-line-dock rounded-t-3xl pl-10",
              focused
                ? "pr-10 pt-22 pb-dock-focused gap-14"
                : "pr-20 pt-20 pb-dock-resting gap-10",
            ),
      )}
    >
      <Box
        as="form"
        onSubmit={handleFormSubmit}
        className={clsx(
          "flex flex-row items-center justify-between w-full min-h-40",
          isFloatingPill
            ? "bg-dock rounded-full p-10 gap-10"
            : "pl-10 gap-12",
        )}
      >
        {isFloatingPill && (
          <Box
            as="button"
            type="button"
            onClick={() => resolvedRef.current?.focus()}
            disabled={disabled}
            aria-label="More options"
            className="w-45 h-40 self-end flex items-center justify-center rounded-full border border-line-glass-soft shrink-0 press-scale motion-reduce:transition-none disabled:opacity-50"
          >
            <img
              src="/assets/figma/icon-add-white.svg"
              alt=""
              className="w-24 h-24 shrink-0 icon-sheet-fg"
            />
          </Box>
        )}

        <Box className="flex-1 min-w-0 overflow-hidden pt-2">
          <textarea
            ref={resolvedRef}
            id="coach-ai-prompt"
            name="prompt"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            onFocus={() => onFocusChange?.(true)}
            onBlur={() => {
              if (document.activeElement === resolvedRef.current) return;
              onFocusChange?.(false);
            }}
            onKeyDown={handleKeyDown}
            disabled={disabled}
            rows={1}
            aria-label={placeholderCopy}
            placeholder={placeholderCopy}
            className={clsx(
              "block w-full max-h-96 bg-transparent border-0 outline-none resize-none ios-safe-prompt-field text-on-sheet tracking-xs select-text disabled:opacity-60",
              isFloatingPill
                ? "placeholder:text-on-sheet-muted"
                : "placeholder:text-on-sheet",
            )}
          />
        </Box>

        <Cluster className="gap-16 self-end h-40 shrink-0">
          <Box
            as="button"
            type="button"
            onClick={handleVoiceClick}
            disabled={disabled}
            aria-label="Voice input"
            className="w-36 h-36 -m-8 flex items-center justify-center rounded-full shrink-0 press-scale motion-reduce:transition-none disabled:opacity-50"
          >
            <img
              src="/assets/figma/icon-mic.svg"
              alt=""
              className="max-w-none shrink-0 icon-sheet-fg"
            />
          </Box>

          <LayerGrid
            as="button"
            type="submit"
            disabled={disabled}
            aria-label="Send message"
            className="w-46 h-40 place-items-center isolate shrink-0 press-scale motion-reduce:transition-none disabled:opacity-50"
          >
            <Layer
              as="span"
              className={clsx(
                "z-0 w-46 h-36 mt-4 rounded-full send-orb-halo pointer-events-none motion-reduce:transition-none theme-light:opacity-0 theme-beige:opacity-0",
                hasPrompt ? "opacity-100 scale-105" : "opacity-100 scale-100",
              )}
            />
            <Layer
              as="span"
              className="z-10 w-46 h-40 rounded-full bg-user flex items-center justify-center transition-colors duration-300 ease-premium motion-reduce:transition-none"
            >
              <img
                src="/assets/figma/icon-chevron-send.svg"
                alt=""
                className="shrink-0 rotate-90 icon-user-fg"
              />
            </Layer>
          </LayerGrid>
        </Cluster>
      </Box>

      <Box className="text-micro text-on-sheet-faint text-center tracking-xs leading-none">
        You’re asking Coach’s AI assistant. It can make mistakes
      </Box>
    </Stack>
  );
}

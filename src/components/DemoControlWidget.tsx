import { useCallback, useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import clsx from "clsx";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  DEMO_USE_CASES,
  ENTRY_POINT_LABELS,
  type ContentSpotMode,
  type DemoUseCase,
  type EntryPoint,
} from "../data/catalog";
import { THEMES, useTheme, type Theme } from "../theme/ThemeProvider";
import { blurScaleVariants } from "../motion/presets";
import { Box, Cluster, Stack } from "../primitives/Layout";

/**
 * Demo-only control panel. Lets whoever is presenting switch the entry point, the shopper
 * journey, and the sheet theme without a rebuild, and get out of the way for screenshots.
 *
 * On narrow viewports, choices are staged in a modal and take effect on Apply.
 * On desktop viewports (>= 1024px), the panel floats outside the 430px phone frame on top
 * of the black stage so presenters can tweak controls live; it fades to 10% opacity after
 * 4s of inactivity and returns to full opacity on hover or focus.
 *
 * It sits on the light retail chrome rather than inside the assistant sheet, so it uses
 * light-chrome tokens throughout and stays legible in every theme.
 */

const DESKTOP_MEDIA_QUERY = "(min-width: 1024px)";
const IDLE_FADE_MS = 4000;

function useIsDesktop(): boolean {
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== "undefined"
      ? window.matchMedia(DESKTOP_MEDIA_QUERY).matches
      : false,
  );

  useEffect(() => {
    const mediaQuery = window.matchMedia(DESKTOP_MEDIA_QUERY);
    const onChange = (event: MediaQueryListEvent) => setIsDesktop(event.matches);
    setIsDesktop(mediaQuery.matches);
    mediaQuery.addEventListener("change", onChange);
    return () => mediaQuery.removeEventListener("change", onChange);
  }, []);

  return isDesktop;
}

const THEME_LABELS: Record<Theme, string> = {
  dark: "Dark",
  light: "Light",
  beige: "Beige",
};

const USE_CASES = Object.keys(DEMO_USE_CASES) as DemoUseCase[];
const ENTRY_POINTS = Object.keys(ENTRY_POINT_LABELS) as EntryPoint[];

function GearIcon() {
  return (
    <svg
      width={20}
      height={20}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="w-20 h-20 shrink-0"
    >
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1.08-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z" />
    </svg>
  );
}

function OptionRow<T extends string>({
  legend,
  options,
  labelFor,
  value,
  onChange,
  note,
}: {
  legend: string;
  options: readonly T[];
  labelFor: (option: T) => string;
  value: T;
  onChange: (next: T) => void;
  note?: string;
}) {
  return (
    <Stack as="section" className="gap-8">
      <Cluster className="justify-between gap-8">
        <h3 className="text-micro font-medium tracking-lg uppercase text-ink-muted m-0">
          {legend}
        </h3>
        {note && <span className="text-micro text-ink-muted">{note}</span>}
      </Cluster>

      <Box
        role="radiogroup"
        aria-label={legend}
        className="flex flex-row flex-wrap gap-8"
      >
        {options.map((option) => {
          const isSelected = option === value;
          return (
            <button
              key={option}
              type="button"
              role="radio"
              aria-checked={isSelected}
              onClick={() => onChange(option)}
              className={clsx(
                "min-h-44 px-16 rounded-full border text-body tracking-xs whitespace-nowrap press-scale motion-reduce:transition-none",
                isSelected
                  ? "bg-ink text-paper border-ink font-medium"
                  : "bg-paper text-ink-soft border-line-bold hover:bg-well",
              )}
            >
              {labelFor(option)}
            </button>
          );
        })}
      </Box>
    </Stack>
  );
}

function DemoControlSections({
  entryPoint,
  onEntryPointChange,
  useCase,
  onUseCaseChange,
  comparing,
  onToggleComparing,
  theme,
  onThemeChange,
}: {
  entryPoint: EntryPoint;
  onEntryPointChange: (next: EntryPoint) => void;
  useCase: DemoUseCase;
  onUseCaseChange: (next: DemoUseCase) => void;
  comparing: boolean;
  onToggleComparing: () => void;
  theme: Theme;
  onThemeChange: (next: Theme) => void;
}) {
  return (
    <Stack className="px-16 py-16 gap-20">
      <OptionRow
        legend="Entry point"
        options={ENTRY_POINTS}
        labelFor={(option) => ENTRY_POINT_LABELS[option]}
        value={entryPoint}
        onChange={onEntryPointChange}
      />

      <Stack as="section" className="gap-8">
        <Cluster className="justify-between gap-8">
          <h3 className="text-micro font-medium tracking-lg uppercase text-ink-muted m-0">
            Use case
          </h3>
          <span className="text-micro text-ink-muted">
            {`Searched "${DEMO_USE_CASES[useCase].query}"`}
          </span>
        </Cluster>

        <Box
          role="radiogroup"
          aria-label="Use case"
          className="flex flex-row flex-wrap gap-8"
        >
          {USE_CASES.map((option) => {
            const isSelected = option === useCase;
            return (
              <button
                key={option}
                type="button"
                role="radio"
                aria-checked={isSelected}
                onClick={() => onUseCaseChange(option)}
                className={clsx(
                  "min-h-44 px-16 rounded-full border text-body tracking-xs whitespace-nowrap press-scale motion-reduce:transition-none",
                  isSelected
                    ? "bg-ink text-paper border-ink font-medium"
                    : "bg-paper text-ink-soft border-line-bold hover:bg-well",
                )}
              >
                {DEMO_USE_CASES[option].label}
                <span
                  className={clsx(
                    "pl-6",
                    isSelected ? "text-paper-muted" : "text-ink-muted",
                  )}
                >
                  {DEMO_USE_CASES[option].method}
                </span>
              </button>
            );
          })}
        </Box>

        {/* Comparing layers on top of whichever journey is picked, so it is a
            toggle rather than a fourth journey. */}
        <button
          type="button"
          aria-pressed={comparing}
          onClick={onToggleComparing}
          className={clsx(
            "self-start min-h-44 px-16 rounded-full border text-body tracking-xs whitespace-nowrap press-scale motion-reduce:transition-none",
            comparing
              ? "bg-ink text-paper border-ink font-medium"
              : "bg-paper text-ink-soft border-line-bold hover:bg-well",
          )}
        >
          {comparing ? "Comparing two bags" : "Compare two bags"}
        </button>
      </Stack>

      <OptionRow
        legend="Theme"
        options={THEMES}
        labelFor={(option) => THEME_LABELS[option]}
        value={theme}
        onChange={onThemeChange}
        note="Assistant sheet"
      />
    </Stack>
  );
}

export interface DemoControlWidgetProps {
  entryPoint: EntryPoint;
  contentSpotMode: ContentSpotMode;
  useCase: DemoUseCase;
  onApply: (next: {
    entryPoint: EntryPoint;
    contentSpotMode: ContentSpotMode;
    useCase: DemoUseCase;
  }) => void;
}

export function DemoControlWidget({
  entryPoint,
  contentSpotMode,
  useCase,
  onApply,
}: DemoControlWidgetProps) {
  const { theme, setTheme } = useTheme();
  const prefersReducedMotion = useReducedMotion();
  const isDesktop = useIsDesktop();
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [isIdle, setIsIdle] = useState(false);
  const panelId = useId();

  const isHoveredRef = useRef(false);
  const isFocusedRef = useRef(false);
  const idleTimerRef = useRef<number | null>(null);

  const clearIdleTimer = useCallback(() => {
    if (idleTimerRef.current !== null) {
      window.clearTimeout(idleTimerRef.current);
      idleTimerRef.current = null;
    }
  }, []);

  const scheduleIdle = useCallback(() => {
    clearIdleTimer();
    if (isHoveredRef.current || isFocusedRef.current) return;
    idleTimerRef.current = window.setTimeout(() => {
      setIsIdle(true);
    }, IDLE_FADE_MS);
  }, [clearIdleTimer]);

  const wakeUp = useCallback(() => {
    clearIdleTimer();
    setIsIdle(false);
  }, [clearIdleTimer]);

  useEffect(() => {
    if (!isDesktop) {
      clearIdleTimer();
      setIsIdle(false);
      return;
    }
    scheduleIdle();
    return clearIdleTimer;
  }, [clearIdleTimer, isDesktop, scheduleIdle]);

  // Staged selections for the narrow-viewport modal. Seeded from what is live each time it opens.
  const [draftEntryPoint, setDraftEntryPoint] = useState(entryPoint);
  const [draftUseCase, setDraftUseCase] = useState(useCase);
  const [draftComparing, setDraftComparing] = useState(
    contentSpotMode === "compare",
  );
  const [draftTheme, setDraftTheme] = useState(theme);

  const openPanel = useCallback(() => {
    setDraftEntryPoint(entryPoint);
    setDraftUseCase(useCase);
    setDraftComparing(contentSpotMode === "compare");
    setDraftTheme(theme);
    setOpen(true);
  }, [contentSpotMode, entryPoint, theme, useCase]);

  const applyAndClose = useCallback(() => {
    onApply({
      entryPoint: draftEntryPoint,
      contentSpotMode: draftComparing ? "compare" : "prompted",
      useCase: draftUseCase,
    });
    setTheme(draftTheme);
    setOpen(false);
  }, [
    draftComparing,
    draftEntryPoint,
    draftTheme,
    draftUseCase,
    onApply,
    setTheme,
  ]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const isDirty =
    draftEntryPoint !== entryPoint ||
    draftUseCase !== useCase ||
    draftComparing !== (contentSpotMode === "compare") ||
    draftTheme !== theme;

  if (isDesktop && typeof document !== "undefined") {
    const isComparing = contentSpotMode === "compare";
    return createPortal(
      <Box className="fixed inset-y-16 right-16 xl:inset-y-24 xl:right-24 z-50 pointer-events-none flex flex-col justify-start">
        <aside
          aria-label="Demo controls"
          onMouseEnter={() => {
            isHoveredRef.current = true;
            wakeUp();
          }}
          onMouseLeave={() => {
            isHoveredRef.current = false;
            scheduleIdle();
          }}
          onFocus={() => {
            isFocusedRef.current = true;
            wakeUp();
          }}
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
              isFocusedRef.current = false;
              scheduleIdle();
            }
          }}
          onPointerDown={() => {
            wakeUp();
          }}
          className={clsx(
            "pointer-events-auto w-264 xl:w-320 max-h-full overflow-y-auto no-scrollbar bg-paper rounded-lg shadow-fab flex flex-col",
            "transition-opacity duration-300 ease-out motion-reduce:transition-none",
            isIdle ? "opacity-10" : "opacity-100",
          )}
        >
          <Cluster className="px-16 pt-14 pb-10 gap-8 justify-between border-b border-line-faint">
            <h2 className="text-subhead font-medium text-ink tracking-xs m-0">
              Demo controls
            </h2>
            <span className="text-micro font-medium tracking-lg uppercase text-ink-muted">
              Live
            </span>
          </Cluster>

          <DemoControlSections
            entryPoint={entryPoint}
            onEntryPointChange={(next) =>
              onApply({ entryPoint: next, contentSpotMode, useCase })
            }
            useCase={useCase}
            onUseCaseChange={(next) =>
              onApply({ entryPoint, contentSpotMode, useCase: next })
            }
            comparing={isComparing}
            onToggleComparing={() =>
              onApply({
                entryPoint,
                contentSpotMode: isComparing ? "prompted" : "compare",
                useCase,
              })
            }
            theme={theme}
            onThemeChange={setTheme}
          />
        </aside>
      </Box>,
      document.body,
    );
  }

  return (
    <>
      {/* Gear sits over the Coach logo in the tab bar; shrinking it is the "hidden" state,
          so there is always something to tap to bring the panel back. */}
      <Box className="stack-cell self-start justify-self-start z-50 mt-4 ml-4 pointer-events-auto">
        <button
          type="button"
          aria-label={hidden ? "Show demo controls" : "Demo controls"}
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => {
            if (hidden) {
              setHidden(false);
              return;
            }
            if (open) {
              setOpen(false);
              return;
            }
            openPanel();
          }}
          className={clsx(
            "rounded-full bg-paper text-ink shadow-fab flex items-center justify-center press-scale motion-reduce:transition-none",
            "transition-gear-collapse",
            hidden ? "w-20 h-20 opacity-40" : "w-44 h-44 opacity-100",
          )}
        >
          <Box
            className={clsx(
              "flex items-center justify-center transition-opacity duration-200 ease-out motion-reduce:transition-none",
              hidden ? "opacity-0" : "opacity-100",
            )}
          >
            <GearIcon />
          </Box>
        </button>
      </Box>

      <AnimatePresence>
        {open && (
          <motion.div
            key="demo-control-scrim"
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.2, ease: "easeOut" }}
            className="stack-cell z-50 w-full h-full bg-scrim-modal pointer-events-auto flex flex-col justify-start pt-safe-modal px-12 pb-12 overflow-y-auto no-scrollbar"
            // Only a click on the scrim itself dismisses. Relying on the panel to stop
            // propagation is fragile: a control that re-renders mid-dispatch can break the
            // chain and close the panel on every pick.
            onClick={(event) => {
              if (event.target === event.currentTarget) setOpen(false);
            }}
          >
            <motion.div
              id={panelId}
              role="dialog"
              aria-modal="true"
              aria-label="Demo controls"
              variants={prefersReducedMotion ? undefined : blurScaleVariants}
              initial={prefersReducedMotion ? false : "hidden"}
              animate={prefersReducedMotion ? { opacity: 1 } : "visible"}
              exit={
                prefersReducedMotion
                  ? { opacity: 0, transition: { duration: 0 } }
                  : "hidden"
              }
              className="w-full max-w-390 self-center bg-paper rounded-lg shadow-fab flex flex-col"
            >
              <Cluster className="px-16 pt-14 pb-10 gap-8 justify-between border-b border-line-faint">
                <h2 className="text-subhead font-medium text-ink tracking-xs m-0">
                  Demo controls
                </h2>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close demo controls"
                  className="size-44 -mr-10 rounded-full flex items-center justify-center hover:bg-well press-scale motion-reduce:transition-none"
                >
                  <img
                    src="/assets/figma/icon-close-modal.svg"
                    alt=""
                    width={16}
                    height={16}
                    className="size-16"
                  />
                </button>
              </Cluster>

              <DemoControlSections
                entryPoint={draftEntryPoint}
                onEntryPointChange={setDraftEntryPoint}
                useCase={draftUseCase}
                onUseCaseChange={setDraftUseCase}
                comparing={draftComparing}
                onToggleComparing={() => setDraftComparing((prev) => !prev)}
                theme={draftTheme}
                onThemeChange={setDraftTheme}
              />

              <Cluster className="px-16 pb-16 gap-10">
                <button
                  type="button"
                  onClick={() => {
                    setHidden(true);
                    setOpen(false);
                  }}
                  className="flex-1 min-w-0 h-44 rounded-full bg-paper text-ink border border-line-bold hover:bg-well flex items-center justify-center text-body tracking-xs press-scale motion-reduce:transition-none"
                >
                  Hide widget
                </button>
                <button
                  type="button"
                  onClick={applyAndClose}
                  className="flex-1 min-w-0 h-44 rounded-full bg-ink text-paper flex items-center justify-center text-body font-medium tracking-xs press-scale motion-reduce:transition-none"
                >
                  {isDirty ? "Apply" : "Done"}
                </button>
              </Cluster>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

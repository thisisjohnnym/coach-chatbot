import clsx from "clsx";
import { Box, Layer, LayerGrid } from "../primitives/Layout";
import { useTheme } from "../theme/ThemeProvider";

/** Lucide-style sun, 1.75 stroke — matches the Figma "Theme toggle / B Switch" icons. */
function SunIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={16}
      height={16}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
    </svg>
  );
}

function MoonIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={16}
      height={16}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
    </svg>
  );
}

const iconMotion =
  "transition-toggle motion-reduce:transition-none";

/** Day/night switch for the assistant header (Figma option B): both icons visible, an inverse thumb slides under the active one. */
export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const isLight = theme === "light";

  return (
    <Box
      as="button"
      type="button"
      role="switch"
      aria-checked={isLight}
      aria-label="Light mode"
      onClick={toggleTheme}
      className="shrink-0 rounded-pill press-scale motion-reduce:transition-none"
    >
      <LayerGrid className="w-54 h-30 p-2 rounded-pill bg-surface-glass border border-border-glass items-center">
        <Layer
          aria-hidden="true"
          className={clsx(
            "w-24 h-24 rounded-pill bg-surface-user transition-toggle motion-reduce:transition-none",
            isLight ? "translate-x-0" : "translate-x-24",
          )}
        />
        <Layer className="grid grid-cols-2 w-full">
          <Box className="w-24 h-24 flex items-center justify-center">
            <SunIcon
              className={clsx(
                iconMotion,
                isLight
                  ? "text-ink-user rotate-0 scale-100"
                  : "text-ink-sheet-muted -rotate-45 scale-90",
              )}
            />
          </Box>
          <Box className="w-24 h-24 flex items-center justify-center">
            <MoonIcon
              className={clsx(
                iconMotion,
                isLight
                  ? "text-ink-sheet-muted rotate-45 scale-90"
                  : "text-ink-user rotate-0 scale-100",
              )}
            />
          </Box>
        </Layer>
      </LayerGrid>
    </Box>
  );
}

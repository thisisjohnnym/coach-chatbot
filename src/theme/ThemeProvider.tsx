import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";

export type Theme = "light" | "dark" | "beige";

export const THEMES: readonly Theme[] = ["dark", "light", "beige"];

const STORAGE_KEY = "coach-ai-theme";
const SWITCH_ATTRIBUTE = "data-theme-switching";
const SWITCH_WINDOW_MS = 320;

function isTheme(value: unknown): value is Theme {
  return THEMES.includes(value as Theme);
}

function readStoredTheme(): Theme {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (isTheme(stored)) return stored;
  } catch {
    // Storage can be blocked (private mode); fall through to the default.
  }
  return "dark";
}

/** Sets data-theme on <html> before React renders so the first paint is already themed. */
export function applyInitialTheme(): void {
  document.documentElement.dataset.theme = readStoredTheme();
}

interface ThemeContextValue {
  theme: Theme;
  setTheme: (next: Theme) => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<Theme>(readStoredTheme);
  const switchTimer = useRef<number | undefined>(undefined);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  useEffect(
    () => () => {
      window.clearTimeout(switchTimer.current);
    },
    [],
  );

  const setTheme = useCallback((next: Theme) => {
    const root = document.documentElement;
    // Brief window where every color cross-fades (CSS in index.css); skipped for reduced motion by the global rule.
    root.setAttribute(SWITCH_ATTRIBUTE, "");
    window.clearTimeout(switchTimer.current);
    switchTimer.current = window.setTimeout(() => {
      root.removeAttribute(SWITCH_ATTRIBUTE);
    }, SWITCH_WINDOW_MS);

    setThemeState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage failures; the theme still applies for this session.
    }
  }, []);

  const value = useMemo(() => ({ theme, setTheme }), [theme, setTheme]);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used inside <ThemeProvider>");
  return ctx;
}

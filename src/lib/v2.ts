/**
 * v2 switch. One codebase, two looks:
 * - `/` and `/v2` -> audit-selected redesign (Figma "Pattern Audit & Mobbin Benchmarks")
 * - `/v1`         -> the superseded original experience, kept for reference
 *
 * Every v2 change must be wrapped in `if (IS_V2)` / `IS_V2 ? new : old`.
 * The path never changes during a session (no router), so a constant is enough.
 */
export const IS_V2: boolean =
  typeof window === "undefined" ||
  !/^\/v1(\/|$)/.test(window.location.pathname);

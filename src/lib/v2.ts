/**
 * v2 switch. One codebase, two looks:
 * - `/`    -> current experience (unchanged)
 * - `/v2`  -> audit-selected redesign (Figma "Pattern Audit & Mobbin Benchmarks")
 *
 * Every v2 change must be wrapped in `if (IS_V2)` / `IS_V2 ? new : old`.
 * The path never changes during a session (no router), so a constant is enough.
 */
export const IS_V2: boolean =
  typeof window !== "undefined" &&
  /^\/v2(\/|$)/.test(window.location.pathname);

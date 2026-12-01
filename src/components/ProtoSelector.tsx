import { Stack } from "../primitives/Layout";

const PROTOTYPES = [
  { href: "/v1", title: "Prototype 1", caption: "/v1 \u00B7 Current experience" },
  { href: "/v2", title: "Prototype 2", caption: "/v2 \u00B7 Audit redesign" },
] as const;

/**
 * Splash shown on the bare root URL (`/`). Lists every prototype route.
 * Mirrors the Figma "Prototype splash" frame (Stack header on top, row list at the bottom).
 */
export function ProtoSelector() {
  return (
    <Stack className="min-h-dvh justify-between bg-stage px-20 pt-96 pb-40">
      <Stack className="gap-12">
        <span className="text-body font-bold tracking-items text-ink-sheet">COACH</span>
        <h1 className="text-heading font-semibold tracking-tight-title text-ink-sheet">
          Prototypes
        </h1>
        <p className="text-subhead text-ink-sheet-muted">Choose a version to open it.</p>
      </Stack>

      <Stack className="gap-12">
        {PROTOTYPES.map((proto) => (
          <a
            key={proto.href}
            href={proto.href}
            className="flex items-center justify-between gap-12 rounded-sheet bg-surface-glass p-20 pr-16 transition-colors duration-200 ease-out hover:bg-surface-active focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink-sheet motion-reduce:transition-none"
          >
            <span className="flex min-w-0 flex-col gap-4">
              <span className="text-subhead font-semibold text-ink-sheet">{proto.title}</span>
              <span className="text-body text-ink-sheet-muted">{proto.caption}</span>
            </span>
            <span
              aria-hidden="true"
              className="flex size-40 shrink-0 items-center justify-center rounded-pill bg-surface-user text-subhead font-semibold text-ink-user"
            >
              {"\u2192"}
            </span>
          </a>
        ))}
      </Stack>
    </Stack>
  );
}

# Design tokens — cheat sheet

Everything you can style with. If a value is not on this page, it does not exist yet: ask or propose a token, do not hardcode one.

Defined in [`src/index.css`](../../src/index.css). Enforced by `pnpm lint`.

## Pick a token in two steps

**1. Where is it?**

| Place | What it means | Token family |
|-------|---------------|--------------|
| Light chrome | The storefront: product list, modals, product cards. Always light. | `ink`, `paper`, `well`, `line` |
| Assistant sheet | The chat panel. Flips with the theme toggle. | `on-sheet`, `sheet`, `tile`, `glass` |

**2. How loud is it?** Plain name is loudest, then `-soft`, then `-muted`, then `-faint`.

## Text

| Class | Use it for |
|-------|-----------|
| `text-ink` | Headings and body on light chrome |
| `text-ink-soft` | Product names, secondary body |
| `text-ink-muted` | Captions, disabled labels |
| `text-paper` | Any text sitting on a black or dark fill |
| `text-paper-muted` | Secondary text on a dark fill |
| `text-on-sheet` | Body text in the assistant sheet |
| `text-on-sheet-soft` | Secondary text in the sheet |
| `text-on-sheet-muted` | Captions in the sheet |
| `text-on-sheet-faint` | The quietest sheet text, e.g. the disclaimer |
| `text-on-user` | Text inside the user's own chat bubble |

## Backgrounds

| Class | Use it for |
|-------|-----------|
| `bg-paper` | White page and card surfaces |
| `bg-ink` | Black buttons and chips |
| `bg-ink-soft` | The dark storefront tab bar |
| `bg-well` | Recessed areas: image wells, hover on white controls |
| `bg-photo` | Product photo backdrop in compare header cards |
| `bg-portrait` | Model photo backdrop |
| `bg-stage` | Black letterbox behind the phone frame on wide screens. Fixed, so it does not follow the theme |
| `bg-sheet` | The assistant sheet itself |
| `bg-sheet-wash` | The overlay wash on top of the sheet |
| `bg-tile` / `bg-tile-hover` | Cards inside the sheet, and their hover state |
| `bg-glass` | Translucent chips and icon buttons in the sheet |
| `bg-dock` | The message input dock |
| `bg-selector` | The floating selector pill |
| `bg-active` | Pressed or selected state |
| `bg-user` | The user's own chat bubble |
| `bg-scrim` | Dims the page behind the sheet |
| `bg-scrim-modal` | Dims the page behind a modal |
| `bg-success` | The green "recommended" badge |
| `bg-orb` | The small orb dot |

## Borders

All hairlines are one family. Strongest first.

| Class | Use it for |
|-------|-----------|
| `border-ink` | Black border on a selected card |
| `border-line-strong` | The search field outline |
| `border-line-bold` | Outlined buttons and chips |
| `border-line` | The default hairline |
| `border-line-faint` | The quietest rule, e.g. between modal sections |
| `border-line-glass` | Hairline on glass elements in the sheet |
| `border-line-glass-soft` | A softer version of the same |
| `border-line-dashed` | Dashed empty slots |
| `border-line-divider` | Dividers inside the sheet |
| `border-line-dock` | Outline of the input dock |

## Type scale

| Class | Size |
|-------|------|
| `text-micro` | 10px |
| `text-caption` | 12px |
| `text-body` | 14px |
| `text-subhead` | 16px |
| `text-title` | 20px |
| `text-heading` | 24px |

Faces: `font-sans` is the default (Helvetica Neue Extended). `font-roman` is the narrower Roman face.

Letter-spacing: `tracking-tight` (-0.4px), `tracking-xs` (0.2px), `tracking-sm` (0.4px), `tracking-lg` (2px).

## Corners

One size ramp. Use `rounded-full` for pills.

| Class | Size |
|-------|------|
| `rounded-xs` | 2px |
| `rounded-sm` | 4px |
| `rounded-md` | 5px |
| `rounded-lg` | 8px |
| `rounded-xl` | 10px |
| `rounded-2xl` | 20px |
| `rounded-3xl` | 30px |
| `rounded-full` | Pill |

Side variants work as usual: `rounded-tl-xl`, `rounded-t-3xl`.

## Shadows, motion, blur

| Class | Use it for |
|-------|-----------|
| `shadow-bubble` | Chat bubbles and cards |
| `shadow-fab` | The floating launcher button |
| `shadow-ad-prompt` | Ad prompt cards |
| `shadow-prompt-chip` | Contextual prompt chips in the SRP prompt rail |
| `shadow-resume-pill` | The resume pill |
| `shadow-scroll-cue` | The scroll cue in the sheet |
| `ease-premium` | The default curve for almost everything |
| `ease-sheet-ios` | Sheet open and close only |
| `backdrop-blur-subtle` | The 2px blur behind glass chips |

## Spacing

The spacing scale is 1px, so `p-16` is 16px and `gap-12` is 12px. Numbers match the Figma 430x930 frames one to one.

## How the theme works

Sheet tokens flip with the theme. There are three: **dark**, **light**, and **beige** (Figma "flows - Coach beige", node 2688:137075). Their raw values live in one block per theme in [`src/index.css`](../../src/index.css):

```mermaid
flowchart LR
  dark["--t-sheet in [data-theme=dark]"] --> token["--color-sheet"]
  light["--t-sheet in [data-theme=light]"] --> token
  beige["--t-sheet in [data-theme=beige]"] --> token
  token --> util["bg-sheet"]
```

The rule is mechanical: **`--t-foo` is the raw value behind the `foo` token.** To change a sheet colour, edit all three `--t-` blocks. Never edit `@theme inline`, which only wires the pairs together.

Every theme must declare the **full** `--t-*` set. A role left out silently inherits whatever the previous block set, which is how white-on-white text and dark halos on light sheets get shipped. `pnpm lint` fails on any role missing from any theme.

To style something for one theme only, use the `theme-light:` or `theme-beige:` variants.

Anything declared in plain `@theme` is fixed and does not flip.

A nested `[data-theme="dark"]` inside a light page still resolves to dark, which is how the Stories ad stays dark on a light page.

## Rules

1. No raw hex, `rgb()`, arbitrary values like `p-[17px]`, or inline `style={{...}}` for design values.
2. No Tailwind palette classes such as `bg-gray-100`.
3. Need a value that has no token? Stop and propose a token.
4. An escape hatch needs a one-line `// design-system-escape:` comment above it.

`pnpm lint` fails the build on all of the above, and on any retired token name from before the December 2026 cleanup. The error message names the replacement.

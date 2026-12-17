# Figma flows page — component library (agent guide)

Use this before any design sync on the Coach AI Gift Assistant **flows** page. Goal: reuse the page-only library, avoid raw frames when a component exists, and only create comps for real gaps.

## Source of truth

| Item | Value |
|------|--------|
| File | [Coach NA AI Gift Assistant](https://www.figma.com/design/SuiCDqhMJKC3wy4zFlDAeY/Coach-NA-AI-GIft-Assistant) (`SuiCDqhMJKC3wy4zFlDAeY`) |
| Library page node | `2730:20` — named `⭐ Component library`. **Every main component lives here**, on no other page. |
| Library sections | `⭐ Chat assistant · Component library` (`2236:11833`) and `⭐ Chat assistant · v2 & brand variants` (`2733:335`) |
| Theme pages | `⭐ flows - light` (`2014:12341`), `⭐ flows - dark brown` (`2688:40166`), `⭐ flows - Coach beige (wip)` (`2688:137075`) |
| Naming prefix | `Chat flows only / …` |
| Theme collection | `Chat theme` — `VariableCollectionId:2350:20`, modes `Light=2350:0` / `Dark=2350:1` / `Coach Beige=2731:0` |
| Primitives collection | `Chat primitives` — `VariableCollectionId:2443:20`, single `Value` mode, hidden from publishing |
| Scope | **File-local.** The mains on `2730:20` back instances on all three theme pages. Other Figma pages keep their own comps. |

Code UI lives under `src/components/` + `src/data/catalog.ts`. Figma documents flows; it is not a published team library yet.

---

## File structure & theming rules

These rules were set during the December 2026 cleanup. Breaking them re-creates the mess.

### Page map

| Page | Node ID | Role |
|------|---------|------|
| `     ↳ ⭐ Component library` | `2730:20` | **Every main component in the file.** Pinned to Light (`2350:0`). No flow screens live here. |
| `     ↳ ⭐ flows - light` | `2014:12341` | Shipped screens in Light. Pinned to `2350:0`. |
| `     ↳ ⭐ flows - dark brown` | `2688:40166` | The same flows in Dark. Pinned to `2350:1`. |
| `     ↳ ⭐ flows - Coach beige (wip)` | `2688:137075` | The same flows in Coach Beige, plus the 3-way theme comparison board. Pinned to `2731:0`. |
| `     ↳ 🧪 explorations & audits` | `2423:20` | Benchmarks, audits, theme-toggle options. Never shipped. |
| `     ↳ 🧪 Direction 3 · Answer-first search` | `2474:20` | Third concept direction: the search bar *is* the assistant. 18 mobile screens at 430 (screens 16–18 are the long-query scenario), 3 desktop frames at 1440, and a rationale board. Pinned to Light (`2350:0`). Page-local components are prefixed `_D3 / …` and live on `_D3 shelf / …` frames at `x -2800`; they must never be published. Exploration only — do not instance from it on the flows page. |
| `     ↳ 🧪 Direction 4 · Conversational SRP` | `2541:20` | Fourth concept direction: the search results page keeps its grid, and a signal on it starts the conversation. One shared control screen plus three concepts at 430 — A signal card in the grid (`2546:177`–`2546:585`), B ask row under the search bar (`2548:533`–`2548:941`), and **C, the chosen concept**, a floating signal that docks as a persistent answer (`2564:1360`–`2567:1992`, six screens) — plus a comparison board (`2553:1315`). Every screen uses an **8px horizontal gutter** (not the 20px used elsewhere), so product cards are 203 wide and full-width components are 414. Pinned to Light (`2350:0`). Page-local components are prefixed `_D4 / …` and live on `_D4 shelf / …` frames at `x -2800`; they must never be published. Exploration only — do not instance from it on the flows page. |
| `📦 Archived · light mode copy (do not use)` | `2344:28950` | The old second copy of every screen, kept for reference only. Do not edit or instance from it. |

Status glyphs prefix page and section names: `⭐` source of truth, `✅` shipped/approved, `🟡` in progress, `🧪` exploration, `🖼️` reference, `📦` archived. One glyph, at the front; swap the glyph when status changes and leave the rest of the name alone.

### One library, three theme pages

The three theme pages exist so the team can review each theme side by side without flipping a mode. They are **not** independent designs — every page instances the same mains from `2730:20`, and the only thing that differs is the page's pinned `Chat theme` mode, set via `page.setExplicitVariableModeForCollection(collection, modeId)`.

| Page | Pinned mode | Mirrors |
|------|-------------|---------|
| `flows - light` | `Light` (`2350:0`) | `<html data-theme="light">` |
| `flows - dark brown` | `Dark` (`2350:1`) | `<html data-theme="dark">`, the default in `src/index.css` |
| `flows - Coach beige (wip)` | `Coach Beige` (`2731:0`) | **No code equivalent yet** — Figma-only brand exploration |

Rules that keep this from rotting:

- **Fix the main, never the page.** A visual change made on one theme page is drift. Edit the component on `2730:20` and all three pages inherit it.
- **Never duplicate a page or section to show a theme.** If a colour does not flip, that layer is missing a binding — bind it, do not repaint it.
- **Copy/paste between theme pages duplicates mains.** See the duplicate-main warning in the gotchas below; this already happened twice and had to be reconciled.
- Coach Beige is an exploration pending brand sign-off. Do **not** add a beige theme to `src/index.css` until that decision lands.

#### Coach Beige brand deltas

Beige is not just a recolour — brand may pick either treatment, so the differences are modelled as **component variants**, not as separate screens:

| Difference | Component | Light / Dark | Coach Beige |
|-----------|-----------|--------------|-------------|
| Composer | `Composer / Input + disclaimer` (`2734:356`) | `Style=Dock` | `Style=Floating pill` |
| Cold start header | `Header` (`2236:15495`) | `State=Welcome` | `State=Welcome centered` |

Everything else (grabber, glass user bubble, v2 spec rows) is shared across all three themes.

### Token layers

1. `Chat theme` — 28 role variables, grouped `surface/…`, `text/…`, `line/…` plus a few non-colour roles. **This is the only layer you apply to a layer.** Each holds a Light, a Dark and a Coach Beige value.
2. `Chat primitives` — 42 raw values that the role variables alias. Hidden from publishing so they never appear in a consumer's picker. **Never bind a layer directly to a primitive.**

The Coach Beige primitives added in Dec 2026 are `beige/50` (`#fbf2e9`), `beige/100` (`#eadacb`), `beige/100-a00`, `brown/400` (`#9c8f83`), `brown/500` (`#7b6754`), `brown/600` (`#715d4b`), `brown-a/12` and `brown-a/20`.

Since the December 2026 token cleanup, **each role variable's leaf name is the code token name**: `surface/paper` is `--color-paper`, `text/on-sheet-muted` is `--color-on-sheet-muted`, `line/glass` is `--color-line-glass`. The group prefix exists only to keep the Figma picker navigable. The full code-side list is [`docs/design/tokens.md`](tokens.md).

All 19 colour roles that have a code token carry WEB code syntax, so Dev Mode shows the real CSS variable, and **all 19 now resolve to exactly the code value in both modes — there is no remaining drift.** Legacy collections (`Legacy · imported colors`, `Legacy · MVP Nav Prototype`) are hidden from publishing and must not be used for new work.

| Figma role | Code token |
|------------|-----------|
| `surface/paper` | `--color-paper` |
| `surface/sheet` | `--color-sheet` |
| `surface/sheet-overlay` | `--color-sheet-wash` (mode-split, see below) |
| `surface/user` | `--color-user` |
| `surface/dock` | `--color-dock` |
| `surface/tile` | `--color-tile` |
| `surface/glass` | `--color-glass` |
| `surface/scrim` | `--color-scrim` |
| `text/ink` | `--color-ink` |
| `text/paper` | `--color-paper` (on photography) |
| `text/on-sheet` | `--color-on-sheet` |
| `text/on-sheet-muted` | `--color-on-sheet-muted` |
| `text/on-sheet-faint` | `--color-on-sheet-faint` |
| `text/on-user` | `--color-on-user` |
| `line/glass` | `--color-line-glass` |
| `line/glass-soft` | `--color-line-glass-soft` |
| `line/dock` | `--color-line-dock` |
| `line/dashed` | `--color-line-dashed` |
| `line/divider` | `--color-line-divider` |

No code token yet: `surface/slot`, `surface/fade`, `surface/fade-clear`, `surface/grabber`, `accent/positive*`, `effect/glow`, `theme/name`.

> **`surface/grabber` (`VariableID:2731:28`)** was added for the sheet grabber bar: Light `black-a/20`, Dark `white-a/30`, Coach Beige `brown/500`. The code equivalent is the `bg-on-sheet opacity-55` pill in `AssistantSheetShell.tsx`. **The two are not the same size** — code draws 36×5, the Figma grabber is 55×3, taken from the designer's beige exploration. Reconcile before building the beige theme in code.

> **`surface/sheet-overlay` is mode-split — read this before using it.** It is the one variable that maps to **two different code tokens** depending on theme:
>
> | Mode | Figma value | Code token |
> |------|-------------|------------|
> | Light | `#f0f0f0` | `--color-sheet` (exact) |
> | Dark | `rgba(0,0,0,0.40)` | `--color-sheet-wash` (exact) — **not** `--color-sheet` |
>
> In dark the code paints a brown glass image and lays the wash over it, so Figma collapsed two layers into one variable. The real sheet colour lives on **`surface/sheet`** (formerly `doc/shelf`), which now matches `--color-sheet` exactly in both modes. The old `surface/sheet` / `doc/shelf` name swap flagged in earlier versions of this doc is resolved: renaming moved labels only, because bindings are by variable id.

If a needed colour has no role token, **ask before hardcoding** — same rule as the code design-system lint.

### Underscore prefix

Main components that must not ship in the library are prefixed `_` (26 of them, on the WIP / reference / archive pages). Figma excludes `_`-prefixed components from publishing. The flows page depends on **zero** `_` components, so it is fully self-contained on the `Chat flows only / …` library — keep it that way.

---

## Agent rules (do these in order)

1. **Inventory first.** Open / query section `2236:11833`. Match by name prefix before drawing anything.
2. **Instance, don’t redraw.** Prefer `createInstance()` + text/image overrides. Never rebuild User bubble, Header, Composer, etc. as loose frames.
3. **Create only gaps.** If nothing matches, add a main under the library section (`Main components` shelf for that category), name it `Chat flows only / Category / Name`, set a one-line `description`, then instance into flow screens.
4. **Edit the main, not every screen.** Visual fixes go on the component; screens inherit.
5. **Do not detach** unless the user explicitly asks.
6. **Shell clone ≠ content.** Cloning a chat screen brings Header / PLP / Composer instances. Thread body you add must still use message / product / prompt comps — not new raw bubbles.
7. **Out of default scope unless asked:** glass orb polish, Stories variant (`detectStoriesVariant` in `App.tsx`).

---

## Decision tree: instance vs new comp

```
Need a UI piece on a flow screen?
        │
        ▼
Does a Chat flows only / … name match? ──yes──► createInstance + overrides
        │
        no
        ▼
Can 2+ existing comps compose it? ──yes──► stack instances (e.g. label + bubble + card)
        │
        no
        ▼
Is it on the gap backlog below? ──yes──► create main in library section first, then instance
        │
        no
        ▼
Ask before inventing. Do not drop a raw frame “bubble/card/CTA” on a screen.
```

Quick tests:

| Situation | Action |
|-----------|--------|
| Same role as catalog row (bubble, typing, header control, rec card, compare CTA) | Instance that row |
| Same role, different copy/image | Instance + override text/fills |
| New role, no catalog row | Library main → then instance |
| Temporary layout scaffold | OK as auto-layout wrapper only — no styled one-off controls inside |

---

## Do not rebuild (blacklist)

Never recreate these as loose frames/groups on flow screens. Always instance from the library:

| Instead of raw… | Use |
|-----------------|-----|
| White user chat pill | `Messages / User bubble` (`2236:11895`) |
| White assistant text pill | `Messages / Assistant bubble` (`2236:11913`) |
| Coach AI + bubble (+ typing) | `Messages / Response content` or `Assistant response` |
| Loading dots | `Status / Typing` |
| Soft sheet header / New chat / X | `Header` set + `Controls / New chat` + `Controls / Close` |
| Follow-up field + disclaimer | `Composer / Input + disclaimer` set — pick `Style=Dock` or `Style=Floating pill` |
| Inset pill composer on beige | The same set, `Style=Floating pill`. Do **not** draw a one-off pill. |
| Product card in thread | `Products / Recommendation card` |
| Large prompt / starter card | `Prompts / Quick reply` |
| Stacked follow-ups | `Prompts / Next steps` (v2) |
| Sheet grabber bar | Already inside every `Header` variant — do not add a second one |
| Compare attribute row | `Compare / Spec row` |
| Content-spot interstitial | `Content Spot / Assistant ad` |
| Compare Add to bag / View details | `Compare / Add to bag`, `View details`, or `Conversion column` |
| Viewed pill on PLP | `Badges / Viewed` on a **Row/Product** wrapper |
| Action glyph (plus / edit / confirm / ai / …) | `Actions / Icon` set — never raw vectors in Slot / Selfie cards |

If a screen already has a raw stand-in for anything above, **replace it with an instance** rather than restyling the raw frame.

---

## Library catalog

Stable IDs for the flows page. Prefer these over recreating.

### Messages

| Component | Node ID | Use for |
|-----------|---------|---------|
| `Chat flows only / Messages / User bubble` (set) | `2738:376` | User prompts. `Style=Solid` (`2236:11895`, the v1 ink pill) / `Style=Glass` (`2738:373`, the v2 glass + hairline treatment shipped in `USER_BUBBLE_SURFACE`). All three theme pages use **Glass**. Also carries `Show Icon` (boolean). |
| `Chat flows only / Messages / Assistant bubble` | `2236:11913` | Plain assistant text pill. 14px copy, `rounded-tl-xs` corner, vertical HUG. |
| `Chat flows only / Messages / Response content` | `2236:11907` | Coach AI label + bubble stack |
| `Chat flows only / Messages / Assistant response` | `2236:11901` | Response + typing row |

### Status & feedback

| Component | Node ID | Use for |
|-----------|---------|---------|
| `Chat flows only / Status / Typing` | `2236:11918` | Loading dots |
| `Chat flows only / Feedback / Answer rating` | `2236:15331` | Thumbs / “How was my answer?” |

### Prompts

| Component | Node ID | Use for |
|-----------|---------|---------|
| `Chat flows only / Prompts / Next steps` | `2739:396` | **v2 default.** "Best next steps" caption over stacked 44px pills — matches `V2FollowUpPills`. Use this, not `Suggestion list`. |
| `Chat flows only / Prompts / Next step pill` (set) | `2739:373` | One pill; `State=Default` / `State=Selected`, `Label` text property. 44px min height, hugs its label. |
| `Chat flows only / Prompts / Suggestion list` | `2236:11926` | **v1 only.** Three-tile stacked follow-ups. Superseded by `Next steps`; kept for the v1 screens still wired to it. |
| `Chat flows only / Prompts / Quick reply` (set) | `2236:11935` | Large prompt cards; variants `active=no` / `active=yes` |

### Products

| Component | Node ID | Use for |
|-----------|---------|---------|
| `Chat flows only / Products / Recommendation card` (set) | `2236:11963` | Product cards in thread; variants `show color=false` / `true` |
| `Chat flows only / Products / Match tag` | `2740:419` | v2 "why it matches" pill (104×20, `Label` text property). Sits above a Recommendation card; pair with `show color=true` for the colourway swatches. |

### Header & chrome

| Component | Node ID | Use for |
|-----------|---------|---------|
| `Chat flows only / Header` (set) | `2236:15495` | Soft sheet header, 9 `State` variants. Prefer **Conversation** / **Compact** states that match the code soft header (ghost New chat + divider + X, no white pill). **Every variant carries the `Grabber bar`** — an absolutely positioned 55×3 pill bound to `surface/grabber`, centre-constrained at `y 7`. `State=Welcome centered` is the Coach Beige cold start: no close control, 24px centred title. |
| `Chat flows only / Controls / New chat / 1` | `2236:15204` | Ghost new-chat control |
| `Chat flows only / Controls / New chat / 2` | `2236:15303` | Alt / dark preview |
| `Chat flows only / Controls / Close / 1` | `2236:15095` | Close X |
| `Chat flows only / Controls / Close / 2` | `2236:15180` | Alt close |
| `Chat flows only / Controls / Entry button` | `2236:14984` | Entry CTA |
| `Chat flows only / Composer / Input + disclaimer` (set) | `2734:356` | Follow-up field + disclaimer. `Style=Dock` (`2236:11836`) is the Light / Dark default; `Style=Floating pill` (`2734:349`) is the Coach Beige treatment — an inset white pill with plus, mic and a filled send button. Brand picks one; swap the variant on every instance of a page. |
| `Chat flows only / Identity / Assistant label / 1` | `2236:15034` | “Coach AI” label |
| `Chat flows only / Identity / Assistant label / 2` | `2236:15079` | Alt label |
| `Chat flows only / Entry / Recovery launcher` | `2236:12012` | Dismissed / recovery entry |
| `Chat flows only / Welcome / Assistant visual` | `2236:11945` | Welcome visual (not a full orb-flow rebuild) |

### Actions & badges

| Component | Node ID | Use for |
|-----------|---------|---------|
| `Chat flows only / Actions / Icon` (set) | `2236:11851` | `Icon=ai\|selfie\|compare\|chat\|find\|voice\|plus\|confirm\|edit\|upload\|change` — always instance this set; never paste raw vectors. Code assets: `upload` → `icon-upload-white.svg` (`2320:31910`), `change` → `icon-change-black.svg` (`2320:32248`), white `plus` → `icon-add-white.svg` |
| `Chat flows only / Badges / Viewed` | `2270:11470` | PLP “Viewed” pill — place on **Row/Product** wrappers; you cannot append into locked product instances |

### Content spot

| Component | Node ID | Use for |
|-----------|---------|---------|
| `Chat flows only / Content Spot / Assistant ad` (set) | `2262:11700` | Interstitial ad; `Mode=General` / `Mode=Compare` |

### Compare conversion

| Component | Node ID | Use for |
|-----------|---------|---------|
| `Chat flows only / Compare / Add to bag` | `2272:11505` | Primary white pill CTA |
| `Chat flows only / Compare / View details` | `2272:11510` | Underlined secondary |
| `Chat flows only / Compare / Conversion column` | `2272:11512` | Thumb + name/price + both CTAs (one side of footer) |
| `Chat flows only / Compare / Slot empty` | `2283:13332` | Dashed “Tap to pick” slot (`CompareFlowView` empty slot) |
| `Chat flows only / Compare / Slot filled` | `2283:13355` | Selected slot wrapper (embeds Recommendation card) |
| `Chat flows only / Compare / Spec row` | `2371:13810` | **v2 shared spec row** — one uppercase label over a left and right value, with a hairline divider. Text properties `Label`, `Left Value`, `Right Value`. Three of these replace the old six side-by-side attribute columns. Mirrors `specRows` in `CompareResultsV2.tsx`. |

### Outfit

| Component | Node ID | Use for |
|-----------|---------|---------|
| `Chat flows only / Outfit / Selfie empty` | `2281:13196` | Dashed “Pick a selfie” card; `upload` icon in 32px glass circle |
| `Chat flows only / Outfit / Selfie picked` | `2281:13197` | “Your look” card with media + caption; white footer ends in divider + `change` icon |

### v2 & brand variants section (`2733:335`)

A second section on the library page, at `x 6900`, holding the components added during the Dec 2026 `/v2` sync. It is separate from `2236:11833` only because that section's shelf grid is tight — treat both as one library.

| Shelf | Holds |
|-------|-------|
| `Composer / Input + disclaimer (brand variants)` | The `Dock` / `Floating pill` set (`2734:356`) |
| `Messages / User bubble (v1 / v2)` | The `Solid` / `Glass` set (`2738:376`) |
| `Prompts / Next steps (v2)` | `Next steps` (`2739:396`) + `Next step pill` set (`2739:373`) |
| `Products / Match tag (v2)` | `Match tag` (`2740:419`) |
| `Compare / Spec row (v2)` | `Compare / Spec row` (`2371:13810`) |

### Screen mains (shelf `2425:13822`)

Older mains that the flow screens are **actually wired to**. They used to live on `↳ 🟡 Johnny's WIP`; they were moved onto the library shelf so the flows page has no cross-page component dependency. Keep them until the screens are migrated to the curated comps above — do not delete.

| Component | Node ID | Instances on flows | Curated replacement |
|-----------|---------|--------------------|---------------------|
| `Chat flows only / Screen mains / Product card` (set) | `1845:30779` | 294 | `Products / Recommendation card` (`2236:11963`) |
| `Chat flows only / Screen mains / Action icon` (set) | `2009:23019` | 65 | `Actions / Icon` (`2236:11851`) |
| `Chat flows only / Screen mains / Quick reply` (set) | `2009:23931` | 27 | `Prompts / Quick reply` (`2236:11935`) |
| `Chat flows only / Screen mains / Assistant bubble` | `2009:23674` | 23 | `Messages / Assistant bubble` (`2236:11913`) |
| `Chat flows only / Screen mains / Assistant response` | `2009:23684` | 13 | `Messages / Assistant response` (`2236:11901`) |
| `Chat flows only / Screen mains / Typing dots` | `2009:23665` | 2 | `Status / Typing` (`2236:11918`) |

> **Resize warning.** `Assistant response` (212×58) is fixed-size and sits inside an auto-layout shelf. Appending it to a stretching parent silently inflates it to ~390px tall and that propagates to every instance. After moving it, assert `layoutAlign === 'INHERIT'`, `layoutSizingVertical === 'FIXED'` and the exact width/height above.
>
> `Screen mains / Assistant bubble` (`2009:23674`) and `Messages / Assistant bubble` (`2236:11913`) are **no longer fixed height** — the `/v2` sync set both to `layoutSizingVertical = 'HUG'` so the 14px copy stops clipping. They now measure 212×70. The nested bubble instances inside `Response content` (`2236:11907`) and `Assistant response` (`2236:11901`) were set to HUG for the same reason.

Compare `Slot empty` / `Slot filled` follow the same pattern: white `plus` in the 32px glass circle (`bg-surface-glass` + `border-glass-soft`), and filled slots use a white name/price footer with divider + `change` icon instead of an edit overlay.

---

## Code ↔ Figma map

| Code | Figma comps / notes |
|------|---------------------|
| `ContentSpotAd.tsx` / `PromptCardsAdBody` | Content Spot / Assistant ad |
| `AssistantSheetShell` soft header | Header set + New chat / Close |
| `ChatThreadView.tsx` | User bubble (`Style=Glass`), Assistant response, Typing, Prompts / Next steps |
| `CompareFlowView.tsx` | Slot empty/filled, Quick reply confirm tiles, Recommendation card, Conversion column / Add to bag / View details, Answer rating |
| `CompareResultsV2.tsx` | `Compare / Spec row` ×3 (Price, Silhouette & carry, Hardware & detail) + the `Split AI verdict` block + Answer rating |
| `V2ChatParts.tsx` | `Messages / User bubble` `Style=Glass`, `Prompts / Next steps`, `Products / Match tag` |
| `ProductPickerModal.tsx` | **Gap** — no flows screen yet |
| `OutfitFlowView.tsx` | Messages + `Look context bar (pinned)` + AI Styling Note bubble + Recommendation card + Prompts / Next steps |
| `OutfitPhotoSourceSheet.tsx` | The `Upload card` block on the *outfit awaiting selfie* screens (header + 3 source rows + privacy microcopy) |
| `PlpListing.tsx` | Mostly page chrome; Viewed badge on rows |
| `LiquidOrb` / `GlassOrb` | Out of default sync scope |
| Stories path in `App.tsx` | Out of default sync scope |
| Copy / bags | `src/data/catalog.ts` |

### Code Connect

Six components have Code Connect templates, so Dev Mode shows the real React snippet instead of generated CSS. Config lives in `figma.config.json`; templates live in `src/figma/*.figma.ts`.

| Figma component | Node ID | Template | React component |
|-----------------|---------|----------|-----------------|
| `Identity / Assistant label / 1` | `2236:15034` | `src/figma/AssistantLabel.figma.ts` | `AssistantLabel` (`V2ChatParts.tsx`) |
| `Products / Recommendation card` (set) | `2236:11963` | `src/figma/V2BagCard.figma.ts` | `V2BagCard` (`V2ChatParts.tsx`) |
| `Prompts / Suggestion list` | `2236:11926` | `src/figma/V2FollowUpPills.figma.ts` | `V2FollowUpPills` (`V2ChatParts.tsx`) |
| `Composer / Input + disclaimer` | `2236:11836` | `src/figma/ChatInputDock.figma.ts` | `ChatInputDock` |

Two mappings are now stale and should be re-pointed next time Code Connect is touched: `Composer / Input + disclaimer` maps to `2236:11836`, which is now the `Style=Dock` **variant** rather than the set (`2734:356`), and `V2FollowUpPills` maps to the v1 `Suggestion list` rather than the new `Prompts / Next steps` (`2739:396`).
| `Content Spot / Assistant ad` (set) | `2262:11700` | `src/figma/ContentSpotAd.figma.ts` | `ContentSpotAd` |
| `Entry / Recovery launcher` | `2236:12012` | `src/figma/ClosedFloatingOverlay.figma.ts` | `ClosedFloatingOverlay` |

Rules when adding more:

- **Parserless `.figma.ts` only.** Never `.figma.tsx`, never `figma.connect()`. Default-export `{ example: figma.code\`…\`, imports, id, metadata }`.
- Keep the three header comments (`// url=`, `// source=`, `// component=`). The `url` uses the node ID with `:` replaced by `-`.
- A `getEnum` map must list **every** Figma variant value.
- Never invent a prop that is not in the component's real `Props` interface.
- `src/figma` is excluded from the root `tsconfig.json` because the templates import the virtual `figma` module that only the Code Connect CLI resolves. Typecheck them with `./node_modules/.bin/tsc -p src/figma/tsconfig.json`.

Publishing the mappings requires a Figma personal access token with Code Connect write scope, plus the components to be published to the org library first:

```bash
export FIGMA_ACCESS_TOKEN=…   # terminal session only — never commit this
pnpm exec figma connect publish
```

---

## Flow sections, per theme page

The same four flows exist on all three theme pages. When you change a flow, change it on all three.

| Section | Light `2014:12341` | Dark `2688:40166` | Beige `2688:137075` |
|---------|--------------------|-------------------|---------------------|
| `✅ Chat flow · Content Spot → Cold Start → Chat` | `2014:12343` | `2688:40167` | `2741:9867` |
| `✅ Chat flow · Content Spot → Prompt → Chat` | `2014:13270` | `2688:43005` | `2688:139234` |
| `✅ Compare flow · Content Spot → Cold Start → Compare` | `2014:18298` | `2688:41726` | `2688:137955` |
| `✅ Outfit flow · Content Spot → Cold Start → Outfit` | `2272:11606` | `2688:44435` | `2688:139803` |

Light-only extras: `✅ Interstitial Ad · standalone screen` (`2334:45011`), `🧪 Other · spare screens` (`2048:41897`), `🧪 Other scenarios` (`2259:46224`), and three `interaction notes` boards. Beige-only: `🧪 Theme comparison · White vs Beige vs Dark brown` (`2741:9866`), the 3-way board for brand review.

> The `interaction notes` boards on the Light page embed **stale copies** of the old 6-row compare layout. They were deliberately left alone during the `/v2` sync because they are annotation artifacts, not flow screens. Refresh them only if someone is still reading them.

Sheet scroll viewport inside chat shells is typically **~430×482** and clips a taller `Container`. Sticky “option pills” / mid-flow chips stay in the sheet; scrolling the container to show bottom CTAs can collide with them — hide only the sticky overlays for that scrolled state, or build a dedicated scrolled screen from instances.

---

## Gap backlog (tied to code)

Create library mains under `2236:11833` before using these on screens. Prefer composing from existing comps until a main exists.

| Status | Needed Figma main | Code owner | Interim (reuse) |
|--------|-------------------|------------|-----------------|
| Covered | `Chat flows only / Outfit / Selfie empty` (`2281:13196`) | `OutfitFlowView.tsx` + `OUTFIT_SELFIE_PREVIEW` | Instance this main |
| Covered | `Chat flows only / Outfit / Selfie picked` (`2281:13197`) | Same | Instance this main |
| Covered | Outfit follow-ups | `OutfitFlowView.tsx` / `OUTFIT_MATCH_REPLY` | `Prompts / Suggestion list` |
| Covered | Compare conversion CTAs | `CompareFlowView.tsx` | Compare / Add to bag, View details, Conversion column |
| Covered | Compare slot empty / filled | `CompareFlowView.tsx` `renderSlot` | Slot empty / Slot filled |
| Covered | Compare confirm tiles | `CompareFlowView.tsx` confirm actions | `Prompts / Quick reply` (`active=yes` / `no`) + “Pick an option to continue” |
| Open | Product picker modal | `ProductPickerModal.tsx` | No flows screen yet — add when documenting picker open state |
| Won’t-fix | Glass / liquid orb polish | `LiquidOrb.tsx`, `liquidOrb/GlassOrb.tsx` | Out of scope unless user asks |
| Won’t-fix | Stories variant screens | `App.tsx` (`detectStoriesVariant`), `STORIES_*` in `catalog.ts` | Out of scope unless user asks |

### Hug / clipping checklist

Same failure mode as the old selfie caption (FIXED parent + long text):

| Node | Expected |
|------|----------|
| `Outfit / Selfie picked` | `primaryAxisSizingMode: AUTO`; caption `textAutoResize: HEIGHT` |
| `Messages / User bubble` + `Assistant bubble` | Counter/primary hug so long copy isn’t clipped at 46px |
| `Compare / Slot empty` | Fixed min size OK (`~176×228`); label centered |
| Recommendation / Slot filled titles | Prefer truncate/HEIGHT — avoid FIXED caption frames for multi-line copy |

**Outfit screens:** thread content should be Messages + Outfit selfie + Recommendation card + Suggestion list instances. Layout wrappers (`selfie stage`, `outfit results`, `bag row`) may stay as plain auto-layout frames.

When a gap closes: add the catalog row, update the Code ↔ Figma map, set this row to Covered (or delete it).

---

## Figma Plugin API gotchas (from real syncs)

- **FILL / HUG:** Append into an auto-layout parent first, then set `layoutSizingHorizontal/Vertical` to `FILL` / `HUG`. `resize()` resets sizing to FIXED — set hug modes after.
- **Collapsed height:** If a card/footer is ~10–16px tall, parent `primaryAxisSizingMode` is often FIXED — set `AUTO` on vertical stacks (and `counterAxisSizingMode = AUTO` on horizontal stacks that should hug height).
- **Component sets:** Creating a set can squash variant height — verify ~430-wide sheet comps stay full height after `combineAsVariants` / set edits.
- **Instances are sealed:** Cannot `appendChild` into an instance. Badge overlays go on a wrapping frame (e.g. `Row/Product`).
- **Assets:** Upload via MCP `upload_assets`; match image hashes carefully (wrong lifestyle image has shipped before).
- **Text:** Load the node’s current fonts via `getStyledTextSegments(['fontName'])` before editing characters.
- **Contrast:** Product titles on dark sheet use light ink; summary frames must not keep white fills with white text.
- **Session:** Keep the same Figma `sessionId` for the file task; switch page with `await figma.setCurrentPageAsync` once per `use_figma` call.

### Multi-page sync gotchas (from the Dec 2026 `/v2` sync)

- **`query()` does not cross into a nested instance.** `block.query('TEXT')` returns text nodes in plain frames but stops at an `INSTANCE` boundary. To reach the copy inside a nested `Assistant bubble`, grab the instance first and query **from it**: `block.children.find(c => c.type === 'INSTANCE').query('TEXT')`. Silent no-ops here look like a successful run.
- **Never match instances by layer name across screens.** Screen-level instance names drift to things like `Frame 2147229766`, so a name filter silently misses them. Resolve identity instead: `const mc = await inst.getMainComponentAsync(); mc.parent.id === '<set id>'`. Pre-filter on a cheap sync check (`inst.componentProperties?.Style`) so you only await on real candidates.
- **Query results go stale after you mutate.** Build the array, then wrap per-node property access in `try/catch` — editing a variant set can invalidate nested node ids captured earlier in the same loop, and one stale node throws the whole script.
- **Copying screens between pages duplicates the mains.** Both the Dark and Beige pages had their own detached copies of `Header` and `Products / Recommendation card`, so library fixes never reached them. Reconcile with `inst.swapComponent(canonicalVariant)` — it preserves text and image overrides when the duplicate is a structural clone (verified on 80 instances). Then delete the duplicate. **Audit for this after any page duplication:** list `COMPONENT` / `COMPONENT_SET` nodes on each theme page; the correct count is zero.
- **`clone()` on a shelf clones the mains inside it.** Cloning a shelf frame to reuse its chrome creates duplicate main components. Delete them from the clone before appending the real component.
- **`setBoundVariableForPaint` on a gradient binds stops, not the paint.** A decorative white radial glow will read as haze on a warm sheet. Hiding the paint (`visible: false`) per page is the cheap fix; a dedicated role is the right one.
- **Only rebind a hard-coded colour when the Light value matches the token exactly.** `#f0f0f0 → surface/sheet` and `#e1e1e1 → line/glass` are safe: Light renders identically and Dark/Beige start theming correctly. `#333333` and `#666666` have no exact role — leave them and flag them rather than nudging the approved Light design.

### Variables & modes (from the Dec 2026 cleanup)

- **`setBoundVariableForPaint` returns a *new* paint.** It does not mutate. Build a copy of the paint array, assign into it, then write the whole array back: `const next = [...node.fills]; next[i] = figma.variables.setBoundVariableForPaint(next[i], 'color', v); node.fills = next;`
- **Paint opacity is *synced*, not multiplied.** When a paint is bound to a variable, Figma keeps `SolidPaint.opacity` equal to the bound variable's alpha. Do not multiply the two when simulating a resolved colour — that produces false mismatches.
- **Code syntax needs the wrapper.** `v.setVariableCodeSyntax('WEB', 'var(--color-sheet)')` — passing the bare custom-property name renders wrong in Dev Mode.
- **Renaming a variable never moves a colour.** Bindings are by variable id, so `v.name = 'surface/paper'` relabels every consumer without repainting anything. Only changing `valuesByMode` changes pixels.
- **Disambiguate roles by matching *both* modes.** Several role tokens share a Dark value. Matching a hardcoded hex against the Light **and** Dark value (using the archived light copy as the second sample, paired by node path signature) resolves the right role instead of guessing.
- **Page-level modes drift between calls.** Do not flip a page's mode to measure the other theme — read the variable's other-mode value directly and simulate instead.

### Unsupported APIs (verified, don't retry)

- `figma.saveVersionHistoryAsync` — not supported. Ask the user to save a checkpoint in the UI.
- `figma.loadAllPagesAsync` — not supported. Loop `for (const p of figma.root.children) await p.loadAsync()`.
- **Dev status** — there is no `devStatus` / `READY_FOR_DEV` API. "Mark as ready for dev" is a manual click per section.
- **Library publishing** — cannot be triggered from the Plugin API. Manual **Assets → Publish** in the UI.
- **`$fig.done()` failures roll back the whole script**, including raw Plugin API mutations that ran earlier in the same call. Keep `$fig` builder work in its own `use_figma` call, separate from raw mutations.
- **Fonts in this file:** `Helvetica Neue LT Pro` only has `53 Extended`, `63 Medium Extended`, `73 Bold Extended`. `55 Roman` does **not** exist and will fail font loading. `Inter` has the full range.

---

## Suggested agent checklist (each design task)

1. Read this doc + confirm library section `2236:11833`.
2. List comps you will instance (IDs above).
3. List gaps → create mains in library only if needed.
4. Build / update flow screens with instances.
5. Screenshot the target screen(s); fix mains if contrast/layout fails.
6. Note any new comps or doc updates in the handoff.

---

## Maintaining this doc

When you add a `Chat flows only / …` main:

1. Put it on the **library page** (`2730:20`), in the shelf for that category. Never leave a main on a theme page.
2. Add a one-line component `description`.
3. Append a row to the catalog tables above (name, node ID, use-for).
4. Update the Code ↔ Figma map if a `src/components/*` file owns it.
5. Mark or remove the matching row in **Gap backlog** if it closes one.
6. Bind every colour to a `Chat theme` role variable in **all three** modes before calling it done.
7. Apply it to all three theme pages, not just the one you were looking at.
8. If it must not ship in the library, prefix the name with `_`.

---

## Open decisions (Dec 2026 cleanup)

| Item | Detail |
|------|--------|
| Library shelf backgrounds | **Tested and rejected — do not bind these to `surface/sheet`.** 18 shelves use hardcoded cream `#ebe8e3`. Binding them to the sheet colour resolves to the brown `#3d3027` in Dark mode, so the shelves became the same colour as the sheet, the dark Header variants disappeared into the background, and the black shelf labels became unreadable. Reverted. If this ever needs to theme, add a dedicated `doc/shelf-cream` + `doc/ink-shelf` pair rather than reusing `surface/sheet`. The two `#1f1f1f` frames (`Outfit / Selfie cards` `2281:13183`, `Compare / Slot pickers` `2283:13303`) are intentionally dark so the selfie/slot cards stay legible — leave them. `Chat flows only / Badges / Viewed` (`2270:11470`) is a **component**, not a shelf; its white fill is the badge itself. |
| Scrim drift | The flows page uses `#0000001a` where the archived light copy used the proper `surface/scrim` value. Pre-existing, not introduced by the cleanup. |
| Dark values changed to match code | Resolving the 5 drifts moved four Dark values. Two are clearly visible and worth a design check: `text/on-sheet-muted` went from the warm `#d9d1c7` to white 60%, and `line/divider` went from white 50% to white 20%. Code won, per the cleanup decision. If the Figma treatment was deliberate, change `--t-on-sheet-muted` / `--t-line-divider` in `src/index.css` instead of reverting Figma. |
| Ready for dev | The 4 flow sections still need marking **Ready for dev** by hand (no API). |
| Coach Beige in code | Figma only, by decision. `src/index.css` has no beige block and `IS_V2` has no brand axis. Build it only once brand picks a direction. |
| Grabber size mismatch | Code draws 36×5 at 55% opacity; Figma draws 55×3 bound to `surface/grabber`. Pick one before the beige theme ships. |
| Compare screen data | All six compare screens previously compared a bag **with itself** at a `$795` placeholder price. The `/v2` sync set them to Tabby 26 ($475) vs Juliet 25 ($525) to match the code default. If the demo story needs different bags, change them on all three pages. |
| Leftover muted greys | `#333333` and `#666666` text inside compare and product chrome has no exact `Chat theme` role, so it is still hard-coded and will not theme. Add a role or accept it. |
| Library publish | The `Chat flows only / …` comps are prepped but **not published**. Publishing makes them visible to everyone in Tapestry Org — needs explicit sign-off. |

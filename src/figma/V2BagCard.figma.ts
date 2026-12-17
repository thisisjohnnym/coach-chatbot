// url=https://www.figma.com/design/SuiCDqhMJKC3wy4zFlDAeY/Coach-NA-AI-GIft-Assistant?node-id=2236-11963
// source=src/components/V2ChatParts.tsx
// component=V2BagCard
import figma from 'figma'

const instance = figma.selectedInstance

// V2BagCard only takes `bag` and `onInspect`. The colorway dots the `show color`
// variant toggles are catalog data (BAG_MATCH_META[bag.id] in src/data/catalog.ts),
// not a prop, so both variants resolve to the same call site. Every Figma value is
// still mapped so neither one renders as undefined.
const bag = instance.getEnum('show color', {
  'true': 'bag',
  'false': 'bag',
})

export default {
  example: figma.code`<V2BagCard bag={${bag}} onInspect={onInspectBag} />`,
  imports: ['import { V2BagCard } from "./components/V2ChatParts"'],
  id: 'v2-bag-card',
  metadata: { nestable: true },
}

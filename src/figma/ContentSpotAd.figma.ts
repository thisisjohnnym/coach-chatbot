// url=https://www.figma.com/design/SuiCDqhMJKC3wy4zFlDAeY/Coach-NA-AI-GIft-Assistant?node-id=2262-11700
// source=src/components/ContentSpotAd.tsx
// component=ContentSpotAd
import figma from 'figma'

const instance = figma.selectedInstance

// ContentSpotMode also has a "prompted" value, which this component set does not model.
const mode = instance.getEnum('Mode', {
  General: 'general',
  Compare: 'compare',
})

export default {
  example: figma.code`
<ContentSpotAd
  mode="${mode}"
  dismissed={contentSpotDismissed}
  recentComparePair={recentComparePair}
  scrollRef={scrollRef}
  onOpenAssistant={onOpenAssistant}
/>`,
  imports: ['import { ContentSpotAd } from "./components/ContentSpotAd"'],
  id: 'content-spot-ad',
  metadata: { nestable: true },
}

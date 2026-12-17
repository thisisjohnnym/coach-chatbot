// url=https://www.figma.com/design/SuiCDqhMJKC3wy4zFlDAeY/Coach-NA-AI-GIft-Assistant?node-id=2236-12012
// source=src/components/ClosedFloatingOverlay.tsx
// component=ClosedFloatingOverlay
import figma from 'figma'

// The Figma component exposes no properties. What the launcher shows (resume pill,
// FABs, scenario selector) is driven by the flags below.

export default {
  example: figma.code`
<ClosedFloatingOverlay
  visible={!sheetOpen && floatingVisible}
  showResumePill={resumePillReady && shouldShowRecoveryPill}
  contentSpotMode={contentSpotMode}
  contentSpotDismissed={contentSpotDismissed}
  scenarioSelectorDismissed={scenarioSelectorDismissed}
  hideScenarioSelector={isStoriesVariant}
  onSelectSpotMode={handleSelectSpotMode}
  onDismissScenarioSelector={() => setScenarioSelectorDismissed(true)}
  onResumeChat={handleResumeChat}
  onScrollTop={handleScrollPlpTop}
  onOpenFreshChat={handleOpenFreshFromFab}
/>`,
  imports: [
    'import { ClosedFloatingOverlay } from "./components/ClosedFloatingOverlay"',
  ],
  id: 'closed-floating-overlay',
  metadata: { nestable: true },
}

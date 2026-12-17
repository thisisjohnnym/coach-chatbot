// url=https://www.figma.com/design/SuiCDqhMJKC3wy4zFlDAeY/Coach-NA-AI-GIft-Assistant?node-id=2236-11926
// source=src/components/V2ChatParts.tsx
// component=V2FollowUpPills
import figma from 'figma'

// The Figma component exposes no properties: the pill copy is the `options` array
// the caller passes in.

export default {
  example: figma.code`
<V2FollowUpPills
  sourceKey={sourceKey}
  options={turn.reply.options}
  selectedOptions={turn.selectedOptions}
  consumedOptions={consumedChoiceOptions(turns, sourceKey)}
  onSelect={(opt) => onSelectOption(turn.id, opt)}
  playSweep={!answerAlreadySeen}
/>`,
  imports: [
    'import { V2FollowUpPills, consumedChoiceOptions } from "./components/V2ChatParts"',
  ],
  id: 'v2-follow-up-pills',
  metadata: { nestable: true },
}

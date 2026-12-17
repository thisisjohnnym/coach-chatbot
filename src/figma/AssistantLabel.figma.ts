// url=https://www.figma.com/design/SuiCDqhMJKC3wy4zFlDAeY/Coach-NA-AI-GIft-Assistant?node-id=2236-15034
// source=src/components/V2ChatParts.tsx
// component=AssistantLabel
import figma from 'figma'

const instance = figma.selectedInstance

const label = instance.getString('Label#2236:1')

export default {
  example: figma.code`<AssistantLabel label="${label}" />`,
  imports: ['import { AssistantLabel } from "./components/V2ChatParts"'],
  id: 'assistant-label',
  metadata: { nestable: true },
}

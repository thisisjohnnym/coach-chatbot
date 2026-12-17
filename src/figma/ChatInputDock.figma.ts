// url=https://www.figma.com/design/SuiCDqhMJKC3wy4zFlDAeY/Coach-NA-AI-GIft-Assistant?node-id=2236-11836
// source=src/components/ChatInputDock.tsx
// component=ChatInputDock
import figma from 'figma'

// The Figma component exposes no properties. The placeholder and the disclaimer
// line under the field are owned by ChatInputDock itself.

export default {
  example: figma.code`
<ChatInputDock
  inputRef={inputRef}
  value={inputValue}
  onChange={onInputChange}
  onSubmit={onSubmitPrompt}
  onVoiceSample={onVoiceSample}
  focused={isTypingFocused}
  isFollowUp={hasActiveThread}
  onFocusChange={onTypingFocusChange}
/>`,
  imports: ['import { ChatInputDock } from "./components/ChatInputDock"'],
  id: 'chat-input-dock',
  metadata: { nestable: true },
}

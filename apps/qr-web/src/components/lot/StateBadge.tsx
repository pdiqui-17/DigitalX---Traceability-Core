import { Badge, type IconName, type Tone } from '@trace/ui';

export function StateBadge({ state }: { state: { text: string; tone: Tone; icon: IconName } }) {
  return <Badge tone={state.tone} icon={state.icon}>{state.text}</Badge>;
}

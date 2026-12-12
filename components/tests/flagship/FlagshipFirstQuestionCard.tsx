import type { ComponentType } from "react";

export function FlagshipFirstQuestionCard<Props extends object>({ interaction: Interaction, handoff }: {
  interaction: ComponentType<Props>;
  handoff: Props;
}) {
  return <Interaction {...handoff} />;
}

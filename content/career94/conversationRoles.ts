export type ConversationFocus = { action: string; compareQuestion: string; artifact: string };
export type ConversationRole = { slug: string; name: string; task?: string; trial?: string; check?: string };

export function getConversationCandidates<Role extends { slug: string }>(roles: readonly Role[]) {
  const distinct = [...new Map(roles.map(role => [role.slug, role])).values()].slice(0, 2);
  return (["A", "B"] as const).map((label, index) => ({ label, role: distinct[index] as Role | undefined }));
}

/**
 * Phase 2 — Real-time project chat via Convex.
 * Plan: `useQuery` / `useMutation` on a `chatMessages` table; subscribe for live updates.
 */
export function useProjectChatPlaceholder(_projectId: string | undefined) {
  return { messages: [] as { id: string; text: string; author: string }[], send: async () => {} };
}

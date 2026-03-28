/**
 * Phase 2 — OpenAI teammate suggestions.
 * Do not put secret API keys in Vite (`import.meta.env` is exposed to the browser).
 * Plan: Convex `action` with `OPENAI_API_KEY` set only in the Convex dashboard, called from the UI when needed.
 */
export type TeammateSuggestion = {
  userId: string;
  reason: string;
};

export async function suggestTeammatesPlaceholder(): Promise<TeammateSuggestion[]> {
  return [];
}

/**
 * Phase 2 — Contribution tracking for portfolios.
 * Plan: table `contributions` keyed by project + user; dashboard widgets aggregate per user.
 */
export type ContributionStub = {
  id: string;
  title: string;
  hours: number;
};

export function listContributionsPlaceholder(): ContributionStub[] {
  return [];
}

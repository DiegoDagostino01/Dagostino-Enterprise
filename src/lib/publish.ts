/**
 * Publishing rules shared by every content type.
 * - "approved": confirmed by the owner, shown everywhere.
 * - "draft": sample or unconfirmed content, shown ONLY in `astro dev` with a visible badge.
 */
export type Status = 'approved' | 'draft';

export interface Publishable {
  status: Status;
}

export function visible<T extends Publishable>(items: readonly T[], showDrafts: boolean): T[] {
  return items.filter((item) => item.status === 'approved' || showDrafts);
}

export const PROJECT_CATEGORIES = [
  { id: 'posa-mattoni', label: 'Posa di mattoni' },
  { id: 'murature-interne', label: 'Murature interne' },
  { id: 'murature-esterne', label: 'Murature esterne' },
  { id: 'lavori-edili', label: 'Lavori edili' },
] as const;

export type ProjectCategory = (typeof PROJECT_CATEGORIES)[number]['id'];

/** Filter buttons to show: "Tutti" is added by the UI; empty categories are omitted. */
export function categoriesWithProjects(
  projects: readonly { category: ProjectCategory }[],
): (typeof PROJECT_CATEGORIES)[number][] {
  const used = new Set(projects.map((p) => p.category));
  return PROJECT_CATEGORIES.filter((c) => used.has(c.id));
}

export function categoryLabel(id: ProjectCategory): string {
  return PROJECT_CATEGORIES.find((c) => c.id === id)?.label ?? id;
}

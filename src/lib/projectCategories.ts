export const PROJECT_CATEGORIES = [
  "Branding",
  "Editorial Design",
  "Photography",
  "Print",
  "Marketing",
  "Motion Graphics",
  "3D",
  "Web",
] as const;

export type ProjectCategory = (typeof PROJECT_CATEGORIES)[number];

const CATEGORY_FILTER_VALUES: Record<ProjectCategory, string[]> = {
  Branding: ["Branding", "branding"],
  "Editorial Design": ["Editorial Design", "editorial", "design-editorial"],
  Photography: ["Photography", "photography", "fotografia"],
  Print: ["Print", "print", "impressao"],
  Marketing: ["Marketing", "marketing"],
  "Motion Graphics": ["Motion Graphics", "motion", "motion-graphic"],
  "3D": ["3D", "3d"],
  Web: ["Web", "web", "uiux"],
};

export function getCategoryFilterValues(category: ProjectCategory) {
  return CATEGORY_FILTER_VALUES[category];
}

export function normalizeProjectCategory(category?: string | null) {
  if (!category) return "";

  const cleanCategory = category.trim().toLowerCase();

  for (const projectCategory of PROJECT_CATEGORIES) {
    if (
      CATEGORY_FILTER_VALUES[projectCategory].some(
        (value) => value.toLowerCase() === cleanCategory,
      )
    ) {
      return projectCategory;
    }
  }

  return category;
}

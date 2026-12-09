/**
 * Shared scope categories used to filter the /projects grid. Kept as a
 * single source of truth here; the frontend duplicates the value/label
 * pairs (see `PROJECT_CATEGORIES` in `queries.ts`) since it doesn't import
 * from the Studio.
 */
export const PROJECT_CATEGORIES = [
  {title: 'New construction', value: 'new-construction'},
  {title: 'Additions + ADUs', value: 'additions-adus'},
  {title: 'Remodels', value: 'remodels'},
  {title: 'Structural + exterior', value: 'structural-exterior'},
  {title: 'Decks + outdoor', value: 'decks-outdoor'},
  {title: 'Interiors', value: 'interiors'},
]

/**
 * Status filters for the /projects photo grid. These are the only two tabs
 * shown on the page right now; the scope categories above stay in the list
 * so older photos keep a valid value and the scope tabs can come back later.
 */
export const PROJECT_STATUSES = [
  {title: 'In progress', value: 'in-progress'},
  {title: 'Completed', value: 'completed'},
]

import type Lenis from 'lenis';

// The site-wide Lenis instance, set by the root layout once it mounts. Lenis
// drives scrolling itself (wheel/touch -> scrollTo), so CSS like overflow:hidden
// doesn't stop it -- anything that needs to lock the page has to pause it here.
export const smoothScroll: { lenis: Lenis | null } = { lenis: null };

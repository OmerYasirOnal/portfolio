// Shared by the inline logo and the static brand exports. The Y joins the
// lower edge of the Ö so the monogram stays legible at small icon sizes.
export const markBody = (ink = 'currentColor', dots = 'var(--logo-dots)') => `
  <circle cx="22" cy="5" r="5" fill="${dots}"/>
  <circle cx="42" cy="5" r="5" fill="${dots}"/>
  <circle cx="32" cy="38" r="21" fill="none" stroke="${ink}" stroke-width="8"/>
  <path d="M19.5 30H28L32 37L36 30H44.5L36 43.5V58H28V43.5Z" fill="${ink}"/>`;

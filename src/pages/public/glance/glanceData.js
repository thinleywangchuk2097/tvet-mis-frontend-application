// Shared colours and number helpers for the "TVET at a glance" section.
// Public / private pair validated for colour-blind separation (blue vs amber).
export const NAVY = "#0a2d6e";
export const BLUE = "#1565c0";
export const PUBLIC_COLOR = "#1565c0";
export const PRIVATE_COLOR = "#e0a020";
export const LINE = "#e3eaf4";
export const INK = "#0f1f3d";

// The figures themselves are counted live in the database (see useKeyIndicators).

export const fmt = (n) => (n ?? 0).toLocaleString();
export const pct = (part, whole) =>
  whole ? Math.round((part / whole) * 100) : 0;

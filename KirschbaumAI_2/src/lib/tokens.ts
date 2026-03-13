// Design Token System — single source of truth for all visual properties.
// Every animation and component reads from this object.

const updateResponsive = () => {
  if (typeof window === "undefined") return;
  T.mobile = window.innerWidth < 768;
  T.dprCap = T.mobile ? Math.min(window.devicePixelRatio, 2) : window.devicePixelRatio;
};

export const T = {
  // --- Responsive flags (updated at runtime) ---
  mobile: false,
  dprCap: typeof window !== "undefined" ? window.devicePixelRatio : 2,

  // --- Color palette ---
  color: {
    blue: "#4f8ff7",
    cyan: "#22d3ee",
    green: "#34d399",
    red: "#f87171",
    amber: "#fbbf24",
    purple: "#a78bfa",
    pink: "#ec4899",

    // Glow variants (used with globalAlpha or shadow)
    glowBlue: "rgba(79, 143, 247, 0.35)",
    glowCyan: "rgba(34, 211, 238, 0.35)",
    glowGreen: "rgba(52, 211, 153, 0.35)",
    glowRed: "rgba(248, 113, 113, 0.35)",
    glowAmber: "rgba(251, 191, 36, 0.35)",
    glowPurple: "rgba(167, 139, 250, 0.35)",
    glowPink: "rgba(236, 72, 153, 0.35)",
  },

  // --- Backgrounds ---
  bg: {
    primary: "#07070f",
    surface: "#0e0e1a",
    elevated: "#141428",
    border: "#1a1a2e",
    gridLine: "rgba(255, 255, 255, 0.03)",
  },

  // --- Text tiers ---
  text: "#f0f0f5",
  textSec: "#9ca3af",
  textMut: "#4b5563",

  // --- Typography ---
  font: {
    sans: "'Space Grotesk', system-ui, sans-serif",
    mono: "'JetBrains Mono', monospace",
  },

  // --- Responsive init ---
  init() {
    if (typeof window === "undefined") return;
    updateResponsive();
    window.addEventListener("resize", updateResponsive);
  },
  destroy() {
    if (typeof window === "undefined") return;
    window.removeEventListener("resize", updateResponsive);
  },
};

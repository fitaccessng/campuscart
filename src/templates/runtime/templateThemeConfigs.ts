export type TemplateThemeConfig = {
  typography: {
    headline: string;
    body: string;
    mono?: string;
  };
  spacing: {
    shell: string;
    section: string;
    card: string;
  };
  colors: {
    background: string;
    surface: string;
    text: string;
    muted: string;
    accent: string;
    border: string;
  };
  borderRadius: {
    shell: string;
    card: string;
    pill: string;
  };
  buttonStyle: string;
  cardStyle: string;
};

export const templateThemeConfigs = {
  "luxury-editorial": {
    typography: { headline: "Fraunces, Georgia, serif", body: "Inter, system-ui, sans-serif" },
    spacing: { shell: "p-6", section: "gap-5", card: "p-5" },
    colors: {
      background: "#fbf7f0",
      surface: "#fffdfa",
      text: "#1c1917",
      muted: "#78716c",
      accent: "#1c1917",
      border: "#e7e5e4",
    },
    borderRadius: { shell: "rounded-[22px]", card: "rounded-none", pill: "rounded-none" },
    buttonStyle: "rounded-none border border-stone-900 bg-stone-900 text-white uppercase tracking-[0.18em]",
    cardStyle: "rounded-none border border-stone-200 bg-white/90",
  },
  "asos-marketplace": {
    typography: { headline: "Inter, system-ui, sans-serif", body: "Inter, system-ui, sans-serif" },
    spacing: { shell: "p-5", section: "gap-4", card: "p-4" },
    colors: {
      background: "#ffffff",
      surface: "#ffffff",
      text: "#0f172a",
      muted: "#64748b",
      accent: "#0f172a",
      border: "#e2e8f0",
    },
    borderRadius: { shell: "rounded-[28px]", card: "rounded-2xl", pill: "rounded-full" },
    buttonStyle: "rounded-xl bg-slate-900 text-white",
    cardStyle: "rounded-2xl border border-slate-200 bg-white",
  },
  "revolve-editorial": {
    typography: { headline: "Fraunces, Georgia, serif", body: "Inter, system-ui, sans-serif" },
    spacing: { shell: "p-6", section: "gap-4", card: "p-5" },
    colors: {
      background: "#fcfaf9",
      surface: "#ffffff",
      text: "#111827",
      muted: "#6b7280",
      accent: "#111827",
      border: "#e5e7eb",
    },
    borderRadius: { shell: "rounded-[30px]", card: "rounded-[24px]", pill: "rounded-full" },
    buttonStyle: "rounded-full bg-slate-900 text-white",
    cardStyle: "rounded-[24px] border border-slate-200 bg-white",
  },
  "instagram-feed": {
    typography: { headline: "Inter, system-ui, sans-serif", body: "Inter, system-ui, sans-serif" },
    spacing: { shell: "p-5", section: "gap-4", card: "p-4" },
    colors: {
      background: "#ffffff",
      surface: "#ffffff",
      text: "#111827",
      muted: "#71717a",
      accent: "#e1306c",
      border: "#f4f4f5",
    },
    borderRadius: { shell: "rounded-[30px]", card: "rounded-[28px]", pill: "rounded-full" },
    buttonStyle: "rounded-full bg-pink-600 text-white",
    cardStyle: "rounded-[28px] border border-gray-100 bg-white",
  },
  "streetwear-drop": {
    typography: { headline: "Inter, system-ui, sans-serif", body: "Inter, system-ui, sans-serif", mono: "ui-monospace, SFMono-Regular, monospace" },
    spacing: { shell: "p-5", section: "gap-3", card: "p-4" },
    colors: {
      background: "#09090b",
      surface: "#111114",
      text: "#fafafa",
      muted: "#a1a1aa",
      accent: "#f43f5e",
      border: "#27272a",
    },
    borderRadius: { shell: "rounded-[30px]", card: "rounded-[22px]", pill: "rounded-full" },
    buttonStyle: "rounded-full bg-rose-500 text-white uppercase tracking-[0.18em]",
    cardStyle: "rounded-[22px] border-2 border-zinc-800 bg-zinc-950",
  },
  "fast-food-compact": {
    typography: { headline: "Inter, system-ui, sans-serif", body: "Inter, system-ui, sans-serif" },
    spacing: { shell: "p-4", section: "gap-3", card: "p-3" },
    colors: {
      background: "#fff8f1",
      surface: "#ffffff",
      text: "#7c2d12",
      muted: "#9a3412",
      accent: "#ea580c",
      border: "#fed7aa",
    },
    borderRadius: { shell: "rounded-[34px]", card: "rounded-[26px]", pill: "rounded-full" },
    buttonStyle: "rounded-full bg-orange-600 text-white",
    cardStyle: "rounded-[26px] border border-orange-100 bg-white",
  },
  "electronics-catalog": {
    typography: { headline: "ui-monospace, SFMono-Regular, monospace", body: "ui-monospace, SFMono-Regular, monospace" },
    spacing: { shell: "p-5", section: "gap-4", card: "p-4" },
    colors: {
      background: "#f8fafc",
      surface: "#ffffff",
      text: "#0f172a",
      muted: "#475569",
      accent: "#0f172a",
      border: "#cbd5e1",
    },
    borderRadius: { shell: "rounded-[24px]", card: "rounded-lg", pill: "rounded-md" },
    buttonStyle: "rounded-md bg-slate-900 text-white font-mono uppercase tracking-[0.18em]",
    cardStyle: "rounded-lg border border-slate-200 bg-white",
  },
  "campus-marketplace": {
    typography: { headline: "Inter, system-ui, sans-serif", body: "Inter, system-ui, sans-serif" },
    spacing: { shell: "p-5", section: "gap-4", card: "p-4" },
    colors: {
      background: "#f7fff8",
      surface: "#ffffff",
      text: "#14532d",
      muted: "#166534",
      accent: "#16a34a",
      border: "#bbf7d0",
    },
    borderRadius: { shell: "rounded-[30px]", card: "rounded-[24px]", pill: "rounded-full" },
    buttonStyle: "rounded-full bg-emerald-600 text-white",
    cardStyle: "rounded-[24px] border border-emerald-100 bg-white",
  },
  "whatsapp-catalog": {
    typography: { headline: "Inter, system-ui, sans-serif", body: "Inter, system-ui, sans-serif" },
    spacing: { shell: "p-5", section: "gap-4", card: "p-4" },
    colors: {
      background: "#eefaf2",
      surface: "#ffffff",
      text: "#075e54",
      muted: "#0f766e",
      accent: "#075e54",
      border: "#cce7d8",
    },
    borderRadius: { shell: "rounded-[30px]", card: "rounded-[28px]", pill: "rounded-full" },
    buttonStyle: "rounded-full bg-emerald-700 text-white",
    cardStyle: "rounded-[28px] border border-emerald-100 bg-white",
  },
  "one-product-focus": {
    typography: { headline: "Inter, system-ui, sans-serif", body: "Inter, system-ui, sans-serif" },
    spacing: { shell: "p-6", section: "gap-5", card: "p-5" },
    colors: {
      background: "#ffffff",
      surface: "#ffffff",
      text: "#0f172a",
      muted: "#475569",
      accent: "#0f172a",
      border: "#e2e8f0",
    },
    borderRadius: { shell: "rounded-[32px]", card: "rounded-[28px]", pill: "rounded-full" },
    buttonStyle: "rounded-full bg-slate-900 text-white",
    cardStyle: "rounded-[28px] border border-slate-200 bg-white",
  },
} as const;

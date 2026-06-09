import type { ReactNode } from "react";

import { StorefrontBottomNav } from "@/components";
import type { StorefrontTheme } from "@/data/mvp";

type ShellMetric = {
  label: string;
  value: string;
};

type StorefrontShellProps = {
  vendor: any;
  slug: string;
  theme: StorefrontTheme;
  tone: {
    eyebrow: string;
    title: string;
    copy: string;
    mode: string;
    heroClass: string;
    gridClass: string;
    railClass: string;
    panelClass: string;
    summaryClass: string;
    actionStackClass: string;
    cardClass: string;
    methodGridClass?: string;
  };
  activeNav?: "home" | "products" | "orders" | "settings";
  eyebrow?: string;
  title: string;
  description: string;
  subcopy?: string;
  metrics?: ShellMetric[];
  heroActions?: ReactNode;
  heroCard?: ReactNode;
  showHero?: boolean;
  showBottomNav?: boolean;
  children: ReactNode;
};

export function StorefrontShell({
  vendor,
  slug,
  theme,
  tone,
  activeNav = "home",
  eyebrow = tone.eyebrow,
  title,
  description,
  subcopy,
  metrics,
  heroActions,
  heroCard,
  showHero = true,
  showBottomNav = true,
  children,
}: StorefrontShellProps) {
  const isDense = tone.mode === "dense";
  const heroBackground = vendor?.banner_url ? undefined : tone.mode === "chat" ? "#075E54" : theme.bannerGradient;

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.92),_rgba(248,249,255,1)_44%,_rgba(241,245,249,1)_100%)] px-4 py-4 sm:px-6">
      <main
        className={`mx-auto w-full max-w-7xl overflow-hidden ${theme.shellClass}`}
        style={{ backgroundColor: theme.background, color: theme.text, borderColor: theme.border, fontFamily: theme.bodyFontFamily }}
      >
        {showHero ? (
          <section
            className={`relative overflow-hidden px-4 py-5 sm:px-6 sm:py-6 ${tone.heroClass}`}
            style={{ background: heroBackground, color: isDense ? theme.text : "#fff" }}
          >
            {vendor?.banner_url ? <img src={vendor.banner_url} alt={vendor.store_name ?? "Store banner"} className="absolute inset-0 h-full w-full object-cover opacity-25" /> : null}
            <div className={`absolute inset-0 ${isDense ? "bg-white/10" : "bg-black/35"}`} />
            <div className="relative z-10 grid gap-5 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
              <div className="space-y-3">
                <span className={`inline-flex rounded-full border px-3 py-1 text-[10px] font-black uppercase tracking-[0.28em] ${isDense ? "border-slate-200 bg-white text-slate-700" : "border-white/15 bg-white/12 text-white"}`}>
                  {eyebrow}
                </span>
                <div className="space-y-2">
                  <h1 className={`max-w-3xl text-[30px] font-black leading-tight sm:text-[40px] ${theme.headlineFont}`} style={{ fontFamily: theme.headlineFontFamily }}>
                    {title}
                  </h1>
                  <p className={`max-w-2xl text-sm leading-7 sm:text-base ${isDense ? "text-slate-700" : "text-white/80"}`}>{description}</p>
                  {subcopy ? <p className={`max-w-2xl text-sm leading-7 ${isDense ? "text-slate-600" : "text-white/80"}`}>{subcopy}</p> : null}
                </div>

                {metrics?.length ? (
                  <div className="flex flex-wrap gap-2">
                    {metrics.map((metric) => (
                      <span key={metric.label} className="rounded-full bg-white/12 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.22em] text-white">
                        {metric.value} {metric.label}
                      </span>
                    ))}
                  </div>
                ) : null}

                {heroActions ? <div className="flex flex-wrap gap-3 pt-1">{heroActions}</div> : null}
              </div>

              {heroCard ? (
                <div className={`rounded-[28px] border px-4 py-4 backdrop-blur-xl ${isDense ? "border-slate-200 bg-white text-slate-900" : "border-white/15 bg-white/12 text-white"}`} style={{ borderColor: isDense ? theme.border : undefined }}>
                  {heroCard}
                </div>
              ) : null}
            </div>
          </section>
        ) : null}

        <div className="px-4 pb-32 pt-4 sm:px-5">{children}</div>

        {showBottomNav ? <StorefrontBottomNav basePath={`/store/${slug}`} active={activeNav} accent={theme.accent} /> : null}
      </main>
    </div>
  );
}

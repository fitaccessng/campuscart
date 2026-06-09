import type { CSSProperties, ReactNode } from "react";

import type { StorefrontTheme } from "@/data/mvp";
import type { StorefrontJourneyTone } from "@/pages/storefront/journeyTone";

type StorefrontChromeVariant = "hero" | "panel" | "summary" | "card" | "media";

type StorefrontChromeProps = {
  as?: "section" | "div" | "aside" | "article";
  variant: StorefrontChromeVariant;
  theme: StorefrontTheme;
  tone: StorefrontJourneyTone;
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
};

const variantClassMap: Record<StorefrontChromeVariant, string> = {
  hero: "",
  panel: "",
  summary: "",
  card: "",
  media: "overflow-hidden border bg-black/5",
};

export function StorefrontChrome({
  as: Component = "div",
  variant,
  theme,
  tone,
  className = "",
  style,
  children,
}: StorefrontChromeProps) {
  const sectionClass = variant === "media" ? variantClassMap.media : tone[`${variant}Class` as keyof Pick<StorefrontJourneyTone, "heroClass" | "panelClass" | "summaryClass" | "cardClass">];

  return (
    <Component
      className={`${sectionClass} ${className}`.trim()}
      style={{
        borderColor: theme.border,
        backgroundColor: theme.surface,
        color: theme.text,
        fontFamily: theme.bodyFontFamily,
        ...style,
      }}
    >
      {children}
    </Component>
  );
}

type StorefrontMediaFrameProps = {
  src?: string | null;
  alt: string;
  className?: string;
};

export function StorefrontMediaFrame({ src, alt, className = "" }: StorefrontMediaFrameProps) {
  if (src) {
    return <img src={src} alt={alt} className={`h-full w-full object-cover ${className}`.trim()} />;
  }

  return <div aria-hidden="true" className={`h-full w-full bg-[linear-gradient(135deg,rgba(148,163,184,0.18),rgba(255,255,255,0.85),rgba(148,163,184,0.08))] ${className}`.trim()} />;
}

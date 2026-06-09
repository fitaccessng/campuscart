import type { ReactNode } from "react";

type AuthDebugBannerProps = {
  title: string;
  message: ReactNode;
  tone?: "identity" | "password" | "unknown";
};

const toneClassMap: Record<NonNullable<AuthDebugBannerProps["tone"]>, string> = {
  identity: "border-amber-200 bg-amber-50 text-amber-900",
  password: "border-rose-200 bg-rose-50 text-rose-900",
  unknown: "border-slate-200 bg-slate-50 text-slate-900",
};

export default function AuthDebugBanner({ title, message, tone = "unknown" }: AuthDebugBannerProps) {
  return (
    <div className={`rounded-[22px] border px-4 py-3 text-sm leading-7 ${toneClassMap[tone]}`}>
      <div className="text-[10px] font-black uppercase tracking-[0.24em] opacity-75">{title}</div>
      <div className="mt-1">{message}</div>
    </div>
  );
}

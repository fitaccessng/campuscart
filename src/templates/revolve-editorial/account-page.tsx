import { RevolveShell, useRevolveStorefront } from "./shared";

export function AccountPage() {
  const { store, theme } = useRevolveStorefront();
  return (
    <RevolveShell>
      <div className="grid gap-4 lg:grid-cols-[1fr_0.8fr]">
        <div className="rounded-[28px] border border-slate-200 bg-white p-5">
          <div className="text-[9px] font-black uppercase tracking-[0.3em]" style={{ color: theme.muted }}>Store profile</div>
          <div className={`mt-2 text-4xl font-light tracking-[0.06em] ${theme.headlineFont}`} style={{ fontFamily: theme.headlineFontFamily }}>{store?.store_name ?? ""}</div>
          <div className="mt-3 text-sm leading-8" style={{ color: theme.muted }}>{store?.description ?? ""}</div>
        </div>
        <div className="rounded-[28px] border border-slate-200 bg-white p-5">
          <div className="text-[9px] font-black uppercase tracking-[0.3em]" style={{ color: theme.muted }}>Contact</div>
          <div className="mt-2 text-sm">{store?.whatsapp_number ?? (store as any)?.phone ?? (store as any)?.contact_email ?? "No contact configured"}</div>
        </div>
      </div>
    </RevolveShell>
  );
}

export default AccountPage;

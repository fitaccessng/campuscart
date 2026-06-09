import { InstagramShell, useInstagramStorefront } from "./shared";

export function AccountPage() {
  const { store, theme } = useInstagramStorefront();
  return (
    <InstagramShell>
      <div className="grid gap-4 lg:grid-cols-[1fr_0.8fr]">
        <div className="rounded-[24px] border border-gray-100 bg-white p-5">
          <div className="text-[9px] font-black uppercase tracking-[0.3em]" style={{ color: theme.muted }}>Store profile</div>
          <div className={`mt-2 text-3xl font-black ${theme.headlineFont}`} style={{ fontFamily: theme.headlineFontFamily }}>{store?.store_name ?? ""}</div>
          <div className="mt-3 text-sm leading-8" style={{ color: theme.muted }}>{store?.description ?? ""}</div>
        </div>
        <div className="rounded-[24px] border border-gray-100 bg-white p-5">
          <div className="text-[9px] font-black uppercase tracking-[0.3em]" style={{ color: theme.muted }}>Contact</div>
          <div className="mt-2 text-sm">{store?.whatsapp_number ?? (store as any)?.phone ?? (store as any)?.contact_email ?? "No contact configured"}</div>
        </div>
      </div>
    </InstagramShell>
  );
}

export default AccountPage;

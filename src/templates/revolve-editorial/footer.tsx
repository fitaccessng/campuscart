import { RevolveShell, useRevolveStorefront } from "./shared";

export function Footer() {
  const { store, theme } = useRevolveStorefront();
  return (
    <RevolveShell>
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="rounded-[24px] border border-slate-200 bg-white p-5">
          <div className="text-[9px] font-black uppercase tracking-[0.3em]" style={{ color: theme.muted }}>Contact</div>
          <div className="mt-2 text-sm">{store?.whatsapp_number ?? (store as any)?.phone ?? (store as any)?.contact_email ?? "No contact configured"}</div>
        </div>
        <div className="rounded-[24px] border border-slate-200 bg-white p-5">
          <div className="text-[9px] font-black uppercase tracking-[0.3em]" style={{ color: theme.muted }}>Policies</div>
          <div className="mt-2 text-sm leading-8">{(store as any)?.shipping_policy ?? (store as any)?.returns_policy ?? "Policies appear here when configured."}</div>
        </div>
      </div>
    </RevolveShell>
  );
}

export default Footer;

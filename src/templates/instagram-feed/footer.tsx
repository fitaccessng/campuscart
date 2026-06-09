import { InstagramShell, useInstagramStorefront } from "./shared";

export function Footer() {
  const { store, theme } = useInstagramStorefront();
  return (
    <InstagramShell>
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="rounded-[24px] border border-gray-100 bg-white p-4">
          <div className="text-[9px] font-black uppercase tracking-[0.3em]" style={{ color: theme.muted }}>Contact</div>
          <div className="mt-2 text-sm">{store?.whatsapp_number ?? (store as any)?.phone ?? (store as any)?.contact_email ?? "No contact configured"}</div>
        </div>
        <div className="rounded-[24px] border border-gray-100 bg-white p-4">
          <div className="text-[9px] font-black uppercase tracking-[0.3em]" style={{ color: theme.muted }}>Policies</div>
          <div className="mt-2 text-sm leading-7">{(store as any)?.shipping_policy ?? (store as any)?.returns_policy ?? "Policies appear here when configured."}</div>
        </div>
      </div>
    </InstagramShell>
  );
}

export default Footer;

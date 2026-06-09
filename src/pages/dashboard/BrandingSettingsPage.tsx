import { useState } from "react";

import { PageHeader } from "@/components";

export default function BrandingSettingsPage() {
  const [logoName, setLogoName] = useState("Replace logo file");
  const [bannerName, setBannerName] = useState("Replace banner file");
  const [brandColor, setBrandColor] = useState("#0f7f5d");
  const [status, setStatus] = useState<string | null>(null);

  const saveBranding = () => {
    localStorage.setItem("campuscart_brand_logo", logoName);
    localStorage.setItem("campuscart_brand_banner", bannerName);
    localStorage.setItem("campuscart_brand_color", brandColor);
    setStatus("Branding updated successfully.");
  };

  return (
    <section className="panel space-y-4">
      <PageHeader kicker="Branding settings" title="Update the logo, banner, and color settings." copy="These assets keep the storefront recognizable after launch." />
      <div className="grid gap-4 md:grid-cols-2">
        <label className="block">
          <span className="field-label">Update logo</span>
          <input className="input-field mt-2" type="text" value={logoName} onChange={(event) => setLogoName(event.target.value)} />
        </label>
        <label className="block">
          <span className="field-label">Update banner</span>
          <input className="input-field mt-2" type="text" value={bannerName} onChange={(event) => setBannerName(event.target.value)} />
        </label>
        <label className="block md:col-span-2">
          <span className="field-label">Update colors</span>
          <input className="input-field mt-2 h-12 p-2" type="color" value={brandColor} onChange={(event) => setBrandColor(event.target.value)} />
        </label>
      </div>
      {status ? <p className="text-sm font-semibold text-black/65">{status}</p> : null}
      <div className="rounded-[28px] border border-black/5 bg-white/80 p-4">
        <div className="text-xs uppercase tracking-[0.24em] text-black/45">Preview</div>
        <div className="mt-4 rounded-[24px] p-4 text-white" style={{ background: brandColor }}>
          <div className="text-sm uppercase tracking-[0.24em] opacity-80">Brand preview</div>
          <div className="mt-3 text-2xl font-semibold">CampusCart Store</div>
          <div className="mt-2 text-sm opacity-90">{logoName}</div>
          <div className="mt-1 text-sm opacity-80">{bannerName}</div>
        </div>
      </div>
      <button type="button" className="primary-button" onClick={saveBranding}>
        Save Branding
      </button>
    </section>
  );
}

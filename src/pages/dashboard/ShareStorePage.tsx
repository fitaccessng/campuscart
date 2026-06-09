import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import { EmptyState, ErrorState, LoadingState } from "@/components";
import { useVendor } from "@/features/vendors/hooks";
import { getStorefrontUrl, toSlug } from "@/lib/campuscart";

export default function ShareStorePage() {
  const navigate = useNavigate();
  const { data: vendor, isLoading, isError } = useVendor();
  const [copyStatus, setCopyStatus] = useState<string | null>(null);

  const storeSlug = vendor?.slug ?? toSlug(vendor?.store_name ?? "store");
  const storefrontUrl = getStorefrontUrl(storeSlug);
  const storeName = vendor?.store_name ?? "CampusCart Store";

  const copyStorefrontLink = async () => {
    try {
      await navigator.clipboard.writeText(storefrontUrl);
      setCopyStatus("Storefront URL copied.");
      window.setTimeout(() => setCopyStatus(null), 1500);
    } catch {
      setCopyStatus("Unable to copy automatically.");
      window.setTimeout(() => setCopyStatus(null), 1500);
    }
  };

  if (isLoading) return <LoadingState message="Loading storefront link..." />;
  if (isError) return <ErrorState message="Unable to load storefront details." retry={() => navigate("/dashboard")} />;
  if (!vendor) {
    return (
      <EmptyState
        title="No store found"
        description="Create or finish your store setup before sharing the storefront link."
        action={{ label: "Go to dashboard", to: "/dashboard" }}
      />
    );
  }

  const shareText = `${storeName}\n${storefrontUrl}`;
  const whatsappShareUrl = `https://wa.me/?text=${encodeURIComponent(shareText)}`;

  return (
    <div className="space-y-6 pb-28">
      <header className="sticky top-0 z-40 flex items-center justify-between px-container-margin w-full bg-surface/80 backdrop-blur-md border-b border-outline-variant py-md shadow-sm">
        <div className="flex items-center gap-sm">
          <button
            onClick={() => navigate(-1)}
            className="p-1 -ml-1 rounded-lg hover:bg-surface-container transition-colors active:scale-95"
            aria-label="Go back"
          >
            <span className="material-symbols-outlined text-primary text-2xl">arrow_back</span>
          </button>
          <div className="w-px h-6 bg-outline-variant mx-1" />
          <div>
            <h1 className="font-headline-md text-headline-md font-bold text-primary">Share Storefront</h1>
            <p className="text-xs text-on-surface-variant">Use the exact store name and URL customers should open.</p>
          </div>
        </div>
        <Link
          to={`/shop/${storeSlug}`}
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-xs border border-outline-variant bg-surface text-on-surface-variant px-md py-sm rounded-lg active:scale-95 transition-transform font-button text-button shadow-sm hover:bg-surface-container"
        >
          <span className="material-symbols-outlined text-[20px]">open_in_new</span>
          <span>Open Storefront</span>
        </Link>
      </header>

      <main className="max-w-5xl mx-auto px-container-margin space-y-6">
        <section className="panel grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-4">
            <div>
              <p className="section-kicker">Storefront name</p>
              <h2 className="section-title">{storeName}</h2>
              <p className="section-copy">
                This is the public storefront link customers should use when sharing the shop in bio links, WhatsApp chats, and campus groups.
              </p>
            </div>

            <div className="rounded-[28px] border border-outline-variant bg-surface-container-lowest p-4">
              <div className="text-[11px] uppercase tracking-[0.24em] text-on-surface-variant">Storefront URL</div>
              <div className="mt-2 break-all text-lg font-semibold text-on-surface">{storefrontUrl}</div>
              <div className="mt-2 text-sm text-on-surface-variant">
                Keep this exact link attached to the storefront name so the vendor and customers always reach the right public page.
              </div>
            </div>

            {copyStatus ? <p className="text-sm font-semibold text-on-surface-variant">{copyStatus}</p> : null}

            <div className="flex flex-wrap gap-3">
              <button type="button" onClick={copyStorefrontLink} className="primary-button">
                Copy URL
              </button>
              <a href={whatsappShareUrl} target="_blank" rel="noreferrer" className="secondary-button">
                Share on WhatsApp
              </a>
            </div>
          </div>

          <aside className="rounded-[32px] border border-outline-variant bg-white p-5 shadow-sm">
            <div className="text-xs uppercase tracking-[0.24em] text-on-surface-variant">Preview card</div>
            <div className="mt-4 rounded-[28px] p-5 text-white" style={{ background: "linear-gradient(135deg, #0f7f5d, #0b3d2e)" }}>
              <div className="text-[11px] uppercase tracking-[0.24em] opacity-75">Public storefront</div>
              <div className="mt-2 text-2xl font-semibold leading-tight">{storeName}</div>
              <div className="mt-2 text-sm opacity-85 break-all">{storefrontUrl}</div>
            </div>
            <div className="mt-4 rounded-[24px] border border-outline-variant bg-surface-container-lowest p-4">
              <div className="text-xs uppercase tracking-[0.24em] text-on-surface-variant">Slug</div>
              <div className="mt-2 text-base font-semibold">{storeSlug}</div>
            </div>
          </aside>
        </section>
      </main>
    </div>
  );
}

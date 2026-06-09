import { useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Bell, CheckCircle2, MapPin, ShieldCheck, Store, UserCircle2 } from "lucide-react";

import { EmptyState, ErrorState, LoadingState, StorefrontBottomNav } from "@/components";
import { useMe } from "@/features/auth/hooks";
import { useVendorBySlug } from "@/features/vendors/hooks";
import { getThemeById, storeThemes } from "@/data/mvp";
import { getStoreSlug } from "./shared";

type StoreSettingToggle = "emailReceipts" | "smsUpdates" | "whatsappUpdates";

const toggleLabels: Record<StoreSettingToggle, { title: string; description: string }> = {
  emailReceipts: { title: "Email receipts", description: "Send order confirmations and summary emails." },
  smsUpdates: { title: "SMS updates", description: "Deliver short shipping and payment alerts." },
  whatsappUpdates: { title: "WhatsApp updates", description: "Use WhatsApp for faster order nudges." },
};

function settingsKey(storeSlug: string) {
  return `campuscart_store_settings:${storeSlug}`;
}

function readSettings(storeSlug: string) {
  if (typeof window === "undefined") return null;
  try {
    return window.localStorage.getItem(settingsKey(storeSlug));
  } catch {
    return null;
  }
}

function writeSettings(storeSlug: string, value: string) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(settingsKey(storeSlug), value);
  } catch {
    // Ignore browser storage restrictions.
  }
}

export default function StoreSettingsPage() {
  const { slug } = useParams();
  const { data: vendor, isLoading, isError } = useVendorBySlug(slug);
  const { data: me } = useMe();
  const theme = getThemeById(vendor?.theme_id ?? storeThemes[0].id);
  const storeSlug = getStoreSlug(vendor, slug ?? "");

  const stored = useMemo(() => {
    const raw = readSettings(storeSlug);
    if (!raw) return null;
    try {
      return JSON.parse(raw);
    } catch {
      return null;
    }
  }, [storeSlug]);

  const [deliveryName, setDeliveryName] = useState(stored?.deliveryName ?? me?.full_name ?? "");
  const [deliveryPhone, setDeliveryPhone] = useState(stored?.deliveryPhone ?? me?.phone ?? "");
  const [deliveryAddress, setDeliveryAddress] = useState(stored?.deliveryAddress ?? "");
  const [toggleState, setToggleState] = useState<Record<StoreSettingToggle, boolean>>({
    emailReceipts: stored?.emailReceipts ?? true,
    smsUpdates: stored?.smsUpdates ?? false,
    whatsappUpdates: stored?.whatsappUpdates ?? Boolean(vendor?.whatsapp_number),
  });
  const [saved, setSaved] = useState(false);

  if (isLoading) return <LoadingState message="Loading settings..." />;
  if (isError) return <ErrorState message="Unable to load this storefront." />;
  if (!vendor) return <EmptyState title="Store not found" description="The selected storefront could not be loaded." />;

  const save = () => {
    writeSettings(
      storeSlug,
      JSON.stringify({
        deliveryName,
        deliveryPhone,
        deliveryAddress,
        emailReceipts: toggleState.emailReceipts,
        smsUpdates: toggleState.smsUpdates,
        whatsappUpdates: toggleState.whatsappUpdates,
      }),
    );
    setSaved(true);
    window.setTimeout(() => setSaved(false), 1400);
  };

  return (
    <div className="min-h-screen bg-[#f8f9ff] px-4 py-4 sm:px-6">
      <main
        className="mx-auto w-full max-w-[430px] overflow-hidden rounded-[30px] border border-[#c5c5d7] bg-white shadow-[0_28px_70px_-26px_rgba(15,23,42,0.18)] lg:max-w-6xl"
        style={{ backgroundColor: theme.background, color: theme.text, borderColor: theme.border, fontFamily: theme.bodyFontFamily }}
      >
        <section className="relative overflow-hidden px-5 pb-6 pt-6" style={{ background: theme.bannerGradient, color: "#fff" }}>
          <div className="absolute inset-0 bg-black/20" />
          <div className="relative z-10 flex flex-wrap items-start justify-between gap-4">
            <div className="max-w-2xl space-y-3">
              <span className="inline-flex rounded-full border border-white/15 bg-white/12 px-3 py-1 text-[10px] font-black uppercase tracking-[0.28em] text-white">
                Customer settings
              </span>
              <div>
                <h1 className={`text-[30px] font-black leading-tight ${theme.headlineFont}`} style={{ fontFamily: theme.headlineFontFamily }}>
                  Store preferences
                </h1>
                <p className="mt-2 max-w-2xl text-sm leading-7 text-white/80">
                  Keep delivery details and notification preferences close to the storefront flow.
                </p>
              </div>
            </div>
            <div className="rounded-[24px] border border-white/15 bg-white/12 px-4 py-3 text-white/90 backdrop-blur-xl">
              <div className="text-[10px] font-black uppercase tracking-[0.22em] text-white/60">Signed in</div>
              <div className="mt-1 text-lg font-black">{me?.full_name ?? "Guest"}</div>
              <div className="text-sm text-white/70">{vendor.store_name ?? "Store"}</div>
            </div>
          </div>
        </section>

        <section className="grid gap-4 px-5 pb-28 pt-5 lg:grid-cols-[1fr_0.9fr]">
          <div className="space-y-4">
            {saved ? (
              <div className="rounded-[22px] border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
                Settings saved for this storefront.
              </div>
            ) : null}

            <div className="rounded-[26px] border p-4" style={{ borderColor: theme.border, backgroundColor: theme.surface }}>
              <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.24em]" style={{ color: theme.muted }}>
                <UserCircle2 className="h-4 w-4" />
                Delivery identity
              </div>
              <div className="mt-4 grid gap-4">
                <div>
                  <label className="text-xs font-black uppercase tracking-[0.22em]" style={{ color: theme.muted }}>
                    Full name
                  </label>
                  <input
                    className="mt-2 w-full rounded-[18px] border bg-white px-4 py-3 text-sm outline-none"
                    style={{ borderColor: theme.border }}
                    value={deliveryName}
                    onChange={(event) => setDeliveryName(event.target.value)}
                    placeholder="Who receives the order?"
                  />
                </div>
                <div>
                  <label className="text-xs font-black uppercase tracking-[0.22em]" style={{ color: theme.muted }}>
                    Phone number
                  </label>
                  <input
                    className="mt-2 w-full rounded-[18px] border bg-white px-4 py-3 text-sm outline-none"
                    style={{ borderColor: theme.border }}
                    value={deliveryPhone}
                    onChange={(event) => setDeliveryPhone(event.target.value)}
                    placeholder="+234..."
                  />
                </div>
                <div>
                  <label className="text-xs font-black uppercase tracking-[0.22em]" style={{ color: theme.muted }}>
                    Delivery address
                  </label>
                  <textarea
                    className="mt-2 min-h-[110px] w-full rounded-[20px] border bg-white px-4 py-3 text-sm outline-none"
                    style={{ borderColor: theme.border }}
                    value={deliveryAddress}
                    onChange={(event) => setDeliveryAddress(event.target.value)}
                    placeholder="Dorm, office, hostel, or home address"
                  />
                </div>
              </div>
            </div>

            <div className="rounded-[26px] border p-4" style={{ borderColor: theme.border, backgroundColor: theme.surface }}>
              <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.24em]" style={{ color: theme.muted }}>
                <Bell className="h-4 w-4" />
                Notifications
              </div>
              <div className="mt-4 space-y-3">
                {(Object.keys(toggleLabels) as StoreSettingToggle[]).map((key) => {
                  const checked = toggleState[key];
                  return (
                    <button
                      type="button"
                      key={key}
                      onClick={() => setToggleState((current) => ({ ...current, [key]: !current[key] }))}
                      className="flex w-full items-center justify-between gap-4 rounded-[20px] border px-4 py-3 text-left"
                      style={{ borderColor: checked ? theme.accent : theme.border, backgroundColor: checked ? `${theme.accent}10` : theme.surface }}
                    >
                      <div>
                        <div className="text-sm font-black" style={{ color: theme.text }}>
                          {toggleLabels[key].title}
                        </div>
                        <div className="text-xs leading-6" style={{ color: theme.muted }}>
                          {toggleLabels[key].description}
                        </div>
                      </div>
                      <span className="rounded-full px-3 py-1 text-[10px] font-black uppercase tracking-[0.18em]" style={{ backgroundColor: checked ? theme.accent : theme.border, color: checked ? "#fff" : theme.muted }}>
                        {checked ? "On" : "Off"}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <button type="button" className="flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-black text-white" style={{ backgroundColor: theme.accent }} onClick={save}>
              <CheckCircle2 className="h-4 w-4" />
              Save settings
            </button>
          </div>

          <aside className="space-y-4">
            <div className="rounded-[26px] border p-4" style={{ borderColor: theme.border, backgroundColor: theme.surface }}>
              <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.24em]" style={{ color: theme.muted }}>
                <Store className="h-4 w-4" />
                Store info
              </div>
              <div className="mt-3 space-y-2 text-sm leading-7" style={{ color: theme.muted }}>
                <p>{vendor.store_name ?? "Store"}</p>
                <p>{vendor.category ?? "General"}</p>
                <p className="flex items-center gap-2"><MapPin className="h-4 w-4" /> {vendor.location ?? "Online"}</p>
                <p className="flex items-center gap-2"><ShieldCheck className="h-4 w-4" /> {vendor.whatsapp_number ? "WhatsApp updates enabled" : "Card checkout focused"}</p>
              </div>
            </div>

            <div className="rounded-[26px] border p-4" style={{ borderColor: theme.border, backgroundColor: theme.surface }}>
              <div className="text-[10px] font-black uppercase tracking-[0.24em]" style={{ color: theme.muted }}>
                Quick links
              </div>
              <div className="mt-4 grid gap-3">
                <Link to={`/store/${storeSlug}/products`} className="rounded-full border px-4 py-3 text-center text-sm font-black" style={{ borderColor: theme.border }}>
                  Browse products
                </Link>
                <Link to={`/store/${storeSlug}/cart`} className="rounded-full border px-4 py-3 text-center text-sm font-black" style={{ borderColor: theme.border }}>
                  Open cart
                </Link>
                <Link to={`/store/${storeSlug}/payment`} className="rounded-full border px-4 py-3 text-center text-sm font-black" style={{ borderColor: theme.border }}>
                  Go to payment
                </Link>
              </div>
            </div>
          </aside>
        </section>

        <StorefrontBottomNav basePath={`/store/${storeSlug}`} active="settings" accent={theme.accent} />
      </main>
    </div>
  );
}

import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import { EmptyState, ErrorState, LoadingState } from "@/components";
import { useMe } from "@/features/auth/hooks";
import { useAuthStore } from "@/store/auth";

type CheckoutPreference = "whatsapp" | "website";

const preferenceStorageKey = "campuscart_checkout_preference";
const alertsStorageKey = "campuscart_order_alerts";

export default function SettingsPage() {
  const { data: me, isLoading, isError } = useMe();
  const clearAuth = useAuthStore((state) => state.clear);
  const [checkoutPreference, setCheckoutPreference] = useState<CheckoutPreference>(
    (localStorage.getItem(preferenceStorageKey) as CheckoutPreference | null) ?? "website",
  );
  const [orderAlerts, setOrderAlerts] = useState(localStorage.getItem(alertsStorageKey) !== "false");

  useEffect(() => {
    localStorage.setItem(preferenceStorageKey, checkoutPreference);
  }, [checkoutPreference]);

  useEffect(() => {
    localStorage.setItem(alertsStorageKey, String(orderAlerts));
  }, [orderAlerts]);

  if (isLoading) return <LoadingState message="Loading settings..." />;
  if (isError) return <ErrorState message="Unable to load settings." />;
  if (!me) return <EmptyState title="Settings unavailable" description="Your account session could not be loaded." />;

  return (
    <div className="space-y-6">
      <section className="panel space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-start gap-4">
            <Link to="/account/profile" className="secondary-button h-12 w-12 p-0" aria-label="Go back">
              <span className="material-symbols-outlined">arrow_back</span>
            </Link>
            <div>
              <p className="section-kicker">Settings</p>
              <h1 className="section-title">Account preferences</h1>
              <p className="section-copy">Control how your checkout and order updates behave on the website.</p>
            </div>
          </div>
          <span className="chip">{me.full_name}</span>
        </div>
      </section>

      <section className="grid gap-4 lg:grid-cols-[0.95fr_1.05fr]">
        <div className="panel space-y-4">
          <p className="section-kicker">Payment preference</p>
          <h2 className="section-title">Default checkout choice</h2>
          <p className="section-copy">
            This preference only changes your default behavior. You can still choose WhatsApp or website payment from the cart page.
          </p>

          <div className="grid gap-3">
            {[
              { key: "whatsapp", title: "WhatsApp first", copy: "Open WhatsApp by default when you reach checkout." },
              { key: "website", title: "Website first", copy: "Prefer online payment and keep the flow on the site." },
            ].map((option) => {
              const selected = checkoutPreference === option.key;
              return (
                <button
                  key={option.key}
                  type="button"
                  onClick={() => setCheckoutPreference(option.key as CheckoutPreference)}
                  className={`rounded-[24px] border p-4 text-left transition ${
                    selected ? "border-[#102018] bg-white" : "border-black/5 bg-white/70 hover:bg-white"
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="text-base font-semibold">{option.title}</div>
                      <div className="mt-1 text-sm leading-6 text-black/55">{option.copy}</div>
                    </div>
                    <span className="chip">{selected ? "Selected" : "Choose"}</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <div className="panel space-y-4">
          <p className="section-kicker">Notifications</p>
          <h2 className="section-title">Order updates</h2>
          <div className="rounded-[24px] border border-black/5 bg-white/80 p-4">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <div className="text-base font-semibold">Enable order alerts</div>
                <div className="mt-1 text-sm text-black/55">Store your preference locally for future visits.</div>
              </div>
              <button
                type="button"
                onClick={() => setOrderAlerts((value) => !value)}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                  orderAlerts ? "bg-[#102018] text-white" : "bg-white text-black/70 border border-black/10"
                }`}
              >
                {orderAlerts ? "Enabled" : "Disabled"}
              </button>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <Link to="/account/profile" className="secondary-button">
              Back to profile
            </Link>
            <button
              type="button"
              className="secondary-button"
              onClick={() => {
                localStorage.removeItem(preferenceStorageKey);
                localStorage.removeItem(alertsStorageKey);
                setCheckoutPreference("website");
                setOrderAlerts(true);
              }}
            >
              Reset settings
            </button>
          </div>

          <button
            type="button"
            className="primary-button"
            onClick={() => {
              clearAuth();
              window.location.href = "/login";
            }}
          >
            Log out
          </button>
        </div>
      </section>
    </div>
  );
}

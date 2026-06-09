import { useMemo, useState } from "react";
import { Link, useLocation, useNavigate, useParams, useSearchParams } from "react-router-dom";

import { EmptyState, ErrorState, LoadingState, StorefrontBottomNav } from "@/components";
import AuthDebugBanner from "@/components/auth/AuthDebugBanner";
import { useLogin, useMe, useRegister } from "@/features/auth/hooks";
import { useAdminUsers } from "@/features/admin/hooks";
import { useVendorBySlug } from "@/features/vendors/hooks";
import { getThemeById, storeThemes } from "@/data/mvp";
import { useOrders } from "@/features/orders/hooks";
import { buildLoginPayload, getLoginDebugBanner, normalizeEmail, normalizePhone } from "@/lib/authIdentity";
import { getStorefrontJourneyTone } from "./journeyTone";

import { getStoreSlug } from "./shared";

type AuthMode = "login" | "signup";

export default function StoreAccountPage() {
  const { slug } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { data: vendor, isLoading, isError } = useVendorBySlug(slug);
  const { data: me } = useMe();
  const register = useRegister();
  const login = useLogin();
  const theme = getThemeById(vendor?.theme_id ?? storeThemes[0].id);
  const tone = getStorefrontJourneyTone("payment", (vendor as any)?.selectedTemplate ?? vendor?.template_id ?? "asos-marketplace");
  const storeSlug = getStoreSlug(vendor, slug ?? "");
  const initialMode = (searchParams.get("tab") as AuthMode | null) ?? "signup";
  const [mode, setMode] = useState<AuthMode>(initialMode === "login" ? "login" : "signup");
  const [name, setName] = useState("");
  const [contact, setContact] = useState(searchParams.get("phone") ?? localStorage.getItem("campuscart_entry_phone") ?? "");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [authDebug, setAuthDebug] = useState<ReturnType<typeof getLoginDebugBanner> | null>(null);

  const usersQuery = useAdminUsers(Boolean(me && (me.role === "admin" || me.role === "vendor")));
  const ordersQuery = useOrders();
  const locationState = location.state as { from?: string } | null;

  const redirectTo = useMemo(() => {
    const from = searchParams.get("from");
    return from || locationState?.from || `/store/${storeSlug}`;
  }, [locationState?.from, searchParams, storeSlug]);

  const roleSummary = me?.role ?? "guest";
  const storeUsers = usersQuery.data ?? [];
  const recentOrders = ordersQuery.data ?? [];
  const heroSoftTextClass = tone.mode === "dense" ? "text-slate-700" : "text-white/80";

  if (isLoading) return <LoadingState message="Loading account hub..." />;
  if (isError) return <ErrorState message="Unable to load this storefront." />;
  if (!vendor) return <EmptyState title="Store not found" description="The selected storefront could not be loaded." />;

  const handleSignup = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);
    setAuthDebug(null);
    register.mutate(
      {
        full_name: name,
        password,
        role: "customer",
        ...(contact.includes("@") ? { email: normalizeEmail(contact) } : { phone: normalizePhone(contact) }),
      },
      {
        onSuccess: () => navigate(redirectTo, { replace: true }),
        onError: (mutationError) => {
          setError(mutationError instanceof Error ? mutationError.message : "Unable to create your account.");
        },
      },
    );
  };

  const handleLogin = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);
    setAuthDebug(null);
    login.mutate(
      buildLoginPayload(contact, password),
      {
        onSuccess: () => {
          setAuthDebug(null);
          navigate(redirectTo, { replace: true });
        },
        onError: (mutationError) => {
          const debug = getLoginDebugBanner(contact, mutationError);
          setAuthDebug(debug);
          setError(debug.message);
        },
      },
    );
  };

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.92),_rgba(248,249,255,1)_42%,_rgba(241,245,249,1)_100%)] px-4 py-4 sm:px-6">
      <main
        className={`mx-auto w-full max-w-7xl overflow-hidden ${theme.shellClass}`}
        style={{
          backgroundColor: theme.background,
          color: theme.text,
          borderColor: theme.border,
          fontFamily: theme.bodyFontFamily,
        }}
      >
        <section
          className={`relative overflow-hidden px-5 pb-6 pt-6 ${tone.heroClass}`}
          style={{
            background: tone.mode === "chat" ? "#075E54" : theme.bannerGradient,
            color: tone.mode === "dense" ? theme.text : "#fff",
          }}
        >
          <div className={`absolute inset-0 ${tone.mode === "dense" ? "bg-white/10" : "bg-black/20"}`} />
          <div className="relative z-10 grid gap-5 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
            <div className="space-y-3">
              <span
                className={`inline-flex rounded-full border px-3 py-1 text-[10px] font-black uppercase tracking-[0.28em] ${
                  tone.mode === "dense" ? "border-slate-200 bg-white text-slate-700" : "border-white/15 bg-white/12 text-white"
                }`}
              >
                {tone.eyebrow}
              </span>
              <div className="space-y-2">
                <h1 className={`max-w-3xl text-[30px] font-black leading-tight sm:text-[38px] ${theme.headlineFont}`} style={{ fontFamily: theme.headlineFontFamily }}>
                  {tone.title}
                </h1>
                <p className={`max-w-2xl text-sm leading-7 sm:text-base ${heroSoftTextClass}`}>{tone.copy}</p>
                <p className={`max-w-2xl text-sm leading-7 ${heroSoftTextClass}`}>
                  This hub keeps the checkout path and account step visually aligned so shoppers never feel like they left the template.
                </p>
              </div>
            </div>

            <div className={`rounded-[28px] border px-4 py-4 backdrop-blur-xl ${tone.mode === "dense" ? "border-slate-200 bg-white text-slate-900" : "border-white/15 bg-white/12 text-white"}`} style={{ borderColor: tone.mode === "dense" ? theme.border : undefined }}>
              <div className={`text-[10px] font-black uppercase tracking-[0.22em] ${tone.mode === "dense" ? "text-slate-500" : "text-white/60"}`}>
                Signed in as
              </div>
              <div className="mt-1 text-lg font-black">{me?.full_name ?? "Guest"}</div>
              <div className={`text-sm ${tone.mode === "dense" ? "text-slate-600" : "text-white/70"}`}>{roleSummary}</div>
              <div className="mt-4 grid grid-cols-2 gap-2">
                <div className="rounded-2xl border px-3 py-3" style={{ borderColor: tone.mode === "dense" ? theme.border : "rgba(255,255,255,0.15)" }}>
                  <div className={`text-[9px] font-black uppercase tracking-[0.22em] ${tone.mode === "dense" ? "text-slate-500" : "text-white/60"}`}>Store</div>
                  <div className="mt-1 text-sm font-black">{vendor.store_name ?? "Store"}</div>
                </div>
                <div className="rounded-2xl border px-3 py-3" style={{ borderColor: tone.mode === "dense" ? theme.border : "rgba(255,255,255,0.15)" }}>
                  <div className={`text-[9px] font-black uppercase tracking-[0.22em] ${tone.mode === "dense" ? "text-slate-500" : "text-white/60"}`}>Checkout</div>
                  <div className="mt-1 text-sm font-black">{vendor.whatsapp_number ? "WhatsApp + card" : "Card only"}</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className={`grid gap-4 px-5 pb-32 pt-5 ${tone.gridClass}`}>
          <div className="space-y-4">
            {authDebug ? <AuthDebugBanner title={authDebug.title} message={authDebug.message} tone={authDebug.kind} /> : null}
            <div className={tone.panelClass} style={{ borderColor: theme.border, backgroundColor: theme.surface }}>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  className="rounded-full px-4 py-2 text-sm font-black"
                  style={{
                    backgroundColor: mode === "signup" ? theme.accent : theme.surface,
                    color: mode === "signup" ? "#fff" : theme.text,
                    border: `1px solid ${mode === "signup" ? theme.accent : theme.border}`,
                  }}
                  onClick={() => setMode("signup")}
                >
                  Sign up
                </button>
                <button
                  type="button"
                  className="rounded-full px-4 py-2 text-sm font-black"
                  style={{
                    backgroundColor: mode === "login" ? theme.accent : theme.surface,
                    color: mode === "login" ? "#fff" : theme.text,
                    border: `1px solid ${mode === "login" ? theme.accent : theme.border}`,
                  }}
                  onClick={() => setMode("login")}
                >
                  Log in
                </button>
              </div>

              {error ? (
                <div className="mt-4 rounded-[20px] border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
                  {error}
                </div>
              ) : null}

              {mode === "signup" ? (
                <form className="mt-4 space-y-4" onSubmit={handleSignup}>
                  <div>
                    <label className="text-xs font-black uppercase tracking-[0.22em]" style={{ color: theme.muted }}>
                      Name
                    </label>
                    <input
                      className="mt-2 w-full rounded-[18px] border bg-white px-4 py-3 text-sm outline-none"
                      style={{ borderColor: theme.border }}
                      value={name}
                      onChange={(event) => setName(event.target.value)}
                      required
                    />
                  </div>
                  <div>
                    <label className="text-xs font-black uppercase tracking-[0.22em]" style={{ color: theme.muted }}>
                      Email or phone
                    </label>
                    <input
                      className="mt-2 w-full rounded-[18px] border bg-white px-4 py-3 text-sm outline-none"
                      style={{ borderColor: theme.border }}
                      value={contact}
                      onChange={(event) => setContact(event.target.value)}
                      placeholder="name@email.com or +234..."
                      required
                    />
                  </div>
                  <div>
                    <label className="text-xs font-black uppercase tracking-[0.22em]" style={{ color: theme.muted }}>
                      Password
                    </label>
                    <input
                      type="password"
                      className="mt-2 w-full rounded-[18px] border bg-white px-4 py-3 text-sm outline-none"
                      style={{ borderColor: theme.border }}
                      value={password}
                      onChange={(event) => setPassword(event.target.value)}
                      required
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full rounded-full px-5 py-3 text-sm font-black text-white"
                    style={{ backgroundColor: theme.accent }}
                    disabled={register.isPending}
                  >
                    {register.isPending ? "Creating account..." : "Create customer account"}
                  </button>
                </form>
              ) : (
                <form className="mt-4 space-y-4" onSubmit={handleLogin}>
                  <div>
                    <label className="text-xs font-black uppercase tracking-[0.22em]" style={{ color: theme.muted }}>
                      Email or phone
                    </label>
                    <input
                      className="mt-2 w-full rounded-[18px] border bg-white px-4 py-3 text-sm outline-none"
                      style={{ borderColor: theme.border }}
                      value={contact}
                      onChange={(event) => setContact(event.target.value)}
                      required
                    />
                  </div>
                  <div>
                    <label className="text-xs font-black uppercase tracking-[0.22em]" style={{ color: theme.muted }}>
                      Password
                    </label>
                    <input
                      type="password"
                      className="mt-2 w-full rounded-[18px] border bg-white px-4 py-3 text-sm outline-none"
                      style={{ borderColor: theme.border }}
                      value={password}
                      onChange={(event) => setPassword(event.target.value)}
                      required
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full rounded-full px-5 py-3 text-sm font-black text-white"
                    style={{ backgroundColor: theme.accent }}
                    disabled={login.isPending}
                  >
                    {login.isPending ? "Logging in..." : "Log in"}
                  </button>
                </form>
              )}

              <div className="mt-4 flex flex-wrap gap-3">
                <Link
                  to={`/store/${storeSlug}/payment`}
                  className="rounded-full border px-4 py-2 text-sm font-black"
                  style={{ borderColor: theme.border }}
                >
                  Go to payment
                </Link>
                <Link
                  to={`/store/${storeSlug}/products`}
                  className="rounded-full border px-4 py-2 text-sm font-black"
                  style={{ borderColor: theme.border }}
                >
                  Browse products
                </Link>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className={`${tone.cardClass} p-4`} style={{ borderColor: theme.border, backgroundColor: theme.surface }}>
                <div className="text-[10px] font-black uppercase tracking-[0.24em]" style={{ color: theme.muted }}>
                  Orders in progress
                </div>
                <div className="mt-2 text-3xl font-black font-mono" style={{ color: theme.accent }}>
                  {recentOrders.length}
                </div>
                <div className="mt-1 text-sm" style={{ color: theme.muted }}>
                  Your recent storefront purchases, if you are authenticated.
                </div>
              </div>

              <div className={`${tone.cardClass} p-4`} style={{ borderColor: theme.border, backgroundColor: theme.surface }}>
                <div className="text-[10px] font-black uppercase tracking-[0.24em]" style={{ color: theme.muted }}>
                  Store payment
                </div>
                <div className="mt-2 text-lg font-black">Fast checkout ready</div>
                <div className="mt-1 text-sm" style={{ color: theme.muted }}>
                  Open the payment page once your cart is ready.
                </div>
              </div>
            </div>
          </div>

          <aside className={tone.railClass}>
            <div className={tone.summaryClass} style={{ borderColor: theme.border, backgroundColor: theme.surface }}>
              <div className="flex items-center justify-between gap-3">
                <div>
                  <div className="text-[10px] font-black uppercase tracking-[0.24em]" style={{ color: theme.muted }}>
                    Under users
                  </div>
                  <h2 className={`mt-1 text-xl font-black ${theme.headlineFont}`} style={{ fontFamily: theme.headlineFontFamily }}>
                    Visible to vendor and admin
                  </h2>
                </div>
                <span
                  className="rounded-full border px-3 py-2 text-[10px] font-black uppercase tracking-[0.22em]"
                  style={{ borderColor: theme.border, color: theme.muted }}
                >
                  {usersQuery.isLoading ? "Loading" : `${storeUsers.length} records`}
                </span>
              </div>

              {me?.role === "admin" || me?.role === "vendor" ? (
                usersQuery.isError ? (
                  <div className="mt-4 rounded-[20px] border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
                    This backend did not allow the user directory for your role, but the storefront account screen is still active.
                  </div>
                ) : (
                  <div className="mt-4 space-y-3">
                    {storeUsers.slice(0, 6).map((user) => (
                      <article key={user.id} className="rounded-[20px] border px-4 py-3" style={{ borderColor: theme.border }}>
                        <div className="flex items-start justify-between gap-3">
                          <div className="min-w-0">
                            <div className="text-sm font-black">{user.full_name}</div>
                            <div className="mt-1 text-xs" style={{ color: theme.muted }}>
                              {user.email ?? user.phone ?? "No contact"}
                            </div>
                          </div>
                          <span
                            className="rounded-full border px-2.5 py-1 text-[10px] font-black uppercase tracking-[0.18em]"
                            style={{ borderColor: theme.border, color: theme.muted }}
                          >
                            {user.role}
                          </span>
                        </div>
                      </article>
                    ))}
                    {!storeUsers.length ? (
                      <div className="rounded-[20px] border border-dashed px-4 py-4 text-sm" style={{ borderColor: theme.border, color: theme.muted }}>
                        No user records were returned yet.
                      </div>
                    ) : null}
                  </div>
                )
              ) : (
                <div className="mt-4 rounded-[20px] border border-dashed px-4 py-4 text-sm leading-7" style={{ borderColor: theme.border, color: theme.muted }}>
                  Sign in as a vendor or admin to review the user list underneath this storefront.
                </div>
              )}
            </div>

            <div className={tone.panelClass} style={{ borderColor: theme.border, backgroundColor: theme.surface }}>
              <div className="text-[10px] font-black uppercase tracking-[0.24em]" style={{ color: theme.muted }}>
                Account preview
              </div>
              <div className="mt-3 space-y-3 text-sm leading-7" style={{ color: theme.muted }}>
                <div>Store: {vendor.store_name ?? "Store"}</div>
                <div>Theme: {theme.name}</div>
                <div>Login: email or phone</div>
                <div>Checkout: {vendor.whatsapp_number ? "WhatsApp and payment" : "Website payment"}</div>
              </div>
            </div>
          </aside>
        </section>

        <StorefrontBottomNav basePath={`/store/${storeSlug}`} active="settings" accent={theme.accent} />
      </main>
    </div>
  );
}

import { type FormEvent, useMemo, useState } from "react";
import { Link, useLocation, useNavigate, useParams, useSearchParams } from "react-router-dom";
import { ArrowRight, Lock, LogIn, Mail, Phone, ShieldCheck, Sparkles, UserPlus } from "lucide-react";

import { EmptyState, ErrorState, LoadingState, StorefrontBottomNav } from "@/components";
import AuthDebugBanner from "@/components/auth/AuthDebugBanner";
import { useLogin, useMe, usePasswordReset, useRegister } from "@/features/auth/hooks";
import { useVendorBySlug } from "@/features/vendors/hooks";
import { getThemeById, storeThemes } from "@/data/mvp";
import { getLoginDebugBanner, normalizeEmail, normalizePhone } from "@/lib/authIdentity";
import { resolveTemplateId } from "@/templates";

import { getStoreSlug } from "./shared";

type AuthMode = "login" | "signup" | "forgot";

type StoreAuthPageProps = {
  initialMode: AuthMode;
};

const modeCopy: Record<AuthMode, { eyebrow: string; title: string; description: string; primaryCta: string; icon: typeof LogIn }> = {
  login: {
    eyebrow: "Customer login",
    title: "Welcome back",
    description: "Jump back into checkout, orders, and saved preferences without leaving the storefront flow.",
    primaryCta: "Log in",
    icon: LogIn,
  },
  signup: {
    eyebrow: "Customer signup",
    title: "Create your account",
    description: "Save your details once, then move through product, cart, and payment screens faster on every visit.",
    primaryCta: "Create account",
    icon: UserPlus,
  },
  forgot: {
    eyebrow: "Password reset",
    title: "Reset access",
    description: "Send a reset link or code so shoppers can recover access without opening support.",
    primaryCta: "Send reset",
    icon: ShieldCheck,
  },
};

function templateMood(templateId: string) {
  switch (templateId) {
    case "luxury-editorial":
      return { badge: "Luxury access", accentCopy: "Serif pacing and premium account treatment." };
    case "asos-marketplace":
      return { badge: "Fast marketplace", accentCopy: "Search-first access for dense browsing sessions." };
    case "revolve-editorial":
      return { badge: "Editorial account", accentCopy: "Fashion-led sign in with immersive visual cues." };
    case "instagram-feed":
      return { badge: "Social commerce", accentCopy: "Feed-native authentication for mobile shoppers." };
    case "streetwear-drop":
      return { badge: "Drop access", accentCopy: "High-contrast access for limited-release buyers." };
    case "fast-food-compact":
      return { badge: "Quick commerce", accentCopy: "Minimal steps so orders move quickly." };
    case "electronics-catalog":
      return { badge: "Catalog access", accentCopy: "Structured sign-in for technical buyers." };
    case "campus-marketplace":
      return { badge: "Campus access", accentCopy: "Friendly login for student storefronts." };
    case "whatsapp-catalog":
      return { badge: "Chat-first access", accentCopy: "Message-first customer entry with low-friction reset." };
    case "one-product-focus":
      return { badge: "Conversion access", accentCopy: "Single-product flow with zero distraction." };
    default:
      return { badge: "Store access", accentCopy: "Template-aware customer authentication." };
  }
}

export function StoreAuthPage({ initialMode }: StoreAuthPageProps) {
  const { slug } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { data: vendor, isLoading, isError } = useVendorBySlug(slug);
  const { data: me } = useMe();
  const register = useRegister();
  const login = useLogin();
  const passwordReset = usePasswordReset();

  const theme = getThemeById(vendor?.theme_id ?? storeThemes[0].id);
  const storeSlug = getStoreSlug(vendor, slug ?? "");
  const templateId = resolveTemplateId((vendor as any)?.selectedTemplate ?? vendor?.template_id ?? "asos-marketplace");
  const copy = modeCopy[initialMode];
  const mood = templateMood(templateId);
  const locationState = location.state as { from?: string } | null;
  const redirectTo = useMemo(() => searchParams.get("from") || locationState?.from || `/store/${storeSlug}`, [locationState?.from, searchParams, storeSlug]);

  const [mode] = useState<AuthMode>(initialMode);
  const [name, setName] = useState("");
  const [contact, setContact] = useState(searchParams.get("email") ?? searchParams.get("phone") ?? "");
  const [password, setPassword] = useState("");
  const [status, setStatus] = useState<string | null>(null);
  const [isSuccess, setIsSuccess] = useState(true);
  const [loginDebug, setLoginDebug] = useState<ReturnType<typeof getLoginDebugBanner> | null>(null);

  if (isLoading) return <LoadingState message="Loading account access..." />;
  if (isError) return <ErrorState message="Unable to load this storefront." />;
  if (!vendor) return <EmptyState title="Store not found" description="The selected storefront could not be loaded." />;

  const submitSignup = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus(null);
    setLoginDebug(null);
    setIsSuccess(true);
    register.mutate(
      {
        full_name: name,
        password,
        role: "customer",
        ...(contact.includes("@") ? { email: normalizeEmail(contact) } : { phone: normalizePhone(contact) }),
      },
      {
        onSuccess: () => {
          setStatus("Account created. Redirecting to the storefront...");
          setTimeout(() => navigate(redirectTo, { replace: true }), 750);
        },
        onError: (mutationError) => {
          setIsSuccess(false);
          setStatus(mutationError instanceof Error ? mutationError.message : "Unable to create your account.");
        },
      },
    );
  };

  const submitLogin = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus(null);
    setLoginDebug(null);
    setIsSuccess(true);
    login.mutate(
      {
        password,
        ...(contact.includes("@") ? { email: normalizeEmail(contact) } : { phone: normalizePhone(contact) }),
      },
      {
        onSuccess: () => {
          setLoginDebug(null);
          setStatus("You're signed in. Returning to the storefront...");
          setTimeout(() => navigate(redirectTo, { replace: true }), 750);
        },
        onError: (mutationError) => {
          setIsSuccess(false);
          const debugBanner = getLoginDebugBanner(contact, mutationError);
          setLoginDebug(debugBanner);
          setStatus(debugBanner.message);
        },
      },
    );
  };

  const submitReset = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus(null);
    setLoginDebug(null);
    setIsSuccess(true);
    passwordReset.mutate(
      contact.includes("@") ? { email: normalizeEmail(contact) } : { phone: normalizePhone(contact) },
      {
        onSuccess: () => setStatus("If an account exists, a reset message has been sent."),
        onError: (mutationError) => {
          setIsSuccess(false);
          setStatus(mutationError instanceof Error ? mutationError.message : "Unable to send the reset message.");
        },
      },
    );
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
                {mood.badge}
              </span>
              <div>
                <p className="text-[10px] font-black uppercase tracking-[0.26em] text-white/70">{copy.eyebrow}</p>
                <h1 className={`mt-2 text-[30px] font-black leading-tight ${theme.headlineFont}`} style={{ fontFamily: theme.headlineFontFamily }}>
                  {copy.title}
                </h1>
                <p className="mt-2 max-w-2xl text-sm leading-7 text-white/80">{copy.description}</p>
              </div>
            </div>
            <div className="rounded-[24px] border border-white/15 bg-white/12 px-4 py-3 text-white/90 backdrop-blur-xl">
              <div className="text-[10px] font-black uppercase tracking-[0.22em] text-white/60">Current store</div>
              <div className="mt-1 text-lg font-black">{vendor.store_name ?? "Store"}</div>
              <div className="text-sm text-white/70">{mood.accentCopy}</div>
            </div>
          </div>
        </section>

        <section className="grid gap-4 px-5 pb-28 pt-5 lg:grid-cols-[1fr_0.9fr]">
          <div className="space-y-4">
            {status ? (
              <div
                className={`rounded-[22px] border px-4 py-3 text-sm ${
                  isSuccess ? "border-emerald-200 bg-emerald-50 text-emerald-800" : "border-rose-200 bg-rose-50 text-rose-700"
                }`}
              >
                {status}
              </div>
            ) : null}
            {loginDebug ? <AuthDebugBanner title={loginDebug.title} message={loginDebug.message} tone={loginDebug.kind} /> : null}

            <div className="rounded-[26px] border p-4" style={{ borderColor: theme.border, backgroundColor: theme.surface }}>
              <div className="flex flex-wrap gap-2">
                {(["login", "signup", "forgot"] as AuthMode[]).map((candidate) => (
                  <Link
                    key={candidate}
                    to={`/store/${storeSlug}/${candidate === "forgot" ? "forgot-password" : candidate}`}
                    className="rounded-full px-4 py-2 text-sm font-black"
                    style={{
                      backgroundColor: mode === candidate ? theme.accent : theme.surface,
                      color: mode === candidate ? "#fff" : theme.text,
                      border: `1px solid ${mode === candidate ? theme.accent : theme.border}`,
                    }}
                  >
                    {candidate === "signup" ? "Sign up" : candidate === "forgot" ? "Reset password" : "Log in"}
                  </Link>
                ))}
              </div>

              {mode === "signup" ? (
                <form className="mt-4 space-y-4" onSubmit={submitSignup}>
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
                  <button type="submit" className="flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-black text-white" style={{ backgroundColor: theme.accent }} disabled={register.isPending}>
                    {register.isPending ? "Creating account..." : copy.primaryCta}
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </form>
              ) : mode === "login" ? (
                <form className="mt-4 space-y-4" onSubmit={submitLogin}>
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
                  <button type="submit" className="flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-black text-white" style={{ backgroundColor: theme.accent }} disabled={login.isPending}>
                    {login.isPending ? "Logging in..." : copy.primaryCta}
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </form>
              ) : (
                <form className="mt-4 space-y-4" onSubmit={submitReset}>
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
                  <button type="submit" className="flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-black text-white" style={{ backgroundColor: theme.accent }} disabled={passwordReset.isPending}>
                    {passwordReset.isPending ? "Sending reset..." : copy.primaryCta}
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </form>
              )}

              <div className="mt-4 flex flex-wrap gap-3">
                <Link to={`/store/${storeSlug}/products`} className="rounded-full border px-4 py-2 text-sm font-black" style={{ borderColor: theme.border }}>
                  Browse products
                </Link>
                <Link to={`/store/${storeSlug}/cart`} className="rounded-full border px-4 py-2 text-sm font-black" style={{ borderColor: theme.border }}>
                  Open cart
                </Link>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-[26px] border p-4" style={{ borderColor: theme.border, backgroundColor: theme.surface }}>
                <div className="text-[10px] font-black uppercase tracking-[0.24em]" style={{ color: theme.muted }}>
                  Signed in customer
                </div>
                <div className="mt-2 text-xl font-black" style={{ color: theme.text }}>
                  {me?.full_name ?? "Guest"}
                </div>
                <div className="mt-1 text-sm" style={{ color: theme.muted }}>
                  {me?.email ?? me?.phone ?? "Use the forms to access your account"}
                </div>
              </div>
              <div className="rounded-[26px] border p-4" style={{ borderColor: theme.border, backgroundColor: theme.surface }}>
                <div className="text-[10px] font-black uppercase tracking-[0.24em]" style={{ color: theme.muted }}>
                  Storefront mode
                </div>
                <div className="mt-2 text-xl font-black" style={{ color: theme.text }}>
                  {templateId}
                </div>
                <div className="mt-1 text-sm" style={{ color: theme.muted }}>
                  Template-aware authentication
                </div>
              </div>
            </div>
          </div>

          <aside className="space-y-4">
            <div className="rounded-[26px] border p-4" style={{ borderColor: theme.border, backgroundColor: theme.surface }}>
              <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.24em]" style={{ color: theme.muted }}>
                <Sparkles className="h-4 w-4" />
                Why this page exists
              </div>
              <div className="mt-3 space-y-3 text-sm leading-7" style={{ color: theme.muted }}>
                <p>• Keeps template identity visible during login, signup, and reset.</p>
                <p>• Gives customers a dedicated entry path from product or cart screens.</p>
                <p>• Lets the same store switch between a luxury, marketplace, or chat-first journey without changing the route shape.</p>
              </div>
            </div>

            <div className="rounded-[26px] border p-4" style={{ borderColor: theme.border, backgroundColor: theme.surface }}>
              <div className="text-[10px] font-black uppercase tracking-[0.24em]" style={{ color: theme.muted }}>
                Security
              </div>
              <div className="mt-3 space-y-3 text-sm leading-7" style={{ color: theme.muted }}>
                <p className="flex items-center gap-2"><Lock className="h-4 w-4" /> Passwords are handled through the auth API.</p>
                <p className="flex items-center gap-2"><Mail className="h-4 w-4" /> Reset requests can go to email or phone.</p>
                <p className="flex items-center gap-2"><Phone className="h-4 w-4" /> Mobile shoppers can sign in with a phone number first.</p>
              </div>
            </div>
          </aside>
        </section>

        <StorefrontBottomNav basePath={`/store/${storeSlug}`} active="settings" accent={theme.accent} />
      </main>
    </div>
  );
}

export default StoreAuthPage;

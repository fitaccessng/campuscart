import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

import { api } from "@/api/client";
import { useLogin } from "@/features/auth/hooks";
import AuthDebugBanner from "@/components/auth/AuthDebugBanner";
import { buildLoginPayload, getLoginDebugBanner } from "@/lib/authIdentity";
import { useAuthStore } from "@/store/auth";

export default function AdminLoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const login = useLogin();
  const clearAuth = useAuthStore((state) => state.clear);

  const [identity, setIdentity] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [authDebug, setAuthDebug] = useState<ReturnType<typeof getLoginDebugBanner> | null>(null);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);
    setAuthDebug(null);

    login.mutate(
      buildLoginPayload(identity, password),
      {
        onSuccess: async () => {
          try {
            const response = await api.get<{ role: string }>("/auth/me");
            if (response.data.role !== "admin") {
              clearAuth();
              setError("This account is not allowed to access the admin dashboard. Please use an administrator account.");
              return;
            }

            const from = (location.state as { from?: string } | null)?.from ?? "/admin";
            navigate(from, { replace: true });
          } catch {
            clearAuth();
            setError("We could not verify this session. Please try logging in again.");
          }
        },
        onError: (mutationError) => {
          const debug = getLoginDebugBanner(identity, mutationError);
          setAuthDebug(debug);
          setError(debug.message);
        },
      },
    );
  };

  return (
    <div className="min-h-screen bg-background text-on-background grid md:grid-cols-[0.9fr_1.1fr]">
      <section className="relative overflow-hidden bg-[#102018] px-6 py-10 text-white md:px-10 md:py-12">
        <div className="absolute -right-24 top-0 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
        <div className="absolute -left-16 bottom-0 h-64 w-64 rounded-full bg-[#8A5A3C]/20 blur-3xl" />
        <div className="relative z-10 flex h-full flex-col justify-between">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em]">
              Admin Access
            </div>
            <h1 className="mt-4 text-4xl font-semibold leading-[0.98] md:text-6xl" style={{ fontFamily: "Fraunces" }}>
              Control the platform.
            </h1>
            <p className="mt-4 max-w-md text-sm leading-7 text-white/70 md:text-base">
              Log in to manage vendors, review onboarding data, moderate the marketplace, and keep the platform healthy.
            </p>
          </div>
          <div className="mt-10 rounded-[28px] border border-white/10 bg-white/5 p-5">
            <div className="text-[11px] uppercase tracking-[0.24em] text-white/55">Admin responsibilities</div>
            <ul className="mt-4 space-y-3 text-sm text-white/75">
              <li>Review users and vendor onboarding details.</li>
              <li>Suspend or remove vendors when necessary.</li>
              <li>Monitor the live store directory and operational activity.</li>
            </ul>
          </div>
        </div>
      </section>

      <main className="flex items-center justify-center px-6 py-10 md:px-10 md:py-12">
        <div className="w-full max-w-md space-y-6">
          <div>
            <p className="section-kicker">Admin login</p>
            <h2 className="section-title">Sign in to the admin dashboard</h2>
            <p className="section-copy">Only administrator accounts can open the platform control center.</p>
          </div>

          <form className="panel space-y-4" onSubmit={handleSubmit}>
            <label className="block">
              <span className="field-label">Admin email or phone</span>
              <input className="input-field mt-2" placeholder="admin@campuscart.com or +234..." value={identity} onChange={(event) => setIdentity(event.target.value)} required />
            </label>

            <label className="block">
              <div className="flex items-center justify-between">
                <span className="field-label">Password</span>
                <Link to="/admin/forgot-password" className="text-xs font-semibold text-[#8A5A3C] hover:underline">
                  Forgot password?
                </Link>
              </div>
              <input className="input-field mt-2" type="password" value={password} onChange={(event) => setPassword(event.target.value)} required />
            </label>

            {authDebug ? <AuthDebugBanner title={authDebug.title} message={authDebug.message} tone={authDebug.kind} /> : null}
            {error ? <div className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-900">{error}</div> : null}

            <button type="submit" className="primary-button w-full" disabled={login.isPending}>
              {login.isPending ? "Signing in..." : "Open admin dashboard"}
            </button>

            <div className="text-center text-sm text-black/55">
              Need an admin account? <Link to="/admin/signup" className="font-semibold text-[#8A5A3C] hover:underline">Create one</Link>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
}

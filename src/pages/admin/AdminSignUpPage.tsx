import axios from "axios";
import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

import { api } from "@/api/client";
import { useRegister } from "@/features/auth/hooks";
import { useAuthStore } from "@/store/auth";

export default function AdminSignUpPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const register = useRegister();
  const clearAuth = useAuthStore((state) => state.clear);

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);

    register.mutate(
      {
        full_name: fullName,
        email,
        password,
        role: "admin",
      },
      {
        onSuccess: async () => {
          try {
            const response = await api.get<{ role: string }>("/auth/me");
            if (response.data.role !== "admin") {
              clearAuth();
              setError("The created account does not have admin permissions. Please try again with an administrator role.");
              return;
            }

            const from = (location.state as { from?: string } | null)?.from ?? "/admin";
            navigate(from, { replace: true });
          } catch {
            clearAuth();
            setError("We created the account, but could not verify admin access.");
          }
        },
        onError: (mutationError) => {
          if (axios.isAxiosError(mutationError)) {
            const detail = mutationError.response?.data?.detail;
            if (mutationError.response?.status === 409) {
              setError(detail ?? "An admin account with that email already exists.");
              return;
            }

            setError(detail ?? mutationError.message ?? "Unable to create admin account.");
            return;
          }

          setError(mutationError instanceof Error ? mutationError.message : "Unable to create admin account.");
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
              Admin Setup
            </div>
            <h1 className="mt-4 text-4xl font-semibold leading-[0.98] md:text-6xl" style={{ fontFamily: "Fraunces" }}>
              Build the control room.
            </h1>
            <p className="mt-4 max-w-md text-sm leading-7 text-white/70 md:text-base">
              Create the first admin profile, then use it to review users, vendors, onboarding details, and moderation actions.
            </p>
          </div>
        </div>
      </section>

      <main className="flex items-center justify-center px-6 py-10 md:px-10 md:py-12">
        <div className="w-full max-w-md space-y-6">
          <div>
            <p className="section-kicker">Admin signup</p>
            <h2 className="section-title">Create an administrator account</h2>
            <p className="section-copy">This form only works for the first bootstrap admin account. After that, admin access must come from an existing administrator.</p>
          </div>

          <form className="panel space-y-4" onSubmit={handleSubmit}>
            <label className="block">
              <span className="field-label">Full name</span>
              <input className="input-field mt-2" placeholder="Admin name" value={fullName} onChange={(event) => setFullName(event.target.value)} required />
            </label>

            <label className="block">
              <span className="field-label">Admin email</span>
              <input className="input-field mt-2" type="email" placeholder="admin@campuscart.com" value={email} onChange={(event) => setEmail(event.target.value)} required />
            </label>

            <label className="block">
              <span className="field-label">Password</span>
              <input className="input-field mt-2" type="password" value={password} onChange={(event) => setPassword(event.target.value)} required />
            </label>

            {error ? <div className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-900">{error}</div> : null}

            <button type="submit" className="primary-button w-full" disabled={register.isPending}>
              {register.isPending ? "Creating admin..." : "Create admin account"}
            </button>

            <div className="text-center text-sm text-black/55">
              Already have admin access? <Link to="/admin/login" className="font-semibold text-[#8A5A3C] hover:underline">Sign in</Link>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
}

import { useState } from "react";
import { Link } from "react-router-dom";

import { usePasswordReset } from "@/features/auth/hooks";

export default function AdminForgotPasswordPage() {
  const passwordReset = usePasswordReset();
  const [identity, setIdentity] = useState("");
  const [status, setStatus] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus(null);
    setError(null);

    passwordReset.mutate(
      identity.includes("@") ? { email: identity } : { phone: identity },
      {
        onSuccess: () => {
          setStatus("If the admin account exists, the reset request was accepted.");
        },
        onError: (mutationError) => {
          setError(mutationError instanceof Error ? mutationError.message : "Unable to request an admin reset.");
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
              Admin Recovery
            </div>
            <h1 className="mt-4 text-4xl font-semibold leading-[0.98] md:text-6xl" style={{ fontFamily: "Fraunces" }}>
              Reset the admin key.
            </h1>
            <p className="mt-4 max-w-md text-sm leading-7 text-white/70 md:text-base">
              Use a verified admin email or phone number to request a secure password reset.
            </p>
          </div>
        </div>
      </section>

      <main className="flex items-center justify-center px-6 py-10 md:px-10 md:py-12">
        <div className="w-full max-w-md space-y-6">
          <div>
            <p className="section-kicker">Admin password reset</p>
            <h2 className="section-title">Recover admin access</h2>
            <p className="section-copy">We’ll send a reset request if the account exists.</p>
          </div>

          <form className="panel space-y-4" onSubmit={handleSubmit}>
            <label className="block">
              <span className="field-label">Admin email or phone</span>
              <input className="input-field mt-2" placeholder="admin@campuscart.com or +234..." value={identity} onChange={(event) => setIdentity(event.target.value)} required />
            </label>

            {status ? <div className="rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-900">{status}</div> : null}
            {error ? <div className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-900">{error}</div> : null}

            <button type="submit" className="primary-button w-full" disabled={passwordReset.isPending}>
              {passwordReset.isPending ? "Sending reset request..." : "Reset admin password"}
            </button>

            <div className="text-center text-sm text-black/55">
              Remembered your password? <Link to="/admin/login" className="font-semibold text-[#8A5A3C] hover:underline">Back to admin login</Link>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
}

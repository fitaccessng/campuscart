import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { usePasswordReset } from "@/features/auth/hooks";

export default function ForgotPasswordPage() {
  const passwordReset = usePasswordReset();
  
  // State Management linked to Form Fields
  const [contactValue, setContactValue] = useState("vendor@example.com");
  const [status, setStatus] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  // UI state
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus(null);
    setError(null);

    passwordReset.mutate(
      contactValue.includes("@") ? { email: contactValue } : { phone: contactValue },
      {
        onSuccess: () => {
          setStatus("If the account exists, the request reached the backend.");
        },
        onError: (mutationError) => {
          setError(mutationError instanceof Error ? mutationError.message : "Unable to request a reset");
        },
      },
    );
  };

  return (
    <div className="bg-background text-on-background min-h-screen flex flex-col md:flex-row font-['Inter',_sans-serif]">
      <style>{`
        .material-symbols-outlined {
          font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24;
        }
        .glass-card {
          background: rgba(255, 255, 255, 0.8);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
        }
      `}</style>

      {/* Branding Section (Desktop Side Panel / Mobile Header) */}
      <section className="relative w-full md:w-5/12 lg:w-4/12 bg-primary-container flex flex-col justify-between p-lg md:p-xl overflow-hidden min-h-[265px] md:min-h-screen">
        <div className="absolute top-[-10%] right-[-10%] w-64 h-64 bg-primary-fixed opacity-10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-[-5%] left-[-5%] w-80 h-80 bg-secondary-fixed opacity-20 rounded-full blur-3xl"></div>
        
        <div className="relative z-10">
          <div className="flex items-center gap-sm mb-xl">
            <div className="w-10 h-10 bg-on-primary rounded-lg flex items-center justify-center shadow-lg">
              <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>
                shopping_cart
              </span>
            </div>
            <h1 className="font-headline-md text-headline-md text-on-primary tracking-tight">CampusCart</h1>
          </div>
          
          <div className="hidden md:block">
            <h2 className="font-headline-lg text-headline-lg text-on-primary-container mb-md leading-tight">
              Password Recovery Step
            </h2>
            <p className="font-body-lg text-body-lg text-on-primary-container/80 max-w-sm">
              We keep the reset flow structured and brief so you can regain control of your digital store safely and quickly.
            </p>
          </div>
        </div>

        <div className="relative z-10 hidden md:block">
          <div className="glass-card p-md rounded-xl border border-white/20 shadow-xl">
            <p className="font-label-caps text-label-caps text-on-surface-variant mb-sm uppercase tracking-wider opacity-70">Reset Steps</p>
            <div className="flex flex-col gap-xs text-on-surface-variant">
              {["Enter your email or phone.", "Receive a secure link or code.", "Create a fresh password & log in."].map((step, index) => (
                <div key={index} className="flex items-center gap-xs font-body-sm text-body-sm">
                  <span className="material-symbols-outlined text-sm text-secondary">check_circle</span>
                  {step}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Forgot Password Form Section */}
      <main className="w-full md:w-7/12 lg:w-8/12 flex items-center justify-center p-md md:p-xl bg-surface">
        <div className="w-full max-w-md">
          {/* Mobile Title */}
          <div className="md:hidden mb-lg">
            <h2 className="font-headline-lg-mobile text-headline-lg-mobile text-on-surface mb-xs">Recover access</h2>
            <p className="font-body-sm text-body-sm text-on-surface-variant">Reset password by email or phone.</p>
          </div>
          
          {/* Desktop Title */}
          <div className="hidden md:block mb-xl">
            <h2 className="font-headline-lg text-headline-lg text-on-surface mb-xs">Forgot Password</h2>
            <p className="font-body-lg text-body-lg text-on-surface-variant">Structured authentication recovery protocol.</p>
          </div>

          <form 
            className="flex flex-col gap-md" 
            onSubmit={handleSubmit}
            style={{
                opacity: isLoaded ? 1 : 0,
                transform: isLoaded ? 'translateY(0)' : 'translateY(10px)',
                transition: 'all 0.6s cubic-bezier(0.16, 1, 0.3, 1)'
            }}
          >
            {/* Identity Field (Email/Phone) */}
            <div className="flex flex-col gap-xs">
              <label className="font-label-caps text-label-caps text-outline ml-xs" htmlFor="identity">Email or Phone</label>
              <div className="relative group">
                <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline group-focus-within:text-primary transition-colors">mail</span>
                <input 
                  className="w-full pl-12 pr-4 py-3 bg-surface border border-outline-variant rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all font-body-lg text-body-lg text-on-surface" 
                  id="identity" 
                  placeholder="name@campus.edu" 
                  type="text"
                  value={contactValue}
                  onChange={(e) => setContactValue(e.target.value)}
                  required
                />
              </div>
            </div>

            {/* Backend Runtime Status Display */}
            {status && (
              <div className="text-sm text-secondary bg-secondary-container p-sm rounded-lg border border-secondary/20 font-medium">
                {status}
              </div>
            )}

            {/* Backend Runtime Error Display */}
            {error && (
              <div className="text-sm text-error bg-error-container p-sm rounded-lg border border-error/20">
                {error}
              </div>
            )}

            {/* CTA Button linked to loading/mutating state */}
            <button 
              type="submit"
              disabled={passwordReset.isPending}
              className="w-full bg-primary text-on-primary py-4 rounded-xl font-button text-button shadow-lg shadow-primary/20 hover:bg-primary-container active:scale-[0.98] transition-all flex items-center justify-center gap-sm mt-md disabled:opacity-50 disabled:pointer-events-none"
            >
              <span>{passwordReset.isPending ? "Sending link..." : "Reset Password"}</span>
              {!passwordReset.isPending && <span className="material-symbols-outlined text-body-lg">arrow_forward</span>}
            </button>

            {/* Alternative Action */}
            <div className="mt-lg text-center">
              <p className="font-body-lg text-body-lg text-on-surface-variant">
                Remember your credentials? 
                <Link className="text-primary font-bold hover:underline ml-1" to="/login">Back to login</Link>
              </p>
            </div>
          </form>

          {/* Trust Footer */}
          
        </div>
      </main>
    </div>
  );
}

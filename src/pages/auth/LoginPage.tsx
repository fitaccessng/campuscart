import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { useLogin } from "@/features/auth/hooks";
import AuthDebugBanner from "@/components/auth/AuthDebugBanner";
import { buildLoginPayload, getLoginDebugBanner } from "@/lib/authIdentity";

export default function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const login = useLogin();
  const [searchParams] = useSearchParams();
  const storedPhone = localStorage.getItem("campuscart_entry_phone") ?? localStorage.getItem("campuscart_last_whatsapp_number") ?? "";
  const initialContactValue = searchParams.get("phone") ?? storedPhone ?? "";

  // State Management linked to Form Fields
  const [contactValue, setContactValue] = useState(initialContactValue);
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [authDebug, setAuthDebug] = useState<ReturnType<typeof getLoginDebugBanner> | null>(null);

  // UI state
  const [showPassword, setShowPassword] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  const togglePassword = () => {
    setShowPassword(!showPassword);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    setAuthDebug(null);

    login.mutate(
      buildLoginPayload(contactValue, password),
      {
        onSuccess: () => {
          const from = (location.state)?.from ?? "/dashboard";
          navigate(from, { replace: true });
        },
        onError: (mutationError) => {
          const debug = getLoginDebugBanner(contactValue, mutationError);
          setAuthDebug(debug);
          setError(debug.message);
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
              Welcome back to your store dashboard.
            </h2>
            <p className="font-body-lg text-body-lg text-on-primary-container/80 max-w-sm">
              Log in to manage operations, process pending sales, and adjust your active inventory cleanly.
            </p>
          </div>
        </div>

        <div className="relative z-10 hidden md:block">
          <div className="glass-card p-md rounded-xl border border-white/20 shadow-xl">
            <p className="font-label-caps text-label-caps text-on-surface-variant mb-sm uppercase tracking-wider opacity-70">Quick Access Links</p>
            <div className="flex flex-col gap-xs">
              <Link to="/dashboard" className="flex items-center gap-xs font-body-sm text-body-sm text-primary hover:underline">
                <span className="material-symbols-outlined text-sm">dashboard</span> Main Dashboard
              </Link>
              <Link to="/dashboard/products" className="flex items-center gap-xs font-body-sm text-body-sm text-primary hover:underline">
                <span className="material-symbols-outlined text-sm">inventory_2</span> Products Manager
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Login Form Section */}
      <main className="w-full md:w-7/12 lg:w-8/12 flex items-center justify-center p-md md:p-xl bg-surface">
        <div className="w-full max-w-md">
          {/* Mobile Title */}
          <div className="md:hidden mb-lg">
            <h2 className="font-headline-lg-mobile text-headline-lg-mobile text-on-surface mb-xs">Welcome back</h2>
            <p className="font-body-sm text-body-sm text-on-surface-variant">Continue managing your campus marketplace.</p>
          </div>
          
          {/* Desktop Title */}
          <div className="hidden md:block mb-xl">
            <h2 className="font-headline-lg text-headline-lg text-on-surface mb-xs">Login to Account</h2>
            <p className="font-body-lg text-body-lg text-on-surface-variant">Structured control over your digital storefront.</p>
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
                <p className="text-xs text-on-surface-variant px-xs">
                  Use the exact email or phone number you registered with. Phone values are normalized to digits before login.
                </p>
              </div>

            {/* Password Field */}
            <div className="flex flex-col gap-xs">
              <div className="flex justify-between items-center px-xs">
                <label className="font-label-caps text-label-caps text-outline" htmlFor="password">Password</label>
                <Link to="/forgot-password" className="text-xs text-primary font-semibold hover:underline">
                  Forgot Password?
                </Link>
              </div>
              <div className="relative group">
                <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline group-focus-within:text-primary transition-colors">lock</span>
                <input 
                  className="w-full pl-12 pr-12 py-3 bg-surface border border-outline-variant rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all font-body-lg text-body-lg text-on-surface" 
                  id="password" 
                  placeholder="Your account password" 
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                <button 
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-outline hover:text-on-surface transition-colors" 
                  onClick={togglePassword} 
                  type="button"
                >
                  <span className="material-symbols-outlined">
                    {showPassword ? 'visibility_off' : 'visibility'}
                  </span>
                </button>
              </div>
            </div>

            {/* {authDebug ? (
              <AuthDebugBanner title={authDebug.title} message={authDebug.message} tone={authDebug.kind} />
            ) : null} */}

            {/* Backend Runtime Error Display */}
            {error && (
              <div className="text-sm text-error bg-error-container p-sm rounded-lg border border-error/20">
                {error}
              </div>
            )}

            {/* CTA Button linked to loading/mutating state */}
            <button 
              type="submit"
              disabled={login.isPending}
              className="w-full bg-primary text-on-primary py-4 rounded-xl font-button text-button shadow-lg shadow-primary/20 hover:bg-primary-container active:scale-[0.98] transition-all flex items-center justify-center gap-sm mt-md disabled:opacity-50 disabled:pointer-events-none"
            >
              <span>{login.isPending ? "Logging in..." : "Login"}</span>
              {!login.isPending && <span className="material-symbols-outlined text-body-lg">arrow_forward</span>}
            </button>

            {/* Alternative Action */}
            <div className="mt-lg text-center">
            <p className="font-body-lg text-body-lg text-on-surface-variant">
                Don't have an account yet? 
                <Link className="text-primary font-bold hover:underline ml-1" to="/signup">Sign up</Link>
              </p>
            </div>
          </form>

          {/* Trust Footer */}
          
        </div>
      </main>
    </div>
  );
}

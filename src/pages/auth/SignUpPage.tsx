import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import axios from 'axios';
import { useRegister } from "@/features/auth/hooks";
import { normalizeEmail, normalizePhone } from "@/lib/authIdentity";

export default function SignUpPage() {
  const navigate = useNavigate();
  const register = useRegister();
  const [searchParams] = useSearchParams();
  const storedPhone = localStorage.getItem("campuscart_entry_phone") ?? localStorage.getItem("campuscart_last_whatsapp_number") ?? "";
  const initialContactValue = searchParams.get("phone") ?? storedPhone ?? "";
  const initialWhatsappNumber = searchParams.get("phone") ?? storedPhone ?? "";

  // State Management linked to Form Fields
  const [fullName, setFullName] = useState("");
  const [contactValue, setContactValue] = useState(initialContactValue);
  const [password, setPassword] = useState("");
  const [whatsappNumber, setWhatsappNumber] = useState(initialWhatsappNumber);
  const [error, setError] = useState<string | null>(null);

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

    const trimmedContactValue = contactValue.trim();
    const trimmedWhatsappNumber = whatsappNumber.trim();
    const shouldUseWhatsappAsPhone =
      trimmedContactValue !== "" &&
      !trimmedContactValue.includes("@") &&
      trimmedContactValue === initialContactValue.trim() &&
      trimmedWhatsappNumber !== "" &&
      trimmedWhatsappNumber !== trimmedContactValue;

    const registrationPayload = {
      full_name: fullName,
      password,
      whatsapp_number: whatsappNumber,
      role: "vendor",
      ...(trimmedContactValue.includes("@")
        ? { email: normalizeEmail(trimmedContactValue) }
        : { phone: normalizePhone(shouldUseWhatsappAsPhone ? trimmedWhatsappNumber : trimmedContactValue) }),
    };
    
    register.mutate(
      registrationPayload,
      {
        onSuccess: () => navigate("/dashboard/create-store"),
        onError: (mutationError) => {
          if (axios.isAxiosError(mutationError)) {
            const status = mutationError.response?.status;
            const apiMessage = mutationError.response?.data?.detail ?? mutationError.response?.data?.message;

            if (status === 409) {
              setError(
                apiMessage ??
                  `An account already exists with the login contact ${trimmedContactValue || trimmedWhatsappNumber}. Please log in instead, or use a different email/phone number if you want to create a new vendor account.`,
              );
              return;
            }

            if (apiMessage) {
              setError(apiMessage);
              return;
            }
          }

          setError(
            mutationError instanceof Error
              ? mutationError.message
              : "We could not create your account right now. Please check your details and try again.",
          );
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
              Start your business journey on campus.
            </h2>
            <p className="font-body-lg text-body-lg text-on-primary-container/80 max-w-sm">
              Join thousands of student entrepreneurs managing their stores with professional ease and reliability.
            </p>
          </div>
        </div>

        <div className="relative z-10 hidden md:block">
          <div className="glass-card p-md rounded-xl border border-white/20 shadow-xl">
            <div className="flex items-center gap-sm mb-xs">
              <div className="flex -space-x-2">
                <img 
                  alt="User 1" 
                  className="w-8 h-8 rounded-full border-2 border-primary-container shadow-sm" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuADKQKTzt8o8080DWvvTzXaJJRRns05nmWKba3FJLc7rEa7DkMvYYrQpKgYpAOF8bhHPiTWBOxMFbCUN21qJTHBhBSR-V721uACwxz8j73F6Ngn4ntImN3og3zDhlM2hnQT7XsY80hfg7yFmz0zTuI7DHovuIsz8n0jK9BRzlU-OIH06tDXGa6bB-m9LEFb6oC8ZKlYpmBx2_HmzVvSLWoLAMlKA5Uyq52aH90jopncmDo8AdccNEm5snnnGFvf06ardPrzynC4WGA"
                />
                <img 
                  alt="User 2" 
                  className="w-8 h-8 rounded-full border-2 border-primary-container shadow-sm" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAYpwHAG3gFYY54E8WVeAkKULFF9SdJIwpWeOZqS3badxtU_5ZoCCZXwye4r3cYxB6iS2TDktmrge24fWs4zyQySw2Gp4jBJv8-VTO5GTf6vhmRYxriaiLRxbsxqAdXQfZ89q9WLauvuPn7dErtVUZtUTSzQsA_8rYQAHs1oD53LYy4HuPGONAhizEBxg2L-fcag3UI4W85qN_XZ7nhOcfC4zk3hSglBsTqK6P9UdClzdHbwDH6iP3BRmw0p_ClwdmzUY3wXqTFzqw"
                />
              </div>
              <span className="font-label-caps text-label-caps text-on-surface-variant">Trusted by 500+ vendors</span>
            </div>
            <div className="flex items-center text-on-surface-variant">
              <span className="material-symbols-outlined text-sm text-secondary mr-1" style={{ fontVariationSettings: "'FILL' 1" }}>
                verified
              </span>
              <span className="font-body-sm text-body-sm italic">"The easiest way to sell on campus!"</span>
            </div>
          </div>
        </div>
      </section>

      {/* Sign Up Form Section */}
      <main className="w-full md:w-7/12 lg:w-8/12 flex items-center justify-center p-md md:p-xl bg-surface">
        <div className="w-full max-w-md">
          {/* Mobile Title */}
          <div className="md:hidden mb-lg">
            <h2 className="font-headline-lg-mobile text-headline-lg-mobile text-on-surface mb-xs">Create account</h2>
            <p className="font-body-sm text-body-sm text-on-surface-variant">Join the professional campus marketplace.</p>
          </div>
          
          {/* Desktop Title */}
          <div className="hidden md:block mb-xl">
            <h2 className="font-headline-lg text-headline-lg text-on-surface mb-xs">Join CampusCart</h2>
            <p className="font-body-lg text-body-lg text-on-surface-variant">Empowering local vendors with structured efficiency.</p>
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
            {/* Full Name Field */}
            <div className="flex flex-col gap-xs">
              <label className="font-label-caps text-label-caps text-outline ml-xs" htmlFor="name">Full Name</label>
              <div className="relative group">
                <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline group-focus-within:text-primary transition-colors">person</span>
                <input 
                  className="w-full pl-12 pr-4 py-3 bg-surface border border-outline-variant rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all font-body-lg text-body-lg text-on-surface" 
                  id="name" 
                  placeholder="John Doe" 
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  required
                />
              </div>
            </div>

            {/* Login Email/Phone Field */}
            <div className="flex flex-col gap-xs">
              <label className="font-label-caps text-label-caps text-outline ml-xs" htmlFor="identity">Login email or phone</label>
              <div className="relative group">
                <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline group-focus-within:text-primary transition-colors">mail</span>
                <input 
                  className="w-full pl-12 pr-4 py-3 bg-surface border border-outline-variant rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all font-body-lg text-body-lg text-on-surface" 
                  id="identity" 
                  placeholder="name@campus.edu or +234 801 234 5678" 
                  type="text"
                  value={contactValue}
                  onChange={(e) => setContactValue(e.target.value)}
                  required
                />
              </div>
              <p className="text-[10px] text-on-surface-variant/70 ml-xs italic">
                This is the account login used to sign in later. Use a different number here only if you want the login identity to be different from WhatsApp.
              </p>
            </div>

            {/* Password Field */}
            <div className="flex flex-col gap-xs">
              <label className="font-label-caps text-label-caps text-outline ml-xs" htmlFor="password">Password</label>
              <div className="relative group">
                <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline group-focus-within:text-primary transition-colors">lock</span>
                <input 
                  className="w-full pl-12 pr-12 py-3 bg-surface border border-outline-variant rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all font-body-lg text-body-lg text-on-surface" 
                  id="password" 
                  placeholder="••••••••" 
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

            {/* WhatsApp Field */}
            <div className="flex flex-col gap-xs">
              <label className="font-label-caps text-label-caps text-outline ml-xs" htmlFor="whatsapp">WhatsApp Number</label>
              <div className="relative group">
                <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline group-focus-within:text-secondary transition-colors">chat</span>
                <input 
                  className="w-full pl-12 pr-4 py-3 bg-surface border border-outline-variant rounded-xl focus:ring-2 focus:ring-secondary/20 focus:border-secondary outline-none transition-all font-body-lg text-body-lg text-on-surface" 
                  id="whatsapp" 
                  placeholder="+234 000 000 0000" 
                  type="tel"
                  value={whatsappNumber}
                  onChange={(e) => setWhatsappNumber(e.target.value)}
                  required
                />
                <div className="absolute right-4 top-1/2 -translate-y-1/2">
                  <div className="w-2 h-2 rounded-full bg-secondary animate-pulse"></div>
                </div>
              </div>
              <p className="text-[10px] text-on-surface-variant/70 ml-xs italic">
                This number is shown to customers for orders and support. It can be different from your login contact.
              </p>
            </div>

            {/* Terms & Conditions */}
            <div className="flex items-start gap-sm mt-xs">
              <input 
                className="mt-1 w-4 h-4 rounded border-outline-variant text-primary focus:ring-primary cursor-pointer" 
                id="terms" 
                type="checkbox"
                required
              />
              <label className="font-body-sm text-body-sm text-on-surface-variant leading-tight" htmlFor="terms">
                I agree to the <a className="text-primary font-semibold hover:underline" href="#">Terms of Service</a> and <a className="text-primary font-semibold hover:underline" href="#">Privacy Policy</a>.
              </label>
            </div>

            {/* Backend Runtime Error Display */}
            {error && (
              <div className="text-sm text-error bg-error-container p-sm rounded-lg border border-error/20">
                {error}
              </div>
            )}

            {/* CTA Button linked to loading/mutating state */}
            <button 
              type="submit"
              disabled={register.isPending}
              className="w-full bg-primary text-on-primary py-4 rounded-xl font-button text-button shadow-lg shadow-primary/20 hover:bg-primary-container active:scale-[0.98] transition-all flex items-center justify-center gap-sm mt-md disabled:opacity-50 disabled:pointer-events-none"
            >
              <span>{register.isPending ? "Creating..." : "Create account"}</span>
              {!register.isPending && <span className="material-symbols-outlined text-body-lg">arrow_forward</span>}
            </button>

            {/* Alternative Action */}
            <div className="mt-lg text-center">
              <p className="font-body-lg text-body-lg text-on-surface-variant">
                Already have an account? 
                <Link className="text-primary font-bold hover:underline ml-1" to="/login">Log in</Link>
              </p>
            </div>
          </form>

          {/* Trust Footer */}
         
        </div>
      </main>
    </div>
  );
}

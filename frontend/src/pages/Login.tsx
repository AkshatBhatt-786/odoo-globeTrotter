import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import apiClient from "../api/client";
import { setUser } from "../utils/auth";

type Mode = "login" | "signup";

interface FormState {
  fullName: string;
  email: string;
  password: string;
  confirmPassword: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const initialForm: FormState = {
  fullName: "",
  email: "",
  password: "",
  confirmPassword: "",
};

const Login: React.FC = () => {
  const navigate = useNavigate();
  const [mode, setMode] = useState<Mode>("login");
  const [form, setForm] = useState<FormState>(initialForm);
  const [fieldErrors, setFieldErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [infoMessage, setInfoMessage] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const switchMode = (next: Mode) => {
    setMode(next);
    setForm(initialForm);
    setFieldErrors({});
    setFormError(null);
    setInfoMessage(null);
  };

  const updateField = (key: keyof FormState) => (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm((prev) => ({ ...prev, [key]: e.target.value }));
    setFieldErrors((prev) => ({ ...prev, [key]: undefined }));
    setFormError(null);
  };

  const validate = (): boolean => {
    const errors: Partial<Record<keyof FormState, string>> = {};

    if (mode === "signup" && form.fullName.trim().length < 2) {
      errors.fullName = "Enter your full name.";
    }

    if (!form.email.trim()) {
      errors.email = "Email is required.";
    } else if (!EMAIL_RE.test(form.email.trim())) {
      errors.email = "Enter a valid email address.";
    }

    if (!form.password) {
      errors.password = "Password is required.";
    } else if (mode === "signup" && form.password.length < 6) {
      errors.password = "Use at least 6 characters.";
    }

    if (mode === "signup" && form.confirmPassword !== form.password) {
      errors.confirmPassword = "Passwords don't match.";
    }

    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    setInfoMessage(null);
    if (!validate()) return;

    setLoading(true);
    try {
      if (mode === "login") {
        const res = await apiClient.post("/auth/login", {
          email: form.email.trim(),
          password: form.password,
        });
        setUser(res.data.user);
        navigate("/dashboard");
      } else {
        await apiClient.post("/auth/register", {
          full_name: form.fullName.trim(),
          email: form.email.trim(),
          password: form.password,
        });
        // Backend register doesn't log the user in automatically, so we
        // drop them into the login form with their email pre-filled.
        setMode("login");
        setForm((prev) => ({ ...initialForm, email: prev.email.trim() }));
        setInfoMessage("Account created. Log in to continue.");
      }
    } catch (err: any) {
      const apiMessage = err?.response?.data?.error;
      if (apiMessage) {
        setFormError(apiMessage);
      } else if (err?.code === "ERR_NETWORK") {
        setFormError("Can't reach the server. Is the Flask backend running on port 5000?");
      } else {
        setFormError("Something went wrong. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleForgotPassword = () => {
    if (!form.email.trim() || !EMAIL_RE.test(form.email.trim())) {
      setFieldErrors((prev) => ({ ...prev, email: "Enter your email above first." }));
      return;
    }
    setInfoMessage(`If ${form.email.trim()} has an account, a reset link is on its way.`);
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] w-full -mx-4 sm:-mx-6 lg:-mx-8 -my-8 flex">
      <div className="flex w-full">
        {/* Left brand / illustration panel */}
        <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden bg-gradient-to-br from-primary-700 via-primary-600 to-primary-900 text-white">
          <FlightPathIllustration />
          <div className="relative z-10 flex flex-col justify-between p-12 w-full">
            <div className="flex items-center gap-2">
              <CompassIcon className="w-7 h-7" />
              <span className="font-display font-semibold text-lg tracking-tight">GlobeTrotter</span>
            </div>

            <div className="max-w-md">
              <h1 className="font-display text-4xl font-bold leading-tight mb-4">
                Plan less.
                <br />
                Travel more.
              </h1>
              <p className="text-primary-100 text-base leading-relaxed">
                Build multi-city itineraries, track budgets, and share your trip with
                friends &mdash; all from one place.
              </p>
            </div>

            <div className="flex items-center gap-6 text-primary-100 text-sm">
              <div>
                <p className="font-display text-2xl font-bold text-white">12k+</p>
                <p>trips planned</p>
              </div>
              <div className="w-px h-8 bg-primary-400/40" />
              <div>
                <p className="font-display text-2xl font-bold text-white">80+</p>
                <p>countries covered</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right auth form panel */}
        <div className="flex-1 flex items-center justify-center px-4 py-10 sm:px-6 bg-slate-50">
          <div className="w-full max-w-sm">
            <div className="lg:hidden flex items-center gap-2 justify-center mb-8">
              <CompassIcon className="w-6 h-6 text-primary-600" />
              <span className="font-display font-semibold text-lg text-slate-800">
                GlobeTrotter
              </span>
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-7 sm:p-8">
              {/* Mode toggle */}
              <div className="grid grid-cols-2 gap-1 bg-slate-100 rounded-lg p-1 mb-6" role="tablist">
                <button
                  type="button"
                  role="tab"
                  aria-selected={mode === "login"}
                  onClick={() => switchMode("login")}
                  className={`py-2 text-sm font-semibold rounded-md transition-colors ${
                    mode === "login"
                      ? "bg-white text-primary-700 shadow-sm"
                      : "text-slate-500 hover:text-slate-700"
                  }`}
                >
                  Log in
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={mode === "signup"}
                  onClick={() => switchMode("signup")}
                  className={`py-2 text-sm font-semibold rounded-md transition-colors ${
                    mode === "signup"
                      ? "bg-white text-primary-700 shadow-sm"
                      : "text-slate-500 hover:text-slate-700"
                  }`}
                >
                  Sign up
                </button>
              </div>

              <h2 className="font-display text-xl font-bold text-slate-800 mb-1">
                {mode === "login" ? "Welcome back" : "Create your account"}
              </h2>
              <p className="text-sm text-slate-500 mb-6">
                {mode === "login"
                  ? "Log in to pick up where you left off."
                  : "Start planning your next trip in minutes."}
              </p>

              {formError && (
                <div className="mb-5 flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 px-3 py-2.5 text-sm text-red-700">
                  <AlertIcon className="w-4 h-4 mt-0.5 shrink-0" />
                  <span>{formError}</span>
                </div>
              )}
              {infoMessage && !formError && (
                <div className="mb-5 flex items-start gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2.5 text-sm text-emerald-700">
                  <CheckIcon className="w-4 h-4 mt-0.5 shrink-0" />
                  <span>{infoMessage}</span>
                </div>
              )}

              <form className="space-y-4" onSubmit={handleSubmit} noValidate>
                {mode === "signup" && (
                  <Field label="Full name" error={fieldErrors.fullName}>
                    <div className="relative">
                      <UserIcon className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        autoComplete="name"
                        value={form.fullName}
                        onChange={updateField("fullName")}
                        placeholder="Alex Traveler"
                        className={inputClass(!!fieldErrors.fullName)}
                      />
                    </div>
                  </Field>
                )}

                <Field label="Email" error={fieldErrors.email}>
                  <div className="relative">
                    <MailIcon className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="email"
                      autoComplete="email"
                      value={form.email}
                      onChange={updateField("email")}
                      placeholder="you@example.com"
                      className={inputClass(!!fieldErrors.email)}
                    />
                  </div>
                </Field>

                <Field label="Password" error={fieldErrors.password}>
                  <div className="relative">
                    <LockIcon className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type={showPassword ? "text" : "password"}
                      autoComplete={mode === "login" ? "current-password" : "new-password"}
                      value={form.password}
                      onChange={updateField("password")}
                      placeholder="********"
                      className={inputClass(!!fieldErrors.password, true)}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((s) => !s)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                      aria-label={showPassword ? "Hide password" : "Show password"}
                    >
                      {showPassword ? <EyeOffIcon className="w-4 h-4" /> : <EyeIcon className="w-4 h-4" />}
                    </button>
                  </div>
                </Field>

                {mode === "signup" && (
                  <Field label="Confirm password" error={fieldErrors.confirmPassword}>
                    <div className="relative">
                      <LockIcon className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type={showPassword ? "text" : "password"}
                        autoComplete="new-password"
                        value={form.confirmPassword}
                        onChange={updateField("confirmPassword")}
                        placeholder="********"
                        className={inputClass(!!fieldErrors.confirmPassword)}
                      />
                    </div>
                  </Field>
                )}

                {mode === "login" && (
                  <div className="flex justify-end -mt-1">
                    <button
                      type="button"
                      onClick={handleForgotPassword}
                      className="text-xs font-semibold text-primary-600 hover:text-primary-700"
                    >
                      Forgot password?
                    </button>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-primary-600 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-primary-700 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {loading && <SpinnerIcon className="w-4 h-4 animate-spin" />}
                  {loading
                    ? mode === "login"
                      ? "Logging in..."
                      : "Creating account..."
                    : mode === "login"
                    ? "Log in"
                    : "Create account"}
                </button>
              </form>

              <p className="mt-6 text-center text-sm text-slate-500">
                {mode === "login" ? (
                  <>
                    New to GlobeTrotter?{" "}
                    <button
                      type="button"
                      onClick={() => switchMode("signup")}
                      className="font-semibold text-primary-600 hover:text-primary-700"
                    >
                      Create an account
                    </button>
                  </>
                ) : (
                  <>
                    Already have an account?{" "}
                    <button
                      type="button"
                      onClick={() => switchMode("login")}
                      className="font-semibold text-primary-600 hover:text-primary-700"
                    >
                      Log in
                    </button>
                  </>
                )}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ---------- small presentational helpers ---------- */

const inputClass = (hasError: boolean, hasRightIcon = false) =>
  `w-full rounded-lg border py-2.5 pl-9 ${hasRightIcon ? "pr-9" : "pr-3"} text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 transition-shadow ${
    hasError
      ? "border-red-300 focus:ring-red-200"
      : "border-slate-200 focus:ring-primary-200 focus:border-primary-400"
  }`;

const Field: React.FC<{ label: string; error?: string; children: React.ReactNode }> = ({
  label,
  error,
  children,
}) => (
  <div>
    <label className="block text-xs font-semibold text-slate-600 mb-1.5">{label}</label>
    {children}
    {error && <p className="mt-1 text-xs text-red-600">{error}</p>}
  </div>
);

const FlightPathIllustration: React.FC = () => (
  <svg
    className="absolute inset-0 w-full h-full opacity-90"
    viewBox="0 0 600 800"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <circle cx="480" cy="120" r="220" fill="white" fillOpacity="0.04" />
    <circle cx="60" cy="700" r="160" fill="white" fillOpacity="0.05" />
    <path
      d="M70 640 C 160 520, 180 420, 300 380 S 460 260, 520 150"
      stroke="white"
      strokeOpacity="0.5"
      strokeWidth="2"
      strokeDasharray="2 10"
      strokeLinecap="round"
    />
    <g transform="translate(70 640)">
      <circle r="5" fill="white" />
      <circle r="10" fill="white" fillOpacity="0.25" />
    </g>
    <g transform="translate(300 380)">
      <circle r="5" fill="white" />
      <circle r="10" fill="white" fillOpacity="0.25" />
    </g>
    <g transform="translate(520 150)">
      <circle r="6" fill="white" />
      <circle r="12" fill="white" fillOpacity="0.3" />
    </g>
    <g transform="translate(300 380) rotate(-35)">
      <path d="M0 -11 L3 -3 L11 0 L3 2 L0 11 L-3 2 L-11 0 L-3 -3 Z" fill="white" />
    </g>
  </svg>
);

const CompassIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
    <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.6" />
    <path d="M14.5 9.5 L11 11 L9.5 14.5 L13 13 Z" fill="currentColor" />
  </svg>
);

const MailIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
    <rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="1.6" />
    <path d="M3.5 6.5 L12 13 L20.5 6.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const LockIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
    <rect x="4.5" y="10.5" width="15" height="10" rx="2" stroke="currentColor" strokeWidth="1.6" />
    <path d="M8 10.5 V7.5 a4 4 0 0 1 8 0 v3" stroke="currentColor" strokeWidth="1.6" />
  </svg>
);

const UserIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
    <circle cx="12" cy="8" r="3.5" stroke="currentColor" strokeWidth="1.6" />
    <path d="M4.5 20 c1.5 -4 4 -6 7.5 -6 s6 2 7.5 6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
  </svg>
);

const EyeIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
    <path d="M2.5 12 C5 7.5 8.5 5.5 12 5.5 S19 7.5 21.5 12 C19 16.5 15.5 18.5 12 18.5 S5 16.5 2.5 12Z" stroke="currentColor" strokeWidth="1.6" />
    <circle cx="12" cy="12" r="2.7" stroke="currentColor" strokeWidth="1.6" />
  </svg>
);

const EyeOffIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
    <path d="M2.5 12 C5 7.5 8.5 5.5 12 5.5 S19 7.5 21.5 12 C19 16.5 15.5 18.5 12 18.5 S5 16.5 2.5 12Z" stroke="currentColor" strokeWidth="1.6" />
    <circle cx="12" cy="12" r="2.7" stroke="currentColor" strokeWidth="1.6" />
    <path d="M4 20 L20 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
  </svg>
);

const AlertIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
    <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.6" />
    <path d="M12 8v5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    <circle cx="12" cy="16" r="0.9" fill="currentColor" />
  </svg>
);

const CheckIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
    <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.6" />
    <path d="M8 12.5 L10.7 15 L16 9.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const SpinnerIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
    <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2.5" strokeOpacity="0.25" />
    <path d="M21 12a9 9 0 0 0-9-9" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
  </svg>
);

export default Login;

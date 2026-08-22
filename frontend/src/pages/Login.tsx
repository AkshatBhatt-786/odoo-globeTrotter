import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import apiClient from "../api/client";
import { setUser } from "../utils/auth";
import {
  MailIcon,
  LockIcon,
  UserIcon,
  EyeIcon,
  EyeOffIcon,
  AlertIcon,
  CheckIcon,
  SpinnerIcon,
  MapPinIcon,
  GlobeIcon,
} from "../components/ui/Icons";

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
  const [fieldErrors, setFieldErrors] = useState<
    Partial<Record<keyof FormState, string>>
  >({});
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

  const updateField =
    (key: keyof FormState) => (e: React.ChangeEvent<HTMLInputElement>) => {
      setForm((prev) => ({ ...prev, [key]: e.target.value }));
      setFieldErrors((prev) => ({ ...prev, [key]: undefined }));
      setFormError(null);
    };

  const validate = (): boolean => {
    const errors: Partial<Record<keyof FormState, string>> = {};
    if (mode === "signup" && form.fullName.trim().length < 2)
      errors.fullName = "Enter your full name.";
    if (!form.email.trim()) errors.email = "Email is required.";
    else if (!EMAIL_RE.test(form.email.trim()))
      errors.email = "Enter a valid email address.";
    if (!form.password) errors.password = "Password is required.";
    else if (mode === "signup" && form.password.length < 6)
      errors.password = "Use at least 6 characters.";
    if (mode === "signup" && form.confirmPassword !== form.password)
      errors.confirmPassword = "Passwords don't match.";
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
        const res = await apiClient.post("/auth/register", {
          full_name: form.fullName.trim(),
          email: form.email.trim(),
          password: form.password,
        });
        setUser(res.data.user);
        navigate("/dashboard");
      }
    } catch (err: any) {
      const apiMessage = err?.response?.data?.error;
      if (apiMessage) setFormError(apiMessage);
      else if (err?.code === "ERR_NETWORK")
        setFormError("Can't reach the server. Please check your connection.");
      else setFormError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleForgotPassword = () => {
    if (!form.email.trim() || !EMAIL_RE.test(form.email.trim())) {
      setFieldErrors((prev) => ({
        ...prev,
        email: "Enter your email above first.",
      }));
      return;
    }
    setInfoMessage(
      `If ${form.email.trim()} has an account, a reset link is on its way.`,
    );
  };

  const inputClass = (hasError: boolean, hasRightIcon = false) =>
    `w-full rounded-xl border py-3 pl-10 ${hasRightIcon ? "pr-10" : "pr-4"} text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 transition-shadow ${
      hasError
        ? "border-red-300 focus:ring-red-200"
        : "border-slate-200 focus:ring-primary-200 focus:border-primary-400"
    }`;

  return (
    <div className="min-h-screen w-full flex bg-slate-50">
      {/* Left panel — brand & hero image */}
      <div className="hidden lg:flex lg:w-[55%] relative overflow-hidden text-white">
        <img
          src="/assets/hero-bg.jpg"
          alt="GlobeTrotter Destinations"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900/75 via-primary-900/55 to-violet-900/65" />

        <div className="relative z-10 flex flex-col justify-between p-14 w-full">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center border border-white/20">
              <GlobeIcon className="w-6 h-6 text-white" />
            </div>
            <span className="font-bold text-xl tracking-tight">
              GlobeTrotter
            </span>
          </div>

          {/* Headline */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <MapPinIcon className="w-5 h-5 text-amber-400" />
              <span className="text-amber-400 text-sm font-bold uppercase tracking-widest">
                Explore Incredible India
              </span>
            </div>
            <h1 className="font-bold text-5xl leading-tight mb-5 drop-shadow-md">
              Plan less.
              <br />
              Travel more.
            </h1>
            <p className="text-slate-200 text-lg leading-relaxed mb-8 max-w-md drop-shadow">
              From the pink palaces of Jaipur to Kerala's misty backwaters —
              plan your entire Indian journey in one place.
            </p>

            {/* Feature pills */}
            <div className="flex flex-wrap gap-2 mb-10">
              {[
                "Multi-city itineraries",
                "₹ Budget tracking",
                "Day-wise planning",
                "Share with friends",
              ].map((f) => (
                <span
                  key={f}
                  className="bg-white/15 backdrop-blur-sm border border-white/20 rounded-full px-3 py-1 text-sm font-medium text-white"
                >
                  ✓ {f}
                </span>
              ))}
            </div>

            {/* Stats row */}
            <div className="flex items-center gap-8 text-slate-100">
              <div>
                <p className="text-3xl font-bold text-white">12k+</p>
                <p className="text-sm opacity-75">trips planned</p>
              </div>
              <div className="w-px h-10 bg-white/25" />
              <div>
                <p className="text-3xl font-bold text-white">500+</p>
                <p className="text-sm opacity-75">Indian cities</p>
              </div>
              <div className="w-px h-10 bg-white/25" />
              <div>
                <p className="text-3xl font-bold text-white">5k+</p>
                <p className="text-sm opacity-75">travelers</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right panel — auth form */}
      <div className="flex-1 flex items-center justify-center px-5 py-10 sm:px-8">
        <div className="w-full max-w-[400px]">
          {/* Mobile logo */}
          <div className="lg:hidden flex items-center gap-2.5 justify-center mb-8">
            <div className="w-9 h-9 bg-primary-600 rounded-xl flex items-center justify-center">
              <GlobeIcon className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-lg text-slate-800">
              GlobeTrotter
            </span>
          </div>

          <div className="bg-white rounded-2xl shadow-xl border border-slate-100 p-7 sm:p-8">
            {/* Mode toggle tabs */}
            <div
              className="grid grid-cols-2 gap-1 bg-slate-100 rounded-xl p-1 mb-7"
              role="tablist"
            >
              {(["login", "signup"] as Mode[]).map((m) => (
                <button
                  key={m}
                  type="button"
                  role="tab"
                  aria-selected={mode === m}
                  onClick={() => switchMode(m)}
                  className={`py-2.5 text-sm font-bold rounded-lg transition-all ${
                    mode === m
                      ? "bg-white text-primary-700 shadow-sm"
                      : "text-slate-500 hover:text-slate-700"
                  }`}
                >
                  {m === "login" ? "Log in" : "Sign up"}
                </button>
              ))}
            </div>

            <h2 className="text-xl font-bold text-slate-800 mb-1">
              {mode === "login" ? "Welcome back" : "Create your account"}
            </h2>
            <p className="text-sm text-slate-500 mb-6">
              {mode === "login"
                ? "Log in to pick up where you left off."
                : "Start planning your next trip in minutes."}
            </p>

            {/* Alerts */}
            {formError && (
              <div className="mb-5 flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-3 py-3 text-sm text-red-700">
                <AlertIcon className="w-4 h-4 mt-0.5 shrink-0" />
                <span>{formError}</span>
              </div>
            )}
            {infoMessage && !formError && (
              <div className="mb-5 flex items-start gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-3 text-sm text-emerald-700">
                <CheckIcon className="w-4 h-4 mt-0.5 shrink-0" />
                <span>{infoMessage}</span>
              </div>
            )}

            <form className="space-y-4" onSubmit={handleSubmit} noValidate>
              {/* Full name — signup only */}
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

              {/* Email */}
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

              {/* Password */}
              <Field label="Password" error={fieldErrors.password}>
                <div className="relative">
                  <LockIcon className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type={showPassword ? "text" : "password"}
                    autoComplete={
                      mode === "login" ? "current-password" : "new-password"
                    }
                    value={form.password}
                    onChange={updateField("password")}
                    placeholder="••••••••"
                    className={inputClass(!!fieldErrors.password, true)}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((s) => !s)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                  >
                    {showPassword ? (
                      <EyeOffIcon className="w-4 h-4" />
                    ) : (
                      <EyeIcon className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </Field>

              {/* Confirm password — signup only */}
              {mode === "signup" && (
                <Field
                  label="Confirm password"
                  error={fieldErrors.confirmPassword}
                >
                  <div className="relative">
                    <LockIcon className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type={showPassword ? "text" : "password"}
                      autoComplete="new-password"
                      value={form.confirmPassword}
                      onChange={updateField("confirmPassword")}
                      placeholder="••••••••"
                      className={inputClass(!!fieldErrors.confirmPassword)}
                    />
                  </div>
                </Field>
              )}

              {/* Forgot password */}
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

              {/* Submit */}
              <button
                type="submit"
                disabled={loading}
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-primary-600 py-3 text-sm font-bold text-white shadow-sm transition-colors hover:bg-primary-700 disabled:cursor-not-allowed disabled:opacity-60 mt-1"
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
                    className="font-bold text-primary-600 hover:text-primary-700"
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
                    className="font-bold text-primary-600 hover:text-primary-700"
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
  );
};

const Field: React.FC<{
  label: string;
  error?: string;
  children: React.ReactNode;
}> = ({ label, error, children }) => (
  <div>
    <label className="block text-xs font-bold text-slate-600 mb-1.5 uppercase tracking-wide">
      {label}
    </label>
    {children}
    {error && <p className="mt-1.5 text-xs text-red-600">{error}</p>}
  </div>
);

export default Login;

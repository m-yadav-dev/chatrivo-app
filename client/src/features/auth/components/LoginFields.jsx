import { useState } from "react";
import { Eye, EyeOff, Lock, Mail } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const LoginFields = ({ formData, errors, isPending, onFieldChange }) => {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <>
      <div className="space-y-1.5">
        <Label htmlFor="email" className="text-sm font-medium text-slate-700">
          Email address
        </Label>
        <div className="relative">
          <Mail className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
          <Input
            placeholder="you@company.com"
            className="h-11 rounded-xl border-slate-300 bg-slate-50/50 pl-10 text-sm shadow-none transition focus-visible:border-indigo-300 focus-visible:ring-2 focus-visible:ring-indigo-100"
            type="email"
            disabled={isPending}
            onChange={onFieldChange}
            name="email"
            value={formData.email}
            id="email"
            autoComplete="email"
            aria-invalid={Boolean(errors.email)}
          />
        </div>
        {errors.email && (
          <p className="text-xs text-rose-600" role="alert">
            {errors.email}
          </p>
        )}
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="password" className="text-sm font-medium text-slate-700">
          Password
        </Label>
        <div className="relative">
          <Lock className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
          <Input
            placeholder="Enter your password"
            className="h-11 rounded-xl border-slate-300 bg-slate-50/50 pl-10 pr-10 text-sm shadow-none transition focus-visible:border-indigo-400 focus-visible:ring-2 focus-visible:ring-indigo-100"
            type={showPassword ? "text" : "password"}
            disabled={isPending}
            name="password"
            onChange={onFieldChange}
            value={formData.password}
            id="password"
            autoComplete="current-password"
            aria-invalid={Boolean(errors.password)}
          />
          <button
            type="button"
            aria-label={showPassword ? "Hide password" : "Show password"}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 transition hover:text-slate-600"
            onClick={() => setShowPassword((prev) => !prev)}
          >
            {showPassword ? (
              <EyeOff className="size-4" />
            ) : (
              <Eye className="size-4" />
            )}
          </button>
        </div>
        {errors.password && (
          <p className="text-xs text-rose-600" role="alert">
            {errors.password}
          </p>
        )}
      </div>
    </>
  );
};

export default LoginFields;

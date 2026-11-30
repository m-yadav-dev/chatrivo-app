import { useAuthStore } from "@/store/useAuthStore";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import {
  LoaderCircle,
  LogIn,
  User,
  LoaderCircleIcon,
} from "lucide-react";
import { Link } from "react-router-dom";
import { useLoginForm } from "../hooks/useLoginForm";
import LoginFields from "./LoginFields";

const LoginInput = () => {
  const [rememberMe, setRememberMe] = useState(false);
  const { guestLogin, isGuestLoggingIn } = useAuthStore();
  const {
    formData,
    errors,
    handleFieldChange,
    onSubmitLogInData,
    isPending,
    isError,
    loginErrorMessage,
  } = useLoginForm(isGuestLoggingIn);

  return (
    <>
      <form
        onSubmit={onSubmitLogInData}
        className="w-full space-y-5"
        aria-busy={isPending}
      >
        <header className="space-y-1">
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-[30px]">
            Welcome back
          </h1>
          <p className="text-sm text-slate-600">
            Sign in to continue to your workspace.
          </p>
        </header>

        <div className="space-y-4">
          <LoginFields
            formData={formData}
            errors={errors}
            isPending={isPending}
            onFieldChange={handleFieldChange}
          />

          <div className="flex items-center justify-between gap-3 text-sm">
            <label className="inline-flex items-center gap-2 text-slate-600">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(event) => setRememberMe(event.target.checked)}
                className="size-4 rounded border-slate-300 accent-indigo-600"
              />
              Remember me
            </label>
            <button
              type="button"
              className="font-medium text-indigo-600 transition hover:text-indigo-700"
            >
              Forgot password?
            </button>
          </div>
        </div>

        {isError && (
          <p className="text-sm text-rose-600" role="alert">
            {loginErrorMessage}
          </p>
        )}

        <Button
          type="submit"
          className="h-11 w-full cursor-pointer rounded-xl bg-slate-900 text-sm font-medium text-white transition hover:bg-slate-800"
          disabled={isPending || isGuestLoggingIn}
        >
          {isPending ? (
            <>
              <LoaderCircle className="mr-2 size-4 animate-spin" />
              Logging in...
            </>
          ) : (
            <>
              <LogIn className="mr-2 size-4" />
              Log in
            </>
          )}
        </Button>

        <hr className="border-slate-200 w-full max-w-[28rem] m-auto mb-4 h-px" />
        {/* Guest Login Button */}
        <Button
          type="button"
          className="h-11 w-full cursor-pointer rounded-xl bg-indigo-500 text-sm font-medium text-white transition hover:bg-indigo-700"
          onClick={guestLogin}
          disabled={isPending}
        >
          {isGuestLoggingIn ? (
            <>
              <LoaderCircleIcon className="mr-2 size-4 animate-spin" />
              Logging in as guest...
            </>
          ) : (
            <>
              <User className="mr-2 size-4" />
              Guest Login
            </>
          )}
        </Button>
        <p className="text-center text-sm text-slate-600">
          Don&apos;t have an account?{" "}
          <Link
            to="/signup"
            className="font-semibold text-indigo-600 transition hover:text-indigo-700"
          >
            Create account
          </Link>
        </p>
      </form>
    </>
  );
};

export default LoginInput;

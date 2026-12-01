"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { CircleAlert } from "lucide-react";
import toast from "react-hot-toast";
import { authClient } from "@/lib/auth-client";
import { getRedirectPath } from "@/lib/redirect";
import GoogleButton from "@/components/auth/GoogleButton";
import PasswordInput from "@/components/auth/PasswordInput";

export default function SignInPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleSignIn = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const email = String(formData.get("email")).trim();
    const password = String(formData.get("password"));

    setErrorMessage("");
    setLoading(true);
    const { data, error } = await authClient.signIn.email({ email, password });
    setLoading(false);

    if (error) {
      setErrorMessage(
        error.status === 401 ? "Incorrect email or password. Please try again." : error.message || "Sign in failed",
      );
      return;
    }

    toast.success(`Welcome back, ${data.user.name.split(" ")[0]}!`);
    router.push(getRedirectPath());
  };

  return (
    <div className="w-full max-w-md">
      <form
        onSubmit={handleSignIn}
        className="flex flex-col gap-4 rounded-xl border border-line bg-surface p-6 md:p-8"
      >
        <div>
          <h1 className="font-heading text-3xl font-extrabold text-heading">Welcome back</h1>
          <p className="mt-1.5 text-body">Sign in to book and manage your appointments.</p>
        </div>

        {errorMessage && (
          <p role="alert" className="flex gap-2.5 rounded-md bg-error-soft px-3.5 py-3 text-sm font-medium text-error">
            <CircleAlert size={18} className="shrink-0" />
            {errorMessage}
          </p>
        )}

        <div className="flex flex-col gap-1.5">
          <label htmlFor="email" className="text-sm font-semibold text-heading">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            placeholder="you@example.com"
            required
            disabled={loading}
            className="h-12 rounded-md border border-input px-3.5 text-[15px] outline-none focus:border-heading disabled:bg-page-alt"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="password" className="text-sm font-semibold text-heading">
            Password
          </label>
          <PasswordInput id="password" name="password" placeholder="Enter your password" />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="h-12 rounded-md bg-royal font-semibold text-inverse hover:bg-royal-hover disabled:opacity-60"
        >
          {loading ? "Signing in…" : "Sign in"}
        </button>

        <div className="flex items-center gap-3 text-sm text-muted">
          <span className="h-px flex-1 bg-line" />
          or
          <span className="h-px flex-1 bg-line" />
        </div>

        <GoogleButton />

        <p className="text-center text-sm text-body">
          New to SalonBook?{" "}
          <Link href="/sign-up" className="font-semibold text-royal hover:underline">
            Create an account
          </Link>
        </p>
      </form>
    </div>
  );
}

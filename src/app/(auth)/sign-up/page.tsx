"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Check, X } from "lucide-react";
import toast from "react-hot-toast";
import { authClient } from "@/lib/auth-client";
import { getPasswordError } from "@/lib/password";
import GoogleButton from "@/components/auth/GoogleButton";
import PasswordInput from "@/components/auth/PasswordInput";

export default function SignUpPage() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const rules = [
    { label: "6+ characters", passed: password.length >= 6 },
    { label: "One uppercase letter", passed: /[A-Z]/.test(password) },
    { label: "One lowercase letter", passed: /[a-z]/.test(password) },
  ];

  const handleSignUp = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const name = String(formData.get("name")).trim();
    const email = String(formData.get("email")).trim();
    const confirmPassword = String(formData.get("confirmPassword"));
    const image = String(formData.get("image")).trim();

    const passwordError = getPasswordError(password);
    if (passwordError) {
      toast.error(passwordError);
      return;
    }

    if (password !== confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }

    setLoading(true);
    const { error } = await authClient.signUp.email({
      name,
      email,
      password,
      image: image || undefined,
    });
    setLoading(false);

    if (error) {
      toast.error(error.message || "Could not create your account");
      return;
    }

    toast.success(`Welcome to SalonBook, ${name.split(" ")[0]}!`);
        router.push("/dashboard/customer");
  };

  return (
    <div className="w-full max-w-xl">
      <form
        onSubmit={handleSignUp}
        className="flex flex-col gap-4 rounded-xl border border-line bg-surface p-6 md:p-8"
      >
        <div>
          <h1 className="font-heading text-3xl font-extrabold text-heading">Create your account</h1>
          <p className="mt-1.5 text-body">Customer accounts only — admin access is assigned by the salon.</p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="name" className="text-sm font-semibold text-heading">
              Full name
            </label>
            <input
              id="name"
              name="name"
              type="text"
              placeholder="Your full name"
              required
              className="h-12 rounded-md border border-input px-3.5 text-[15px] outline-none focus:border-heading"
            />
          </div>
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
              className="h-12 rounded-md border border-input px-3.5 text-[15px] outline-none focus:border-heading"
            />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="password" className="text-sm font-semibold text-heading">
              Password
            </label>
            <PasswordInput
              id="password"
              name="password"
              placeholder="At least 6 characters"
              value={password}
              onChange={setPassword}
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <label htmlFor="confirmPassword" className="text-sm font-semibold text-heading">
              Confirm password
            </label>
            <PasswordInput id="confirmPassword" name="confirmPassword" placeholder="Repeat password" />
          </div>
        </div>

        <ul className="flex flex-wrap gap-x-4 gap-y-1">
          {rules.map((rule) => (
            <li
              key={rule.label}
              className={`flex items-center gap-1.5 text-sm ${rule.passed ? "text-success" : "text-muted"}`}
            >
              {rule.passed ? <Check size={14} /> : <X size={14} />}
              {rule.label}
            </li>
          ))}
        </ul>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="image" className="text-sm font-semibold text-heading">
            Profile image URL <span className="font-normal text-muted">(optional)</span>
          </label>
          <input
            id="image"
            name="image"
            type="url"
            placeholder="https://..."
            className="h-12 rounded-md border border-input px-3.5 text-[15px] outline-none focus:border-heading"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="h-12 rounded-md bg-royal font-semibold text-inverse hover:bg-royal-hover disabled:opacity-60"
        >
          {loading ? "Creating account…" : "Create account"}
        </button>

        <div className="flex items-center gap-3 text-sm text-muted">
          <span className="h-px flex-1 bg-line" />
          or
          <span className="h-px flex-1 bg-line" />
        </div>

        <GoogleButton />

        <p className="text-center text-sm text-body">
          Already have an account?{" "}
          <Link href="/sign-in" className="font-semibold text-royal hover:underline">
            Sign in
          </Link>
        </p>
      </form>
    </div>
  );
}

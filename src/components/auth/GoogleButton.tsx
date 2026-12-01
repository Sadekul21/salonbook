"use client";

import { useState } from "react";
import { FcGoogle } from "react-icons/fc";
import toast from "react-hot-toast";
import { authClient } from "@/lib/auth-client";
import { getRedirectPath } from "@/lib/redirect";

export default function GoogleButton() {
  const [loading, setLoading] = useState(false);

  const handleGoogle = async () => {
    setLoading(true);
    const { error } = await authClient.signIn.social({
      provider: "google",
     callbackURL: getRedirectPath(),
    });

    if (error) {
      toast.error(error.message || "Google sign in failed");
      setLoading(false);
    }
  };

  return (
    <button
      type="button"
      onClick={handleGoogle}
      disabled={loading}
      className="flex h-12 items-center justify-center gap-2.5 rounded-md border border-line-strong bg-surface font-semibold text-heading hover:border-heading disabled:opacity-60"
    >
      <FcGoogle size={20} />
      {loading ? "Redirecting to Google…" : "Continue with Google"}
    </button>
  );
}

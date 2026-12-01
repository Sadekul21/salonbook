"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ChevronDown, LayoutDashboard, LogOut } from "lucide-react";
import toast from "react-hot-toast";
import { authClient } from "@/lib/auth-client";
import { getDashboardLink } from "@/lib/dashboard";
import UserAvatar from "./UserAvatar";

type Props = {
  name: string;
  email: string;
  image?: string | null;
  role?: string | null;
};

export default function ProfileMenu({ name, email, image, role }: Props) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  // close the menu when clicking anywhere outside it
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  const handleLogout = async () => {
    await authClient.signOut();
    setOpen(false);
    toast.success("You have been logged out");
    router.push("/");
    router.refresh();
  };

  return (
    <div ref={menuRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-label="Open profile menu"
        className="flex items-center gap-2 rounded-full p-0.5 text-inverse hover:opacity-90"
      >
        <UserAvatar name={name} image={image} />
        <ChevronDown size={16} className={`transition-transform ${open ? "rotate-180" : ""}`} />
      </button>

      {open && (
        <div className="absolute right-0 mt-3 w-64 overflow-hidden rounded-xl border border-line bg-surface shadow-lg">
          <div className="border-b border-line-subtle px-4 py-3">
            <p className="truncate font-semibold text-heading">{name}</p>
            <p className="truncate text-sm text-muted">{email}</p>
            <span className="mt-1.5 inline-block rounded-full bg-page-alt px-2 py-0.5 text-xs font-semibold text-accent-text capitalize">
              {role || "customer"}
            </span>
          </div>
          <Link
            href={getDashboardLink(role)}
            onClick={() => setOpen(false)}
            className="flex items-center gap-2.5 px-4 py-3 text-sm font-medium text-heading hover:bg-page-alt"
          >
            <LayoutDashboard size={17} />
            Dashboard
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full items-center gap-2.5 border-t border-line-subtle px-4 py-3 text-sm font-medium text-error hover:bg-error-soft"
          >
            <LogOut size={17} />
            Logout
          </button>
        </div>
      )}
    </div>
  );
}

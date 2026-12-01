"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { Menu, X } from "lucide-react";
import toast from "react-hot-toast";
import { authClient } from "@/lib/auth-client";
import { getDashboardLink } from "@/lib/dashboard";
import ProfileMenu from "./ProfileMenu";
import UserAvatar from "./UserAvatar";

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);
  const { data: session, isPending } = authClient.useSession();
  const user = session?.user;

  const navLinks = [
    { label: "Home", href: "/" },
    { label: "Browse Services", href: "/services" },
  ];
  if (user) {
    navLinks.push({ label: "Dashboard", href: getDashboardLink(user.role) });
  }

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  const handleMobileLogout = async () => {
    await authClient.signOut();
    setMenuOpen(false);
    toast.success("You have been logged out");
    router.push("/");
    router.refresh();
  };

  return (
    <header className="sticky top-0 z-40 border-b border-ink-2 bg-ink">
      <nav className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3 md:px-8">
        <Link href="/" className="flex items-center gap-3" onClick={() => setMenuOpen(false)}>
          <Image
            src="/images/logo.png"
            alt="SalonBook logo"
            width={42}
            height={42}
            className="rounded-full ring-2 ring-lime"
            priority
          />
          <span className="font-heading text-xl font-extrabold text-inverse">SalonBook</span>
        </Link>

        {/* desktop links */}
        <div className="hidden items-center gap-10 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`border-b-2 py-1 text-base whitespace-nowrap [word-spacing:0.08em] transition-colors ${
                isActive(link.href)
                  ? "border-lime font-semibold text-inverse"
                  : "border-transparent font-medium text-inverse-muted hover:text-inverse"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="hidden items-center gap-3 md:flex">
          {isPending ? (
            <span className="h-9 w-24 animate-pulse rounded-md bg-ink-2" />
          ) : user ? (
            <>
              <Link
                href="/services"
                className="rounded-md bg-royal px-4 py-2 text-sm font-semibold text-inverse hover:bg-royal-hover"
              >
                Book Appointment
              </Link>
              <ProfileMenu name={user.name} email={user.email} image={user.image} role={user.role} />
            </>
          ) : (
            <>
              <Link href="/sign-in" className="px-2 text-[15px] font-medium text-inverse hover:text-lime">
                Sign In
              </Link>
              <Link
                href="/sign-up"
                className="rounded-md border border-inverse-muted px-4 py-2 text-sm font-semibold text-inverse hover:border-inverse"
              >
                Sign Up
              </Link>
              <Link
                href="/services"
                className="rounded-md bg-royal px-4 py-2 text-sm font-semibold text-inverse hover:bg-royal-hover"
              >
                Book Appointment
              </Link>
            </>
          )}
        </div>

        {/* mobile menu button */}
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          className="flex h-11 w-11 items-center justify-center rounded-md border border-ink-3 text-inverse md:hidden"
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {/* mobile menu */}
      {menuOpen && (
        <div className="border-t border-ink-3 bg-ink px-5 pb-6 md:hidden">
          {user && (
            <div className="flex items-center gap-3 border-b border-ink-3 py-4">
              <UserAvatar name={user.name} image={user.image} size={44} />
              <div className="min-w-0">
                <p className="truncate font-semibold text-inverse">{user.name}</p>
                <p className="truncate text-sm text-inverse-muted">{user.email}</p>
              </div>
            </div>
          )}

          <div className="flex flex-col">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className={`border-b border-ink-3 py-4 font-heading text-lg font-bold [word-spacing:0.08em] ${
                  isActive(link.href) ? "text-inverse" : "text-inverse-muted"
                }`}
              >
                {link.label}
              </Link>
            ))}
            {!user && (
              <Link
                href="/sign-in"
                onClick={() => setMenuOpen(false)}
                className="border-b border-ink-3 py-4 font-heading text-lg font-bold text-inverse-muted"
              >
                Sign In
              </Link>
            )}
          </div>

          <div className="mt-5 flex flex-col gap-3">
            <Link
              href="/services"
              onClick={() => setMenuOpen(false)}
              className="rounded-md bg-royal py-3 text-center font-semibold text-inverse"
            >
              Book Appointment
            </Link>
            {user ? (
              <button
                type="button"
                onClick={handleMobileLogout}
                className="rounded-md border border-coral py-3 text-center font-semibold text-coral"
              >
                Logout
              </button>
            ) : (
              <Link
                href="/sign-up"
                onClick={() => setMenuOpen(false)}
                className="rounded-md border border-inverse-muted py-3 text-center font-semibold text-inverse"
              >
                Sign Up
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
}

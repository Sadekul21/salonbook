"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import {
  CalendarDays,
  CreditCard,
  House,
  LayoutDashboard,
  LogOut,
  Menu,
  Receipt,
  Scissors,
  UserRound,
  Users,
  X,
} from "lucide-react";
import toast from "react-hot-toast";
import { authClient } from "@/lib/auth-client";
import UserAvatar from "@/components/shared/UserAvatar";

const customerLinks = [
  { label: "Overview", href: "/dashboard/customer", icon: LayoutDashboard },
  { label: "My Appointments", href: "/dashboard/customer/appointments", icon: CalendarDays },
  { label: "Payment History", href: "/dashboard/customer/payments", icon: CreditCard },
  { label: "My Profile", href: "/dashboard/customer/profile", icon: UserRound },
];

const adminLinks = [
  { label: "Overview", href: "/dashboard/admin", icon: LayoutDashboard },
  { label: "Manage Services", href: "/dashboard/admin/services", icon: Scissors },
  { label: "Appointments", href: "/dashboard/admin/appointments", icon: CalendarDays },
  { label: "Users", href: "/dashboard/admin/users", icon: Users },
  { label: "Transactions", href: "/dashboard/admin/transactions", icon: Receipt },
  { label: "My Profile", href: "/dashboard/admin/profile", icon: UserRound },
];

type Props = {
  user: { name: string; image?: string | null; role: string };
  children: React.ReactNode;
};

export default function DashboardShell({ user, children }: Props) {
  const pathname = usePathname();
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const isAdmin = user.role === "admin";
  const links = isAdmin ? adminLinks : customerLinks;
  const homeLink = links[0].href;

  const isActive = (href: string) => (href === homeLink ? pathname === href : pathname.startsWith(href));
  const currentPage = links.find((link) => isActive(link.href))?.label || "Dashboard";

  const handleLogout = async () => {
    await authClient.signOut();
    toast.success("You have been logged out");
    router.push("/");
    router.refresh();
  };

  return (
    <div className="flex min-h-screen bg-page">
      {sidebarOpen && (
        <button
          type="button"
          aria-label="Close menu"
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-40 bg-ink/60 lg:hidden"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col gap-5 bg-ink px-3.5 py-5 transition-transform lg:sticky lg:top-0 lg:h-screen lg:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between border-b border-ink-3 px-2 pb-4">
          <Link href="/" className="flex items-center gap-2.5">
            <Image
              src="/images/logo.png"
              alt="SalonBook logo"
              width={40}
              height={40}
              className="rounded-full ring-2 ring-lime"
            />
            <span className="font-heading text-lg font-extrabold text-inverse">SalonBook</span>
          </Link>
          <button
            type="button"
            aria-label="Close menu"
            onClick={() => setSidebarOpen(false)}
            className="text-inverse-muted hover:text-inverse lg:hidden"
          >
            <X size={20} />
          </button>
        </div>

        <div className="flex items-center gap-3 px-2">
          <UserAvatar name={user.name} image={user.image} size={40} />
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-inverse">{user.name}</p>
            <p className="text-xs text-inverse-muted capitalize">{user.role}</p>
          </div>
        </div>

        <p className="px-3 text-[11px] font-bold tracking-widest text-inverse-muted">
          {isAdmin ? "ADMIN MENU" : "CUSTOMER MENU"}
        </p>

        <nav aria-label="Dashboard" className="flex flex-col gap-0.5">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setSidebarOpen(false)}
              aria-current={isActive(link.href) ? "page" : undefined}
              className={`flex h-11 items-center gap-3 rounded-md px-3 text-sm ${
                isActive(link.href)
                  ? "bg-ink-3 font-semibold text-inverse shadow-[inset_3px_0_0_var(--color-lime)]"
                  : "font-medium text-inverse-muted hover:bg-ink-2 hover:text-inverse"
              }`}
            >
              <link.icon size={18} />
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="mt-auto flex flex-col gap-1 border-t border-ink-3 pt-3.5">
          <Link
            href="/"
            className="flex h-11 items-center gap-3 rounded-md px-3 text-sm text-inverse-muted hover:bg-ink-2 hover:text-inverse"
          >
            <House size={18} />
            Back to website
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="flex h-11 items-center gap-3 rounded-md px-3 text-sm text-inverse-muted hover:bg-ink-2 hover:text-coral"
          >
            <LogOut size={18} />
            Logout
          </button>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex items-center gap-3 border-b border-line bg-surface px-5 py-3.5 md:px-8">
          <button
            type="button"
            aria-label="Open menu"
            onClick={() => setSidebarOpen(true)}
            className="flex h-10 w-10 items-center justify-center rounded-md border border-line text-heading lg:hidden"
          >
            <Menu size={20} />
          </button>
          <p className="text-sm text-muted">
            Dashboard / <strong className="text-heading">{currentPage}</strong>
          </p>
        </header>

        <main className="flex-1 px-5 py-7 md:px-8">{children}</main>
      </div>
    </div>
  );
}

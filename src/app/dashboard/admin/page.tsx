import Link from "next/link";
import { headers } from "next/headers";
import { CalendarCheck, CalendarClock, CalendarDays, CreditCard, Scissors, Users } from "lucide-react";
import { auth } from "@/lib/auth";
import { serverFetch } from "@/lib/server-api";
import { formatPrice } from "@/lib/format";
import StatCard from "@/components/dashboard/StatCard";

type Stats = {
  customers: number;
  activeServices: number;
  totalAppointments: number;
  pendingAppointments: number;
  confirmedAppointments: number;
  successfulPayments: number;
  revenue: number;
};

export default async function AdminOverviewPage() {
  const session = await auth.api.getSession({ headers: await headers() });

  let stats: Stats | null = null;
  try {
    const res = await serverFetch("/admin/stats");
    if (res.ok) stats = await res.json();
  } catch {
    stats = null;
  }

  return (
    <div className="flex flex-col gap-7">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-heading text-3xl font-extrabold text-heading">
            Welcome, {session?.user.name.split(" ")[0]}
          </h1>
          <p className="mt-1 text-body">Overview of services, appointments and payments across the salon.</p>
        </div>
        <Link
          href="/dashboard/admin/appointments"
          className="rounded-md bg-royal px-5 py-2.5 font-semibold text-inverse hover:bg-royal-hover"
        >
          Review appointments
        </Link>
      </div>

      {!stats ? (
        <p className="rounded-xl border border-error bg-error-soft p-5 text-error">
          We couldn&apos;t load the dashboard right now. Please refresh the page.
        </p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          <StatCard label="Registered customers" value={stats.customers} icon={Users} />
          <StatCard label="Active services" value={stats.activeServices} icon={Scissors} />
          <StatCard label="Appointment requests" value={stats.totalAppointments} icon={CalendarDays} />
          <StatCard
            label="Pending appointments"
            value={stats.pendingAppointments}
            icon={CalendarClock}
            accent="bg-warning/15 text-warning"
          />
          <StatCard
            label="Confirmed appointments"
            value={stats.confirmedAppointments}
            icon={CalendarCheck}
            accent="bg-royal/10 text-accent-text"
          />
          <div className="flex items-center gap-4 rounded-xl border border-line bg-surface p-5">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-success/15 text-success">
              <CreditCard size={22} />
            </span>
            <div>
              <p className="text-sm text-muted">Successful payments</p>
              <p className="font-heading text-3xl font-extrabold text-heading">{stats.successfulPayments}</p>
              <p className="text-xs text-muted">{formatPrice(stats.revenue)} collected</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

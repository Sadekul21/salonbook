import Link from "next/link";
import Image from "next/image";
import { headers } from "next/headers";
import { CalendarCheck, CalendarClock, CalendarDays, CalendarX } from "lucide-react";
import { auth } from "@/lib/auth";
import { serverFetch } from "@/lib/server-api";
import { formatDate, formatPrice } from "@/lib/format";
import StatCard from "@/components/dashboard/StatCard";
import StatusBadge from "@/components/dashboard/StatusBadge";
import type { Appointment } from "@/types/appointment";

type Stats = { total: number; pending: number; confirmed: number; cancelled: number };

export default async function CustomerOverviewPage() {
  const session = await auth.api.getSession({ headers: await headers() });

  let stats: Stats | null = null;
  let recent: Appointment[] = [];

  try {
    const [statsRes, listRes] = await Promise.all([
      serverFetch("/appointments/my/stats"),
      serverFetch("/appointments/my"),
    ]);
    if (statsRes.ok) stats = await statsRes.json();
    if (listRes.ok) recent = (await listRes.json()).slice(0, 3);
  } catch {
    stats = null;
  }

  return (
    <div className="flex flex-col gap-7">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-heading text-3xl font-extrabold text-heading">
            Welcome back, {session?.user.name.split(" ")[0]}
          </h1>
          <p className="mt-1 text-body">Here&apos;s a quick look at your appointment requests.</p>
        </div>
        <Link
          href="/services"
          className="rounded-md bg-royal px-5 py-2.5 font-semibold text-inverse hover:bg-royal-hover"
        >
          Book a new appointment
        </Link>
      </div>

      {!stats ? (
        <p className="rounded-xl border border-error bg-error-soft p-5 text-error">
          We couldn&apos;t load your dashboard right now. Please refresh the page.
        </p>
      ) : (
        <>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <StatCard label="Total requests" value={stats.total} icon={CalendarDays} />
            <StatCard label="Pending" value={stats.pending} icon={CalendarClock} accent="bg-warning/15 text-warning" />
            <StatCard
              label="Confirmed"
              value={stats.confirmed}
              icon={CalendarCheck}
              accent="bg-royal/10 text-accent-text"
            />
            <StatCard label="Cancelled" value={stats.cancelled} icon={CalendarX} accent="bg-error-soft text-error" />
          </div>

          <div className="rounded-xl border border-line bg-surface">
            <div className="flex items-center justify-between border-b border-line-subtle px-5 py-4">
              <h2 className="font-heading text-lg font-bold text-heading">Recent requests</h2>
              <Link href="/dashboard/customer/appointments" className="text-sm font-semibold text-royal">
                View all
              </Link>
            </div>

            {recent.length === 0 ? (
              <p className="px-5 py-10 text-center text-body">
                You haven&apos;t booked anything yet.{" "}
                <Link href="/services" className="font-semibold text-royal">
                  Browse services
                </Link>
              </p>
            ) : (
              <ul className="divide-y divide-line-subtle">
                {recent.map((item) => (
                  <li key={item._id} className="flex flex-wrap items-center gap-4 px-5 py-4">
                    <Image
                      src={item.serviceImage}
                      alt={item.serviceName}
                      width={52}
                      height={52}
                      className="h-13 w-13 rounded-lg object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="font-semibold text-heading">{item.serviceName}</p>
                      <p className="text-sm text-muted">
                        {formatDate(item.appointmentDate)} · {item.timeSlot} · {formatPrice(item.servicePrice)}
                      </p>
                    </div>
                    <StatusBadge status={item.status} />
                  </li>
                ))}
              </ul>
            )}
          </div>
        </>
      )}
    </div>
  );
}

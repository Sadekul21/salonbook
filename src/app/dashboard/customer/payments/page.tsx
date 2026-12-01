import Link from "next/link";
import { serverFetch } from "@/lib/server-api";
import { formatDate, formatDateTime, formatPrice } from "@/lib/format";
import StatusBadge from "@/components/dashboard/StatusBadge";
import type { Transaction } from "@/types/transaction";

export default async function PaymentHistoryPage() {
  let transactions: Transaction[] = [];
  let failed = false;

  try {
    const res = await serverFetch("/payments/my");
    if (!res.ok) throw new Error();
    transactions = await res.json();
  } catch {
    failed = true;
  }

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="font-heading text-3xl font-extrabold text-heading">Payment history</h1>
        <p className="mt-1 text-body">Payments made through Stripe for your confirmed appointments.</p>
      </div>

      {failed ? (
        <p className="rounded-xl border border-error bg-error-soft p-5 text-error">
          We couldn&apos;t load your payments. Please refresh the page.
        </p>
      ) : transactions.length === 0 ? (
        <div className="flex flex-col items-center gap-3 rounded-xl border border-line bg-surface px-6 py-14 text-center">
          <p className="font-heading text-xl font-bold text-heading">No payments yet</p>
          <p className="max-w-sm text-body">
            Once the salon confirms an appointment, you can pay for it from My Appointments.
          </p>
          <Link
            href="/dashboard/customer/appointments"
            className="rounded-md bg-royal px-5 py-2.5 font-semibold text-inverse hover:bg-royal-hover"
          >
            My appointments
          </Link>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-xl border border-line bg-surface">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead className="bg-page text-xs tracking-wide text-muted uppercase">
              <tr>
                <th className="px-5 py-3 font-semibold">Service</th>
                <th className="px-4 py-3 font-semibold">Appointment</th>
                <th className="px-4 py-3 font-semibold">Amount</th>
                <th className="px-4 py-3 font-semibold">Reference</th>
                <th className="px-4 py-3 font-semibold">Status</th>
                <th className="px-5 py-3 font-semibold">Paid on</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line-subtle">
              {transactions.map((item) => (
                <tr key={item._id}>
                  <td className="px-5 py-3.5 font-semibold text-heading">{item.serviceName}</td>
                  <td className="px-4 py-3.5 text-heading">
                    {item.appointmentDate ? formatDate(item.appointmentDate) : "-"}
                    <span className="block text-xs text-muted">{item.timeSlot}</span>
                  </td>
                  <td className="px-4 py-3.5 font-semibold text-heading">
                    {formatPrice(item.amount)}{" "}
                    <span className="text-xs font-normal text-muted uppercase">{item.currency}</span>
                  </td>
                  <td className="px-4 py-3.5 font-mono text-xs text-muted" title={item.stripeSessionId}>
                    …{item.stripeSessionId.slice(-10)}
                  </td>
                  <td className="px-4 py-3.5">
                    <StatusBadge status={item.status} />
                  </td>
                  <td className="px-5 py-3.5 text-muted">{formatDateTime(item.createdAt)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

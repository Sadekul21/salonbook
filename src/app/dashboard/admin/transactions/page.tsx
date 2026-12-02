import { serverFetch } from "@/lib/server-api";
import { formatDate, formatDateTime, formatPrice } from "@/lib/format";
import StatusBadge from "@/components/dashboard/StatusBadge";
import type { Transaction } from "@/types/transaction";

export default async function TransactionsPage() {
  let transactions: Transaction[] = [];
  let failed = false;

  try {
    const res = await serverFetch("/admin/transactions");
    if (!res.ok) throw new Error();
    transactions = await res.json();
  } catch {
    failed = true;
  }

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="font-heading text-3xl font-extrabold text-heading">Transactions</h1>
        <p className="mt-1 text-body">
          Every Stripe payment, recorded by the verified webhook. These records can&apos;t be edited.
        </p>
      </div>

      {failed ? (
        <p className="rounded-xl border border-error bg-error-soft p-5 text-error">
          We couldn&apos;t load transactions. Please refresh the page.
        </p>
      ) : transactions.length === 0 ? (
        <p className="rounded-xl border border-line bg-surface px-6 py-12 text-center text-body">
          No payments have been made yet.
        </p>
      ) : (
        <div className="overflow-x-auto rounded-xl border border-line bg-surface">
          <table className="w-full min-w-225 text-left text-sm">
            <thead className="bg-page text-xs tracking-wide text-muted uppercase">
              <tr>
                <th className="px-5 py-3 font-semibold">Customer</th>
                <th className="px-4 py-3 font-semibold">Service</th>
                <th className="px-4 py-3 font-semibold">Appointment</th>
                <th className="px-4 py-3 font-semibold">Amount</th>
                <th className="px-4 py-3 font-semibold">Reference</th>
                <th className="px-4 py-3 font-semibold">Status</th>
                <th className="px-5 py-3 font-semibold">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line-subtle">
              {transactions.map((item) => (
                <tr key={item._id}>
                  <td className="px-5 py-3.5">
                    <p className="font-semibold text-heading">{item.customerName}</p>
                    <p className="text-xs text-muted">{item.customerEmail}</p>
                  </td>
                  <td className="px-4 py-3.5 text-heading">{item.serviceName}</td>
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

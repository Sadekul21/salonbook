"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import toast from "react-hot-toast";
import { authFetch } from "@/lib/api";
import { formatDate, formatDateTime, formatPrice } from "@/lib/format";
import StatusBadge from "@/components/dashboard/StatusBadge";
import Modal from "@/components/dashboard/Modal";
import AppointmentDetails from "@/components/dashboard/AppointmentDetails";
import type { Appointment } from "@/types/appointment";

export default function MyAppointmentsPage() {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selected, setSelected] = useState<Appointment | null>(null);
  const [toCancel, setToCancel] = useState<Appointment | null>(null);
  const [cancelling, setCancelling] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);
  const [payingId, setPayingId] = useState("");

  useEffect(() => {
    authFetch("/appointments/my")
      .then(async (res) => {
        if (!res.ok) throw new Error();
        setAppointments(await res.json());
        setError("");
      })
      .catch(() => setError("We couldn't load your appointments. Please refresh the page."))
      .finally(() => setLoading(false));
  }, [refreshKey]);

  const handleCancel = async () => {
    if (!toCancel) return;
    setCancelling(true);
    const res = await authFetch(`/appointments/my/${toCancel._id}/cancel`, { method: "PATCH" });
    const data = await res.json();
    setCancelling(false);

    if (!res.ok) {
      toast.error(data.message || "Could not cancel this appointment");
      return;
    }

    toast.success("Appointment cancelled");
    setToCancel(null);
    setRefreshKey(refreshKey + 1);
  };

  const handlePay = async (appointment: Appointment) => {
    setPayingId(appointment._id);
    const res = await authFetch("/payments/create-checkout-session", {
      method: "POST",
      body: JSON.stringify({ appointmentId: appointment._id }),
    });
    const data = await res.json();

    if (!res.ok || !data.url) {
      toast.error(data.message || "Could not start the payment");
      setPayingId("");
      return;
    }

    window.location.assign(data.url);
  };

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="font-heading text-3xl font-extrabold text-heading">My appointments</h1>
        <p className="mt-1 text-body">Every request you&apos;ve sent, newest first.</p>
      </div>

      {loading ? (
        <div className="flex flex-col gap-3">
          {[1, 2, 3].map((item) => (
            <div key={item} className="h-20 animate-pulse rounded-xl bg-page-alt" />
          ))}
        </div>
      ) : error ? (
        <p className="rounded-xl border border-error bg-error-soft p-5 text-error">{error}</p>
      ) : appointments.length === 0 ? (
        <div className="flex flex-col items-center gap-3 rounded-xl border border-line bg-surface px-6 py-14 text-center">
          <p className="font-heading text-xl font-bold text-heading">No appointments yet</p>
          <p className="text-body">Pick a service and send your first request.</p>
          <Link
            href="/services"
            className="rounded-md bg-royal px-5 py-2.5 font-semibold text-inverse hover:bg-royal-hover"
          >
            Browse services
          </Link>
        </div>
      ) : (
        <div className="overflow-hidden rounded-xl border border-line bg-surface">
          <table className="hidden w-full text-left text-sm lg:table">
            <thead className="bg-page text-xs tracking-wide text-muted uppercase">
              <tr>
                <th className="px-5 py-3 font-semibold">Service</th>
                <th className="px-4 py-3 font-semibold">Date & time</th>
                <th className="px-4 py-3 font-semibold">Price</th>
                <th className="px-4 py-3 font-semibold">Status</th>
                <th className="px-4 py-3 font-semibold">Payment</th>
                <th className="px-4 py-3 font-semibold">Requested</th>
                <th className="px-5 py-3 text-right font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line-subtle">
              {appointments.map((item) => (
                <tr key={item._id}>
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-3">
                      <Image
                        src={item.serviceImage}
                        alt={item.serviceName}
                        width={44}
                        height={44}
                        className="h-11 w-11 rounded-lg object-cover"
                      />
                      <div>
                        <p className="font-semibold text-heading">{item.serviceName}</p>
                        <p className="text-xs text-muted">{item.category}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3.5 text-heading">
                    {formatDate(item.appointmentDate)}
                    <span className="block text-xs text-muted">{item.timeSlot}</span>
                  </td>
                  <td className="px-4 py-3.5 font-semibold text-heading">{formatPrice(item.servicePrice)}</td>
                  <td className="px-4 py-3.5">
                    <StatusBadge status={item.status} />
                  </td>
                  <td className="px-4 py-3.5">
                    <StatusBadge status={item.paymentStatus} />
                  </td>
                  <td className="px-4 py-3.5 text-muted">{formatDateTime(item.createdAt)}</td>
                  <td className="px-5 py-3.5">
                    <div className="flex justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => setSelected(item)}
                        className="rounded-md border border-line-strong px-3 py-1.5 text-xs font-semibold text-heading hover:border-heading"
                      >
                        Details
                      </button>
                      {item.status === "pending" && (
                        <button
                          type="button"
                          onClick={() => setToCancel(item)}
                          className="rounded-md border border-error px-3 py-1.5 text-xs font-semibold text-error hover:bg-error-soft"
                        >
                          Cancel
                        </button>
                      )}
                      {item.status === "confirmed" && item.paymentStatus === "unpaid" && (
                        <button
                          type="button"
                          onClick={() => handlePay(item)}
                          disabled={payingId === item._id}
                          className="rounded-md bg-royal px-3 py-1.5 text-xs font-semibold text-inverse hover:bg-royal-hover disabled:opacity-60"
                        >
                          {payingId === item._id ? "Opening…" : "Pay Now"}
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <ul className="divide-y divide-line-subtle lg:hidden">
            {appointments.map((item) => (
              <li key={item._id} className="flex flex-col gap-3 p-4">
                <div className="flex items-center gap-3">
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
                      {formatDate(item.appointmentDate)} · {item.timeSlot}
                    </p>
                  </div>
                  <span className="font-semibold text-heading">{formatPrice(item.servicePrice)}</span>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <StatusBadge status={item.status} />
                  <StatusBadge status={item.paymentStatus} />
                  <div className="ml-auto flex gap-2">
                    <button
                      type="button"
                      onClick={() => setSelected(item)}
                      className="rounded-md border border-line-strong px-3 py-1.5 text-xs font-semibold text-heading"
                    >
                      Details
                    </button>
                    {item.status === "pending" && (
                      <button
                        type="button"
                        onClick={() => setToCancel(item)}
                        className="rounded-md border border-error px-3 py-1.5 text-xs font-semibold text-error"
                      >
                        Cancel
                      </button>
                    )}
                    {item.status === "confirmed" && item.paymentStatus === "unpaid" && (
                      <button
                        type="button"
                        onClick={() => handlePay(item)}
                        disabled={payingId === item._id}
                        className="rounded-md bg-royal px-3 py-1.5 text-xs font-semibold text-inverse disabled:opacity-60"
                      >
                        {payingId === item._id ? "Opening…" : "Pay Now"}
                      </button>
                    )}
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}

      {selected && (
        <Modal title="Appointment details" onClose={() => setSelected(null)}>
          <AppointmentDetails appointment={selected} />
        </Modal>
      )}

      {toCancel && (
        <Modal title="Cancel this request?" onClose={() => setToCancel(null)}>
          <p className="text-body">
            <strong className="text-heading">{toCancel.serviceName}</strong> on{" "}
            {formatDate(toCancel.appointmentDate)} at {toCancel.timeSlot} will be cancelled. You can send a new
            request any time.
          </p>
          <div className="mt-6 flex justify-end gap-3">
            <button
              type="button"
              onClick={() => setToCancel(null)}
              className="rounded-md border border-line-strong px-4 py-2.5 font-semibold text-heading"
            >
              Keep it
            </button>
            <button
              type="button"
              onClick={handleCancel}
              disabled={cancelling}
              className="rounded-md bg-error px-4 py-2.5 font-semibold text-inverse disabled:opacity-60"
            >
              {cancelling ? "Cancelling…" : "Yes, cancel"}
            </button>
          </div>
        </Modal>
      )}
    </div>
  );
}

"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import toast from "react-hot-toast";
import { authFetch } from "@/lib/api";
import { formatDate, formatDateTime, formatPrice } from "@/lib/format";
import StatusBadge from "@/components/dashboard/StatusBadge";
import Modal from "@/components/dashboard/Modal";
import UserAvatar from "@/components/shared/UserAvatar";
import type { AdminAppointment } from "@/types/appointment";

const tabs = ["all", "pending", "confirmed", "cancelled"];

export default function AdminAppointmentsPage() {
  const [appointments, setAppointments] = useState<AdminAppointment[]>([]);
  const [status, setStatus] = useState("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selected, setSelected] = useState<AdminAppointment | null>(null);
  const [toCancel, setToCancel] = useState<AdminAppointment | null>(null);
  const [busyId, setBusyId] = useState("");
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    const query = status === "all" ? "" : `?status=${status}`;
    authFetch(`/admin/appointments${query}`)
      .then(async (res) => {
        if (!res.ok) throw new Error();
        setAppointments(await res.json());
        setError("");
      })
      .catch(() => setError("We couldn't load appointments. Please refresh the page."))
      .finally(() => setLoading(false));
  }, [status, refreshKey]);

  const updateStatus = async (appointment: AdminAppointment, action: "confirm" | "cancel") => {
    setBusyId(appointment._id);
    const res = await authFetch(`/admin/appointments/${appointment._id}/${action}`, { method: "PATCH" });
    const data = await res.json();
    setBusyId("");

    if (!res.ok) {
      toast.error(data.message || "Could not update this appointment");
      return;
    }

    toast.success(data.message);
    setToCancel(null);
    setSelected(null);
    setRefreshKey(refreshKey + 1);
  };

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="font-heading text-3xl font-extrabold text-heading">Appointments</h1>
        <p className="mt-1 text-body">Confirm new requests or cancel ones that can&apos;t go ahead.</p>
      </div>

      <div className="flex flex-wrap gap-2">
        {tabs.map((tab) => (
          <button
            key={tab}
            type="button"
            aria-pressed={status === tab}
            onClick={() => {
              setLoading(true);
              setStatus(tab);
            }}
            className={`rounded-full border px-4 py-2 text-sm font-semibold capitalize ${
              status === tab ? "border-ink bg-ink text-inverse" : "border-input bg-surface text-heading"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="flex flex-col gap-3">
          {[1, 2, 3].map((item) => (
            <div key={item} className="h-18 animate-pulse rounded-xl bg-page-alt" />
          ))}
        </div>
      ) : error ? (
        <p className="rounded-xl border border-error bg-error-soft p-5 text-error">{error}</p>
      ) : appointments.length === 0 ? (
        <p className="rounded-xl border border-line bg-surface px-6 py-12 text-center text-body">
          No {status === "all" ? "" : status} appointments right now.
        </p>
      ) : (
        <div className="overflow-x-auto rounded-xl border border-line bg-surface">
          <table className="w-full min-w-245 text-left text-sm">
            <thead className="bg-page text-xs tracking-wide text-muted uppercase">
              <tr>
                <th className="px-5 py-3 font-semibold">Customer</th>
                <th className="px-4 py-3 font-semibold">Service</th>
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
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-2.5">
                      <UserAvatar name={item.customerName} image={item.customerImage} size={34} />
                      <div className="min-w-0">
                        <p className="font-semibold text-heading">{item.customerName}</p>
                        <p className="truncate text-xs text-muted">{item.customerEmail}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-heading">{item.serviceName}</td>
                  <td className="px-4 py-3 text-heading">
                    {formatDate(item.appointmentDate)}
                    <span className="block text-xs text-muted">{item.timeSlot}</span>
                  </td>
                  <td className="px-4 py-3 font-semibold text-heading">{formatPrice(item.servicePrice)}</td>
                  <td className="px-4 py-3">
                    <StatusBadge status={item.status} />
                  </td>
                  <td className="px-4 py-3">
                    <StatusBadge status={item.paymentStatus} />
                  </td>
                  <td className="px-4 py-3 text-muted">{formatDateTime(item.createdAt)}</td>
                  <td className="px-5 py-3">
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
                          onClick={() => updateStatus(item, "confirm")}
                          disabled={busyId === item._id}
                          className="rounded-md bg-royal px-3 py-1.5 text-xs font-semibold text-inverse hover:bg-royal-hover disabled:opacity-60"
                        >
                          Confirm
                        </button>
                      )}
                      {item.status !== "cancelled" && (
                        <button
                          type="button"
                          onClick={() => setToCancel(item)}
                          className="rounded-md border border-error px-3 py-1.5 text-xs font-semibold text-error hover:bg-error-soft"
                        >
                          Cancel
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {selected && (
        <Modal title="Appointment details" onClose={() => setSelected(null)}>
          <div className="flex flex-col gap-5">
            <div className="flex items-center gap-3 rounded-lg bg-page p-3.5">
              <UserAvatar name={selected.customerName} image={selected.customerImage} size={44} />
              <div className="min-w-0 text-sm">
                <p className="font-semibold text-heading">{selected.customerName}</p>
                <p className="truncate text-muted">{selected.customerEmail}</p>
                {selected.customerPhone && <p className="text-muted">{selected.customerPhone}</p>}
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Image
                src={selected.serviceImage}
                alt={selected.serviceName}
                width={56}
                height={56}
                className="h-14 w-14 rounded-lg object-cover"
              />
              <div>
                <p className="font-semibold text-heading">{selected.serviceName}</p>
                <div className="mt-1 flex gap-2">
                  <StatusBadge status={selected.status} />
                  <StatusBadge status={selected.paymentStatus} />
                </div>
              </div>
            </div>

            <dl className="grid grid-cols-2 gap-3 text-sm">
              <div>
                <dt className="text-muted">Date</dt>
                <dd className="font-semibold text-heading">{formatDate(selected.appointmentDate)}</dd>
              </div>
              <div>
                <dt className="text-muted">Time</dt>
                <dd className="font-semibold text-heading">{selected.timeSlot}</dd>
              </div>
              <div>
                <dt className="text-muted">Price</dt>
                <dd className="font-semibold text-heading">{formatPrice(selected.servicePrice)}</dd>
              </div>
              <div>
                <dt className="text-muted">Requested on</dt>
                <dd className="font-semibold text-heading">{formatDateTime(selected.createdAt)}</dd>
              </div>
            </dl>

            <div>
              <p className="text-sm text-muted">Customer message</p>
              <p className="mt-1 text-body">{selected.message || "No message added."}</p>
            </div>

            {selected.status === "pending" && (
              <button
                type="button"
                onClick={() => updateStatus(selected, "confirm")}
                disabled={busyId === selected._id}
                className="h-11 rounded-md bg-royal font-semibold text-inverse hover:bg-royal-hover disabled:opacity-60"
              >
                Confirm appointment
              </button>
            )}
          </div>
        </Modal>
      )}

      {toCancel && (
        <Modal title="Cancel this appointment?" onClose={() => setToCancel(null)}>
          <p className="text-body">
            {toCancel.customerName}&apos;s {toCancel.serviceName} on {formatDate(toCancel.appointmentDate)} at{" "}
            {toCancel.timeSlot} will be cancelled.
          </p>
          {toCancel.paymentStatus === "paid" && (
            <p className="mt-3 rounded-md bg-warning/15 px-3 py-2.5 text-sm text-warning">
              This appointment is already paid. Any refund has to be made from the Stripe dashboard.
            </p>
          )}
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
              onClick={() => updateStatus(toCancel, "cancel")}
              disabled={busyId === toCancel._id}
              className="rounded-md bg-error px-4 py-2.5 font-semibold text-inverse disabled:opacity-60"
            >
              {busyId === toCancel._id ? "Cancelling…" : "Yes, cancel"}
            </button>
          </div>
        </Modal>
      )}
    </div>
  );
}

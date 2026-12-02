"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Pencil, Plus, Search, Trash2 } from "lucide-react";
import toast from "react-hot-toast";
import { authFetch } from "@/lib/api";
import { formatPrice } from "@/lib/format";
import StatusBadge from "@/components/dashboard/StatusBadge";
import Modal from "@/components/dashboard/Modal";
import type { Service } from "@/types/service";

export default function ManageServicesPage() {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [toDelete, setToDelete] = useState<Service | null>(null);
  const [busyId, setBusyId] = useState("");
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    authFetch("/admin/services")
      .then(async (res) => {
        if (!res.ok) throw new Error();
        setServices(await res.json());
        setError("");
      })
      .catch(() => setError("We couldn't load services. Please refresh the page."))
      .finally(() => setLoading(false));
  }, [refreshKey]);

  const handleToggleStatus = async (service: Service) => {
    const status = service.status === "active" ? "inactive" : "active";
    setBusyId(service._id);
    const res = await authFetch(`/admin/services/${service._id}/status`, {
      method: "PATCH",
      body: JSON.stringify({ status }),
    });
    const data = await res.json();
    setBusyId("");

    if (!res.ok) {
      toast.error(data.message || "Could not change the status");
      return;
    }
    toast.success(data.message);
    setRefreshKey(refreshKey + 1);
  };

  const handleDelete = async () => {
    if (!toDelete) return;
    setBusyId(toDelete._id);
    const res = await authFetch(`/admin/services/${toDelete._id}`, { method: "DELETE" });
    const data = await res.json();
    setBusyId("");

    if (!res.ok) {
      toast.error(data.message || "Could not delete this service");
      return;
    }
    toast.success("Service deleted");
    setToDelete(null);
    setRefreshKey(refreshKey + 1);
  };

  const filtered = services.filter((service) =>
    service.serviceName.toLowerCase().includes(search.trim().toLowerCase()),
  );

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-heading text-3xl font-extrabold text-heading">Manage services</h1>
          <p className="mt-1 text-body">Inactive services are hidden from customers and can&apos;t be booked.</p>
        </div>
        <Link
          href="/dashboard/admin/services/new"
          className="flex items-center gap-2 rounded-md bg-royal px-5 py-2.5 font-semibold text-inverse hover:bg-royal-hover"
        >
          <Plus size={18} />
          Add service
        </Link>
      </div>

      <div className="flex h-11 max-w-sm items-center gap-2.5 rounded-md border border-input bg-surface px-3.5 focus-within:border-heading">
        <Search size={17} className="text-muted" />
        <input
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by service name"
          className="w-full min-w-0 bg-transparent text-sm outline-none"
        />
      </div>

      {loading ? (
        <div className="flex flex-col gap-3">
          {[1, 2, 3].map((item) => (
            <div key={item} className="h-18 animate-pulse rounded-xl bg-page-alt" />
          ))}
        </div>
      ) : error ? (
        <p className="rounded-xl border border-error bg-error-soft p-5 text-error">{error}</p>
      ) : filtered.length === 0 ? (
        <p className="rounded-xl border border-line bg-surface px-6 py-12 text-center text-body">
          {services.length === 0 ? "No services yet. Add your first one." : "No service matches that name."}
        </p>
      ) : (
        <div className="overflow-x-auto rounded-xl border border-line bg-surface">
          <table className="w-full min-w-[820px] text-left text-sm">
            <thead className="bg-page text-xs tracking-wide text-muted uppercase">
              <tr>
                <th className="px-5 py-3 font-semibold">Service</th>
                <th className="px-4 py-3 font-semibold">Category</th>
                <th className="px-4 py-3 font-semibold">Price</th>
                <th className="px-4 py-3 font-semibold">Duration</th>
                <th className="px-4 py-3 font-semibold">Status</th>
                <th className="px-5 py-3 text-right font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line-subtle">
              {filtered.map((service) => (
                <tr key={service._id}>
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-3">
                      <Image
                        src={service.image}
                        alt={service.serviceName}
                        width={44}
                        height={44}
                        className="h-11 w-11 rounded-lg object-cover"
                      />
                      <span className="font-semibold text-heading">{service.serviceName}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-body">{service.category}</td>
                  <td className="px-4 py-3 font-semibold text-heading">{formatPrice(service.price)}</td>
                  <td className="px-4 py-3 text-body">{service.duration} min</td>
                  <td className="px-4 py-3">
                    <StatusBadge status={service.status} />
                  </td>
                  <td className="px-5 py-3">
                    <div className="flex justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => handleToggleStatus(service)}
                        disabled={busyId === service._id}
                        className="rounded-md border border-line-strong px-3 py-1.5 text-xs font-semibold text-heading hover:border-heading disabled:opacity-50"
                      >
                        {service.status === "active" ? "Deactivate" : "Activate"}
                      </button>
                      <Link
                        href={`/dashboard/admin/services/${service._id}/edit`}
                        aria-label={`Edit ${service.serviceName}`}
                        className="flex h-8 w-8 items-center justify-center rounded-md border border-line-strong text-heading hover:border-heading"
                      >
                        <Pencil size={15} />
                      </Link>
                      <button
                        type="button"
                        onClick={() => setToDelete(service)}
                        aria-label={`Delete ${service.serviceName}`}
                        className="flex h-8 w-8 items-center justify-center rounded-md border border-error text-error hover:bg-error-soft"
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {toDelete && (
        <Modal title="Delete this service?" onClose={() => setToDelete(null)}>
          <p className="text-body">
            <strong className="text-heading">{toDelete.serviceName}</strong> will be removed for good. If you only
            want to stop bookings for now, deactivate it instead.
          </p>
          <div className="mt-6 flex justify-end gap-3">
            <button
              type="button"
              onClick={() => setToDelete(null)}
              className="rounded-md border border-line-strong px-4 py-2.5 font-semibold text-heading"
            >
              Keep it
            </button>
            <button
              type="button"
              onClick={handleDelete}
              disabled={busyId === toDelete._id}
              className="rounded-md bg-error px-4 py-2.5 font-semibold text-inverse disabled:opacity-60"
            >
              {busyId === toDelete._id ? "Deleting…" : "Yes, delete"}
            </button>
          </div>
        </Modal>
      )}
    </div>
  );
}

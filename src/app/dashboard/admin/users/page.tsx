"use client";

import { useEffect, useState } from "react";
import { Search } from "lucide-react";
import toast from "react-hot-toast";
import { authFetch } from "@/lib/api";
import { formatDateTime, formatPrice } from "@/lib/format";
import StatusBadge from "@/components/dashboard/StatusBadge";
import Modal from "@/components/dashboard/Modal";
import UserAvatar from "@/components/shared/UserAvatar";
import type { Customer } from "@/types/customer";

export default function ManageUsersPage() {
  const [users, setUsers] = useState<Customer[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<Customer | null>(null);
  const [toToggle, setToToggle] = useState<Customer | null>(null);
  const [saving, setSaving] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    authFetch("/admin/users")
      .then(async (res) => {
        if (!res.ok) throw new Error();
        setUsers(await res.json());
        setError("");
      })
      .catch(() => setError("We couldn't load users. Please refresh the page."))
      .finally(() => setLoading(false));
  }, [refreshKey]);

  const handleToggleBlock = async () => {
    if (!toToggle) return;
    setSaving(true);
    const res = await authFetch(`/admin/users/${toToggle._id}/block`, {
      method: "PATCH",
      body: JSON.stringify({ isBlocked: !toToggle.isBlocked }),
    });
    const data = await res.json();
    setSaving(false);

    if (!res.ok) {
      toast.error(data.message || "Could not update this user");
      return;
    }

    toast.success(data.message);
    setToToggle(null);
    setRefreshKey(refreshKey + 1);
  };

  const keyword = search.trim().toLowerCase();
  const filtered = users.filter(
    (user) => user.name.toLowerCase().includes(keyword) || user.email.toLowerCase().includes(keyword),
  );

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="font-heading text-3xl font-extrabold text-heading">Users</h1>
        <p className="mt-1 text-body">Registered customers. Blocked users can&apos;t book, pay or open their dashboard.</p>
      </div>

      <div className="flex h-11 max-w-sm items-center gap-2.5 rounded-md border border-input bg-surface px-3.5 focus-within:border-heading">
        <Search size={17} className="text-muted" />
        <input
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by name or email"
          className="w-full min-w-0 bg-transparent text-sm outline-none"
        />
      </div>

      {loading ? (
        <div className="flex flex-col gap-3">
          {[1, 2, 3].map((item) => (
            <div key={item} className="h-16 animate-pulse rounded-xl bg-page-alt" />
          ))}
        </div>
      ) : error ? (
        <p className="rounded-xl border border-error bg-error-soft p-5 text-error">{error}</p>
      ) : filtered.length === 0 ? (
        <p className="rounded-xl border border-line bg-surface px-6 py-12 text-center text-body">
          {users.length === 0 ? "No customers have signed up yet." : "No user matches that search."}
        </p>
      ) : (
        <div className="overflow-x-auto rounded-xl border border-line bg-surface">
          <table className="w-full min-w-200 text-left text-sm">
            <thead className="bg-page text-xs tracking-wide text-muted uppercase">
              <tr>
                <th className="px-5 py-3 font-semibold">Customer</th>
                <th className="px-4 py-3 font-semibold">Phone</th>
                <th className="px-4 py-3 font-semibold">Joined</th>
                <th className="px-4 py-3 font-semibold">Appointments</th>
                <th className="px-4 py-3 font-semibold">Status</th>
                <th className="px-5 py-3 text-right font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line-subtle">
              {filtered.map((user) => (
                <tr key={user._id}>
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-2.5">
                      <UserAvatar name={user.name} image={user.image} size={36} />
                      <div className="min-w-0">
                        <p className="font-semibold text-heading">{user.name}</p>
                        <p className="truncate text-xs text-muted">{user.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-body">{user.phone || "-"}</td>
                  <td className="px-4 py-3 text-muted">{formatDateTime(user.createdAt)}</td>
                  <td className="px-4 py-3 text-heading">{user.appointmentCount}</td>
                  <td className="px-4 py-3">
                    <StatusBadge status={user.isBlocked ? "blocked" : "active"} />
                  </td>
                  <td className="px-5 py-3">
                    <div className="flex justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => setSelected(user)}
                        className="rounded-md border border-line-strong px-3 py-1.5 text-xs font-semibold text-heading hover:border-heading"
                      >
                        Details
                      </button>
                      <button
                        type="button"
                        onClick={() => setToToggle(user)}
                        className={`rounded-md px-3 py-1.5 text-xs font-semibold ${
                          user.isBlocked
                            ? "border border-success text-success hover:bg-success/10"
                            : "border border-error text-error hover:bg-error-soft"
                        }`}
                      >
                        {user.isBlocked ? "Unblock" : "Block"}
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {selected && (
        <Modal title="User details" onClose={() => setSelected(null)}>
          <div className="flex flex-col gap-5">
            <div className="flex items-center gap-4">
              <UserAvatar name={selected.name} image={selected.image} size={64} />
              <div className="min-w-0">
                <p className="font-heading text-lg font-bold text-heading">{selected.name}</p>
                <p className="truncate text-sm text-muted">{selected.email}</p>
                <div className="mt-1.5">
                  <StatusBadge status={selected.isBlocked ? "blocked" : "active"} />
                </div>
              </div>
            </div>
            <dl className="grid grid-cols-2 gap-3 rounded-lg bg-page p-4 text-sm">
              <div>
                <dt className="text-muted">Phone</dt>
                <dd className="font-semibold text-heading">{selected.phone || "Not added"}</dd>
              </div>
              <div>
                <dt className="text-muted">Joined</dt>
                <dd className="font-semibold text-heading">{formatDateTime(selected.createdAt)}</dd>
              </div>
              <div>
                <dt className="text-muted">Appointments</dt>
                <dd className="font-semibold text-heading">{selected.appointmentCount}</dd>
              </div>
              <div>
                <dt className="text-muted">Total paid</dt>
                <dd className="font-semibold text-heading">{formatPrice(selected.totalPaid)}</dd>
              </div>
            </dl>
          </div>
        </Modal>
      )}

      {toToggle && (
        <Modal title={toToggle.isBlocked ? "Unblock this user?" : "Block this user?"} onClose={() => setToToggle(null)}>
          <p className="text-body">
            {toToggle.isBlocked
              ? `${toToggle.name} will be able to book, pay and use their dashboard again.`
              : `${toToggle.name} won't be able to book appointments, pay or open their dashboard until you unblock them.`}
          </p>
          <div className="mt-6 flex justify-end gap-3">
            <button
              type="button"
              onClick={() => setToToggle(null)}
              className="rounded-md border border-line-strong px-4 py-2.5 font-semibold text-heading"
            >
              Go back
            </button>
            <button
              type="button"
              onClick={handleToggleBlock}
              disabled={saving}
              className={`rounded-md px-4 py-2.5 font-semibold text-inverse disabled:opacity-60 ${
                toToggle.isBlocked ? "bg-success" : "bg-error"
              }`}
            >
              {saving ? "Saving…" : toToggle.isBlocked ? "Yes, unblock" : "Yes, block"}
            </button>
          </div>
        </Modal>
      )}
    </div>
  );
}

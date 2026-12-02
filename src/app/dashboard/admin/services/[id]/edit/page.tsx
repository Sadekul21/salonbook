import Link from "next/link";
import { serverFetch } from "@/lib/server-api";
import ServiceForm from "@/components/services/ServiceForm";
import type { Service } from "@/types/service";

type Props = {
  params: Promise<{ id: string }>;
};

export default async function EditServicePage({ params }: Props) {
  const { id } = await params;

  let service: Service | null = null;
  try {
    const res = await serverFetch(`/services/${id}`);
    if (res.ok) service = await res.json();
  } catch {
    service = null;
  }

  return (
    <div className="flex flex-col gap-6">
      <div>
        <Link href="/dashboard/admin/services" className="text-sm font-semibold text-royal">
          ← Back to services
        </Link>
        <h1 className="mt-2 font-heading text-3xl font-extrabold text-heading">
          {service ? `Edit ${service.serviceName}` : "Service not found"}
        </h1>
      </div>

      {service ? (
        <ServiceForm service={service} />
      ) : (
        <p className="rounded-xl border border-error bg-error-soft p-5 text-error">
          This service doesn&apos;t exist or couldn&apos;t be loaded.
        </p>
      )}
    </div>
  );
}

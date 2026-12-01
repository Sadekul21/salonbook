import Link from "next/link";
import ServiceCard from "@/components/services/ServiceCard";
import { getServices } from "@/lib/api";
import type { Service } from "@/types/service";

export default async function FeaturedServices() {
  let services: Service[] = [];
  let failed = false;

  try {
    services = await getServices("?limit=6");
  } catch {
    failed = true;
  }

  if (failed) {
    return (
      <p className="rounded-xl border border-error bg-error-soft p-5 text-error">
        We couldn&apos;t load services right now. Please refresh the page or try again later.
      </p>
    );
  }

  if (services.length === 0) {
    return (
      <div className="rounded-xl border border-line bg-surface p-8 text-center">
        <p className="font-semibold text-heading">No services available yet</p>
        <Link href="/services" className="mt-2 inline-block text-sm font-semibold text-accent-text">
          Check the services page
        </Link>
      </div>
    );
  }

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {services.map((service) => (
        <ServiceCard key={service._id} service={service} />
      ))}
    </div>
  );
}

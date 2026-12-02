import Link from "next/link";
import ServiceForm from "@/components/services/ServiceForm";

export default function AddServicePage() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <Link href="/dashboard/admin/services" className="text-sm font-semibold text-royal">
          ← Back to services
        </Link>
        <h1 className="mt-2 font-heading text-3xl font-extrabold text-heading">Add a new service</h1>
        <p className="mt-1 text-body">New services are active by default and show up on the Browse page.</p>
      </div>
      <ServiceForm />
    </div>
  );
}

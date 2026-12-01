import Link from "next/link";
import ServiceCard from "./ServiceCard";
import { getServices } from "@/lib/api";
import type { Service } from "@/types/service";

type Props = {
  search: string;
  category: string;
  sort: string;
};

export default async function ServiceGrid({ search, category, sort }: Props) {
  const params = new URLSearchParams();
  if (search) params.set("search", search);
  if (category !== "All") params.set("category", category);
  if (sort) params.set("sort", sort);

  let services: Service[] = [];
  let failed = false;

  try {
    services = await getServices(`?${params.toString()}`);
  } catch {
    failed = true;
  }

  if (failed) {
    return (
      <div className="rounded-xl border border-error bg-error-soft p-6 text-error">
        <p className="font-semibold">We couldn&apos;t load services right now.</p>
        <p className="mt-1 text-sm">Please check your connection and refresh the page.</p>
      </div>
    );
  }

  if (services.length === 0) {
    return (
      <div className="flex flex-col items-center gap-3 rounded-xl border border-line bg-surface px-6 py-14 text-center">
        <p className="font-heading text-xl font-bold text-heading">No services found</p>
        <p className="max-w-sm text-body">
          {search
            ? `Nothing matches "${search}". Try another name or category.`
            : "There are no active services in this category yet."}
        </p>
        <Link
          href="/services"
          className="mt-2 rounded-md border border-line-strong px-5 py-2.5 font-semibold text-heading hover:border-heading"
        >
          Clear filters
        </Link>
      </div>
    );
  }

  let sortLabel = "Newest first";
  if (sort === "asc") sortLabel = "Price: low to high";
  if (sort === "desc") sortLabel = "Price: high to low";

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap justify-between gap-2 text-sm text-muted">
        <span>
          Showing <strong className="text-heading">{services.length}</strong> active{" "}
          {services.length === 1 ? "service" : "services"}
        </span>
        <span>{sortLabel}</span>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((service) => (
          <ServiceCard key={service._id} service={service} />
        ))}
      </div>
    </div>
  );
}

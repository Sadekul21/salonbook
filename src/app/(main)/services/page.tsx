import { Suspense } from "react";
import Link from "next/link";
import type { Metadata } from "next";
import ServiceFilters from "@/components/services/ServiceFilters";
import ServiceGrid from "@/components/services/ServiceGrid";
import ServiceGridSkeleton from "@/components/services/ServiceGridSkeleton";

export const metadata: Metadata = {
  title: "Browse Services | SalonBook",
};

type Props = {
  searchParams: Promise<{ search?: string; category?: string; sort?: string }>;
};

export default async function ServicesPage({ searchParams }: Props) {
  const params = await searchParams;
  const search = params.search || "";
  const category = params.category || "All";
  const sort = params.sort === "asc" || params.sort === "desc" ? params.sort : "";

  return (
    <>
      <section className="border-b border-line bg-page-alt">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 pt-12 pb-9 md:px-8">
          <nav aria-label="Breadcrumb" className="text-sm text-muted">
            <Link href="/" className="hover:text-heading">
              Home
            </Link>{" "}
            / <span className="text-heading">Browse services</span>
          </nav>
          <h1 className="font-heading text-4xl font-extrabold text-heading md:text-5xl">Browse services</h1>
          <p className="max-w-2xl text-lg text-body">
            Every active service, with its price and estimated duration. You can browse without signing in.
          </p>
        </div>
      </section>

      <section className="mx-auto flex max-w-7xl flex-col gap-7 px-5 py-8 md:px-8 md:pb-16">
        <ServiceFilters search={search} category={category} sort={sort} />

        <Suspense key={`${search}-${category}-${sort}`} fallback={<ServiceGridSkeleton />}>
          <ServiceGrid search={search} category={category} sort={sort} />
        </Suspense>
      </section>
    </>
  );
}

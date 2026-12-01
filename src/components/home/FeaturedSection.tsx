import { Suspense } from "react";
import Link from "next/link";
import FeaturedServices from "./FeaturedServices";
import ServiceGridSkeleton from "@/components/services/ServiceGridSkeleton";

export default function FeaturedSection() {
  return (
    <section className="mx-auto flex max-w-7xl flex-col gap-7 px-5 py-16 md:px-8 md:py-22">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="flex flex-col gap-3">
          <p className="flex items-center gap-2.5 text-sm font-semibold tracking-wide text-accent-text">
            <span className="h-0.5 w-6 bg-royal" />
            Featured services
          </p>
          <h2 className="font-heading text-3xl font-extrabold text-heading md:text-4xl">
            Grooming, done properly
          </h2>
        </div>
        <Link
          href="/services"
          className="rounded-md border border-line-strong px-5 py-2.5 font-semibold text-heading hover:border-heading"
        >
          View all services
        </Link>
      </div>

        <Suspense fallback={<ServiceGridSkeleton />}>
        <FeaturedServices />
      </Suspense>
    </section>
  );
}

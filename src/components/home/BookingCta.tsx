import Link from "next/link";

export default function BookingCta() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-16 md:px-8">
      <div className="flex flex-wrap items-center justify-between gap-6 rounded-2xl bg-navy px-6 py-10 md:px-12">
        <div className="flex flex-col gap-2">
          <h2 className="font-heading text-2xl font-extrabold text-inverse md:text-3xl">
            Book your next appointment
          </h2>
          <p className="text-inverse-muted">Choose a service and send your request in under a minute.</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link href="/services" className="rounded-md bg-lime px-6 py-3.5 font-semibold text-ink hover:opacity-90">
            Book Now
          </Link>
          <Link
            href="/sign-up"
            className="rounded-md border border-inverse-muted px-6 py-3.5 font-semibold text-inverse hover:border-inverse"
          >
            Create an account
          </Link>
        </div>
      </div>
    </section>
  );
}

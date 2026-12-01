import ServiceGridSkeleton from "@/components/services/ServiceGridSkeleton";

export default function Loading() {
  return (
    <>
      <section className="border-b border-line bg-page-alt">
        <div className="mx-auto flex max-w-7xl animate-pulse flex-col gap-3 px-5 pt-12 pb-9 md:px-8">
          <div className="h-4 w-40 rounded bg-line" />
          <div className="h-11 w-72 rounded bg-line" />
          <div className="h-5 w-full max-w-xl rounded bg-line" />
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-5 py-8 md:px-8">
        <p className="mb-5 text-sm text-muted">Loading services…</p>
        <ServiceGridSkeleton />
      </section>
    </>
  );
}

export default function ServiceCardSkeleton() {
  return (
    <div className="flex animate-pulse flex-col overflow-hidden rounded-xl border border-line bg-surface">
      <div className="aspect-square bg-page-alt" />
      <div className="flex flex-col gap-3 p-5">
        <div className="h-4 w-1/2 rounded bg-page-alt" />
        <div className="h-6 w-3/4 rounded bg-page-alt" />
        <div className="h-4 w-full rounded bg-page-alt" />
        <div className="h-9 w-full rounded bg-page-alt" />
      </div>
    </div>
  );
}

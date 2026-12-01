import ServiceCardSkeleton from "./ServiceCardSkeleton";

export default function ServiceGridSkeleton() {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {[1, 2, 3, 4, 5, 6].map((item) => (
        <ServiceCardSkeleton key={item} />
      ))}
    </div>
  );
}

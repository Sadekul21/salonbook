import Link from "next/link";
import Image from "next/image";
import { Clock } from "lucide-react";
import type { Service } from "@/types/service";

export default function ServiceCard({ service }: { service: Service }) {
  return (
    <article className="flex flex-col overflow-hidden rounded-xl border border-line bg-surface">
      <div className="relative aspect-square">
        <Image
          src={service.image}
          alt={service.serviceName}
          fill
          sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
          className="object-cover"
        />
      </div>

      <div className="flex flex-1 flex-col gap-2 p-5">
        <div className="flex justify-between gap-2 text-sm text-muted">
          <span>{service.category}</span>
          <span className="flex items-center gap-1">
            <Clock size={14} />
            {service.duration} min
          </span>
        </div>
        <h3 className="font-heading text-xl font-bold text-heading">{service.serviceName}</h3>
        <p className="line-clamp-2 flex-1 text-sm leading-relaxed text-body">{service.description}</p>

        <div className="mt-1 flex items-center justify-between border-t border-line-subtle pt-3">
          <span className="text-lg font-bold text-heading">${service.price.toFixed(2)}</span>
          <Link
            href={`/services/${service._id}`}
            className="rounded-md bg-ink px-4 py-2 text-sm font-semibold text-inverse hover:bg-ink-2"
          >
            View details
          </Link>
        </div>
      </div>
    </article>
  );
}

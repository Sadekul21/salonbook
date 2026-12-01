import Link from "next/link";
import Image from "next/image";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { Clock, ShieldAlert } from "lucide-react";
import { auth } from "@/lib/auth";
import { createToken } from "@/lib/token";
import BookingForm from "@/components/services/BookingForm";
import type { Service } from "@/types/service";

type Props = {
  params: Promise<{ id: string }>;
};

export default async function ServiceDetailsPage({ params }: Props) {
  const { id } = await params;
  const session = await auth.api.getSession({ headers: await headers() });

  if (!session) {
    redirect(`/sign-in?redirect=/services/${id}`);
  }
  
  if (session.user.isBlocked) {
    redirect("/blocked");
  }

  const token = createToken({ id: session.user.id, email: session.user.email });

  let service: Service | null = null;
  let errorMessage = "";

  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/services/${id}`, {
      headers: { Authorization: `Bearer ${token}` },
      cache: "no-store",
    });

    if (res.ok) {
      service = await res.json();
    } else if (res.status === 400) {
      errorMessage = "This service link is not valid.";
    } else if (res.status === 404) {
      errorMessage = "This service doesn't exist or is no longer available.";
    } else {
      errorMessage = "We couldn't load this service right now.";
    }
  } catch {
    errorMessage = "We couldn't load this service right now. Please try again later.";
  }

  if (!service) {
    return (
      <section className="flex min-h-[60vh] items-center justify-center px-5 py-16">
        <div className="flex max-w-md flex-col items-center gap-4 text-center">
          <h1 className="font-heading text-3xl font-extrabold text-heading">Service not found</h1>
          <p className="text-body">{errorMessage}</p>
          <Link
            href="/services"
            className="rounded-md bg-royal px-5 py-3 font-semibold text-inverse hover:bg-royal-hover"
          >
            Browse services
          </Link>
        </div>
      </section>
    );
  }

  const isAdmin = session.user.role === "admin";

  return (
    <section className="mx-auto flex max-w-7xl flex-col gap-6 px-5 pt-7 pb-16 md:px-8">
      <nav aria-label="Breadcrumb" className="text-sm text-muted">
        <Link href="/" className="hover:text-heading">
          Home
        </Link>{" "}
        /{" "}
        <Link href="/services" className="hover:text-heading">
          Services
        </Link>{" "}
        / <span className="text-heading">{service.serviceName}</span>
      </nav>

      <div className="flex flex-col gap-10 lg:flex-row lg:items-start">
        <div className="flex flex-1 flex-col gap-6">
          <div className="relative aspect-4/3 overflow-hidden rounded-xl lg:aspect-auto lg:h-[520px]">
            <Image
              src={service.image}
              alt={service.serviceName}
              fill
              sizes="(min-width: 1024px) 700px, 100vw"
              className="object-cover"
              priority
            />
          </div>

          <div className="flex flex-col gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-page-alt px-2.5 py-1 text-sm font-semibold text-heading">
                {service.category}
              </span>
              {service.status === "active" ? (
                <span className="rounded-full bg-success/10 px-2.5 py-1 text-xs font-semibold text-success">
                  Active
                </span>
              ) : (
                <span className="rounded-full bg-error-soft px-2.5 py-1 text-xs font-semibold text-error">
                  Inactive
                </span>
              )}
            </div>
            <h1 className="font-heading text-4xl font-extrabold text-heading md:text-5xl">{service.serviceName}</h1>
            <p className="max-w-2xl text-lg leading-relaxed text-body">{service.description}</p>
          </div>

          <div className="grid max-w-lg grid-cols-2 gap-3.5">
            <div className="rounded-lg border border-line bg-surface px-4 py-3.5">
              <p className="text-sm text-muted">Price</p>
              <p className="text-2xl font-bold text-heading">${service.price.toFixed(2)}</p>
            </div>
            <div className="rounded-lg border border-line bg-surface px-4 py-3.5">
              <p className="flex items-center gap-1 text-sm text-muted">
                <Clock size={14} /> Estimated duration
              </p>
              <p className="text-2xl font-bold text-heading">{service.duration} min</p>
            </div>
          </div>
        </div>

        <div className="w-full lg:sticky lg:top-24 lg:max-w-md">
          {isAdmin ? (
            <div className="flex flex-col gap-3 rounded-xl border border-line bg-surface p-6">
              <ShieldAlert size={32} className="text-accent-text" />
              <h2 className="font-heading text-xl font-bold text-heading">Booking is for customers</h2>
              <p className="text-body">
                You&apos;re signed in as an admin. Admin accounts can&apos;t send customer appointment requests.
              </p>
              <Link href="/dashboard/admin" className="font-semibold text-royal hover:underline">
                Go to admin dashboard
              </Link>
            </div>
          ) : (
            <BookingForm service={service} customerName={session.user.name} />
          )}
        </div>
      </div>
    </section>
  );
}

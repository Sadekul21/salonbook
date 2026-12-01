import Link from "next/link";
import { CircleX } from "lucide-react";

export default function PaymentCancelPage() {
  return (
    <section className="flex min-h-[60vh] items-center justify-center px-5 py-16">
      <div className="flex w-full max-w-md flex-col items-center gap-4 rounded-2xl border border-line bg-surface p-8 text-center">
        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-error-soft">
          <CircleX size={34} className="text-error" />
        </span>
        <h1 className="font-heading text-3xl font-extrabold text-heading">Payment cancelled</h1>
        <p className="text-body">
          No money was taken. Your appointment is still confirmed, and you can pay for it any time from your
          dashboard.
        </p>
        <div className="mt-2 flex flex-wrap justify-center gap-3">
          <Link
            href="/dashboard/customer/appointments"
            className="rounded-md bg-royal px-5 py-3 font-semibold text-inverse hover:bg-royal-hover"
          >
            Back to my appointments
          </Link>
          <Link
            href="/"
            className="rounded-md border border-line-strong px-5 py-3 font-semibold text-heading hover:border-heading"
          >
            Home
          </Link>
        </div>
      </div>
    </section>
  );
}

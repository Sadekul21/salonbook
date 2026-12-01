import Link from "next/link";
import { ShieldX } from "lucide-react";

export default function UnauthorizedPage() {
  return (
    <section className="flex min-h-[65vh] items-center justify-center px-5 py-16">
      <div className="flex max-w-md flex-col items-center gap-4 text-center">
        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-error-soft">
          <ShieldX size={30} className="text-error" />
        </span>
        <p className="text-sm font-semibold tracking-wide text-error">403 · Access denied</p>
        <h1 className="font-heading text-3xl font-extrabold text-heading">You can&apos;t open this page</h1>
        <p className="text-body">
          This part of the dashboard is for a different account type. Go to your own dashboard instead.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Link
            href="/dashboard"
            className="rounded-md bg-royal px-5 py-3 font-semibold text-inverse hover:bg-royal-hover"
          >
            Go to my dashboard
          </Link>
          <Link
            href="/"
            className="rounded-md border border-line-strong px-5 py-3 font-semibold text-heading hover:border-heading"
          >
            Back to home
          </Link>
        </div>
      </div>
    </section>
  );
}

"use client";

import Link from "next/link";

export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <section className="flex min-h-[60vh] items-center justify-center px-5 py-16">
      <div className="flex max-w-md flex-col items-center gap-4 text-center">
        <p className="text-sm font-semibold tracking-wide text-error">Something went wrong</p>
        <h1 className="font-heading text-3xl font-extrabold text-heading">We couldn&apos;t load this page</h1>
        <p className="text-body">
          This might be a connection problem. Try again, or head back to the home page.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={() => reset()}
            className="rounded-md bg-royal px-5 py-3 font-semibold text-inverse hover:bg-royal-hover"
          >
            Try again
          </button>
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

import Link from "next/link";
import { Ban } from "lucide-react";
import LogoutButton from "@/components/shared/LogoutButton";

export default function BlockedPage() {
  return (
    <section className="flex min-h-[65vh] items-center justify-center px-5 py-16">
      <div className="flex max-w-md flex-col items-center gap-4 text-center">
        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-error-soft">
          <Ban size={30} className="text-error" />
        </span>
        <p className="text-sm font-semibold tracking-wide text-error">Account blocked</p>
        <h1 className="font-heading text-3xl font-extrabold text-heading">Your account has been blocked</h1>
        <p className="text-body">
          You can still browse services, but booking, payments and your dashboard are turned off. Please
          contact the salon at{" "}
          <a href="mailto:hello@salonbook.demo" className="font-semibold text-royal">
            hello@salonbook.demo
          </a>{" "}
          if you think this is a mistake.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Link
            href="/services"
            className="rounded-md border border-line-strong px-5 py-3 font-semibold text-heading hover:border-heading"
          >
            Browse services
          </Link>
          <LogoutButton className="rounded-md bg-ink px-5 py-3 font-semibold text-inverse hover:bg-ink-2" />
        </div>
      </div>
    </section>
  );
}

import Link from "next/link";
import Navbar from "@/components/shared/Navbar";
import Footer from "@/components/shared/Footer";

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main className="flex flex-1 items-center justify-center px-5 py-20">
        <div className="flex max-w-4xl flex-col items-center gap-8 md:flex-row md:gap-14">
          <p className="font-heading text-8xl leading-none font-extrabold text-navy md:text-[160px]">404</p>
          <div className="flex flex-col gap-4">
            <p className="flex items-center gap-2.5 text-sm font-semibold tracking-wide text-accent-text">
              <span className="h-0.5 w-6 bg-royal" />
              Page not found
            </p>
            <h1 className="font-heading text-3xl font-extrabold text-heading md:text-4xl">
              This page doesn&apos;t exist
            </h1>
            <p className="text-lg text-body">
              The link may be broken or the page may have moved. Head back home or browse our services.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/"
                className="rounded-md bg-royal px-5 py-3 font-semibold text-inverse hover:bg-royal-hover"
              >
                Back to home
              </Link>
              <Link
                href="/services"
                className="rounded-md border border-line-strong px-5 py-3 font-semibold text-heading hover:border-heading"
              >
                Browse services
              </Link>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

import Link from "next/link";
import Image from "next/image";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <header className="bg-ink">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3 md:px-8">
          <Link href="/" className="flex items-center gap-3">
            <Image
              src="/images/logo.png"
              alt="SalonBook logo"
              width={42}
              height={42}
              className="rounded-full ring-2 ring-lime"
            />
            <span className="font-heading text-xl font-extrabold text-inverse">SalonBook</span>
          </Link>
          <Link href="/" className="text-sm text-inverse-muted hover:text-inverse">
            ← Back to home
          </Link>
        </div>
      </header>
      <main className="flex flex-1 justify-center px-5 py-10 md:py-14">{children}</main>
    </>
  );
}

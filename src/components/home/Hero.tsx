import Link from "next/link";
import Image from "next/image";
import { Check } from "lucide-react";

const highlights = [
  "Book online, any time",
  "Pick your own time slot",
  "Prices shown up front",
  "Secure online payment",
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-ink">
      <Image
        src="/images/gallery/styling-floor.jpg"
        alt=""
        fill
        sizes="100vw"
        className="object-cover"
        priority
      />
      <div className="absolute inset-0 bg-ink/85" />

      <div className="relative mx-auto flex max-w-7xl flex-col items-center gap-12 px-5 py-14 md:px-8 lg:flex-row lg:gap-14 lg:py-20">
        <div className="flex flex-1 flex-col gap-6">
          <p className="flex items-center gap-2.5 text-sm font-semibold tracking-wide text-lime">
            <span className="h-0.5 w-6 bg-royal" />
            Men&apos;s salon &amp; barbershop
          </p>

          <h1 className="font-heading text-4xl leading-tight font-extrabold text-inverse sm:text-5xl lg:text-6xl">
            Precision cuts.
            <br />
            Refined style.
            <br />
            <span className="text-lime">Booked in minutes.</span>
          </h1>

          <p className="max-w-md text-lg leading-relaxed text-inverse-muted">
            Choose your service, pick a time that works for you and leave the rest to our barbers.
          </p>

          <div className="flex flex-wrap gap-3">
            <Link
              href="/services"
              className="rounded-md bg-lime px-6 py-3.5 font-semibold text-ink hover:opacity-90"
            >
              Book Your Appointment
            </Link>
            <Link
              href="/services"
              className="rounded-md border border-inverse-muted px-6 py-3.5 font-semibold text-inverse hover:border-inverse"
            >
              Explore Salon Services
            </Link>
          </div>

          <ul className="flex flex-wrap gap-x-5 gap-y-2 border-t border-ink-3 pt-5">
            {highlights.map((item) => (
              <li key={item} className="flex items-center gap-2 text-sm text-inverse-muted">
                <Check size={16} className="text-lime" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="w-full max-w-md lg:max-w-[520px]">
          <Image
            src="/images/hero.jpg"
            alt="Smiling barber with his hands on a client's shoulders in a barbershop"
            width={520}
            height={520}
            className="aspect-square w-full rounded-xl object-cover"
            priority
          />
        </div>
      </div>
    </section>
  );
}

import Link from "next/link";
import Image from "next/image";
import { Scissors } from "lucide-react";

const barbers = [
  { name: "Rakib Hossain", image: "/images/team/rakib-hossain.jpg", position: "50% 8%" },
  { name: "Nehal Hasan", image: "/images/team/nehal-hasan.jpg", position: "50% 12%" },
  { name: "Rahim Khan", image: "/images/team/rahim-khan.jpg", position: "63% 50%" },
  { name: "Abir Islam", image: "/images/team/abir-islam.jpg", position: "15% 50%" },
  { name: "Shakil", image: "/images/team/shakil.jpg", position: "45% 50%" },
];

export default function BarberTeam() {
  return (
    <section className="mx-auto flex max-w-7xl flex-col gap-8 px-5 py-16 md:px-8 md:py-22">
      <div className="flex max-w-2xl flex-col gap-4">
        <p className="flex items-center gap-2.5 text-sm font-semibold tracking-wide text-accent-text">
          <span className="h-0.5 w-6 bg-royal" />
          Meet the team
        </p>
        <h2 className="font-heading text-3xl font-extrabold text-heading md:text-4xl">
          The barbers behind every cut
        </h2>
        <p className="text-lg leading-relaxed text-body">
          Book any service online and one of our barbers will take care of you when you arrive.
        </p>
        <Link
          href="/services"
          className="self-start rounded-md bg-royal px-5 py-3 font-semibold text-inverse hover:bg-royal-hover"
        >
          Book an appointment
        </Link>
      </div>

      <div className="flex flex-wrap justify-center gap-6">
        {barbers.map((barber) => (
          <article
            key={barber.name}
            className="w-full overflow-hidden rounded-xl border border-line bg-surface sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]"
          >
            <div className="relative aspect-4/5">
              <Image
                src={barber.image}
                alt={`${barber.name}, barber`}
                fill
                sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
                className="object-cover"
                style={{ objectPosition: barber.position }}
              />
            </div>
            <div className="flex items-center justify-between gap-3 p-5">
              <div>
                <h3 className="font-heading text-xl font-extrabold text-heading">{barber.name}</h3>
                <span className="text-sm font-semibold text-accent-text">Barber</span>
              </div>
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-navy">
                <Scissors size={18} className="text-lime" />
              </span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

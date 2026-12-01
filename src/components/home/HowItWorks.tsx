import Link from "next/link";

const steps = [
  { number: "01", title: "Choose a service", text: "Browse by category and open the service you want." },
  { number: "02", title: "Pick a date & time", text: "Select an open time slot and add a note if needed." },
  { number: "03", title: "We confirm it", text: "Your request stays pending until the salon confirms." },
  { number: "04", title: "Pay online", text: "Pay for the confirmed visit from your dashboard." },
];

export default function HowItWorks() {
  return (
    <section className="bg-navy">
      <div className="mx-auto flex max-w-7xl flex-col gap-10 px-5 py-16 md:px-8 md:py-22">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="flex flex-col gap-3">
            <p className="flex items-center gap-2.5 text-sm font-semibold tracking-wide text-lime">
              <span className="h-0.5 w-6 bg-royal" />
              How booking works
            </p>
            <h2 className="font-heading text-3xl font-extrabold text-inverse md:text-4xl">
              From request to chair in four steps
            </h2>
          </div>
          <Link
            href="/services"
            className="rounded-md bg-lime px-5 py-3 font-semibold text-ink hover:opacity-90"
          >
            Start booking
          </Link>
        </div>

        <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <div
              key={step.number}
              className={`flex flex-col gap-3 border-t-2 pt-5 ${index === 0 ? "border-lime" : "border-navy-2"}`}
            >
              <span className="font-heading text-3xl font-extrabold text-lime">{step.number}</span>
              <h3 className="font-heading text-xl font-bold text-inverse">{step.title}</h3>
              <p className="text-[15px] leading-relaxed text-inverse-muted">{step.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

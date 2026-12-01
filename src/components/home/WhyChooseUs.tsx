import { CalendarDays, DollarSign, ListChecks, LockKeyhole } from "lucide-react";

const reasons = [
  {
    title: "Book any time",
    text: "Send an appointment request online — no calls, no waiting on hold.",
    icon: CalendarDays,
  },
  {
    title: "Clear prices",
    text: "Every service shows its price and estimated time before you book.",
    icon: DollarSign,
  },
  {
    title: "Stay in the loop",
    text: "Follow each request from pending to confirmed in your dashboard.",
    icon: ListChecks,
  },
  {
    title: "Secure payment",
    text: "Pay for confirmed appointments through Stripe Checkout.",
    icon: LockKeyhole,
  },
];

export default function WhyChooseUs() {
  return (
    <section className="bg-page-alt">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-5 py-16 md:px-8 md:py-22">
        <div className="flex max-w-2xl flex-col gap-3">
          <p className="flex items-center gap-2.5 text-sm font-semibold tracking-wide text-accent-text">
            <span className="h-0.5 w-6 bg-royal" />
            Why choose us
          </p>
          <h2 className="font-heading text-3xl font-extrabold text-heading md:text-4xl">
            A better standard of grooming
          </h2>
          <p className="text-lg text-body">Good barbering takes time and care. Booking it shouldn&apos;t.</p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map((reason) => (
            <div key={reason.title} className="flex flex-col gap-3 rounded-xl border border-line bg-surface p-6">
              <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-navy">
                <reason.icon size={20} className="text-lime" />
              </span>
              <h3 className="font-heading text-lg font-bold text-heading">{reason.title}</h3>
              <p className="text-[15px] leading-relaxed text-body">{reason.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

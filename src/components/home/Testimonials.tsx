const reviews = [
  { text: "Booking took less than a minute and the cut was exactly what I asked for.", service: "Haircut" },
  { text: "Clear prices, no waiting around. The beard trim was spot on.", service: "Beard Grooming" },
  { text: "I liked seeing my appointment confirmed in the dashboard before I paid.", service: "Men's Facial" },
];

export default function Testimonials() {
  return (
    <section className="bg-page-alt">
      <div className="mx-auto flex max-w-7xl flex-col gap-7 px-5 py-16 md:px-8 md:py-22">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="flex flex-col gap-3">
            <p className="flex items-center gap-2.5 text-sm font-semibold tracking-wide text-accent-text">
              <span className="h-0.5 w-6 bg-royal" />
              What clients say
            </p>
            <h2 className="font-heading text-3xl font-extrabold text-heading md:text-4xl">Kind words</h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-muted">
            These are sample reviews for this project, not feedback from real customers.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {reviews.map((review, index) => (
            <figure
              key={review.service}
              className="flex flex-col gap-4 rounded-xl border border-line bg-surface p-6"
            >
              <span className="self-start rounded-full bg-page-alt px-2.5 py-0.5 text-xs font-semibold text-muted">
                Sample review
              </span>
              <blockquote className="flex-1 font-heading text-lg leading-snug font-bold text-heading">
                &ldquo;{review.text}&rdquo;
              </blockquote>
              <figcaption className="flex items-center gap-3 border-t border-line-subtle pt-3.5">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-navy font-bold text-lime">
                  {index + 1}
                </span>
                <span className="text-sm text-body">
                  <strong className="block text-heading">Demo customer</strong>
                  {review.service}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

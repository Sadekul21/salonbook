import Link from "next/link";

const categories = [
  "Haircut & Styling",
  "Beard Grooming",
  "Hair Coloring",
  "Facial & Skincare",
  "Head Massage & Spa",
];

export default function CategoryBar() {
  return (
    <section className="border-y border-line bg-surface">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-3 px-5 py-5 md:px-8">
        <span className="mr-2 text-sm font-bold text-heading">Browse by category</span>
        {categories.map((category) => (
          <Link
            key={category}
            href={`/services?category=${encodeURIComponent(category)}`}
            className="rounded-full border border-line bg-page px-4 py-2 text-sm font-semibold text-heading hover:border-royal hover:text-royal"
          >
            {category}
          </Link>
        ))}
      </div>
    </section>
  );
}

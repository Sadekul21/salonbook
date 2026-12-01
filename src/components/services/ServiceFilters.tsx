"use client";

import { FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";

const categories = [
  "All",
  "Haircut & Styling",
  "Beard Grooming",
  "Hair Coloring",
  "Facial & Skincare",
  "Head Massage & Spa",
];

type Props = {
  search: string;
  category: string;
  sort: string;
};

export default function ServiceFilters({ search, category, sort }: Props) {
  const router = useRouter();

  const updateQuery = (key: string, value: string) => {
    const params = new URLSearchParams();
    if (search) params.set("search", search);
    if (category !== "All") params.set("category", category);
    if (sort) params.set("sort", sort);

    if (value && value !== "All") {
      params.set(key, value);
    } else {
      params.delete(key);
    }

    const queryString = params.toString();
    router.push(queryString ? `/services?${queryString}` : "/services", { scroll: false });
  };

  const handleSearch = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const text = String(formData.get("search") || "").trim();
    updateQuery("search", text);
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-4 md:flex-row md:items-end">
        <form onSubmit={handleSearch} className="flex flex-1 flex-col gap-1.5">
          <label htmlFor="search" className="text-sm font-semibold text-heading">
            Search services
          </label>
          <div className="flex gap-2">
            <div className="flex min-w-0 flex-1 items-center gap-2.5 rounded-md border border-input bg-surface px-3.5 focus-within:border-heading">
              <Search size={18} className="text-muted" />
              <input
                key={search}
                id="search"
                name="search"
                type="search"
                defaultValue={search}
                placeholder="Search by service name, e.g. beard"
                className="h-12 w-full min-w-0 bg-transparent text-[15px] text-heading outline-none"
              />
            </div>
            <button
              type="submit"
              className="rounded-md bg-ink px-5 font-semibold text-inverse hover:bg-ink-2"
            >
              Search
            </button>
          </div>
        </form>

        <div className="flex gap-4">
          <div className="flex min-w-0 flex-1 flex-col gap-1.5 md:w-56">
            <label htmlFor="category" className="text-sm font-semibold text-heading">
              Category
            </label>
            <select
              id="category"
              value={category}
              onChange={(e) => updateQuery("category", e.target.value)}
              className="h-12 rounded-md border border-input bg-surface px-3 text-[15px] text-heading"
            >
              {categories.map((item) => (
                <option key={item} value={item}>
                  {item === "All" ? "All categories" : item}
                </option>
              ))}
            </select>
          </div>

          <div className="flex min-w-0 flex-1 flex-col gap-1.5 md:w-48">
            <label htmlFor="sort" className="text-sm font-semibold text-heading">
              Sort by price
            </label>
            <select
              id="sort"
              value={sort}
              onChange={(e) => updateQuery("sort", e.target.value)}
              className="h-12 rounded-md border border-input bg-surface px-3 text-[15px] text-heading"
            >
              <option value="">Newest first</option>
              <option value="asc">Low to high</option>
              <option value="desc">High to low</option>
            </select>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {categories.map((item) => (
          <button
            key={item}
            type="button"
            aria-pressed={category === item}
            onClick={() => updateQuery("category", item)}
            className={`rounded-full border px-4 py-2 text-sm font-semibold ${
              category === item
                ? "border-ink bg-ink text-inverse"
                : "border-input bg-surface text-heading hover:border-heading"
            }`}
          >
            {item}
          </button>
        ))}
      </div>
    </div>
  );
}

import Image from "next/image";

// Temporary page to check the setup.
// The real home page will replace this in Part 3.
export default function Home() {
  const colors = [
    { name: "Ink", className: "bg-ink" },
    { name: "Navy", className: "bg-navy" },
    { name: "Royal", className: "bg-royal" },
    { name: "Lime", className: "bg-lime" },
    { name: "Coral", className: "bg-coral" },
  ];

  return (
    <main className="flex flex-1 items-center justify-center bg-ink px-6 py-20">
      <div className="flex w-full max-w-xl flex-col items-center gap-6 text-center">
        <Image
          src="/images/logo.png"
          alt="SalonBook logo"
          width={88}
          height={88}
          className="rounded-full ring-2 ring-lime"
          priority
        />
        <h1 className="text-4xl font-extrabold text-inverse">SalonBook</h1>
        <p className="text-inverse-muted">
          Client setup is ready. Brand colours and fonts are loaded.
        </p>

        <div className="flex flex-wrap justify-center gap-3">
          {colors.map((color) => (
            <div key={color.name} className="flex flex-col items-center gap-2">
              <span className={`h-12 w-12 rounded-lg border border-ink-3 ${color.className}`} />
              <span className="text-sm text-inverse-muted">{color.name}</span>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}

import Image from "next/image";

const photos = [
  { src: "/images/gallery/styling-floor.jpg", alt: "Bright salon floor with styling stations", caption: "Styling floor" },
  { src: "/images/gallery/barber-chairs.jpg", alt: "Barbershop with leather barber chairs and mirrors", caption: "Barber chairs" },
];

export default function Gallery() {
  return (
    <section id="gallery" className="bg-ink">
      <div className="mx-auto flex max-w-7xl flex-col gap-7 px-5 py-16 md:px-8 md:py-22">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="flex flex-col gap-3">
            <p className="flex items-center gap-2.5 text-sm font-semibold tracking-wide text-lime">
              <span className="h-0.5 w-6 bg-royal" />
              Gallery
            </p>
            <h2 className="font-heading text-3xl font-extrabold text-inverse md:text-4xl">Inside the salon</h2>
          </div>
          <p className="max-w-md leading-relaxed text-inverse-muted">
            Clean stations, comfortable chairs and the tools to do the job right.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {photos.map((photo) => (
            <figure key={photo.src} className="flex flex-col gap-2.5">
              <Image
                src={photo.src}
                alt={photo.alt}
                width={640}
                height={360}
                className="aspect-video w-full rounded-xl object-cover"
              />
              <figcaption className="text-sm text-inverse-muted">{photo.caption}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

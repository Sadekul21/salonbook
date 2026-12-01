import Link from "next/link";
import Image from "next/image";
import { MapPin, Phone, Mail } from "lucide-react";
import { FaInstagram, FaFacebookF, FaTiktok } from "react-icons/fa6";

const exploreLinks = [
  { label: "Home", href: "/" },
  { label: "Browse Services", href: "/services" },
  { label: "Sign In", href: "/sign-in" },
  { label: "Sign Up", href: "/sign-up" },
];

const serviceLinks = [
  { label: "Haircut & Styling", href: "/services?category=Haircut%20%26%20Styling" },
  { label: "Beard Grooming", href: "/services?category=Beard%20Grooming" },
  { label: "Hair Coloring", href: "/services?category=Hair%20Coloring" },
  { label: "Facial & Skincare", href: "/services?category=Facial%20%26%20Skincare" },
  { label: "Head Massage & Spa", href: "/services?category=Head%20Massage%20%26%20Spa" },
];


const socialLinks = [
  { label: "Instagram", icon: FaInstagram },
  { label: "Facebook", icon: FaFacebookF },
  { label: "TikTok", icon: FaTiktok },
];

export default function Footer() {
  return (
    <footer className="bg-ink text-inverse-muted">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 pt-14 pb-8 sm:grid-cols-2 md:px-8 lg:grid-cols-4">
        <div className="flex flex-col gap-4">
          <Link href="/" className="flex items-center gap-3">
            <Image
              src="/images/logo.png"
              alt="SalonBook logo"
              width={40}
              height={40}
              className="rounded-full ring-2 ring-lime"
            />
            <span className="font-heading text-lg font-extrabold text-inverse">SalonBook</span>
          </Link>
          <p className="max-w-xs text-sm leading-relaxed">
            Men&apos;s grooming services you can browse and book online.
          </p>
          <div className="flex gap-2">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href="#"
                aria-label={`${social.label} — @salonbook (demo)`}
                className="flex h-10 w-10 items-center justify-center rounded-md border border-ink-3 text-inverse hover:border-lime hover:text-lime"
              >
                <social.icon size={16} />
              </a>
            ))}
          </div>
          <p className="text-xs">@salonbook · demo handle, not a live account</p>
        </div>

        <div className="flex flex-col gap-3">
          <h3 className="text-sm font-bold text-inverse">Explore</h3>
          {exploreLinks.map((link) => (
            <Link key={link.href} href={link.href} className="text-sm hover:text-inverse">
              {link.label}
            </Link>
          ))}
        </div>

        <div className="flex flex-col gap-3">
          <h3 className="text-sm font-bold text-inverse">Services</h3>
          {serviceLinks.map((link) => (
            <Link key={link.label} href={link.href} className="text-sm hover:text-inverse">
              {link.label}
            </Link>
          ))}
        </div>

        <div className="flex flex-col gap-3 text-sm">
          <h3 className="text-sm font-bold text-inverse">Visit &amp; contact</h3>
          <p className="flex gap-2">
            <MapPin size={16} className="mt-0.5 shrink-0 text-lime" />
            <span>
              Demo location — 120 Sample Street, Example City
              <span className="block text-xs">(fictional address for this project)</span>
            </span>
          </p>
          <a href="tel:+15550102020" className="flex items-center gap-2 hover:text-inverse">
            <Phone size={16} className="text-lime" />
            +1 (555) 010-2020
          </a>
          <a href="mailto:hello@salonbook.demo" className="flex items-center gap-2 hover:text-inverse">
            <Mail size={16} className="text-lime" />
            hello@salonbook.demo
          </a>
          <p className="mt-2 font-semibold text-inverse">
            Opening hours <span className="text-xs font-normal text-inverse-muted">(demo)</span>
          </p>
          <p>Mon–Fri · 9:00 AM – 8:00 PM</p>
          <p>Sat–Sun · 10:00 AM – 6:00 PM</p>
        </div>
      </div>

      <div className="mx-auto flex max-w-7xl flex-wrap justify-between gap-3 border-t border-ink-3 px-5 py-6 text-xs md:px-8">
        <span>© {new Date().getFullYear()} SalonBook. All rights reserved.</span>
        <span>Payments processed securely by Stripe.</span>
      </div>
    </footer>
  );
}

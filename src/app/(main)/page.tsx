import Hero from "@/components/home/Hero";
import CategoryBar from "@/components/home/CategoryBar";
import FeaturedSection from "@/components/home/FeaturedSection";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import BarberTeam from "@/components/home/BarberTeam";
import HowItWorks from "@/components/home/HowItWorks";
import Gallery from "@/components/home/Gallery";
import Testimonials from "@/components/home/Testimonials";
import BookingCta from "@/components/home/BookingCta";

export default function HomePage() {
  return (
    <>
      <Hero />
      <CategoryBar />
      <FeaturedSection />
      <WhyChooseUs />
      <BarberTeam />
      <HowItWorks />
      <Gallery />
      <Testimonials />
      <BookingCta />
    </>
  );
}

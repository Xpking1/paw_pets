import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FloatingActions } from "@/components/layout/FloatingActions";

import { Hero } from "@/components/sections/Hero";
import { TrustBar } from "@/components/sections/TrustBar";
import { About } from "@/components/sections/About";
import { Services } from "@/components/sections/Services";
import { WhyUs } from "@/components/sections/WhyUs";
import { Process } from "@/components/sections/Process";
import { Testimonials } from "@/components/sections/Testimonials";
import { Gallery } from "@/components/sections/Gallery";
import { FAQ } from "@/components/sections/FAQ";
import { Location } from "@/components/sections/Location";
import { BookingForm } from "@/components/sections/BookingForm";
import { EmergencyCTA } from "@/components/sections/EmergencyCTA";

export default function Home() {
  return (
    <>
      <Navbar />
      
      <main className="flex-grow flex flex-col">
        <Hero />
        <TrustBar />
        <About />
        <Services />
        <WhyUs />
        <Process />
        <Testimonials />
        <Gallery />
        <FAQ />
        <Location />
        <BookingForm />
        <EmergencyCTA />
      </main>

      <Footer />
      <FloatingActions />
    </>
  );
}

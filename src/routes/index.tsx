import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/site/Navbar";
import { Hero } from "@/components/site/Hero";
import { About } from "@/components/site/About";
import { Services } from "@/components/site/Services";
import { WhyUs } from "@/components/site/WhyUs";
import { Projects } from "@/components/site/Projects";
import { PaletteShowcase } from "@/components/site/Palette";
import { Testimonials } from "@/components/site/Testimonials";
import { Locations } from "@/components/site/Locations";
import { Contact } from "@/components/site/Contact";
import { Booking } from "@/components/site/Booking";
import { Footer } from "@/components/site/Footer";
import { WhatsAppButton } from "@/components/site/WhatsAppButton";
import { Toaster } from "@/components/ui/sonner";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Embro Paint & Decor — Premium Paints, Coatings & Decoration Worldwide" },
      { name: "description", content: "Embro Paint & Decor: premium paint manufacturer and decorator with Nigerian roots. Residential, commercial, industrial and marine painting across Nigeria, Africa and the world." },
      { property: "og:title", content: "Embro Paint & Decor — Premium Paints & Coatings Worldwide" },
      { property: "og:description", content: "Luxury interiors, exterior facades, marine coatings and industrial finishing — engineered to international standards and delivered across Africa and beyond." },
      { property: "og:type", content: "website" },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;1,500&family=Inter:wght@300;400;500;600;700&display=swap" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="bg-background">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <WhyUs />
        <Projects />
        <PaletteShowcase />
        <Testimonials />
        <Locations />
        <Booking />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
      <Toaster position="top-center" richColors />
    </div>
  );
}

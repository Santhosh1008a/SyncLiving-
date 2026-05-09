import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/site/Navbar";
import { Hero } from "@/components/site/Hero";
import { ApartmentScene } from "@/components/site/ApartmentScene";
import { Features } from "@/components/site/Features";
import { AISection } from "@/components/site/AISection";
import { Dashboard } from "@/components/site/Dashboard";
import { Security } from "@/components/site/Security";
import { Stats } from "@/components/site/Stats";
import { Testimonials } from "@/components/site/Testimonials";
import { Contact } from "@/components/site/Contact";
import { Footer } from "@/components/site/Footer";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  return (
    <main className="min-h-screen bg-background text-foreground antialiased">
      <Navbar />
      <Hero />
      <ApartmentScene />
      <Features />
      <AISection />
      <Dashboard />
      <Security />
      <Stats />
      <Testimonials />
      <Contact />
      <Footer />
    </main>
  );
}

import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import ClientCarousel from "@/components/ClientCarousel";
import FeatureCards from "@/components/FeatureCards";
import StatsCounter from "@/components/StatsCounter";
import ServicesGrid from "@/components/ServicesGrid";
import PricingTable from "@/components/PricingTable";
import Testimonials from "@/components/Testimonials";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main>
        <Hero />
        <ClientCarousel />
        <FeatureCards />
        <StatsCounter />
        <ServicesGrid />
        <PricingTable />
        <Testimonials />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}

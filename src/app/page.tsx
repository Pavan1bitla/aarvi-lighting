import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

import Hero from "@/components/home/Hero";
import Solutions from "@/components/home/Solutions";
import ProductsPreview from "@/components/home/ProductsPreview";
import FeaturedProjects from "@/components/home/FeaturedProjects";
import WhyAarvi from "@/components/home/WhyAarvi";
import Process from "@/components/home/Process";
import ConsultationCTA from "@/components/home/ConsultationCTA";

import LightingDifference from "@/components/lighting/LightingDifference";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#080808] text-white selection:bg-[#f7d58a] selection:text-black">
      <Navbar />

      <Hero />

      <LightingDifference />

      <Solutions />

      <ProductsPreview />

      <FeaturedProjects />

      <WhyAarvi />

      <Process />

      <ConsultationCTA />

      <Footer />
    </main>
  );
}
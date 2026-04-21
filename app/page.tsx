import Navbar from "@/components/ui/Navbar";
import Footer from "@/components/ui/Footer";
import Hero from "@/components/sections/Hero";
import Solutions from "@/components/sections/Solutions";
import About from "@/components/sections/About";
import Markets from "@/components/sections/Markets";
import Testimonials from "@/components/sections/Testimonials";
import Pricing from "@/components/sections/Pricing";
import Insights from "@/components/sections/Insights";
import CTA from "@/components/sections/CTA";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Solutions />
      <About />
      <Markets />
      <Testimonials />
      <Pricing />
      <Insights />
      <CTA />
      <Footer />
    </main>
  );
}

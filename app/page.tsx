import { FinalCta } from "@/sections/final-cta";
import { Footer } from "@/sections/footer";
import { Hero } from "@/sections/hero";
import { HowItWorks } from "@/sections/how-it-works";
import { Navbar } from "@/sections/navbar";
import { Waitlist } from "@/sections/waitlist";

export default function Home() {
  return (
    <main className="overflow-hidden bg-white">
      <Navbar />
      <Hero />
      <Waitlist />
      <HowItWorks />
      <FinalCta />
      <Footer />
    </main>
  );
}

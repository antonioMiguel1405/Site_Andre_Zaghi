import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import VideoFeed from "@/components/VideoFeed";
import PropertyIntro from "@/components/PropertyIntro";
import About from "@/components/About";
import AnuncieCTA from "@/components/AnuncieCTA";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

export default function Home() {
  return (
    <main className="bg-brand-bg">
      <Navbar />
      <Hero />
      <VideoFeed />
      <PropertyIntro />
      <About />
      <AnuncieCTA />
      <Footer />
      <WhatsAppButton />
    </main>
  );
}

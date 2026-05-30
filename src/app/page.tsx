import SmoothScroll from "@/components/SmoothScroll";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ShowcaseSection from "@/components/ShowcaseSection";
import StrategySection from "@/components/StrategySection";
import AboutSection from "@/components/AboutSection";
import ClosingSection from "@/components/ClosingSection";
import Footer from "@/components/Footer";
import ScrollProgressBar from "@/components/ScrollProgressBar";

export default function Home() {
  return (
    <SmoothScroll>
      <Navbar />
      <ScrollProgressBar />
      <main>
        <HeroSection />
        <ShowcaseSection />
        <StrategySection />
        <AboutSection />
        <ClosingSection />
      </main>
      <Footer />
    </SmoothScroll>
  );
}


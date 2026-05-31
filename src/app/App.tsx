import { Navigation } from "./components/Navigation";
import { HeroSection } from "./components/HeroSection";
import { CoffeeShopSection } from "./components/CoffeeShopSection";
import { CoffeeBeansSection } from "./components/CoffeeBeansSection";
import { OriginExperience } from "./components/OriginExperience";
import { AcademySection } from "./components/AcademySection";
import { TrainerProfiles } from "./components/TrainerProfiles";
import { InteractiveFeatures } from "./components/InteractiveFeatures";
import { BrewGuide } from "./components/BrewGuide";
import { CommunitySection } from "./components/CommunitySection";
import { TestimonialsSection } from "./components/TestimonialsSection";
import { NewsSection } from "./components/NewsSection";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen w-full bg-background-light overflow-x-hidden">
      <Navigation />
      <HeroSection />
      <CoffeeShopSection />
      <CoffeeBeansSection />
      <OriginExperience />
      <AcademySection />
      <TrainerProfiles />
      <InteractiveFeatures />
      <BrewGuide />
      <CommunitySection />
      <TestimonialsSection />
      <NewsSection />
      <Footer />
    </div>
  );
}

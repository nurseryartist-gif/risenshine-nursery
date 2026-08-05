import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import HeroSection from "@/components/sections/HeroSection";
import FeaturesSection from "@/components/sections/FeaturesSection";
import ServicesSection from "@/components/sections/ServicesSection";
import GardenBanner from "@/components/sections/GardenBanner";
import CollaboratorsSection from "@/components/sections/CollaboratorsSection"
import ExhibitionSection from "@/components/sections/ExhibitionSection"
import OurStores from "@/components/sections/OurStores"
import PlantCategoriesSection from "@/components/sections/PlantCategoriesSection";


export default function Home() {
  return (
    <main className="overflow-x-hidden">
      <Navbar />
      <HeroSection />
      <FeaturesSection />
      <PlantCategoriesSection/>
      <ServicesSection />
      <GardenBanner />
    
      <ExhibitionSection />
        <CollaboratorsSection />
      <OurStores />
      <Footer />
    </main>
  );
}

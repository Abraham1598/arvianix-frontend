import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import ShowroomSection from "../components/ShowroomSection";
import ServicesImagesSection from "../components/ServicesImagesSection";
import MoreServicesSection from "../components/MoreServicesSection";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />

      <Hero />
      <ShowroomSection />
      <ServicesImagesSection />
      <MoreServicesSection />

      <Footer />
    </>
  );
}
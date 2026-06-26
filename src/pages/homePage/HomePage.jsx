import HeroSection from "../../components/sections/HomeSections/HeroSection";
import AboutSection from "../../components/sections/HomeSections/AboutSection/AboutSection";
import OurServices from "../../components/sections/HomeSections/OurServices/OurServices";
import OurTeam from "../../components/sections/HomeSections/OurTeam/OurTeam";
function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <OurServices />
      <OurTeam />
    </>
  );
}

export default HomePage;

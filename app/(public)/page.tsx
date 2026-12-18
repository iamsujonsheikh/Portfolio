import Automation from "@/components/home/Automation";
import Capabilities from "@/components/home/Capabilities";
import Contact from "@/components/home/Contact";
import Experience from "@/components/home/Experience";
import Expertise from "@/components/home/Expertise";
import FdeExplained from "@/components/home/FdeExplained";
import Hero from "@/components/home/Hero";
import Overview from "@/components/home/Overview";

// Home page sections in order. All of them sit on the one site background.
const HomePage = () => {
  return (
    <>
      <Hero />
      <Overview />
      <Capabilities />
      <FdeExplained />
      <Automation />
      <Experience />
      <Expertise />
      <Contact />
    </>
  );
};

export default HomePage;

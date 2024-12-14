import ConfigSetting from "../config-setting";
import CTA from "./cta";
import Features from "./features";
import Footer from "./footer";
import Hero from "./hero";
import Navbar from "./navbar";

export default function Home() {
  return (
    <div className="relative">
      <Navbar />
      <Hero />
      <Features />
      <CTA />
      <Footer />
      <ConfigSetting />
    </div>
  );
}

import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Steps from "./components/Steps";
import Features from "./components/Features";
import Exports from "./components/Exports";
import Privacy from "./components/Privacy";
import Faq from "./components/Faq";
import FinalCta from "./components/FinalCta";
import Footer from "./components/Footer";
import Tweaks from "./components/Tweaks";

export default function Home() {
  return (
    <>
      <Nav />
      <Hero />
      <Steps />
      <Features />
      <Exports />
      <Privacy />
      <Faq />
      <FinalCta />
      <Footer />
      <Tweaks />
    </>
  );
}

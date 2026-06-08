import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Personas from "./components/Personas";
import Steps from "./components/Steps";
import Features from "./components/Features";
import Exports from "./components/Exports";
import Stories from "./components/Stories";
import Privacy from "./components/Privacy";
import Faq from "./components/Faq";
import FinalCta from "./components/FinalCta";
import Footer from "./components/Footer";
import JsonLd from "./components/JsonLd";
import { softwareApplicationSchema, faqPageSchema } from "./lib/schema";
import { homepageFaq } from "./lib/faq";

export default function Home() {
  return (
    <>
      <JsonLd
        schemas={[softwareApplicationSchema(), faqPageSchema(homepageFaq)]}
      />
      <Nav />
      <Hero />
      <Personas />
      <Steps />
      <Features />
      <Exports />
      <Stories />
      <Privacy />
      <Faq />
      <FinalCta />
      <Footer />
    </>
  );
}

import { useRef } from "react";
import Header from "./sections/Header";
import Solutions from "./sections/Solutions";
import Services from "./sections/Services";
import ChooseUs from "./sections/ChooseUs";
import SeoProcess from "./sections/SeoProcess";
import Testimonials from "./sections/Testimonials";
import CallToAction from "./sections/CallToAction";
import KeyAreas from "./sections/KeyAreas";
import Faq from "./sections/Faq";
import Navbar from "./components/Navbar";

const App = () => {
  const sectionRefs = {
    home: useRef(null),
    services: useRef(null),
    solutions: useRef(null),
    keyareas: useRef(null),
    faq: useRef(null),
  };

  return (
    <main>
      <Navbar sectionRefs={sectionRefs} />

      <section ref={sectionRefs.home}>
        <Header />
      </section>

      <section ref={sectionRefs.solutions}>
        <Solutions />
      </section>
      <section ref={sectionRefs.services}>
        <Services />
      </section>

      <section>
        <ChooseUs />
      </section>
      <section>
        <SeoProcess />
      </section>

      <section>
        <Testimonials />
      </section>
      <section>
        <CallToAction />
      </section>

      <section ref={sectionRefs.keyareas}>
        <KeyAreas />
      </section>

      <section ref={sectionRefs.faq}>
        <Faq />
      </section>
    </main>
  );
};

export default App;

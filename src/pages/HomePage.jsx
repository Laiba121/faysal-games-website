import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { scroller } from "react-scroll";

import Header from "../components/Header";
import Home from "../components/Home";
import About from "../components/About";
import Services from "../components/Services";
import WhyUs from "../components/WhyUs";
import Projects from "../components/Projects";
import Platforms from "../components/Platform";
import Testimonials from "../components/Testimonials";
import Contact from "../components/Contacts";
import Footer from "../components/Footer";



export default function HomePage() {
  const location = useLocation();

  useEffect(() => {
    if (location.state?.scrollTo) {
      scroller.scrollTo(location.state.scrollTo, {
        smooth: true,
        duration: 500,
        offset: -70, // header height
      });
    }
  }, [location]);

  return (
    <>
      <Home />
      <About />
      <Services />
      <WhyUs />
      <Projects />
      <Platforms />
      <Testimonials />
      <Contact />
    </>
  );
}

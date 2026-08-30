import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import TrustStrip from "./components/TrustStrip";
import About from "./components/About";
import Courses from "./components/Courses";
import WhyUs from "./components/WhyUs";
import LearningProcess from "./components/LearningProcess";
import Results from "./components/Results";
import Testimonials from "./components/Testimonials";
import Faculty from "./components/Faculty";
import Gallery from "./components/Gallery";
import Enquiry from "./components/Enquiry";
import Contact from "./components/Contact";
import FinalCTA from "./components/FinalCTA";
import Footer from "./components/Footer";
import StickyMobileBar from "./components/StickyMobileBar";

export default function App() {
  return (
    <>
      <a
        href="#home"
        className="fixed left-4 top-4 z-[60] -translate-y-24 rounded-full bg-gold px-5 py-2.5 text-sm font-semibold text-navy-deep transition-transform focus:translate-y-0"
      >
        Skip to content
      </a>
      <Navbar />
      <main className="pb-16 lg:pb-0">
        <Hero />
        <TrustStrip />
        <About />
        <Courses />
        <WhyUs />
        <LearningProcess />
        <Results />
        <Testimonials />
        <Faculty />
        <Gallery />
        <Enquiry />
        <Contact />
        <FinalCTA />
      </main>
      <Footer />
      <StickyMobileBar />
    </>
  );
}

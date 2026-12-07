import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Footer from "./components/footer";
import Navbar from "./components/navbar";
import AboutSection from "./components/homepage/about";
import Accomplishments from "./components/homepage/accomplishments";
import ContactSection from "./components/homepage/contact";
import Education from "./components/homepage/education";
import HeroSection from "./components/homepage/hero-section";
import Projects from "./components/homepage/projects";
import Skills from "./components/homepage/skills";
import ScrollToTop from "./components/helper/scroll-to-top";
import "./styles/card.scss";
import "./styles/globals.scss";

function App() {
  return (
    <>
      <ToastContainer />
      <main className="min-h-screen relative mx-auto px-6 sm:px-12 lg:max-w-[70rem] xl:max-w-[76rem] 2xl:max-w-[92rem] text-white">
        <Navbar />
        <HeroSection />
        <AboutSection />
        <Skills />
        <Projects />
        <Education />
        <Accomplishments />
        <ContactSection />
        <ScrollToTop />
      </main>
      <Footer />
    </>
  );
}

export default App;

import { useEffect } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import About from "./components/About";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Experience from "./components/Experience";
import Education from "./components/Education";

const App = () => {
  // The sections only exist once React has rendered, so on a fresh load of a
  // link like /#projects the browser has nothing to jump to. Once the page
  // (and its fonts, which change heights) is ready, do the jump ourselves.
  useEffect(() => {
    const target = document.getElementById(window.location.hash.slice(1));
    if (target) {
      document.fonts.ready.then(() => target.scrollIntoView({ behavior: "instant" }));
    }
  }, []);

  return (
    <>
      <Header />
      <main id="main">
        <Hero />
        <About/>
        <Experience/>
        <Projects/>
        <Education/>
        <Contact/>
      </main>
      <Footer />
    </>
  )
}

export default App;
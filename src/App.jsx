import Header from "./components/Header";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import About from "./components/About";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Experience from "./components/Experience";
import Education from "./components/Education";

const App = () => {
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
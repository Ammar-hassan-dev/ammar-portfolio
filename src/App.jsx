import Background from "./components/Background";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/sections/Projects";
import Contact from "./components/Contact";
import Experience from "./components/Experience";
import Education from "./components/Education";
import FeaturedProject from "./components/FeaturedProject";
//import Certificates from "./components/sections/Certificates";
import Footer from "./components/Footer";
import GitHubStats from "./components/sections/GitHubStats";

function App() {
  return (
    <div className="bg-slate-950 text-white min-h-screen">
      <Background />

      <Navbar />

      <Hero />

      <About />

      <Experience />

      <Education />

      <Skills />

      <FeaturedProject />

      <Projects />

      <GitHubStats />

      <Contact />

      <Footer />
    </div>
  );
}

export default App;
import Hero from "../Pages/hero";
import About from "../Pages/about";
import Skills from "../Pages/skills";
import Projects from "../Pages/projects";
import Experience from "../Pages/experience";
import Blogs from "../Pages/blogs";
import Contact from "../Pages/contact";

export default function Home() {
  return (
    <main id="main-content" className="min-h-screen transition-colors duration-300">
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Experience />
      <Blogs />
      <Contact />
    </main>
  );
}

import Hero from "../Pages/hero";
import About from "../Pages/about";
import Skills from "../Pages/skills";
import Projects from "../Pages/projects";
import Architecture from "../Pages/architecture";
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
      <Architecture />
      <Experience />
      <Blogs />
      <Contact />
    </main>
  );
}

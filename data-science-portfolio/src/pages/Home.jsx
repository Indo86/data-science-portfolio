import Hero from '../components/Hero/Hero.jsx';
import About from '../components/About/About.jsx';
import FeaturedProjects from '../components/FeaturedProjects/FeaturedProjects.jsx';
import Skills from '../components/Skills/Skills.jsx';
import Contact from '../components/Contact/Contact.jsx';

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <FeaturedProjects />
      <Skills />
      <Contact />
    </>
  );
}

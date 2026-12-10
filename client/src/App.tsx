import { MotionConfig } from 'motion/react';
import { Nav } from './components/layout/Nav';
import { Footer } from './components/layout/Footer';
import { Hero } from './components/hero/Hero';
import { SelectedWork } from './components/work/SelectedWork';
import { About } from './components/about/About';
import { Contact } from './components/contact/Contact';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Nav />
      <main id="main">
        <Hero />
        <SelectedWork />
        <About />
        <Contact />
      </main>
      <Footer />
    </MotionConfig>
  );
}

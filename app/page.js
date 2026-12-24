import Navbar from './components/Navbar';
import Home_ from './components/Home';
import Stack from './components/Stack';
import About from './components/About';
import Projects from './components/Projects';
import Services from './components/Services';
import FAQ from './components/FAQ';
import GithubSection from './components/GithubSection';
import Contact from './components/Contact';
import BgAnimations from './components/BgAnimations';
import Chatbot from './components/Chatbot';
import Feedback from './components/Feedback';
import QuickFacts from './components/QuickFacts';

export default function Home() {
  return (
    <>
    <div className="mt-10">
      <Home_ />
    </div>
    <GithubSection />
    <Stack />
    <About />
    <QuickFacts />
    <Chatbot />
    <Feedback />
    <Projects />
    <Services />
    <FAQ />
    <Contact />
    </>
  );
}

import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { MarqueeRibbon } from './components/MarqueeRibbon';
import { AboutSection } from './components/AboutSection';
import { SkillsSection } from './components/SkillsSection';
import { WorksSection } from './components/WorksSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-[#FAF7F4] text-[#24140D]">
      <Navbar />
      <main>
        <Hero />
        <MarqueeRibbon />
        <AboutSection />
        <SkillsSection />
        <WorksSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}

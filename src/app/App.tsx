import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
// import { IntroSection } from './components/IntroSection';
import { HowItWorksSection } from './components/HowItWorksSection';
// import { FeaturesSection } from './components/FeaturesSection';
// import { CTASection } from './components/CTASection';
import { Footer } from './components/Footer';
import { useAppContext } from './AppProvider';

export default function App() {
  const { darkMode } = useAppContext();
  return (
    <div className={`relative scroll-smooth transition-colors duration-500 ${darkMode ? 'bg-black text-white' : 'bg-[#fafcff] text-slate-800'}`}>
      {/* Grain Overlay */}
      <div className={`grain-overlay ${darkMode ? 'opacity-100' : 'opacity-40'}`} />

      {/* Navbar */}
      <Navbar />

      {/* Hero Section */}
      <HeroSection />
      <HowItWorksSection />
      {/* CTA Section */}
      {/* <CTASection /> */}

      <Footer />
    </div>
  );
}

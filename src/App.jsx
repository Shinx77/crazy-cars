import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import TrustStrip from './components/TrustStrip.jsx';
import Listings from './components/Listings.jsx';
import HowItWorks from './components/HowItWorks.jsx';
import EmiCalculator from './components/EmiCalculator.jsx';
import SellForm from './components/SellForm.jsx';
import Footer from './components/Footer.jsx';
import { useActiveSection } from './hooks/useActiveSection.js';

// Sections the header highlights while you scroll. Defined outside the
// component so the array identity stays stable between renders.
const SECTION_IDS = ['cars', 'how', 'emi', 'sell'];

export default function App() {
  const active = useActiveSection(SECTION_IDS);

  return (
    <>
      <Header active={active} />
      <main>
        <Hero />
        <TrustStrip />
        <Listings />
        <HowItWorks />
        <EmiCalculator />
        <SellForm />
      </main>
      <Footer />
    </>
  );
}

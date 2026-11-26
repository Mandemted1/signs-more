import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import AboutStatement from '../components/AboutStatement';
import SelectedWork from '../components/SelectedWork';
import ProcessSection from '../components/ProcessSection';
import BrandsStrip from '../components/BrandsStrip';
import QuoteSection from '../components/QuoteSection';
import FaqSection from '../components/FaqSection';
import Footer from '../components/Footer';

export default function Home() {
  return (
    <div className="min-h-screen w-full overflow-x-clip bg-[#25241D] text-[#F5F5F0]">
      <Navbar />
      <main>
        <Hero />
        <AboutStatement />
        <SelectedWork />
        <ProcessSection />
        <BrandsStrip />
        <QuoteSection />
        <FaqSection />
      </main>
      <Footer />
    </div>
  );
}
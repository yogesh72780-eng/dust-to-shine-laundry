import MapSection from '@/components/MapSection';
import FAQ from '@/components/FAQ';
import StudentPlans from '@/components/StudentPlans';
import Stats from '@/components/Stats';
import Footer from '@/components/Footer';
import Contact from '@/components/Contact';
import WhatsAppButton from '@/components/WhatsAppButton';
import Testimonials from '@/components/Testimonials';
import Pricing from '@/components/Pricing';
import Process from '@/components/Process';
import Services from '@/components/Services';
import Hero from '@/components/Hero';
import Navbar from '@/components/Navbar';

export default function Home() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-white">
        <Hero />
        <Stats />
        <Services />
        <Process />
        <Pricing />
        <StudentPlans />
        <Testimonials />
        <FAQ />
        <MapSection />
        <Contact />
      </main>

      <Footer />
      <WhatsAppButton />
    </>
  );
}

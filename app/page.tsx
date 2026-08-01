import About from '@/components/About';
import BookingForm from '@/components/BookingForm';
import SpecialPrograms from '@/components/SpecialPrograms';
import HowItWorks from '@/components/HowItWorks';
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
        <About />
        <Stats />
        <Services />
        <HowItWorks />
        <Process />
        <SpecialPrograms />
        <Pricing />
        <StudentPlans />
        <BookingForm />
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

import Navbar from '@/components/navbar';
import HeroSection from '@/components/hero-section';
import CompatibilitySection from '@/components/compatibility-section';
import FeaturesSection from '@/components/features-section';
import ClientsSection from '@/components/clients-section';
import PricingSection from '@/components/pricing-section';
import SupportSection from '@/components/support-section';
import ContactSection from '@/components/contact-section';
import Footer from '@/components/footer';
import CookieConsent from '@/components/cookie-consent';

export default function Home() {
  return (
    <main className="min-h-screen bg-transparent">
      <Navbar />
      <HeroSection />
      <CompatibilitySection />
      <FeaturesSection />
      <ClientsSection />
      <PricingSection />
      <SupportSection />
      <ContactSection />
      <Footer />
      <CookieConsent />
    </main>
  );
}

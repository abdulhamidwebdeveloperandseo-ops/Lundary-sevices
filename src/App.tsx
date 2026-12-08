import { useState } from 'react';
import { MotionConfig } from 'motion/react';
import { BookingSection, type ClientType } from './components/BookingSection';
import { CommercialSection } from './components/CommercialSection';
import { ContactSection } from './components/ContactSection';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { GallerySection } from './components/GallerySection';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { HowItWorksSection } from './components/HowItWorksSection';
import { PickupDeliverySection } from './components/PickupDeliverySection';
import { PricingSection } from './components/PricingSection';
import { ServicesSection } from './components/ServicesSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { WhyChooseUsSection } from './components/WhyChooseUsSection';
import { SERVICES } from './data/laundryData';

export default function App() {
  const [selectedServiceId, setSelectedServiceId] = useState<string>(SERVICES[0].id);
  const [selectedClientType, setSelectedClientType] = useState<ClientType>('individual');

  const scrollToId = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleBookFromService = (serviceId: string) => {
    const service = SERVICES.find((s) => s.id === serviceId);
    setSelectedServiceId(serviceId);
    setSelectedClientType(service?.category === 'commercial' ? 'establishment' : 'individual');
    scrollToId('booking');
  };

  const handleCommercialInquiry = () => {
    setSelectedServiceId('commercial-laundry');
    setSelectedClientType('establishment');
    scrollToId('booking');
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#FAF8F5] text-[#0C1B2E]">
        <Header onBookClick={() => scrollToId('booking')} />

        <main className="flex-1">
          <HeroSection
            onBookClick={() => scrollToId('booking')}
            onExploreServices={() => scrollToId('services')}
          />

          <ServicesSection onSelectServiceForBooking={handleBookFromService} />

          <PickupDeliverySection onBookPickup={() => scrollToId('booking')} />

          <HowItWorksSection />

          <WhyChooseUsSection />

          <CommercialSection onCommercialInquiry={handleCommercialInquiry} />

          <PricingSection onRequestQuote={handleBookFromService} />

          <GallerySection />

          <TestimonialsSection />

          <FaqSection />

          <BookingSection
            preselectedServiceId={selectedServiceId}
            preselectedClientType={selectedClientType}
          />

          <ContactSection />
        </main>

        <Footer onSelectService={handleBookFromService} />
      </div>
    </MotionConfig>
  );
}

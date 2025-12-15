import Header from "@/components/barbershop/Header";
import HeroSection from "@/components/barbershop/HeroSection";
import ServicesSection from "@/components/barbershop/ServicesSection";
import BookingSection from "@/components/barbershop/BookingSection";
import GallerySection from "@/components/barbershop/GallerySection";
import TestimonialsSection from "@/components/barbershop/TestimonialsSection";
import AboutSection from "@/components/barbershop/AboutSection";
import ContactSection from "@/components/barbershop/ContactSection";
import Footer from "@/components/barbershop/Footer";
import WhatsAppButton from "@/components/barbershop/WhatsAppButton";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <HeroSection />
        <ServicesSection />
        <BookingSection />
        <GallerySection />
        <TestimonialsSection />
        <AboutSection />
        <ContactSection />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default Index;
